# Sampling profile diff

Collected 1,366 → 1,335 samples (-31 samples, -2.3%).

| Category          |  Change | Delta |             % |   Samples |
| ----------------- | ------: | ----: | ------------: | --------: |
| Compiler          |   -0.2% |    -1 | 45.5% → 46.5% | 622 → 621 |
| Native            |   -1.7% |    -8 | 34.8% → 35.1% | 476 → 468 |
| Ours              |   -3.8% |    -5 |   9.7% → 9.5% | 132 → 127 |
| Standard library  |   +5.2% |    +3 |   4.2% → 4.6% |   58 → 61 |
| Garbage collector |  -23.2% |   -13 |   4.1% → 3.2% |   56 → 43 |
| JIT               |  -28.6% |    -6 |   1.5% → 1.1% |   21 → 15 |
| Unknown           | removed |    -1 |   0.1% → 0.0% |     1 → 0 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── … 918 → 899 samples (67.2% → 67.3%) Thread::call_run()
│   ├── 836 → 835 samples (61.2% → 62.5%) JavaThread::thread_main_inner()
│   │   └── 835 → 833 samples (61.1% → 62.4%) CompileBroker::compiler_thread_loop()
│   │       ├── 822 → 813 samples (60.2% → 60.9%) CompileBroker::invoke_compiler_on_method(CompileTask*)
│   │       │   ├── 578 → 568 samples (42.3% → 42.5%) C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)
│   │       │   │   └── 577 → 568 samples (42.2% → 42.5%) Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)
│   │       │   │       └── 577 → 568 samples (42.2% → 42.5%) 11 more callees, led by (20.9% → 21.8%) Compile::Code_Gen()
│   │       │   └── 244 → 245 samples (17.9% → 18.4%) 7 more callees, led by (17.3% → 17.6%) Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)
│   │       └── … 6 → 13 samples (0.4% → 1.0%) __psynch_cvwait
│   └── 82 → 64 samples (6.0% → 4.8%) 4 more callees, led by (5.2% → 4.3%) WorkerThread::run()
├── 439 → 426 samples (32.1% → 31.9%) main(String[]) at org.jetbrains.kotlin.preloading.Preloader
│   └── 439 → 426 samples (32.1% → 31.9%) run(String[])
│       ├── … 355 → 348 samples (26.0% → 26.1%) exec(PrintStream, Services, MessageRenderer, String[]) at org.jetbrains.kotlin.cli.common.CLICompiler
│       │   └── 351 → 342 samples (25.7% → 25.6%) exec(MessageCollector, Services, CommonCompilerArguments)
│       │       ├── … 341 → 333 samples (25.0% → 24.9%) executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable) at org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline
│       │       │   ├── … 337 → 330 samples (24.7%) invoke(PhaseConfig, PhaserState, LoggingContext, Object) at org.jetbrains.kotlin.config.phaser.NamedCompilerPhase
│       │       │   │   ├── 313 → 307 samples (22.9% → 23.0%) phaseBody(LoggingContext, Object) at org.jetbrains.kotlin.cli.pipeline.PipelinePhase
│       │       │   │   │   └── 313 → 307 samples (22.9% → 23.0%) phaseBody(PipelineContext, PipelineArtifact)
│       │       │   │   │       ├── 224 → 218 samples (16.4% → 16.3%) executePhase(PipelineArtifact) at org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase
│       │       │   │   │       │   └── 224 → 218 samples (16.4% → 16.3%) executePhase(ConfigurationPipelineArtifact)
│       │       │   │   │       │       ├── 24 → 23 samples (1.8% → 1.7%) createEnvironmentAndSources(CompilerConfiguration, Disposable, String)
│       │       │   │   │       │       │   └── 24 → 22 samples (1.8% → 1.6%) createProjectEnvironment(CompilerConfiguration, Disposable, EnvironmentConfigFiles) at org.jetbrains.kotlin.cli.jvm.compiler.legacy.pipeline.JvmCompilerPipelineKt
│       │       │   │   │       │       │       ├── … 11 → 10 samples (0.8% → 0.7%) createApplicationEnvironment(Disposable, CompilerConfiguration, KotlinCoreApplicationEnvironmentMode) at org.jetbrains.kotlin.cli.jvm.compiler.KotlinCoreEnvironment$Companion
│       │       │   │   │       │       │       │   ├── 4 samples (0.3%) registerApplicationServices(KotlinCoreApplicationEnvironment)
│       │       │   │   │       │       │       │   └── … 0 → 1 sample (0.0% → 0.1%, self 1.2% → 2.0% globally) SymbolTable::do_lookup(char const*, int, unsigned long)
│       │       │   │   │       │       │       └── 13 → 12 samples (1.0% → 0.9%) 5 more callees, led by (0.3%) <init>(Disposable, KotlinCoreApplicationEnvironment, CompilerConfiguration) at org.jetbrains.kotlin.cli.jvm.compiler.KotlinCoreEnvironment$ProjectEnvironment
│       │       │   │   │       │       ├── 17 → 18 samples (1.2% → 1.3%) prepareJvmSessions(List, Name, CompilerConfiguration, VfsBasedProjectEnvironment, AbstractProjectFileSearchScope, DependencyListForCliModule, Function1, Function1, Function2, Function1)
│       │       │   │   │       │       │   ├── 15 samples (1.1%) prepareSessions$default(SessionConstructionUtils, List, CompilerConfiguration, Name, TargetPlatform, boolean, DependencyListForCliModule, List, Function1, Function1, Function2, Function0, Function0, Function1, FirSessionProducer, Function4, int, Object) at org.jetbrains.kotlin.cli.common.SessionConstructionUtils …
│       │       │   │   │       │       │   └── … 0 → 1 sample (0.0% → 0.1%, self 1.3% → 1.7% globally) InstanceKlass::find_method_index(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)
│       │       │   │   │       │       ├── 14 → 10 samples (1.0% → 0.7%) buildFirViaLightTree(FirSession, Collection, DiagnosticReporter, Function2) at org.jetbrains.kotlin.fir.pipeline.FirUtilsKt
│       │       │   │   │       │       │   └── 13 → 9 samples (1.0% → 0.7%) buildFirFile(CharSequence, KtSourceFile, KtSourceFileLinesMapping) at org.jetbrains.kotlin.fir.lightTree.LightTree2Fir
│       │       │   │   │       │       │       └── … 1 → 0 samples (0.1% → 0.0%, self 0.7% → 0.2% globally) ClassVerifier::verify_method(methodHandle const&, JavaThread*)
│       │       │   │   │       │       └── 169 → 167 samples (12.4% → 12.5%) 3 more callees, led by (11.9% → 12.0%) resolveAndCheckFir(FirSession, List, BaseDiagnosticsCollector) at org.jetbrains.kotlin.fir.pipeline.FirUtilsKt
│       │       │   │   │       └── 89 samples (6.5% → 6.7%) 3 more callees, led by (4.2%) executePhase(PipelineArtifact) at org.jetbrains.kotlin.cli.pipeline.jvm.JvmBackendPipelinePhase
│       │       │   │   └── 24 → 23 samples (1.8% → 1.7%) 2 more callees, led by (1.3% → 1.4%) phaseBody(LoggingContext, Object) at org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase
│       │       │   └── … 0 → 1 sample (0.0% → 0.1%) SignatureStream::next()
│       │       └── 9 → 8 samples (0.7% → 0.6%) <clinit>() at org.jetbrains.kotlin.cli.common.ArgumentsKt …
│       └── 78 → 74 samples (5.7% → 5.5%) preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler) at org.jetbrains.kotlin.preloading.ClassPreloadingUtils
│           └── … 78 → 74 samples (5.7% → 5.5%) loadAllClassesFromJars(Collection, int, ClassHandler) at org.jetbrains.kotlin.preloading.ClassPreloadingUtils …
└── … 0 → 1 sample (0.0% → 0.1%) areEqual(Object, Object) at kotlin.jvm.internal.Intrinsics
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                                                                                                                    | Location                         |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
|  +58.8% |   +10 | 1.2% → 2.0% | 17 → 27 | `SymbolTable::do_lookup(char const*, int, unsigned long)`                                                                                                                   | `<unknown>`                      |
|  +87.5% |    +7 | 0.6% → 1.1% |  8 → 15 | `__psynch_cvwait`                                                                                                                                                           | `<unknown>`                      |
|     new |    +6 | 0.0% → 0.4% |   0 → 6 | `GraphBuilder::iterate_bytecodes_for_block(int)`                                                                                                                            | `<unknown>`                      |
|  +45.5% |    +5 | 0.8% → 1.2% | 11 → 16 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>(DIR_Chunk* const&)` | `<unknown>`                      |
|  +27.8% |    +5 | 1.3% → 1.7% | 18 → 23 | `InstanceKlass::find_method_index(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)`       | `<unknown>`                      |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `OopMapSort::sort()`                                                                                                                                                        | `<unknown>`                      |
| +250.0% |    +5 | 0.1% → 0.5% |   2 → 7 | `PhaseChaitin::Select()`                                                                                                                                                    | `<unknown>`                      |
|  +83.3% |    +5 | 0.4% → 0.8% |  6 → 11 | `PhaseChaitin::elide_copy(Node*, int, Block*, Node_List*, Node_List*, bool)`                                                                                                | `<unknown>`                      |
| +166.7% |    +5 | 0.2% → 0.6% |   3 → 8 | `PhaseIterGVN::add_users_to_worklist(Node*)`                                                                                                                                | `<unknown>`                      |
| +133.3% |    +4 | 0.2% → 0.5% |   3 → 7 | `MachNode::rematerialize() const`                                                                                                                                           | `<unknown>`                      |
| +200.0% |    +4 | 0.1% → 0.4% |   2 → 6 | `PhaseCFG::partial_latency_of_defs(Node*)`                                                                                                                                  | `<unknown>`                      |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `PhaseIterGVN::subsume_node(Node*, Node*)`                                                                                                                                  | `<unknown>`                      |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `SignatureStream::next()`                                                                                                                                                   | `<unknown>`                      |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `ValueStack::pin_stack_for_linear_scan()`                                                                                                                                   | `<unknown>`                      |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `areEqual(Object, Object)`                                                                                                                                                  | `kotlin.jvm.internal.Intrinsics` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `updateBytesCRC32`                                                                                                                                                          | `<unknown>`                      |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `Compile::disconnect_useless_nodes(Unique_Node_List&, Unique_Node_List&)`                                                                                                   | `<unknown>`                      |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `InstanceKlass::find_local_field(Symbol*, Symbol*, fieldDescriptor*) const`                                                                                                 | `<unknown>`                      |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `JVMState::clone_shallow(Compile*) const`                                                                                                                                   | `<unknown>`                      |
| +100.0% |    +3 | 0.2% → 0.4% |   3 → 6 | `LinearScan::assign_reg_num(GrowableArray<LIR_Op*>*, IntervalWalker*)`                                                                                                      | `<unknown>`                      |

##### Compiler

|  Change | Delta |           % | Samples | Function                                                                     | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------- | ----------- |
|     new |    +6 | 0.0% → 0.4% |   0 → 6 | `GraphBuilder::iterate_bytecodes_for_block(int)`                             | `<unknown>` |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `OopMapSort::sort()`                                                         | `<unknown>` |
| +250.0% |    +5 | 0.1% → 0.5% |   2 → 7 | `PhaseChaitin::Select()`                                                     | `<unknown>` |
|  +83.3% |    +5 | 0.4% → 0.8% |  6 → 11 | `PhaseChaitin::elide_copy(Node*, int, Block*, Node_List*, Node_List*, bool)` | `<unknown>` |
| +166.7% |    +5 | 0.2% → 0.6% |   3 → 8 | `PhaseIterGVN::add_users_to_worklist(Node*)`                                 | `<unknown>` |
| +133.3% |    +4 | 0.2% → 0.5% |   3 → 7 | `MachNode::rematerialize() const`                                            | `<unknown>` |
| +200.0% |    +4 | 0.1% → 0.4% |   2 → 6 | `PhaseCFG::partial_latency_of_defs(Node*)`                                   | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `PhaseIterGVN::subsume_node(Node*, Node*)`                                   | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `ValueStack::pin_stack_for_linear_scan()`                                    | `<unknown>` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `Compile::disconnect_useless_nodes(Unique_Node_List&, Unique_Node_List&)`    | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `JVMState::clone_shallow(Compile*) const`                                    | `<unknown>` |
| +100.0% |    +3 | 0.2% → 0.4% |   3 → 6 | `LinearScan::assign_reg_num(GrowableArray<LIR_Op*>*, IntervalWalker*)`       | `<unknown>` |
| +100.0% |    +3 | 0.2% → 0.4% |   3 → 6 | `Matcher::match_tree(Node const*)`                                           | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseCCP::push_more_uses(Unique_Node_List&, Node*, Node const*) const`      | `<unknown>` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `PhaseCCP::transform(Node*)`                                                 | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseIterGVN::optimize()`                                                   | `<unknown>` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `RegMask::is_aligned_pairs() const`                                          | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `TypeInterfaces::eq(Type const*) const`                                      | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `BoolNode::hash() const`                                                     | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `CallNode::bottom_type() const`                                              | `<unknown>` |

##### Native

|  Change | Delta |           % | Samples | Function                                                                                                                                                                             | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
|  +58.8% |   +10 | 1.2% → 2.0% | 17 → 27 | `SymbolTable::do_lookup(char const*, int, unsigned long)`                                                                                                                            | `<unknown>` |
|  +87.5% |    +7 | 0.6% → 1.1% |  8 → 15 | `__psynch_cvwait`                                                                                                                                                                    | `<unknown>` |
|  +45.5% |    +5 | 0.8% → 1.2% | 11 → 16 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>(DIR_Chunk* const&)`          | `<unknown>` |
|  +27.8% |    +5 | 1.3% → 1.7% | 18 → 23 | `InstanceKlass::find_method_index(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)`                | `<unknown>` |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `SignatureStream::next()`                                                                                                                                                            | `<unknown>` |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `updateBytesCRC32`                                                                                                                                                                   | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `InstanceKlass::find_local_field(Symbol*, Symbol*, fieldDescriptor*) const`                                                                                                          | `<unknown>` |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `_platform_memchr`                                                                                                                                                                   | `<unknown>` |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `semaphore_wait_trap`                                                                                                                                                                | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `Arena::Arealloc(void*, unsigned long, unsigned long, AllocFailStrategy::AllocFailEnum)`                                                                                             | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `ClassVerifier::generate_code_data(methodHandle const&, unsigned int, JavaThread*)`                                                                                                  | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `ClassVerifier::verify_invoke_instructions(RawBytecodeStream*, unsigned int, StackMapFrame*, bool, bool*, VerificationType, constantPoolHandle const&, StackMapTable*, JavaThread*)` | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `GlobalValueNumbering::GlobalValueNumbering(IR*)`                                                                                                                                    | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `GrowableArrayArenaAllocator::allocate(int, int, Arena*)`                                                                                                                            | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `GrowableArrayWithAllocator<long, GrowableArray<long>>::expand_to(int)`                                                                                                              | `<unknown>` |
| +100.0% |    +2 | 0.1% → 0.3% |   2 → 4 | `NullCheckEliminator::iterate_one(BlockBegin*)`                                                                                                                                      | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `State::DFA(int, Node const*)`                                                                                                                                                       | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `State::MachOperGenerator(int)`                                                                                                                                                      | `<unknown>` |
|  +50.0% |    +2 | 0.3% → 0.4% |   4 → 6 | `UTF8::is_legal_utf8(unsigned char const*, int, bool)`                                                                                                                               | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `nmethod::finalize_relocations()`                                                                                                                                                    | `<unknown>` |

##### Ours

| Change | Delta |           % | Samples | Function                                                                                                                                                                                  | Location                                                                                                          |
| -----: | ----: | ----------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 0.1% |   0 → 2 | `fullyExpandedTypeWithSource(ConeClassLikeType, FirTypeRef, FirSession)`                                                                                                                  | `org.jetbrains.kotlin.fir.analysis.checkers.FirUpperBoundViolatedHelpersKt`                                       |
|    new |    +2 | 0.0% → 0.1% |   0 → 2 | `resolveVariableAccessAndSelectCandidateImpl(FirQualifiedAccessExpression, boolean, ResolutionMode, boolean, FirElement, Function1)`                                                      | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                                                          |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>()`                                                                                                                                                                                | `org.jetbrains.kotlin.ir.types.AbstractIrTypeSubstitutor`                                                         |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(Candidate, ConeKotlinType, ConstraintSystemCompletionContext, TrivialConstraintTypeInferenceOracle)`                                                                              | `org.jetbrains.kotlin.fir.resolve.inference.CalculatorForNestedCall`                                              |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(CodedInputStream, ExtensionRegistryLite)`                                                                                                                                         | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`                                                |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(CommonBackendContext, HeaderInfoBuilder)`                                                                                                                                         | `org.jetbrains.kotlin.backend.common.lower.loops.handlers.ReversedHandler`                                        |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(ControlFlowGraph)`                                                                                                                                                                | `org.jetbrains.kotlin.fir.resolve.dfa.FirControlFlowGraphReferenceImpl`                                           |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(JvmTypeFactory)`                                                                                                                                                                  | `org.jetbrains.kotlin.load.kotlin.JvmDescriptorTypeWriter`                                                        |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(KtSourceElement, FirModuleData, FirDeclarationOrigin, FirTypeRef, FirPropertySymbol, FirDeclarationStatus, FirPropertyAccessorSymbol, FirResolvePhase, FirDeclarationAttributes)` | `org.jetbrains.kotlin.fir.declarations.impl.FirDefaultPropertyGetter`                                             |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(Object)`                                                                                                                                                                          | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitValue$originalExpression$2`                                       |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(Ref$BooleanRef, FirMissingDependencyClassProxy, CheckerContext, Set, Ref$ObjectRef)`                                                                                              | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirMissingDependencyClassProxy$$Lambda.0x0000007001709c88` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(ResolutionContext, ConstraintStorage)`                                                                                                                                            | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateFactory`                                               |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(int, int, int, SourcePosition, FileMapping)`                                                                                                                                      | `org.jetbrains.kotlin.codegen.inline.RangeMapping`                                                                |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `acceptChildren(FirVisitor, Object)`                                                                                                                                                      | `org.jetbrains.kotlin.fir.declarations.impl.FirReceiverParameterImpl`                                             |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `acceptChildren(IrVisitor, Object)`                                                                                                                                                       | `org.jetbrains.kotlin.ir.expressions.IrMemberAccessExpression`                                                    |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `addDeprecationIfPresent(DeclarationDescriptor, List)`                                                                                                                                    | `org.jetbrains.kotlin.resolve.deprecation.DeprecationResolver`                                                    |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `addSubtypeConstraint(KotlinTypeMarker, KotlinTypeMarker, boolean)`                                                                                                                       | `org.jetbrains.kotlin.resolve.calls.inference.components.TypeCheckerStateForConstraintSystem`                     |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `advance()`                                                                                                                                                                               | `org.jetbrains.kotlin.lexer._JetLexer`                                                                            |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `analyzeInstruction(AbstractInsnNode, int, Frame, Frame, Frame)`                                                                                                                          | `org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`                                                   |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `argumentsCount(KotlinTypeMarker)`                                                                                                                                                        | `org.jetbrains.kotlin.fir.types.ConeTypeContext`                                                                  |

##### Standard library

|  Change | Delta |           % | Samples | Function                                                | Location                                          |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------- | ------------------------------------------------- |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `areEqual(Object, Object)`                              | `kotlin.jvm.internal.Intrinsics`                  |
| +100.0% |    +2 | 0.1% → 0.3% |   2 → 4 | `sanitizeStackTrace(Throwable)`                         | `kotlin.jvm.internal.Intrinsics`                  |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>()`                                              | `java.util.HashMap`                               |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(Function0)`                                     | `kotlin.SafePublicationLazyImpl`                  |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(String, String, LambdaForm, MethodType)`        | `java.lang.invoke.InvokerBytecodeGenerator`       |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `<init>(int)`                                           | `java.lang.AbstractStringBuilder`                 |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `add(Object)`                                           | `java.util.HashSet`                               |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `addConstantMethodref(String, String, String, boolean)` | `jdk.internal.org.objectweb.asm.SymbolTable`      |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `addCount(long, int)`                                   | `java.util.concurrent.ConcurrentHashMap`          |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `append(char)`                                          | `java.lang.StringBuilder`                         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `asCollection(Object[], boolean)`                       | `kotlin.collections.CollectionsKt__CollectionsKt` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `boxingDescriptor(Wrapper)`                             | `java.lang.invoke.TypeConvertingMethodAdapter`    |
|  +25.0% |    +1 | 0.3% → 0.4% |   4 → 5 | `checkNotNullParameter(Object, String)`                 | `kotlin.jvm.internal.Intrinsics`                  |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `clear()`                                               | `java.util.HashMap`                               |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `clone()`                                               | `java.lang.Object`                                |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `computeIfAbsent(Object, Function)`                     | `java.util.HashMap`                               |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `defineClass(String, Resource)`                         | `java.net.URLClassLoader`                         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `emptyList()`                                           | `kotlin.collections.CollectionsKt__CollectionsKt` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `entrySet()`                                            | `java.util.LinkedHashMap`                         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `equals(Object)`                                        | `java.lang.String`                                |

##### Garbage collector

| Change | Delta |           % | Samples | Function                                                                                                                                          | Location    |
| -----: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1CodeRootSet::add(nmethod*)`                                                                                                                    | `<unknown>` |
|    new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1ConcurrentMark::mark_in_bitmap(unsigned int, oopDesc*)`                                                                                        | `<unknown>` |
| +40.0% |    +2 | 0.4% → 0.5% |   5 → 7 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)`                 | `<unknown>` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1BlockOffsetTablePart::update_for_block_work(HeapWordImpl**, HeapWordImpl**)`                                                                   | `<unknown>` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1BuildCandidateRegionsTask::G1BuildCandidateRegionsClosure::do_heap_region(HeapRegion*)`                                                        | `<unknown>` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CMBitMap::iterate(G1CMBitMapClosure*, MemRegion)`                                                                                              | `<unknown>` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CardSet::add_to_array(void*, unsigned int)`                                                                                                    | `<unknown>` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CardSetHashTable::get_or_add(unsigned int, bool*)`                                                                                             | `<unknown>` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1MMUTracker::when_sec(double, double)`                                                                                                          | `<unknown>` |
|    new |    +1 | 0.0% → 0.1% |   0 → 1 | `void InstanceRefKlass::oop_oop_iterate<narrowOop, G1CMOopClosure>(oopDesc*, G1CMOopClosure*)`                                                    | `<unknown>` |
| +20.0% |    +1 |        0.4% |   5 → 6 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### JIT

|  Change | Delta |           % | Samples | Function      | Location    |
| ------: | ----: | ----------: | ------: | ------------- | ----------- |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `itable stub` | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                                                                                                        | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -70.0% |    -7 | 0.7% → 0.2% |  10 → 3 | `PhaseIdealLoop::build_loop_late(VectorSet&, Node_List&, Node_Stack&)`                                                                                          | `<unknown>` |
|  -66.7% |    -6 | 0.7% → 0.2% |   9 → 3 | `ClassVerifier::verify_method(methodHandle const&, JavaThread*)`                                                                                                | `<unknown>` |
|  -75.0% |    -6 | 0.6% → 0.1% |   8 → 2 | `Unique_Node_List::remove(Node*)`                                                                                                                               | `<unknown>` |
|  -83.3% |    -5 | 0.4% → 0.1% |   6 → 1 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                                                                                                   | `<unknown>` |
|  -62.5% |    -5 | 0.6% → 0.2% |   8 → 3 | `PhaseChaitin::post_allocate_copy_removal()`                                                                                                                    | `<unknown>` |
|  -35.7% |    -5 | 1.0% → 0.7% |  14 → 9 | `_platform_memset`                                                                                                                                              | `<unknown>` |
|  -44.4% |    -4 | 0.7% → 0.4% |   9 → 5 | `PhaseIdealLoop::Dominators()`                                                                                                                                  | `<unknown>` |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `PhaseIdealLoop::is_dominator(Node*, Node*)`                                                                                                                    | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `_platform_bzero`                                                                                                                                               | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `_platform_memmove`                                                                                                                                             | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `compare_immediate_pair(void const*, void const*)`                                                                                                              | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `CProjNode::is_block_proj() const`                                                                                                                              | `<unknown>` |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `DebugInformationRecorder::describe_scope(int, methodHandle const&, ciMethod*, int, bool, bool, bool, bool, bool, bool, DebugToken*, DebugToken*, DebugToken*)` | `<unknown>` |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `I2C/C2I adapters(0xbb)`                                                                                                                                        | `<unknown>` |
|  -37.5% |    -3 | 0.6% → 0.4% |   8 → 5 | `LinearScan::build_intervals()`                                                                                                                                 | `<unknown>` |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `Node::pinned() const`                                                                                                                                          | `<unknown>` |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `PhaseAggressiveCoalesce::insert_copies(Matcher&)`                                                                                                              | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseCFG::schedule_pinned_nodes(VectorSet&)`                                                                                                                   | `<unknown>` |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `PhaseIFG::effective_degree(unsigned int) const`                                                                                                                | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseIdealLoop::has_local_phi_input(Node*)`                                                                                                                    | `<unknown>` |

##### Compiler

|  Change | Delta |           % | Samples | Function                                                                                                                                                        | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -70.0% |    -7 | 0.7% → 0.2% |  10 → 3 | `PhaseIdealLoop::build_loop_late(VectorSet&, Node_List&, Node_Stack&)`                                                                                          | `<unknown>` |
|  -75.0% |    -6 | 0.6% → 0.1% |   8 → 2 | `Unique_Node_List::remove(Node*)`                                                                                                                               | `<unknown>` |
|  -62.5% |    -5 | 0.6% → 0.2% |   8 → 3 | `PhaseChaitin::post_allocate_copy_removal()`                                                                                                                    | `<unknown>` |
|  -44.4% |    -4 | 0.7% → 0.4% |   9 → 5 | `PhaseIdealLoop::Dominators()`                                                                                                                                  | `<unknown>` |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `PhaseIdealLoop::is_dominator(Node*, Node*)`                                                                                                                    | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `CProjNode::is_block_proj() const`                                                                                                                              | `<unknown>` |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `DebugInformationRecorder::describe_scope(int, methodHandle const&, ciMethod*, int, bool, bool, bool, bool, bool, bool, DebugToken*, DebugToken*, DebugToken*)` | `<unknown>` |
|  -37.5% |    -3 | 0.6% → 0.4% |   8 → 5 | `LinearScan::build_intervals()`                                                                                                                                 | `<unknown>` |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `Node::pinned() const`                                                                                                                                          | `<unknown>` |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `PhaseAggressiveCoalesce::insert_copies(Matcher&)`                                                                                                              | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseCFG::schedule_pinned_nodes(VectorSet&)`                                                                                                                   | `<unknown>` |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `PhaseIFG::effective_degree(unsigned int) const`                                                                                                                | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseIdealLoop::has_local_phi_input(Node*)`                                                                                                                    | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseIdealLoop::try_move_store_after_loop(Node*)`                                                                                                              | `<unknown>` |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseOutput::fill_buffer(CodeBuffer*, unsigned int*)`                                                                                                          | `<unknown>` |
|  -33.3% |    -3 | 0.7% → 0.4% |   9 → 6 | `ciObjectFactory::get_metadata(Metadata*)`                                                                                                                      | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `Compile::final_graph_reshaping_walk(Node_Stack&, Node*, Final_Reshape_Counts&, Unique_Node_List&)`                                                             | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `ConnectionGraph::add_node_to_connection_graph(Node*, Unique_Node_List*)`                                                                                       | `<unknown>` |
|  -50.0% |    -2 | 0.3% → 0.1% |   4 → 2 | `ConnectionGraph::compute_escape()`                                                                                                                             | `<unknown>` |
|  -50.0% |    -2 | 0.3% → 0.1% |   4 → 2 | `DebugInformationRecorder::serialize_scope_values(GrowableArray<ScopeValue*>*)`                                                                                 | `<unknown>` |

##### Native

|  Change | Delta |           % | Samples | Function                                                                                 | Location    |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------- | ----------- |
|  -66.7% |    -6 | 0.7% → 0.2% |   9 → 3 | `ClassVerifier::verify_method(methodHandle const&, JavaThread*)`                         | `<unknown>` |
|  -35.7% |    -5 | 1.0% → 0.7% |  14 → 9 | `_platform_memset`                                                                       | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `_platform_bzero`                                                                        | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `_platform_memmove`                                                                      | `<unknown>` |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `compare_immediate_pair(void const*, void const*)`                                       | `<unknown>` |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `SymbolTable::lookup_shared(char const*, int, unsigned int)`                             | `<unknown>` |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `inflate`                                                                                | `<unknown>` |
|   -5.6% |    -3 | 4.0% → 3.8% | 54 → 51 | `inflate_fast`                                                                           | `<unknown>` |
|  -11.5% |    -3 | 1.9% → 1.7% | 26 → 23 | `tlv_get_addr`                                                                           | `<unknown>` |
|  -28.6% |    -2 | 0.5% → 0.4% |   7 → 5 | `Arena::contains(void const*) const`                                                     | `<unknown>` |
|  -50.0% |    -2 | 0.3% → 0.1% |   4 → 2 | `CodeCache::make_marked_nmethods_deoptimized()`                                          | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `ConstantPool::name_ref_index_at(int)`                                                   | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `Dict::doubhash()`                                                                       | `<unknown>` |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `ImmutableOopMap::update_register_map(frame const*, RegisterMap*) const`                 | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `InlineTree::try_to_inline(ciMethod*, ciMethod*, int, JVMState*, ciCallProfile&, bool&)` | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `MemAllocator::Allocation::notify_allocation(JavaThread*)`                               | `<unknown>` |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `PhiResolver::create_node(LIR_Opr, bool)`                                                | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `_isort`                                                                                 | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `_platform_memcmp`                                                                       | `<unknown>` |
|  -25.0% |    -2 | 0.6% → 0.4% |   8 → 6 | `fwd_copy_again`                                                                         | `<unknown>` |

##### Ours

|  Change | Delta |           % | Samples | Function                                                                        | Location                                                                                                     |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `requiresEmptyStackOnEntry(MethodNode)`                                         | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion`                                         |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `substitutionSupertypePolicy(RigidTypeMarker)`                                  | `org.jetbrains.kotlin.fir.types.ConeTypeContext`                                                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>()`                                                                      | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager$enqueueResolverTask$continuation$1`        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>()`                                                                      | `org.jetbrains.kotlin.types.SimpleType`                                                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(AbstractFir2IrLazyDeclaration)`                                         | `org.jetbrains.kotlin.fir.lazy.AbstractFir2IrLazyDeclaration$$Lambda.0x000000e001795668`                     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(AbstractKotlinParsing, TokenSet, TokenSet)`                             | `org.jetbrains.kotlin.parsing.AbstractKotlinParsing$AtSet`                                                   |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(Candidate, Continuation, boolean)`                                      | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CheckerSinkImpl`                                           |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(ConeClassLikeLookupTag, ConeTypeProjection[], boolean, ConeAttributes)` | `org.jetbrains.kotlin.fir.types.impl.ConeClassLikeTypeImpl`                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(ConeKotlinType, DeferredReturnTypeOfSubstitution)`                      | `org.jetbrains.kotlin.fir.scopes.impl.FirClassSubstitutionScope$ReturnTypeData`                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(FirProperty, FirMemberDeclaration, FirSession, boolean)`                | `org.jetbrains.kotlin.fir.resolve.transformers.PublishedApiEffectiveVisibilityKt$$Lambda.0x000000e0015f0430` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(Iterable, List, FirFile, FirDeclaration, FirRegularClassSymbol)`        | `org.jetbrains.kotlin.fir.resolve.TypeResolutionConfiguration`                                               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(KotlinJvmBinaryClass, byte[])`                                          | `org.jetbrains.kotlin.load.kotlin.KotlinClassFinder$Result$KotlinClass`                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(LinkedHashSet, ConstraintSystemCompletionContext)`                      | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter$$Lambda.0x000000e001699138`            |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(Name, FirTowerDataContext)`                                             | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerDataElementsForName`                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(String)`                                                                | `org.jetbrains.kotlin.name.FqName`                                                                           |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(String, MethodNode, Interpreter)`                                       | `org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer`                                        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(String, String)`                                                        | `org.jetbrains.org.objectweb.asm.commons.Method`                                                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(byte[], int, boolean)`                                                  | `org.jetbrains.org.objectweb.asm.ClassReader`                                                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `accept(FirVisitor, Object)`                                                    | `org.jetbrains.kotlin.fir.types.FirResolvedTypeRef`                                                          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `accept(IrVisitor, Object)`                                                     | `org.jetbrains.kotlin.ir.expressions.IrElseBranch`                                                           |

##### Standard library

|  Change | Delta |           % | Samples | Function                                        | Location                                                                                                |
| ------: | ----: | ----------: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `allocateInstance(Object)`                      | `java.lang.invoke.DirectMethodHandle`                                                                   |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `next()`                                        | `java.util.ArrayList$Itr`                                                                               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>()`                                      | `java.lang.Object`                                                                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>()`                                      | `java.util.AbstractList`                                                                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(AbstractStringBuilder, Void)`           | `java.lang.String`                                                                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(MessageDigestSpi, String, Provider)`    | `java.security.MessageDigest$Delegate`                                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(PersistentOrderedMap)`                  | `kotlinx.collections.immutable.implementations.persistentOrderedMap.PersistentOrderedMapValuesIterator` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(WeakHashMap)`                           | `java.util.WeakHashMap$KeyIterator`                                                                     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(int)`                                   | `java.util.IdentityHashMap`                                                                             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>(int, Object, Object, HashMap$Node)`     | `java.util.HashMap$Node`                                                                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `add(Object)`                                   | `java.util.LinkedList`                                                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `addInitializedType(int)`                       | `jdk.internal.org.objectweb.asm.Frame`                                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `advance()`                                     | `java.util.concurrent.ConcurrentHashMap$Traverser`                                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `assert(boolean)`                               | `kotlinx.collections.immutable.internal.CommonFunctionsKt`                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `binarySearch0(int[], int, int, int)`           | `java.util.Arrays`                                                                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `bindArgumentL(BoundMethodHandle, int, Object)` | `java.lang.invoke.LambdaFormEditor`                                                                     |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `getNode(Object)`                               | `java.util.HashMap`                                                                                     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getZipEntry(String, int)`                      | `java.util.zip.ZipFile`                                                                                 |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `hasNext()`                                     | `java.util.Collections$1`                                                                               |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `hashCode()`                                    | `java.lang.Integer`                                                                                     |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                                                                                   | Location    |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -83.3% |    -5 | 0.4% → 0.1% |   6 → 1 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                                                                                                              | `<unknown>` |
|  -50.0% |    -2 | 0.3% → 0.1% |   4 → 2 | `G1CardSet::add_card(unsigned int, unsigned int, bool)`                                                                                                                    | `<unknown>` |
|  -25.0% |    -2 | 0.6% → 0.4% |   8 → 6 | `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)`                                                                                    | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>(narrowOop*)`                                                                                                       | `<unknown>` |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*, MemRegion)`                | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)`                          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1CMTask::drain_local_queue(bool)`                                                                                                                                        | `<unknown>` |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `G1CMTask::make_reference_grey(oopDesc*)`                                                                                                                                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1CardSet::add_to_container(void* volatile*, void*, unsigned int, unsigned int, bool)`                                                                                    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1ParScanThreadState::copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)`                                                                                       | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)`                                      | `<unknown>` |
|  -33.3% |    -1 | 0.2% → 0.1% |   3 → 2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)`                                                                      | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `HeapRegion::add_code_root(nmethod*)`                                                                                                                                      | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `g1_post_barrier_slow`                                                                                                                                                     | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)`                                                                                                           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void G1ScanCardClosure::do_oop_work<narrowOop>(narrowOop*)`                                                                                                               | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `void InstanceMirrorKlass::oop_oop_iterate<narrowOop, G1CMOopClosure>(oopDesc*, G1CMOopClosure*)`                                                                          | `<unknown>` |
|  -16.7% |    -1 |        0.4% |   6 → 5 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>(G1ScanEvacuatedObjClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### JIT

|  Change | Delta |           % | Samples | Function                 | Location    |
| ------: | ----: | ----------: | ------: | ------------------------ | ----------- |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `I2C/C2I adapters(0xbb)` | `<unknown>` |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `I2C/C2I adapters`       | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `vtable stub`            | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `I2C/C2I adapters(0x)`   | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `SymbolTable::do_lookup(char const*, int, unsigned long)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                  | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
|  +81.8% |    +9 | 64.7% → 74.1% | 11 → 20 | `SymbolTable::lookup_only(char const*, int, unsigned int&)`                                             | `<unknown>` |
| +150.0% |    +3 | 11.8% → 18.5% |   2 → 5 | `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)` | `<unknown>` |
|  -75.0% |    -3 |  23.5% → 3.7% |   4 → 1 | `SymbolTable::new_symbol(char const*, int)`                                                             | `<unknown>` |
|     new |    +1 |   0.0% → 3.7% |   0 → 1 | `SymbolTable::new_symbol(Symbol const*, int, int)`                                                      | `<unknown>` |

##### `__psynch_cvwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                      | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| +87.5% |    +7 | 100.0% |  8 → 15 | `PlatformMonitor::wait(unsigned long long)` | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block(int)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                   | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `GraphBuilder::iterate_all_blocks(bool)` | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>(DIR_Chunk* const&)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                          | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +100.0% |    +6 | 54.5% → 75.0% |  6 → 12 | `DebugInformationRecorder::describe_scope(int, methodHandle const&, ciMethod*, int, bool, bool, bool, bool, bool, bool, DebugToken*, DebugToken*, DebugToken*)` | `<unknown>` |
|  -20.0% |    -1 | 45.5% → 25.0% |   5 → 4 | `DebugInformationRecorder::serialize_scope_values(GrowableArray<ScopeValue*>*)`                                                                                 | `<unknown>` |

##### `InstanceKlass::find_method_index(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                                | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +35.7% |    +5 | 77.8% → 82.6% | 14 → 19 | `InstanceKlass::uncached_lookup_method(Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::PrivateLookupMode) const`                                      | `<unknown>` |
|     new |    +1 |   0.0% → 4.3% |   0 → 1 | `InstanceKlass::find_local_method(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)` | `<unknown>` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `InstanceKlass::initialize_impl(JavaThread*)`                                                                                                                         | `<unknown>` |

##### `OopMapSort::sort()` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                            | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `ImmutableOopMap::ImmutableOopMap(OopMap const*)` | `<unknown>` |

##### `PhaseChaitin::Select()` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                              | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| +250.0% |    +5 | 100.0% |   2 → 7 | `PhaseChaitin::Register_Allocate()` | `<unknown>` |

##### `PhaseChaitin::elide_copy(Node*, int, Block*, Node_List*, Node_List*, bool)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                       | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------------- | ----------- |
| +83.3% |    +5 | 100.0% |  6 → 11 | `PhaseChaitin::post_allocate_copy_removal()` | `<unknown>` |

##### `PhaseIterGVN::add_users_to_worklist(Node*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                                                           | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
|     new |    +3 |  0.0% → 37.5% |   0 → 3 | `PhaseIterGVN::PhaseIterGVN(PhaseGVN*)`                                                                                                                                                          | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `Node::set_req_X(unsigned int, Node*, PhaseIterGVN*)`                                                                                                                                            | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `PhaseIdealLoop::clone_loop_handle_data_uses(Node*, Node_List&, IdealLoopTree*, IdealLoopTree*, Node_List*&, Node_List*&, Node_List*&, Node_List&, unsigned int, PhaseIdealLoop::CloneLoopMode)` | `<unknown>` |
|  +50.0% |    +1 | 66.7% → 37.5% |   2 → 3 | `PhaseIterGVN::transform_old(Node*)`                                                                                                                                                             | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `RegionNode::Ideal(PhaseGVN*, bool)`                                                                                                                                                             | `<unknown>` |

##### `MachNode::rematerialize() const` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| +150.0% |    +3 | 66.7% → 71.4% |   2 → 5 | `PhaseChaitin::Split(unsigned int, ResourceArea*)` | `<unknown>` |
|     new |    +2 |  0.0% → 28.6% |   0 → 2 | `PhaseChaitin::build_ifg_physical(ResourceArea*)`  | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate()`                | `<unknown>` |

##### `PhaseCFG::partial_latency_of_defs(Node*)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                              | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------- | ----------- |
| +500.0% |    +5 | 50.0% → 100.0% |   1 → 6 | `PhaseCFG::global_code_motion()`    | `<unknown>` |
| removed |    -1 |   50.0% → 0.0% |   1 → 0 | `PhaseCFG::do_global_code_motion()` | `<unknown>` |

##### `PhaseIterGVN::subsume_node(Node*, Node*)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                            | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------- | ----------- |
| +300.0% |    +3 | 100.0% → 80.0% |   1 → 4 | `PhaseIterGVN::transform_old(Node*)`              | `<unknown>` |
|     new |    +1 |   0.0% → 20.0% |   0 → 1 | `PhaseIdealLoop::split_if_with_blocks_pre(Node*)` | `<unknown>` |

##### `SignatureStream::next()` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                                      | Location    |
| -----: | ----: | -----------: | ------: | --------------------------------------------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 75.0% |   0 → 3 | `SignatureStream::SignatureStream(Symbol const*, bool)`                     | `<unknown>` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `StackMapFrame::set_locals_from_arg(methodHandle const&, VerificationType)` | `<unknown>` |

##### `ValueStack::pin_stack_for_linear_scan()` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `IR::compute_use_counts()` | `<unknown>` |

##### `areEqual(Object, Object)` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |            % | Samples | Caller                                                                               | Location                                                                         |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `convertType(LighterASTNode)`                                                        | `org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirDeclarationBuilder` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `getValue(Object, Object)`                                                           | `org.jetbrains.kotlin.fir.caches.FirThreadUnsafeCache`                           |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `hiddenStatusOfCall(FirCallableSymbol, boolean, boolean)`                            | `org.jetbrains.kotlin.fir.declarations.DeprecationUtilsKt`                       |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `withNullability(ConeKotlinType, boolean, ConeTypeContext, ConeAttributes, boolean)` | `org.jetbrains.kotlin.fir.types.TypeUtilsKt`                                     |

##### `updateBytesCRC32` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                               | Location              |
| ------: | ----: | -----: | ------: | ------------------------------------ | --------------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `updateBytes(int, byte[], int, int)` | `java.util.zip.CRC32` |

##### `Compile::disconnect_useless_nodes(Unique_Node_List&, Unique_Node_List&)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                                                     | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| +200.0% |    +2 | 100.0% → 75.0% |   1 → 3 | `PhaseRemoveUseless::PhaseRemoveUseless(PhaseGVN*, Unique_Node_List&, Phase::PhaseNumber)` | `<unknown>` |
|     new |    +1 |   0.0% → 25.0% |   0 → 1 | `PhaseCCP::transform(Node*)`                                                               | `<unknown>` |

##### `InstanceKlass::find_local_field(Symbol*, Symbol*, fieldDescriptor*) const` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `InstanceKlass::find_field(Symbol*, Symbol*, fieldDescriptor*) const` | `<unknown>` |

##### `JVMState::clone_shallow(Compile*) const` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                              | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `Parse::do_one_block()`                                             | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `CallJavaNode::copy_call_debug_info(PhaseIterGVN*, SafePointNode*)` | `<unknown>` |

##### `LinearScan::assign_reg_num(GrowableArray<LIR_Op*>*, IntervalWalker*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                         | Location    |
| ------: | ----: | -----: | ------: | ------------------------------ | ----------- |
| +100.0% |    +3 | 100.0% |   3 → 6 | `LinearScan::do_linear_scan()` | `<unknown>` |

##### `Matcher::match_tree(Node const*)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------- | ----------- |
| +200.0% |    +4 | 66.7% → 100.0% |   2 → 6 | `Matcher::xform(Node*, int)`          | `<unknown>` |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `Matcher::match_sfpt(SafePointNode*)` | `<unknown>` |

##### `PhaseCCP::push_more_uses(Unique_Node_List&, Node*, Node const*) const` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                   | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------ | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `PhaseCCP::push_child_nodes_to_worklist(Unique_Node_List&, Node*) const` | `<unknown>` |

##### `PhaseCCP::transform(Node*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------- | ----------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `PhaseCCP::do_transform()` | `<unknown>` |

##### `PhaseIterGVN::optimize()` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                  | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `Compile::Optimize()`                                   | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `PhaseMacroExpand::expand_macro_nodes()`                | `<unknown>` |

##### `RegMask::is_aligned_pairs() const` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                       | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `PhaseChaitin::get_spillcopy_wide(MachSpillCopyNode::SpillType, Node*, Node*, unsigned int)` | `<unknown>` |

##### `TypeInterfaces::eq(Type const*) const` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `TypeInstPtr::eq(Type const*) const`  | `<unknown>` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `Type::cmp(Type const*, Type const*)` | `<unknown>` |

##### `BoolNode::hash() const` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                              | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `NodeHash::hash_find_insert(Node*)` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `PhaseIterGVN::optimize()`          | `<unknown>` |

##### `CallNode::bottom_type() const` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                                   | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------ | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `PhaseCCP::analyze()`                                                    | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `PhaseCCP::push_child_nodes_to_worklist(Unique_Node_List&, Node*) const` | `<unknown>` |

##### `_platform_memchr` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                               | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|     new |    +3 |  0.0% → 75.0% |   0 → 3 | `SignatureStream::SignatureStream(Symbol const*, bool)`                                                                                              | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ClassFileParser::parse_localvariable_table(ClassFileStream const*, unsigned int, unsigned short, unsigned int, unsigned short*, bool, JavaThread*)` | `<unknown>` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `void SignatureIterator::do_parameters_on<ArgumentSizeComputer>(ArgumentSizeComputer*)`                                                              | `<unknown>` |

##### `semaphore_wait_trap` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `WorkerThread::run()` | `<unknown>` |

##### `Arena::Arealloc(void*, unsigned long, unsigned long, AllocFailStrategy::AllocFailEnum)` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `GraphKit::add_safepoint_edges(SafePointNode*, bool)` | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `VectorSet::grow(unsigned int)`                       | `<unknown>` |

##### `ClassVerifier::generate_code_data(methodHandle const&, unsigned int, JavaThread*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                           | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ClassVerifier::verify_method(methodHandle const&, JavaThread*)` | `<unknown>` |

##### `ClassVerifier::verify_invoke_instructions(RawBytecodeStream*, unsigned int, StackMapFrame*, bool, bool*, VerificationType, constantPoolHandle const&, StackMapTable*, JavaThread*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                           | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ClassVerifier::verify_method(methodHandle const&, JavaThread*)` | `<unknown>` |

##### `GlobalValueNumbering::GlobalValueNumbering(IR*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Compilation::build_hir()` | `<unknown>` |

##### `GrowableArrayArenaAllocator::allocate(int, int, Arena*)` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                                                | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `ConnectionGraph::add_local_var(Node*, PointsToNode::EscapeState)`                    | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `InlineTree::InlineTree(Compile*, InlineTree const*, ciMethod*, JVMState*, int, int)` | `<unknown>` |

##### `GrowableArrayWithAllocator<long, GrowableArray<long>>::expand_to(int)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                 | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `PhaseIdealLoop::build_and_optimize()` | `<unknown>` |

##### `NullCheckEliminator::iterate_one(BlockBegin*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                               | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `Optimizer::eliminate_null_checks()` | `<unknown>` |

##### `State::DFA(int, Node const*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                    | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `Matcher::Label_Root(Node const*, State*, Node*, Node*&)` | `<unknown>` |

##### `State::MachOperGenerator(int)` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                           | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `Matcher::ReduceInst(State*, int, Node*&)`                       | `<unknown>` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `Matcher::ReduceInst_Chain_Rule(State*, int, Node*&, MachNode*)` | `<unknown>` |

##### `UTF8::is_legal_utf8(unsigned char const*, int, bool)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                  | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
| +50.0% |    +2 | 100.0% |   4 → 6 | `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)` | `<unknown>` |

##### `nmethod::finalize_relocations()` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                                                                                                                                                                                            | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `nmethod::nmethod(Method*, CompilerType, int, int, int, CodeOffsets*, int, DebugInformationRecorder*, Dependencies*, CodeBuffer*, int, OopMapSet*, ExceptionHandlerTable*, ImplicitExceptionTable*, AbstractCompiler*, CompLevel, char*, int, JVMCINMethodData*)` | `<unknown>` |

##### `fullyExpandedTypeWithSource(ConeClassLikeType, FirTypeRef, FirSession)` (`org.jetbrains.kotlin.fir.analysis.checkers.FirUpperBoundViolatedHelpersKt`)

| Change | Delta |             % | Samples | Caller                                                                                                                                   | Location                                                                    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `checkUpperBoundViolated(CheckerContext, DiagnosticReporter, FirTypeRef, ConeClassLikeType, boolean, KtSourceElement, boolean, boolean)` | `org.jetbrains.kotlin.fir.analysis.checkers.FirUpperBoundViolatedHelpersKt` |

##### `resolveVariableAccessAndSelectCandidateImpl(FirQualifiedAccessExpression, boolean, ResolutionMode, boolean, FirElement, Function1)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |             % | Samples | Caller                                                                                                                | Location                                                 |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `resolveVariableAccessAndSelectCandidate(FirQualifiedAccessExpression, boolean, boolean, FirElement, ResolutionMode)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `<init>()` (`org.jetbrains.kotlin.ir.types.AbstractIrTypeSubstitutor`)

| Change | Delta |             % | Samples | Caller     | Location                                              |
| -----: | ----: | ------------: | ------: | ---------- | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>()` | `org.jetbrains.kotlin.ir.types.BaseIrTypeSubstitutor` |

##### `<init>(Candidate, ConeKotlinType, ConstraintSystemCompletionContext, TrivialConstraintTypeInferenceOracle)` (`org.jetbrains.kotlin.fir.resolve.inference.CalculatorForNestedCall`)

| Change | Delta |             % | Samples | Caller                                                                                  | Location                                                                |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `computeCompletionMode(Candidate, InferenceComponents, ResolutionMode, ConeKotlinType)` | `org.jetbrains.kotlin.fir.resolve.inference.CompletionModeCalculatorKt` |

##### `<init>(CodedInputStream, ExtensionRegistryLite)` (`org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`)

| Change | Delta |             % | Samples | Caller                                                        | Location                                                           |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(CodedInputStream, ExtensionRegistryLite, ProtoBuf$1)` | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value` |

##### `<init>(CommonBackendContext, HeaderInfoBuilder)` (`org.jetbrains.kotlin.backend.common.lower.loops.handlers.ReversedHandler`)

| Change | Delta |             % | Samples | Caller                                    | Location                                                           |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | ------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(CommonBackendContext, Function0)` | `org.jetbrains.kotlin.backend.common.lower.RangeHeaderInfoBuilder` |

##### `<init>(ControlFlowGraph)` (`org.jetbrains.kotlin.fir.resolve.dfa.FirControlFlowGraphReferenceImpl`)

| Change | Delta |             % | Samples | Caller                      | Location                                                   |
| -----: | ----: | ------------: | ------: | --------------------------- | ---------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `exitFunction(FirFunction)` | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer` |

##### `<init>(JvmTypeFactory)` (`org.jetbrains.kotlin.load.kotlin.JvmDescriptorTypeWriter`)

| Change | Delta |             % | Samples | Caller     | Location                                                    |
| -----: | ----: | ------------: | ------: | ---------- | ----------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>()` | `org.jetbrains.kotlin.codegen.signature.JvmSignatureWriter` |

##### `<init>(KtSourceElement, FirModuleData, FirDeclarationOrigin, FirTypeRef, FirPropertySymbol, FirDeclarationStatus, FirPropertyAccessorSymbol, FirResolvePhase, FirDeclarationAttributes)` (`org.jetbrains.kotlin.fir.declarations.impl.FirDefaultPropertyGetter`)

| Change | Delta |             % | Samples | Caller                                                                                                                                                                                                                   | Location                                                              |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(KtSourceElement, FirModuleData, FirDeclarationOrigin, FirTypeRef, FirPropertySymbol, FirDeclarationStatus, FirPropertyAccessorSymbol, FirResolvePhase, FirDeclarationAttributes, int, DefaultConstructorMarker)` | `org.jetbrains.kotlin.fir.declarations.impl.FirDefaultPropertyGetter` |

##### `<init>(Object)` (`org.jetbrains.kotlin.fir.resolve.calls.ImplicitValue$originalExpression$2`)

| Change | Delta |             % | Samples | Caller                                            | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------------------------------------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(ConeKotlinType, ConeKotlinType, boolean)` | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitValue` |

##### `<init>(Ref$BooleanRef, FirMissingDependencyClassProxy, CheckerContext, Set, Ref$ObjectRef)` (`org.jetbrains.kotlin.fir.analysis.checkers.expression.FirMissingDependencyClassProxy$$Lambda.0x0000007001709c88`)

| Change | Delta |             % | Samples | Caller                                                             | Location                                             |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------ | ---------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` | `java.lang.invoke.LambdaForm$DMH.0x0000007001550000` |

##### `<init>(ResolutionContext, ConstraintStorage)` (`org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateFactory`)

| Change | Delta |             % | Samples | Caller                                | Location                                                            |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(ResolutionContext, CallInfo)` | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateFactory` |

##### `<init>(int, int, int, SourcePosition, FileMapping)` (`org.jetbrains.kotlin.codegen.inline.RangeMapping`)

| Change | Delta |             % | Samples | Caller                                          | Location                                          |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `mapNewInterval(int, int, int, SourcePosition)` | `org.jetbrains.kotlin.codegen.inline.FileMapping` |

##### `acceptChildren(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.declarations.impl.FirReceiverParameterImpl`)

| Change | Delta |             % | Samples | Caller                            | Location                                                                          |
| -----: | ----: | ------------: | ------: | --------------------------------- | --------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `visitNestedElements(FirElement)` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |

##### `acceptChildren(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrMemberAccessExpression`)

| Change | Delta |             % | Samples | Caller                                         | Location                                        |
| -----: | ----: | ------------: | ------: | ---------------------------------------------- | ----------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `acceptChildrenVoid(IrElement, IrVisitorVoid)` | `org.jetbrains.kotlin.ir.visitors.IrVisitorsKt` |

##### `addDeprecationIfPresent(DeclarationDescriptor, List)` (`org.jetbrains.kotlin.resolve.deprecation.DeprecationResolver`)

| Change | Delta |             % | Samples | Caller                                      | Location                                                       |
| -----: | ----: | ------------: | ------: | ------------------------------------------- | -------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getOwnDeprecations(DeclarationDescriptor)` | `org.jetbrains.kotlin.resolve.deprecation.DeprecationResolver` |

##### `addSubtypeConstraint(KotlinTypeMarker, KotlinTypeMarker, boolean)` (`org.jetbrains.kotlin.resolve.calls.inference.components.TypeCheckerStateForConstraintSystem`)

| Change | Delta |             % | Samples | Caller                                                                                                  | Location                                         |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `completeIsSubTypeOf(TypeCheckerState, TypeSystemContext, KotlinTypeMarker, KotlinTypeMarker, boolean)` | `org.jetbrains.kotlin.types.AbstractTypeChecker` |

##### `advance()` (`org.jetbrains.kotlin.lexer._JetLexer`)

| Change | Delta |             % | Samples | Caller          | Location                         |
| -----: | ----: | ------------: | ------: | --------------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `locateToken()` | `com.intellij.lexer.FlexAdapter` |

##### `analyzeInstruction(AbstractInsnNode, int, Frame, Frame, Frame)` (`org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`)

| Change | Delta |             % | Samples | Caller              | Location                                                        |
| -----: | ----: | ------------: | ------: | ------------------- | --------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `analyzeMainLoop()` | `org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer` |

##### `argumentsCount(KotlinTypeMarker)` (`org.jetbrains.kotlin.fir.types.ConeTypeContext`)

| Change | Delta |             % | Samples | Caller                         | Location                                             |
| -----: | ----: | ------------: | ------: | ------------------------------ | ---------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `size(TypeArgumentListMarker)` | `org.jetbrains.kotlin.types.model.TypeSystemContext` |

##### `sanitizeStackTrace(Throwable)` (`kotlin.jvm.internal.Intrinsics`)

|  Change | Delta |      % | Samples | Caller                            | Location                         |
| ------: | ----: | -----: | ------: | --------------------------------- | -------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `throwParameterIsNullNPE(String)` | `kotlin.jvm.internal.Intrinsics` |

##### `<init>()` (`java.util.HashMap`)

| Change | Delta |             % | Samples | Caller        | Location                  |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(Map)` | `java.util.LinkedHashMap` |

##### `<init>(Function0)` (`kotlin.SafePublicationLazyImpl`)

| Change | Delta |             % | Samples | Caller                                  | Location                   |
| -----: | ----: | ------------: | ------: | --------------------------------------- | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `lazy(LazyThreadSafetyMode, Function0)` | `kotlin.LazyKt__LazyJVMKt` |

##### `<init>(String, String, LambdaForm, MethodType)` (`java.lang.invoke.InvokerBytecodeGenerator`)

| Change | Delta |             % | Samples | Caller                                   | Location                                    |
| -----: | ----: | ------------: | ------: | ---------------------------------------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(String, LambdaForm, MethodType)` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `<init>(int)` (`java.lang.AbstractStringBuilder`)

| Change | Delta |             % | Samples | Caller     | Location                  |
| -----: | ----: | ------------: | ------: | ---------- | ------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>()` | `java.lang.StringBuilder` |

##### `add(Object)` (`java.util.HashSet`)

| Change | Delta |             % | Samples | Caller                               | Location                                 |
| -----: | ----: | ------------: | ------: | ------------------------------------ | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `toCollection(Object[], Collection)` | `kotlin.collections.ArraysKt___ArraysKt` |

##### `addConstantMethodref(String, String, String, boolean)` (`jdk.internal.org.objectweb.asm.SymbolTable`)

| Change | Delta |             % | Samples | Caller                                                  | Location                                      |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------- | --------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `visitMethodInsn(int, String, String, String, boolean)` | `jdk.internal.org.objectweb.asm.MethodWriter` |

##### `addCount(long, int)` (`java.util.concurrent.ConcurrentHashMap`)

| Change | Delta |             % | Samples | Caller                            | Location                                 |
| -----: | ----: | ------------: | ------: | --------------------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `putVal(Object, Object, boolean)` | `java.util.concurrent.ConcurrentHashMap` |

##### `append(char)` (`java.lang.StringBuilder`)

| Change | Delta |             % | Samples | Caller                                         | Location                                          |
| -----: | ----: | ------------: | ------: | ---------------------------------------------- | ------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `readSourceFileWithMapping(InputStreamReader)` | `org.jetbrains.kotlin.KtSourceFileLinesMappingKt` |

##### `asCollection(Object[], boolean)` (`kotlin.collections.CollectionsKt__CollectionsKt`)

| Change | Delta |             % | Samples | Caller                  | Location                                          |
| -----: | ----: | ------------: | ------: | ----------------------- | ------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `arrayListOf(Object[])` | `kotlin.collections.CollectionsKt__CollectionsKt` |

##### `boxingDescriptor(Wrapper)` (`java.lang.invoke.TypeConvertingMethodAdapter`)

| Change | Delta |             % | Samples | Caller         | Location                                       |
| -----: | ----: | ------------: | ------: | -------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `box(Wrapper)` | `java.lang.invoke.TypeConvertingMethodAdapter` |

##### `checkNotNullParameter(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|  Change | Delta |            % | Samples | Caller                                                                   | Location                                                                   |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `extractValue(AbstractArrayMapOwner)`                                    | `org.jetbrains.kotlin.util.AbstractArrayMapOwner$AbstractArrayMapAccessor` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `<init>(int, int, Object[], MutabilityOwnership)`                        | `kotlinx.collections.immutable.implementations.immutableMap.TrieNode`      |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `areEqual(IrClassifierSymbol, IrClassifierSymbol)`                       | `org.jetbrains.kotlin.ir.symbols.FqNameEqualityChecker`                    |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `areEqualTypeConstructors(TypeConstructorMarker, TypeConstructorMarker)` | `org.jetbrains.kotlin.fir.types.ConeTypeContext`                           |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `getFirProvider(FirSession)`                                             | `org.jetbrains.kotlin.fir.resolve.providers.FirProviderKt`                 |

##### `clear()` (`java.util.HashMap`)

| Change | Delta |             % | Samples | Caller    | Location                  |
| -----: | ----: | ------------: | ------: | --------- | ------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `clear()` | `java.util.LinkedHashMap` |

##### `clone()` (`java.lang.Object`)

| Change | Delta |             % | Samples | Caller     | Location                                              |
| -----: | ----: | ------------: | ------: | ---------- | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `values()` | `org.jetbrains.kotlin.ir.types.SimpleTypeNullability` |

##### `computeIfAbsent(Object, Function)` (`java.util.HashMap`)

| Change | Delta |             % | Samples | Caller                                    | Location                                                                    |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | --------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `trackDeclaration(IrDeclaration, Object)` | `org.jetbrains.kotlin.backend.common.linkage.issues.SignatureClashDetector` |

##### `defineClass(String, Resource)` (`java.net.URLClassLoader`)

| Change | Delta |             % | Samples | Caller         | Location                    |
| -----: | ----: | ------------: | ------: | -------------- | --------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `run(): Class` | `java.net.URLClassLoader$1` |

##### `emptyList()` (`kotlin.collections.CollectionsKt__CollectionsKt`)

| Change | Delta |             % | Samples | Caller                                                                                                  | Location                                                        |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(int, int, IrDeclarationOrigin, IrFactory, Name, IrTypeParameterSymbol, Variance, int, boolean)` | `org.jetbrains.kotlin.ir.declarations.impl.IrTypeParameterImpl` |

##### `entrySet()` (`java.util.LinkedHashMap`)

| Change | Delta |             % | Samples | Caller                                                         | Location                                                                                  |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `transformFunctionCall(FirFunctionCall, ExpectedArgumentType)` | `org.jetbrains.kotlin.fir.resolve.transformers.FirCallCompletionResultsWriterTransformer` |

##### `equals(Object)` (`java.lang.String`)

| Change | Delta |             % | Samples | Caller                     | Location                         |
| -----: | ----: | ------------: | ------: | -------------------------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `areEqual(Object, Object)` | `kotlin.jvm.internal.Intrinsics` |

##### `G1CodeRootSet::add(nmethod*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `nmethod::oops_do(OopClosure*, bool)` | `<unknown>` |

##### `G1ConcurrentMark::mark_in_bitmap(unsigned int, oopDesc*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                             | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ClassLoaderData::oops_do(OopClosure*, int, bool)` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                                           | Location    |
| -----: | ----: | -------------: | ------: | ---------------------------------------------------------------- | ----------- |
|    new |    +1 |   0.0% → 14.3% |   0 → 1 | `G1CMTask::drain_local_queue(bool)`                              | `<unknown>` |
| +20.0% |    +1 | 100.0% → 85.7% |   5 → 6 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` | `<unknown>` |

##### `G1BlockOffsetTablePart::update_for_block_work(HeapWordImpl**, HeapWordImpl**)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `HeapRegion::fill_range_with_dead_objects(HeapWordImpl**, HeapWordImpl**)` | `<unknown>` |

##### `G1BuildCandidateRegionsTask::G1BuildCandidateRegionsClosure::do_heap_region(HeapRegion*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `HeapRegionManager::par_iterate(HeapRegionClosure*, HeapRegionClaimer*, unsigned int) const` | `<unknown>` |

##### `G1CMBitMap::iterate(G1CMBitMapClosure*, MemRegion)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                          | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CMTask::do_marking_step(double, bool, bool)` | `<unknown>` |

##### `G1CardSet::add_to_array(void*, unsigned int)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                  | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CardSet::add_card(unsigned int, unsigned int, bool)` | `<unknown>` |

##### `G1CardSetHashTable::get_or_add(unsigned int, bool*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                  | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CardSet::add_card(unsigned int, unsigned int, bool)` | `<unknown>` |

##### `G1MMUTracker::when_sec(double, double)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                        | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1Policy::calculate_young_desired_length(unsigned long, unsigned long, unsigned long) const` | `<unknown>` |

##### `void InstanceRefKlass::oop_oop_iterate<narrowOop, G1CMOopClosure>(oopDesc*, G1CMOopClosure*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                           | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                                                                          | Location    |
| -----: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)` | `<unknown>` |

##### `itable stub` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                      | Location                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getOwnTypeParameters()`                                                                    | `org.jetbrains.kotlin.fir.deserialization.FirTypeDeserializer`   |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `hasNotNullSupertype(TypeCheckerState, RigidTypeMarker, TypeCheckerState$SupertypesPolicy)` | `org.jetbrains.kotlin.types.AbstractNullabilityChecker`          |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `lowerBoundIfFlexible(TypeSystemContext, KotlinTypeMarker)`                                 | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `unwrapStubTypeVariableConstructor(TypeSystemContext, TypeConstructorMarker)`               | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt` |

##### `PhaseIdealLoop::build_loop_late(VectorSet&, Node_List&, Node_Stack&)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                 | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------- | ----------- |
| -70.0% |    -7 | 100.0% |  10 → 3 | `PhaseIdealLoop::build_and_optimize()` | `<unknown>` |

##### `ClassVerifier::verify_method(methodHandle const&, JavaThread*)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------------------------- | ----------- |
|  -62.5% |    -5 | 88.9% → 100.0% |   8 → 3 | `ClassVerifier::verify_class(JavaThread*)`            | `<unknown>` |
| removed |    -1 |   11.1% → 0.0% |   1 → 0 | `Verifier::verify(InstanceKlass*, bool, JavaThread*)` | `<unknown>` |

##### `Unique_Node_List::remove(Node*)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                           | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------ | ----------- |
|  -71.4% |    -5 | 87.5% → 100.0% |   7 → 2 | `PhaseIterGVN::remove_globally_dead_node(Node*)` | `<unknown>` |
| removed |    -1 |   12.5% → 0.0% |   1 → 0 | `Node::remove_dead_region(PhaseGVN*, bool)`      | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                                                                                                | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 |   33.3% → 0.0% |   2 → 0 | `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)` | `<unknown>` |
|  -66.7% |    -2 | 50.0% → 100.0% |   3 → 1 | `G1ScanHRForRegionClosure::scan_memregion(unsigned int, MemRegion)`                                                                   | `<unknown>` |
| removed |    -1 |   16.7% → 0.0% |   1 → 0 | `G1ParEvacuateFollowersClosure::do_void()`                                                                                            | `<unknown>` |

##### `PhaseChaitin::post_allocate_copy_removal()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -62.5% |    -5 | 100.0% |   8 → 3 | `PhaseChaitin::Register_Allocate()` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                                  | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 14.3% → 0.0% |   2 → 0 | `ConstMethod::allocate(ClassLoaderData*, int, InlineTableSizes*, ConstMethod::MethodType, JavaThread*)` | `<unknown>` |
| removed |    -2 | 14.3% → 0.0% |   2 → 0 | `PhaseIdealLoop::build_and_optimize()`                                                                  | `<unknown>` |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `ArenaBitMap::ArenaBitMap(Arena*, unsigned long, bool)`                                                 | `<unknown>` |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `BlockBegin::try_merge(ValueStack*, bool)`                                                              | `<unknown>` |
| removed |    -1 |  7.1% → 0.0% |   1 → 0 | `BlockListBuilder::make_block_at(int, BlockBegin*)`                                                     | `<unknown>` |

##### `PhaseIdealLoop::Dominators()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                 | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------- | ----------- |
| -44.4% |    -4 | 100.0% |   9 → 5 | `PhaseIdealLoop::build_and_optimize()` | `<unknown>` |

##### `PhaseIdealLoop::is_dominator(Node*, Node*)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                                                                                                | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -75.0% |    -3 | 80.0% → 100.0% |   4 → 1 | `PhaseIdealLoop::get_late_ctrl_with_anti_dep(LoadNode*, Node*, Node*)`                                                                | `<unknown>` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `PhaseIdealLoop::loop_predication_follow_branches(Node*, IdealLoopTree*, float, PathFrequency&, Node_Stack&, VectorSet&, Node_List&)` | `<unknown>` |

##### `_platform_bzero` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                 | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------ | ----------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `PhaseIdealLoop::build_and_optimize()`                 | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `GraphBuilder::copy_state_for_exception_with_bci(int)` | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate()`                    | `<unknown>` |

##### `_platform_memmove` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                           | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------ | ----------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `Java_java_lang_ClassLoader_defineClass1`        | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `Node::add_req(Node*)`                           | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `SharedRuntime::find_callee_method(JavaThread*)` | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `outputStream::print(char const*, ...)`          | `<unknown>` |

##### `compare_immediate_pair(void const*, void const*)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                               | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------- | ----------- |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `bsearch`                                            | `<unknown>` |
| removed |    -2 | 50.0% → 0.0% |   2 → 0 | `encoding_for_logical_immediate(unsigned long long)` | `<unknown>` |

##### `CProjNode::is_block_proj() const` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                              | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `Compile::Code_Gen()`               | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseBlockLayout::find_edges()`    | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate()` | `<unknown>` |

##### `DebugInformationRecorder::describe_scope(int, methodHandle const&, ciMethod*, int, bool, bool, bool, bool, bool, bool, DebugToken*, DebugToken*, DebugToken*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------- | ----------- |
|  -60.0% |    -3 | 71.4% → 50.0% |   5 → 2 | `LIR_Assembler::record_non_safepoint_debug_info()`                                | `<unknown>` |
|     new |    +2 |  0.0% → 50.0% |   0 → 2 | `IRScopeDebugInfo::record_debug_info(DebugInformationRecorder*, int, bool, bool)` | `<unknown>` |
| removed |    -2 |  28.6% → 0.0% |   2 → 0 | `NonSafepointEmitter::emit_non_safepoint()`                                       | `<unknown>` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                                                                                                                                                                                                                                                                      | Location                                                                                                           |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `<init>(FirSession, ScopeSession, ConeSubstitutor, ReturnTypeCalculator, ConeTypeApproximator, FirDataFlowAnalyzer, IntegerLiteralAndOperatorApproximationTransformer, FirSamResolver, BodyResolveContext, FirCallCompletionResultsWriterTransformer$Mode, boolean)`                                                                        | `org.jetbrains.kotlin.fir.resolve.transformers.FirCallCompletionResultsWriterTransformer`                          |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `<init>(KtSourceElement, FirResolvePhase, FirModuleData, FirDeclarationOrigin, FirDeclarationAttributes, FirDeclarationStatus, boolean, FirTypeRef, FirReceiverParameter, DeprecationsProvider, DeserializedContainerSource, ConeSimpleKotlinType, List, List, FirBlock, FirContractDescription, Name, FirNamedFunctionSymbol, List, List)` | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`                                                  |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `addPossibleNewConstraint(TypeVariableMarker, Constraint)`                                                                                                                                                                                                                                                                                  | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `addValueParametersTo(List, FirBasedSymbol, FirRegularClassBuilder, MessageLite, AnnotationDeserializer$CallableKind, ProtoBuf$Class, FirValueParameterKind, boolean, List)`                                                                                                                                                                | `org.jetbrains.kotlin.fir.deserialization.FirMemberDeserializer`                                                   |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `calculateMethodFlags(IrFunction)`                                                                                                                                                                                                                                                                                                          | `org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen`                                                         |

##### `LinearScan::build_intervals()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                         | Location    |
| -----: | ----: | -----: | ------: | ------------------------------ | ----------- |
| -37.5% |    -3 | 100.0% |   8 → 5 | `LinearScan::do_linear_scan()` | `<unknown>` |

##### `Node::pinned() const` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                  | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------- | ----------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `PhaseIdealLoop::build_and_optimize()`                                  | `<unknown>` |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `PhaseCFG::global_code_motion()`                                        | `<unknown>` |
|     new |    +1 |  0.0% → 50.0% |   0 → 1 | `PhaseIdealLoop::build_loop_early(VectorSet&, Node_List&, Node_Stack&)` | `<unknown>` |

##### `PhaseAggressiveCoalesce::insert_copies(Matcher&)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| -42.9% |    -3 | 100.0% |   7 → 4 | `PhaseChaitin::Register_Allocate()` | `<unknown>` |

##### `PhaseCFG::schedule_pinned_nodes(VectorSet&)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseCFG::global_code_motion()` | `<unknown>` |

##### `PhaseIFG::effective_degree(unsigned int) const` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                 | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------- | ----------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `PhaseIFG::Compute_Effective_Degree()` | `<unknown>` |

##### `PhaseIdealLoop::has_local_phi_input(Node*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                            | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseIdealLoop::split_if_with_blocks_pre(Node*)` | `<unknown>` |

##### `PhaseIdealLoop::try_move_store_after_loop(Node*)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                          | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `PhaseIdealLoop::split_if_with_blocks(VectorSet&, Node_Stack&)` | `<unknown>` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `PhaseIdealLoop::build_and_optimize()`                          | `<unknown>` |

##### `PhaseOutput::fill_buffer(CodeBuffer*, unsigned int*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                  | Location    |
| ------: | ----: | ------------: | ------: | ----------------------- | ----------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `PhaseOutput::Output()` | `<unknown>` |

##### `ciObjectFactory::get_metadata(Metadata*)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                    | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------------------------------------------- | ----------- |
| removed |    -3 | 33.3% → 0.0% |   3 → 0 | `ciMethod::ensure_method_data(methodHandle const&)`                                       | `<unknown>` |
| removed |    -2 | 22.2% → 0.0% |   2 → 0 | `ciEnv::get_klass_by_index_impl(constantPoolHandle const&, int, bool&, ciInstanceKlass*)` | `<unknown>` |
|     new |    +2 | 0.0% → 33.3% |   0 → 2 | `ciObjectFactory::get(oopDesc*)`                                                          | `<unknown>` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `ciMethod::method_data()`                                                                 | `<unknown>` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `ciMethod::resolve_invoke(ciKlass*, ciKlass*, bool, bool)`                                | `<unknown>` |

##### `Compile::final_graph_reshaping_walk(Node_Stack&, Node*, Final_Reshape_Counts&, Unique_Node_List&)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Compile::final_graph_reshaping()` | `<unknown>` |

##### `ConnectionGraph::add_node_to_connection_graph(Node*, Unique_Node_List*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `ConnectionGraph::compute_escape()` | `<unknown>` |

##### `ConnectionGraph::compute_escape()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                  | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `ConnectionGraph::do_analysis(Compile*, PhaseIterGVN*)` | `<unknown>` |

##### `DebugInformationRecorder::serialize_scope_values(GrowableArray<ScopeValue*>*)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                       | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `DebugInformationRecorder::create_scope_values(GrowableArray<ScopeValue*>*)` | `<unknown>` |

##### `SymbolTable::lookup_shared(char const*, int, unsigned int)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                      | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------- | ----------- |
| -66.7% |    -2 | 60.0% → 50.0% |   3 → 1 | `SymbolTable::lookup_only(char const*, int, unsigned int&)` | `<unknown>` |
| -50.0% |    -1 | 40.0% → 50.0% |   2 → 1 | `SymbolTable::new_symbol(char const*, int)`                 | `<unknown>` |

##### `inflate` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `inflate_fast` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
|  -5.6% |    -3 | 100.0% | 54 → 51 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `tlv_get_addr` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                                                                                | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 7.7% → 0.0% |   2 → 0 | `GraphBuilder::try_inline_full(ciMethod*, bool, bool, Bytecodes::Code, Instruction*)` | `<unknown>` |
|     new |    +2 | 0.0% → 8.7% |   0 → 2 | `PhaseCFG::hoist_to_cheaper_block(Block*, Block*, Node*)`                             | `<unknown>` |
|     new |    +2 | 0.0% → 8.7% |   0 → 2 | `PhaseLive::compute(unsigned int)`                                                    | `<unknown>` |
|     new |    +2 | 0.0% → 8.7% |   0 → 2 | `ResourceBitMap::ResourceBitMap(unsigned long, bool)`                                 | `<unknown>` |
| removed |    -1 | 3.8% → 0.0% |   1 → 0 | `AddPNode::Identity(PhaseGVN*)`                                                       | `<unknown>` |

##### `Arena::contains(void const*) const` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                       | Location    |
| ------: | ----: | -------------: | ------: | ---------------------------- | ----------- |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `Matcher::match()`           | `<unknown>` |
|  -16.7% |    -1 | 85.7% → 100.0% |   6 → 5 | `Matcher::xform(Node*, int)` | `<unknown>` |

##### `CodeCache::make_marked_nmethods_deoptimized()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                    | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `Deoptimization::deoptimize_all_marked()` | `<unknown>` |

##### `ConstantPool::name_ref_index_at(int)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                                                                                                               | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ClassVerifier::verify_invoke_instructions(RawBytecodeStream*, unsigned int, StackMapFrame*, bool, bool*, VerificationType, constantPoolHandle const&, StackMapTable*, JavaThread*)` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `LinkInfo::LinkInfo(constantPoolHandle const&, int, Bytecodes::Code, JavaThread*)`                                                                                                   | `<unknown>` |

##### `Dict::doubhash()` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                             | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `Dict::Insert(void*, void*, bool)` | `<unknown>` |

##### `ImmutableOopMap::update_register_map(frame const*, RegisterMap*) const` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                 | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------ | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `frame::sender_for_compiled_frame(RegisterMap*) const` | `<unknown>` |

##### `InlineTree::try_to_inline(ciMethod*, ciMethod*, int, JVMState*, ciCallProfile&, bool&)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                  | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `Compile::call_generator(ciMethod*, int, bool, JVMState*, bool, float, ciKlass*, bool)` | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `InlineTree::ok_to_inline(ciMethod*, JVMState*, ciCallProfile&, bool&)`                 | `<unknown>` |

##### `MemAllocator::Allocation::notify_allocation(JavaThread*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `MemAllocator::allocate() const` | `<unknown>` |

##### `PhiResolver::create_node(LIR_Opr, bool)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------- | ----------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `LIRGenerator::move_to_phi(PhiResolver*, Instruction*, Instruction*)` | `<unknown>` |

##### `_isort` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                   | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `TypeInterfaces::make(GrowableArray<ciInstanceKlass*>*)` | `<unknown>` |

##### `_platform_memcmp` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                                                | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)`               | `<unknown>` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `SymbolTable::new_symbols(ClassLoaderData*, constantPoolHandle const&, int, char const**, int*, int*, unsigned int*)` | `<unknown>` |

##### `fwd_copy_again` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                        | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | ----------- |
|  -20.0% |    -1 | 62.5% → 66.7% |   5 → 4 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)` | `<unknown>` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `LinearScan::compute_global_live_sets()`                      | `<unknown>` |

##### `requiresEmptyStackOnEntry(MethodNode)` (`org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion`)

|  Change | Delta |             % | Samples | Caller                                                                    | Location                                                             |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `access$requiresEmptyStackOnEntry(IrInlineCodegen$Companion, MethodNode)` | `org.jetbrains.kotlin.backend.jvm.codegen.IrInlineCodegen$Companion` |

##### `substitutionSupertypePolicy(RigidTypeMarker)` (`org.jetbrains.kotlin.fir.types.ConeTypeContext`)

|  Change | Delta |             % | Samples | Caller                                                              | Location                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- | ---------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `getCorrespondingSupertypes(ConeKotlinType, TypeConstructorMarker)` | `org.jetbrains.kotlin.fir.types.FirCorrespondingSupertypesCache` |

##### `<init>()` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager$enqueueResolverTask$continuation$1`)

|  Change | Delta |             % | Samples | Caller                                       | Location                                                           |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `enqueueResolverTask(TowerGroup, Function1)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager` |

##### `<init>()` (`org.jetbrains.kotlin.types.SimpleType`)

|  Change | Delta |             % | Samples | Caller                                                           | Location                                    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(TypeConstructor, List, boolean, MemberScope, Function1)` | `org.jetbrains.kotlin.types.SimpleTypeImpl` |

##### `<init>(AbstractFir2IrLazyDeclaration)` (`org.jetbrains.kotlin.fir.lazy.AbstractFir2IrLazyDeclaration$$Lambda.0x000000e001795668`)

|  Change | Delta |             % | Samples | Caller                             | Location                                     |
| ------: | ----: | ------------: | ------: | ---------------------------------- | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `newInvokeSpecial(Object, Object)` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `<init>(AbstractKotlinParsing, TokenSet, TokenSet)` (`org.jetbrains.kotlin.parsing.AbstractKotlinParsing$AtSet`)

|  Change | Delta |             % | Samples | Caller                                    | Location                                                   |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ---------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(AbstractKotlinParsing, TokenSet)` | `org.jetbrains.kotlin.parsing.AbstractKotlinParsing$AtSet` |

##### `<init>(Candidate, Continuation, boolean)` (`org.jetbrains.kotlin.fir.resolve.calls.candidate.CheckerSinkImpl`)

|  Change | Delta |             % | Samples | Caller                                                                    | Location                                                           |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(Candidate, Continuation, boolean, int, DefaultConstructorMarker)` | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CheckerSinkImpl` |

##### `<init>(ConeClassLikeLookupTag, ConeTypeProjection[], boolean, ConeAttributes)` (`org.jetbrains.kotlin.fir.types.impl.ConeClassLikeTypeImpl`)

|  Change | Delta |             % | Samples | Caller                                                                               | Location                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------ | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `withNullability(ConeKotlinType, boolean, ConeTypeContext, ConeAttributes, boolean)` | `org.jetbrains.kotlin.fir.types.TypeUtilsKt` |

##### `<init>(ConeKotlinType, DeferredReturnTypeOfSubstitution)` (`org.jetbrains.kotlin.fir.scopes.impl.FirClassSubstitutionScope$ReturnTypeData`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                           | Location                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `createSubstitutedData$substituteOrPrepareDeferredSubstitutionForReturnType(FirCallableDeclaration, FirClassSubstitutionScope, ConeSubstitutor)` | `org.jetbrains.kotlin.fir.scopes.impl.FirClassSubstitutionScope` |

##### `<init>(FirProperty, FirMemberDeclaration, FirSession, boolean)` (`org.jetbrains.kotlin.fir.resolve.transformers.PublishedApiEffectiveVisibilityKt$$Lambda.0x000000e0015f0430`)

|  Change | Delta |             % | Samples | Caller                                                  | Location                                             |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- | ---------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `newInvokeSpecial(Object, Object, Object, Object, int)` | `java.lang.invoke.LambdaForm$DMH.0x000000e0015f4000` |

##### `<init>(Iterable, List, FirFile, FirDeclaration, FirRegularClassSymbol)` (`org.jetbrains.kotlin.fir.resolve.TypeResolutionConfiguration`)

|  Change | Delta |             % | Samples | Caller                                            | Location                                                       |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | -------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(Iterable, List, FirFile, FirDeclaration)` | `org.jetbrains.kotlin.fir.resolve.TypeResolutionConfiguration` |

##### `<init>(KotlinJvmBinaryClass, byte[])` (`org.jetbrains.kotlin.load.kotlin.KotlinClassFinder$Result$KotlinClass`)

|  Change | Delta |             % | Samples | Caller                                                  | Location                                                          |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- | ----------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `create$lambda$0(VirtualFile, byte[], MetadataVersion)` | `org.jetbrains.kotlin.load.kotlin.VirtualFileKotlinClass$Factory` |

##### `<init>(LinkedHashSet, ConstraintSystemCompletionContext)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter$$Lambda.0x000000e001699138`)

|  Change | Delta |             % | Samples | Caller                                     | Location                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `newInvokeSpecial(Object, Object, Object)` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `<init>(Name, FirTowerDataContext)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerDataElementsForName`)

|  Change | Delta |             % | Samples | Caller                                                                                                      | Location                                                        |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `enqueueResolutionTasks(ResolutionContext, TowerResolveManager, CandidateFactoriesAndCollectors, CallInfo)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver` |

##### `<init>(String)` (`org.jetbrains.kotlin.name.FqName`)

|  Change | Delta |             % | Samples | Caller                                          | Location                                 |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getFqNameWhenAvailable(IrDeclarationWithName)` | `org.jetbrains.kotlin.ir.util.IrUtilsKt` |

##### `<init>(String, MethodNode, Interpreter)` (`org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer`)

|  Change | Delta |             % | Samples | Caller                                     | Location                                                                  |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `analyze(String, MethodNode, Interpreter)` | `org.jetbrains.kotlin.codegen.optimization.transformer.MethodTransformer` |

##### `<init>(String, String)` (`org.jetbrains.org.objectweb.asm.commons.Method`)

|  Change | Delta |             % | Samples | Caller                         | Location                                         |
| ------: | ----: | ------------: | ------: | ------------------------------ | ------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(String, Type, Type[])` | `org.jetbrains.org.objectweb.asm.commons.Method` |

##### `<init>(byte[], int, boolean)` (`org.jetbrains.org.objectweb.asm.ClassReader`)

|  Change | Delta |             % | Samples | Caller                     | Location                                      |
| ------: | ----: | ------------: | ------: | -------------------------- | --------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(byte[], int, int)` | `org.jetbrains.org.objectweb.asm.ClassReader` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.types.FirResolvedTypeRef`)

|  Change | Delta |             % | Samples | Caller                     | Location                                                                                |
| ------: | ----: | ------------: | ------: | -------------------------- | --------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `checkElement(FirElement)` | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrElseBranch`)

|  Change | Delta |             % | Samples | Caller                              | Location                                     |
| ------: | ----: | ------------: | ------: | ----------------------------------- | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `acceptChildren(IrVisitor, Object)` | `org.jetbrains.kotlin.ir.expressions.IrWhen` |

##### `allocateInstance(Object)` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |             % | Samples | Caller                                     | Location                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | -------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `newInvokeSpecial(Object, Object, Object)` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `next()` (`java.util.ArrayList$Itr`)

|  Change | Delta |            % | Samples | Caller                              | Location                                                       |
| ------: | ----: | -----------: | ------: | ----------------------------------- | -------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `acceptChildren(IrVisitor, Object)` | `org.jetbrains.kotlin.ir.expressions.IrMemberAccessExpression` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `next()`                            | `kotlin.collections.IndexingIterator`                          |

##### `<init>()` (`java.lang.Object`)

|  Change | Delta |             % | Samples | Caller     | Location                                    |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>()` | `org.jetbrains.kotlin.codegen.FrameMapBase` |

##### `<init>()` (`java.util.AbstractList`)

|  Change | Delta |             % | Samples | Caller        | Location              |
| ------: | ----: | ------------: | ------: | ------------- | --------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(int)` | `java.util.ArrayList` |

##### `<init>(AbstractStringBuilder, Void)` (`java.lang.String`)

|  Change | Delta |             % | Samples | Caller                  | Location           |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(StringBuilder)` | `java.lang.String` |

##### `<init>(MessageDigestSpi, String, Provider)` (`java.security.MessageDigest$Delegate`)

|  Change | Delta |             % | Samples | Caller                                       | Location                                                 |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | -------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `<init>(MessageDigestSpi, String, Provider)` | `java.security.MessageDigest$Delegate$CloneableDelegate` |

##### `<init>(PersistentOrderedMap)` (`kotlinx.collections.immutable.implementations.persistentOrderedMap.PersistentOrderedMapValuesIterator`)

|  Change | Delta |             % | Samples | Caller       | Location                                                                                        |
| ------: | ----: | ------------: | ------: | ------------ | ----------------------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `iterator()` | `kotlinx.collections.immutable.implementations.persistentOrderedMap.PersistentOrderedMapValues` |

##### `<init>(WeakHashMap)` (`java.util.WeakHashMap$KeyIterator`)

|  Change | Delta |             % | Samples | Caller       | Location                       |
| ------: | ----: | ------------: | ------: | ------------ | ------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `iterator()` | `java.util.WeakHashMap$KeySet` |

##### `<init>(int)` (`java.util.IdentityHashMap`)

|  Change | Delta |             % | Samples | Caller                                                                    | Location                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------- | --------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `copyAttributesFrom$org_jetbrains_kotlin_ir_tree(IrElementBase, boolean)` | `org.jetbrains.kotlin.ir.IrElementBase` |

##### `<init>(int, Object, Object, HashMap$Node)` (`java.util.HashMap$Node`)

|  Change | Delta |             % | Samples | Caller                                       | Location            |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `newNode(int, Object, Object, HashMap$Node)` | `java.util.HashMap` |

##### `add(Object)` (`java.util.LinkedList`)

|  Change | Delta |             % | Samples | Caller                                 | Location                                                  |
| ------: | ----: | ------------: | ------: | -------------------------------------- | --------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `enterDeclaration(CallableDescriptor)` | `org.jetbrains.kotlin.codegen.inline.GlobalInlineContext` |

##### `addInitializedType(int)` (`jdk.internal.org.objectweb.asm.Frame`)

|  Change | Delta |             % | Samples | Caller                                   | Location                               |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `execute(int, int, Symbol, SymbolTable)` | `jdk.internal.org.objectweb.asm.Frame` |

##### `advance()` (`java.util.concurrent.ConcurrentHashMap$Traverser`)

|  Change | Delta |             % | Samples | Caller   | Location                                               |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `next()` | `java.util.concurrent.ConcurrentHashMap$ValueIterator` |

##### `assert(boolean)` (`kotlinx.collections.immutable.internal.CommonFunctionsKt`)

|  Change | Delta |             % | Samples | Caller          | Location                                                                          |
| ------: | ----: | ------------: | ------: | --------------- | --------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `hasNextNode()` | `kotlinx.collections.immutable.implementations.immutableMap.TrieNodeBaseIterator` |

##### `binarySearch0(int[], int, int, int)` (`java.util.Arrays`)

|  Change | Delta |             % | Samples | Caller                               | Location           |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `binarySearch(int[], int, int, int)` | `java.util.Arrays` |

##### `bindArgumentL(BoundMethodHandle, int, Object)` (`java.lang.invoke.LambdaFormEditor`)

|  Change | Delta |             % | Samples | Caller                       | Location                             |
| ------: | ----: | ------------: | ------: | ---------------------------- | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `bindArgumentL(int, Object)` | `java.lang.invoke.BoundMethodHandle` |

##### `getNode(Object)` (`java.util.HashMap`)

|  Change | Delta |            % | Samples | Caller                | Location            |
| ------: | ----: | -----------: | ------: | --------------------- | ------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `containsKey(Object)` | `java.util.HashMap` |

##### `getZipEntry(String, int)` (`java.util.zip.ZipFile`)

|  Change | Delta |             % | Samples | Caller             | Location                |
| ------: | ----: | ------------: | ------: | ------------------ | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getEntry(String)` | `java.util.zip.ZipFile` |

##### `hasNext()` (`java.util.Collections$1`)

|  Change | Delta |             % | Samples | Caller                             | Location                                                       |
| ------: | ----: | ------------: | ------: | ---------------------------------- | -------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getModifierList(KtSourceElement)` | `org.jetbrains.kotlin.fir.analysis.checkers.FirKeywordUtilsKt` |

##### `hashCode()` (`java.lang.Integer`)

|  Change | Delta |             % | Samples | Caller         | Location            |
| ------: | ----: | ------------: | ------: | -------------- | ------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `hash(Object)` | `java.util.HashMap` |

##### `G1CardSet::add_card(unsigned int, unsigned int, bool)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                                                            | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| -50.0% |    -2 | 100.0% |   4 → 2 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -28.6% |    -2 | 87.5% → 83.3% |   7 → 5 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                                                                         | `<unknown>` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)` | `<unknown>` |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `void G1ParCopyClosure<(G1Barrier)0, false>::do_oop_work<oopDesc*>(oopDesc**)`                                                        | `<unknown>` |

##### `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>(narrowOop*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `G1ParScanThreadState::start_partial_objarray(G1HeapRegionAttr, oopDesc*, oopDesc*)` | `<unknown>` |

##### `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*, MemRegion)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                 | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------ | ----------- |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `G1CMObjArrayProcessor::process_obj(oopDesc*)`         | `<unknown>` |
|  -50.0% |    -1 | 66.7% → 100.0% |   2 → 1 | `G1CMObjArrayProcessor::process_slice(HeapWordImpl**)` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)` | `<unknown>` |

##### `G1CMTask::drain_local_queue(bool)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                          | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CMTask::do_marking_step(double, bool, bool)` | `<unknown>` |

##### `G1CMTask::make_reference_grey(oopDesc*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CMObjArrayProcessor::process_slice(HeapWordImpl**)`                                                                            | `<unknown>` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)`                                                                  | `<unknown>` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `G1CardSet::add_to_container(void* volatile*, void*, unsigned int, unsigned int, bool)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                  | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CardSet::add_card(unsigned int, unsigned int, bool)` | `<unknown>` |

##### `G1ParScanThreadState::copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                         | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `void G1ParCopyClosure<(G1Barrier)1, false>::do_oop_work<oopDesc*>(oopDesc**)` | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1ParEvacuateFollowersClosure::do_void()` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                                                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| -50.0% |    -1 | 66.7% → 50.0% |   2 → 1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)` | `<unknown>` |

##### `HeapRegion::add_code_root(nmethod*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                        | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CollectedHeap::register_nmethod(nmethod*)` | `<unknown>` |

##### `g1_post_barrier_slow` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                           | Location                                    |
| ------: | ----: | ------------: | ------: | -------------------------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `nullOutSpilledVariable(Object)` | `kotlin.coroutines.jvm.internal.SpillingKt` |

##### `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CMTask::drain_local_queue(bool)` | `<unknown>` |

##### `void G1ScanCardClosure::do_oop_work<narrowOop>(narrowOop*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                            | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `void OopOopIterateBoundedDispatch<G1ScanCardClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>(G1ScanCardClosure*, oopDesc*, Klass*, MemRegion)` | `<unknown>` |

##### `void InstanceMirrorKlass::oop_oop_iterate<narrowOop, G1CMOopClosure>(oopDesc*, G1CMOopClosure*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                           | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` | `<unknown>` |

##### `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>(G1ScanEvacuatedObjClosure*, oopDesc*, Klass*)` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                                                                  | Location    |
| -----: | ----: | -------------: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| -33.3% |    -2 | 100.0% → 80.0% |   6 → 4 | `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)` | `<unknown>` |
|    new |    +1 |   0.0% → 20.0% |   0 → 1 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                           | `<unknown>` |

##### `I2C/C2I adapters` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                        | Location                                                      |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `exitVariableInitialization(MutableFlow, FirExpression, FirProperty, FirExpression, boolean)` | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer`    |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `isVisible(FirVisibilityChecker, FirMemberDeclaration, CallInfo, FirExpression, boolean)`     | `org.jetbrains.kotlin.fir.resolve.calls.VisibilityUtilsKt`    |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `setContainingClassForStaticMemberAttr(FirCallableDeclaration, ConeClassLikeLookupTag)`       | `org.jetbrains.kotlin.fir.ClassMembersKt`                     |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `visitTypeOperator(IrTypeOperatorCall)`                                                       | `org.jetbrains.kotlin.backend.jvm.lower.TypeOperatorLowering` |

##### `vtable stub` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                      | Location                                                  |
| ------: | ----: | -----------: | ------: | --------------------------- | --------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `getDispatchReceiverType()` | `org.jetbrains.kotlin.fir.symbols.impl.FirCallableSymbol` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `hash(Object)`              | `kotlin.collections.builders.MapBuilder`                  |

##### `I2C/C2I adapters(0x)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location          |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `forName(String, boolean, ClassLoader)` | `java.lang.Class` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                                                                                       | Location                                                               |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|  +37.9% |   +11 | 2.1% → 3.0% | 29 → 40 | `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)`                                        | `<unknown>`                                                            |
|  +37.9% |   +11 | 2.1% → 3.0% | 29 → 40 | `completeCall(FirExpression, ResolutionMode, boolean)`                                                                                         | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`          |
|  +20.8% |   +10 | 3.5% → 4.3% | 48 → 58 | `ClassFileParser::ClassFileParser(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const*, ClassFileParser::Publicity, JavaThread*)` | `<unknown>`                                                            |
|  +76.9% |   +10 | 1.0% → 1.7% | 13 → 23 | `accept(FirVisitor, Object)`                                                                                                                   | `org.jetbrains.kotlin.fir.expressions.FirFunctionCall`                 |
|  +26.5% |    +9 | 2.5% → 3.2% | 34 → 43 | `ClassFileParser::parse_constant_pool(ClassFileStream const*, ConstantPool*, int, JavaThread*)`                                                | `<unknown>`                                                            |
| +112.5% |    +9 | 0.6% → 1.3% |  8 → 17 | `PhaseCCP::push_child_nodes_to_worklist(Unique_Node_List&, Node*) const`                                                                       | `<unknown>`                                                            |
| +900.0% |    +9 | 0.1% → 0.7% |  1 → 10 | `PhaseCCP::push_more_uses(Unique_Node_List&, Node*, Node const*) const`                                                                        | `<unknown>`                                                            |
|  +32.1% |    +9 | 2.0% → 2.8% | 28 → 37 | `PhaseCFG::do_global_code_motion()`                                                                                                            | `<unknown>`                                                            |
|  +36.0% |    +9 | 1.8% → 2.5% | 25 → 34 | `PhaseCFG::global_code_motion()`                                                                                                               | `<unknown>`                                                            |
|  +50.0% |    +9 | 1.3% → 2.0% | 18 → 27 | `SymbolTable::do_lookup(char const*, int, unsigned long)`                                                                                      | `<unknown>`                                                            |
|  +14.8% |    +8 | 4.0% → 4.6% | 54 → 62 | `KlassFactory::create_from_stream(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const&, JavaThread*)`                             | `<unknown>`                                                            |
|  +66.7% |    +8 | 0.9% → 1.5% | 12 → 20 | `PhaseCCP::analyze()`                                                                                                                          | `<unknown>`                                                            |
| +100.0% |    +8 | 0.6% → 1.2% |  8 → 16 | `PhaseMacroExpand::expand_macro_nodes()`                                                                                                       | `<unknown>`                                                            |
| +160.0% |    +8 | 0.4% → 1.0% |  5 → 13 | `accept(FirVisitor, Object)`                                                                                                                   | `org.jetbrains.kotlin.fir.expressions.FirArgumentList`                 |
| +160.0% |    +8 | 0.4% → 1.0% |  5 → 13 | `acceptChildren(FirVisitor, Object)`                                                                                                           | `org.jetbrains.kotlin.fir.expressions.impl.FirResolvedArgumentList`    |
| +133.3% |    +8 | 0.4% → 1.0% |  6 → 14 | `completeIsSubTypeOf(TypeCheckerState, TypeSystemContext, KotlinTypeMarker, KotlinTypeMarker, boolean)`                                        | `org.jetbrains.kotlin.types.AbstractTypeChecker`                       |
|     new |    +8 | 0.0% → 0.6% |   0 → 8 | `fixVariable(ConstraintSystemCompletionContext, VariableWithConstraints)`                                                                      | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |
|     new |    +8 | 0.0% → 0.6% |   0 → 8 | `fixVariableIfReady(ConstraintSystemCompletionContext, VariableFixationFinder$VariableForFixation)`                                            | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |
| +133.3% |    +8 | 0.4% → 1.0% |  6 → 14 | `isSubtypeOf(TypeCheckerState, KotlinTypeMarker, KotlinTypeMarker, boolean)`                                                                   | `org.jetbrains.kotlin.types.AbstractTypeChecker`                       |
| +160.0% |    +8 | 0.4% → 1.0% |  5 → 13 | `visitArgumentList(FirArgumentList, Object)`                                                                                                   | `org.jetbrains.kotlin.fir.visitors.FirVisitor`                         |

##### Compiler

|  Change | Delta |             % |   Samples | Function                                                                     | Location    |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------------------------- | ----------- |
| +112.5% |    +9 |   0.6% → 1.3% |    8 → 17 | `PhaseCCP::push_child_nodes_to_worklist(Unique_Node_List&, Node*) const`     | `<unknown>` |
| +900.0% |    +9 |   0.1% → 0.7% |    1 → 10 | `PhaseCCP::push_more_uses(Unique_Node_List&, Node*, Node const*) const`      | `<unknown>` |
|  +32.1% |    +9 |   2.0% → 2.8% |   28 → 37 | `PhaseCFG::do_global_code_motion()`                                          | `<unknown>` |
|  +36.0% |    +9 |   1.8% → 2.5% |   25 → 34 | `PhaseCFG::global_code_motion()`                                             | `<unknown>` |
|  +66.7% |    +8 |   0.9% → 1.5% |   12 → 20 | `PhaseCCP::analyze()`                                                        | `<unknown>` |
| +100.0% |    +8 |   0.6% → 1.2% |    8 → 16 | `PhaseMacroExpand::expand_macro_nodes()`                                     | `<unknown>` |
|  +63.6% |    +7 |   0.8% → 1.3% |   11 → 18 | `CompileQueue::get(CompilerThread*)`                                         | `<unknown>` |
|  +21.2% |    +7 |   2.4% → 3.0% |   33 → 40 | `Matcher::xform(Node*, int)`                                                 | `<unknown>` |
| +116.7% |    +7 |   0.4% → 1.0% |    6 → 13 | `PhaseChaitin::elide_copy(Node*, int, Block*, Node_List*, Node_List*, bool)` | `<unknown>` |
|   +8.5% |    +6 |   5.2% → 5.8% |   71 → 77 | `Compilation::build_hir()`                                                   | `<unknown>` |
| +150.0% |    +6 |   0.3% → 0.7% |    4 → 10 | `Matcher::Label_Root(Node const*, State*, Node*, Node*&)`                    | `<unknown>` |
|  +37.5% |    +6 |   1.2% → 1.6% |   16 → 22 | `Matcher::match_tree(Node const*)`                                           | `<unknown>` |
|  +42.9% |    +6 |   1.0% → 1.5% |   14 → 20 | `PhaseCCP::PhaseCCP(PhaseIterGVN*)`                                          | `<unknown>` |
|   +1.7% |    +5 | 20.9% → 21.8% | 286 → 291 | `Compile::Code_Gen()`                                                        | `<unknown>` |
| +500.0% |    +5 |   0.1% → 0.4% |     1 → 6 | `Compile::remove_speculative_types(PhaseIterGVN&)`                           | `<unknown>` |
| +166.7% |    +5 |   0.2% → 0.6% |     3 → 8 | `MachNode::rematerialize() const`                                            | `<unknown>` |
| +166.7% |    +5 |   0.2% → 0.6% |     3 → 8 | `Node_Backward_Iterator::next()`                                             | `<unknown>` |
|     new |    +5 |   0.0% → 0.4% |     0 → 5 | `OopMapSort::sort()`                                                         | `<unknown>` |
| +125.0% |    +5 |   0.3% → 0.7% |     4 → 9 | `PhaseCFG::partial_latency_of_defs(Node*)`                                   | `<unknown>` |
|  +50.0% |    +5 |   0.7% → 1.1% |   10 → 15 | `PhaseIdealLoop::build_loop_early(VectorSet&, Node_List&, Node_Stack&)`      | `<unknown>` |

##### Native

|  Change | Delta |           % | Samples | Function                                                                                                                                                                    | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +37.9% |   +11 | 2.1% → 3.0% | 29 → 40 | `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)`                                                                     | `<unknown>` |
|  +20.8% |   +10 | 3.5% → 4.3% | 48 → 58 | `ClassFileParser::ClassFileParser(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const*, ClassFileParser::Publicity, JavaThread*)`                              | `<unknown>` |
|  +26.5% |    +9 | 2.5% → 3.2% | 34 → 43 | `ClassFileParser::parse_constant_pool(ClassFileStream const*, ConstantPool*, int, JavaThread*)`                                                                             | `<unknown>` |
|  +50.0% |    +9 | 1.3% → 2.0% | 18 → 27 | `SymbolTable::do_lookup(char const*, int, unsigned long)`                                                                                                                   | `<unknown>` |
|  +14.8% |    +8 | 4.0% → 4.6% | 54 → 62 | `KlassFactory::create_from_stream(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const&, JavaThread*)`                                                          | `<unknown>` |
|  +15.2% |    +7 | 3.4% → 4.0% | 46 → 53 | `ClassFileParser::parse_stream(ClassFileStream const*, JavaThread*)`                                                                                                        | `<unknown>` |
|  +38.9% |    +7 | 1.3% → 1.9% | 18 → 25 | `SymbolTable::lookup_only(char const*, int, unsigned int&)`                                                                                                                 | `<unknown>` |
|  +87.5% |    +7 | 0.6% → 1.1% |  8 → 15 | `__psynch_cvwait`                                                                                                                                                           | `<unknown>` |
| +300.0% |    +6 | 0.1% → 0.6% |   2 → 8 | `CompiledIC::set_to_monomorphic(CompiledICInfo&)`                                                                                                                           | `<unknown>` |
|  +24.0% |    +6 | 1.8% → 2.3% | 25 → 31 | `InterpreterRuntime::resolve_from_cache(JavaThread*, Bytecodes::Code)`                                                                                                      | `<unknown>` |
|     new |    +6 | 0.0% → 0.4% |   0 → 6 | `SignatureStream::SignatureStream(Symbol const*, bool)`                                                                                                                     | `<unknown>` |
| +500.0% |    +5 | 0.1% → 0.4% |   1 → 6 | `ClassLoader::load_class(Symbol*, bool, JavaThread*)`                                                                                                                       | `<unknown>` |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `ClassVerifier::verify_field_instructions(RawBytecodeStream*, StackMapFrame*, constantPoolHandle const&, bool, JavaThread*)`                                                | `<unknown>` |
|  +45.5% |    +5 | 0.8% → 1.2% | 11 → 16 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>(DIR_Chunk* const&)` | `<unknown>` |
|  +27.8% |    +5 | 1.3% → 1.7% | 18 → 23 | `InstanceKlass::find_method_index(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)`       | `<unknown>` |
|  +45.5% |    +5 | 0.8% → 1.2% | 11 → 16 | `Monitor::wait(unsigned long long)`                                                                                                                                         | `<unknown>` |
| +500.0% |    +5 | 0.1% → 0.4% |   1 → 6 | `Parse::do_ifnull(BoolTest::mask, Node*)`                                                                                                                                   | `<unknown>` |
| +125.0% |    +5 | 0.3% → 0.7% |   4 → 9 | `SharedRuntime::resolve_sub_helper_internal(methodHandle, frame const&, CompiledMethod*, bool, bool, Handle, CallInfo&, Bytecodes::Code, JavaThread*)`                      | `<unknown>` |
| +166.7% |    +5 | 0.2% → 0.6% |   3 → 8 | `SystemDictionary::load_instance_class(Symbol*, Handle, JavaThread*)`                                                                                                       | `<unknown>` |
| +166.7% |    +5 | 0.2% → 0.6% |   3 → 8 | `SystemDictionary::load_instance_class_impl(Symbol*, Handle, JavaThread*)`                                                                                                  | `<unknown>` |

##### Ours

|  Change | Delta |           % | Samples | Function                                                                                                                                                                | Location                                                                 |
| ------: | ----: | ----------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
|  +37.9% |   +11 | 2.1% → 3.0% | 29 → 40 | `completeCall(FirExpression, ResolutionMode, boolean)`                                                                                                                  | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`            |
|  +76.9% |   +10 | 1.0% → 1.7% | 13 → 23 | `accept(FirVisitor, Object)`                                                                                                                                            | `org.jetbrains.kotlin.fir.expressions.FirFunctionCall`                   |
| +160.0% |    +8 | 0.4% → 1.0% |  5 → 13 | `accept(FirVisitor, Object)`                                                                                                                                            | `org.jetbrains.kotlin.fir.expressions.FirArgumentList`                   |
| +160.0% |    +8 | 0.4% → 1.0% |  5 → 13 | `acceptChildren(FirVisitor, Object)`                                                                                                                                    | `org.jetbrains.kotlin.fir.expressions.impl.FirResolvedArgumentList`      |
| +133.3% |    +8 | 0.4% → 1.0% |  6 → 14 | `completeIsSubTypeOf(TypeCheckerState, TypeSystemContext, KotlinTypeMarker, KotlinTypeMarker, boolean)`                                                                 | `org.jetbrains.kotlin.types.AbstractTypeChecker`                         |
|     new |    +8 | 0.0% → 0.6% |   0 → 8 | `fixVariable(ConstraintSystemCompletionContext, VariableWithConstraints)`                                                                                               | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`   |
|     new |    +8 | 0.0% → 0.6% |   0 → 8 | `fixVariableIfReady(ConstraintSystemCompletionContext, VariableFixationFinder$VariableForFixation)`                                                                     | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`   |
| +133.3% |    +8 | 0.4% → 1.0% |  6 → 14 | `isSubtypeOf(TypeCheckerState, KotlinTypeMarker, KotlinTypeMarker, boolean)`                                                                                            | `org.jetbrains.kotlin.types.AbstractTypeChecker`                         |
| +160.0% |    +8 | 0.4% → 1.0% |  5 → 13 | `visitArgumentList(FirArgumentList, Object)`                                                                                                                            | `org.jetbrains.kotlin.fir.visitors.FirVisitor`                           |
| +140.0% |    +7 | 0.4% → 0.9% |  5 → 12 | `acceptChildren(FirVisitor, Object)`                                                                                                                                    | `org.jetbrains.kotlin.fir.expressions.impl.FirFunctionCallImpl`          |
|  +60.0% |    +6 | 0.7% → 1.2% | 10 → 16 | `accept(FirVisitor, Object)`                                                                                                                                            | `org.jetbrains.kotlin.fir.expressions.FirReturnExpression`               |
|  +85.7% |    +6 | 0.5% → 1.0% |  7 → 13 | `addConstraintIfCompatible(ConstraintSystemBuilder, KotlinTypeMarker, KotlinTypeMarker, ConstraintPosition, ConstraintKind)`                                            | `org.jetbrains.kotlin.resolve.calls.inference.ConstraintSystemBuilderKt` |
|  +85.7% |    +6 | 0.5% → 1.0% |  7 → 13 | `addSubtypeConstraintIfCompatible(ConstraintSystemBuilder, KotlinTypeMarker, KotlinTypeMarker, ConstraintPosition)`                                                     | `org.jetbrains.kotlin.resolve.calls.inference.ConstraintSystemBuilderKt` |
| +600.0% |    +6 | 0.1% → 0.5% |   1 → 7 | `applyArgumentsWithReorderingIfNeeded(IrMemberAccessExpression, CallAndReferenceGenerator$ReceiverInfo, FirCall)`                                                       | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`  |
| +600.0% |    +6 | 0.1% → 0.5% |   1 → 7 | `applyCallArguments(IrExpression, FirStatement, FirCallableSymbol, CallAndReferenceGenerator$ReceiverInfo)`                                                             | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`  |
| +600.0% |    +6 | 0.1% → 0.5% |   1 → 7 | `applyReceiversAndArguments$default(CallAndReferenceGenerator, IrExpression, FirStatement, FirCallableSymbol, IrExpression, IrExpression, int, Object)`                 | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`  |
| +600.0% |    +6 | 0.1% → 0.5% |   1 → 7 | `applyReceiversAndArguments(IrExpression, FirStatement, FirCallableSymbol, IrExpression, IrExpression)`                                                                 | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`  |
| +600.0% |    +6 | 0.1% → 0.5% |   1 → 7 | `check(CheckerSink, ResolutionContext, Candidate, Continuation)`                                                                                                        | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckExtensionReceiver`   |
|  +24.0% |    +6 | 1.8% → 2.3% | 25 → 31 | `complete(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`   |
| +600.0% |    +6 | 0.1% → 0.5% |   1 → 7 | `convertArgument(FirExpression, FirValueParameter, ConeSubstitutor)`                                                                                                    | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`  |

##### Standard library

|  Change | Delta |           % | Samples | Function                                                            | Location                                                               |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| +250.0% |    +5 | 0.1% → 0.5% |   2 → 7 | `areEqual(Object, Object)`                                          | `kotlin.jvm.internal.Intrinsics`                                       |
| +133.3% |    +4 | 0.2% → 0.5% |   3 → 7 | `findBootstrapClass(String)`                                        | `java.lang.ClassLoader`                                                |
| +133.3% |    +4 | 0.2% → 0.5% |   3 → 7 | `findBootstrapClassOrNull(String)`                                  | `java.lang.ClassLoader`                                                |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `update(byte[], int, int)`                                          | `java.util.zip.CRC32`                                                  |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `updateBytes(int, byte[], int, int)`                                | `java.util.zip.CRC32`                                                  |
|  +50.0% |    +3 | 0.4% → 0.7% |   6 → 9 | `checkNotNullParameter(Object, String)`                             | `kotlin.jvm.internal.Intrinsics`                                       |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `add(Object)`                                                       | `java.util.HashSet`                                                    |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `addCount(long, int)`                                               | `java.util.concurrent.ConcurrentHashMap`                               |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `clone()`                                                           | `java.lang.Object`                                                     |
| +100.0% |    +2 | 0.1% → 0.3% |   2 → 4 | `findClassifierAcrossModuleDependencies(ModuleDescriptor, ClassId)` | `kotlin.reflect.jvm.internal.impl.descriptors.FindClassInModuleKt`     |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `get(Object)`                                                       | `jdk.internal.util.ReferencedKeyMap`                                   |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `get(Object)`                                                       | `jdk.internal.util.ReferencedKeySet`                                   |
| +100.0% |    +2 | 0.1% → 0.3% |   2 → 4 | `getContributedClassifier(Name, LookupLocation)`                    | `kotlin.reflect.jvm.internal.impl.resolve.scopes.AbstractScopeAdapter` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `getNextEntry()`                                                    | `java.util.zip.ZipInputStream`                                         |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `hasNext()`                                                         | `java.util.ServiceLoader$2`                                            |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `hasNext()`                                                         | `java.util.ServiceLoader$3`                                            |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `hasNext()`                                                         | `java.util.ServiceLoader$ModuleServicesLookupIterator`                 |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `isArray()`                                                         | `java.lang.Class`                                                      |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `loadProvider(ServicesCatalog$ServiceProvider)`                     | `java.util.ServiceLoader`                                              |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `put(Object, Object)`                                               | `java.util.IdentityHashMap`                                            |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                                                            | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +60.0% |    +3 | 0.4% → 0.6% |   5 → 8 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)`                   | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1BuildCandidateRegionsTask::G1BuildCandidateRegionsClosure::do_heap_region(HeapRegion*)`                                                          | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1BuildCandidateRegionsTask::work(unsigned int)`                                                                                                   | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1CMRootRegionScanTask::work(unsigned int)`                                                                                                        | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `G1CodeBlobClosure::do_code_blob(CodeBlob*)`                                                                                                        | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1CodeRootSet::add(nmethod*)`                                                                                                                      | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `G1CodeRootSet::nmethods_do(CodeBlobClosure*) const`                                                                                                | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `G1CollectedHeap::par_iterate_regions_array(HeapRegionClosure*, HeapRegionClaimer*, unsigned int const*, unsigned long, unsigned int) const`        | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `G1ConcurrentMark::scan_root_region(MemRegion const*, unsigned int)`                                                                                | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `G1RemSet::scan_collection_set_code_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases)`           | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `G1ScanAndCountCodeBlobClosure::do_code_blob(CodeBlob*)`                                                                                            | `<unknown>` |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `G1ScanCodeRootsClosure::do_heap_region(HeapRegion*)`                                                                                               | `<unknown>` |
|     new |    +2 | 0.0% → 0.1% |   0 → 2 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RootRegionScanClosure*, oopDesc*, Klass*)` | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1BlockOffsetTablePart::update_for_block_work(HeapWordImpl**, HeapWordImpl**)`                                                                     | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CardSet::add_to_array(void*, unsigned int)`                                                                                                      | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CardSet::add_to_howl(void*, unsigned int, unsigned int, bool)`                                                                                   | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CardSetHashTable::get_or_add(unsigned int, bool*)`                                                                                               | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1CollectedHeap::unload_classes_and_code(char const*, BoolObjectClosure*, GCTimer*)`                                                               | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `G1ConcurrentMark::mark_in_bitmap(unsigned int, oopDesc*)`                                                                                          | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `G1ConcurrentMark::remark()`                                                                                                                        | `<unknown>` |

##### JIT

|  Change | Delta |           % | Samples | Function                | Location    |
| ------: | ----: | ----------: | ------: | ----------------------- | ----------- |
| +200.0% |    +2 | 0.1% → 0.2% |   1 → 3 | `itable stub`           | `<unknown>` |
|  +20.0% |    +1 |        0.4% |   5 → 6 | `I2C/C2I adapters(0xb)` | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                                                                                                                                       | Location                                                           |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
|  -25.2% |   -32 |   9.3% → 7.1% |  127 → 95 | `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)`                                                                                        | `<unknown>`                                                        |
|  -20.2% |   -22 |   8.0% → 6.5% |  109 → 87 | `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)`                                                                                  | `<unknown>`                                                        |
|  -19.4% |   -21 |   7.9% → 6.5% |  108 → 87 | `PhaseIdealLoop::build_and_optimize()`                                                                                                         | `<unknown>`                                                        |
|   -2.1% |   -19 | 67.2% → 67.3% | 918 → 899 | `Thread::call_run()`                                                                                                                           | `<unknown>`                                                        |
|   -2.1% |   -19 | 67.3% → 67.4% | 919 → 900 | `_pthread_start`                                                                                                                               | `<unknown>`                                                        |
|   -2.1% |   -19 | 67.2% → 67.3% | 918 → 899 | `thread_native_entry(Thread*)`                                                                                                                 | `<unknown>`                                                        |
|   -2.1% |   -19 | 67.3% → 67.4% | 919 → 900 | `thread_start`                                                                                                                                 | `<unknown>`                                                        |
|   -6.2% |   -13 | 15.3% → 14.7% | 209 → 196 | `Compile::Optimize()`                                                                                                                          | `<unknown>`                                                        |
|  -18.3% |   -13 |   5.2% → 4.3% |   71 → 58 | `WorkerThread::run()`                                                                                                                          | `<unknown>`                                                        |
|   -3.0% |   -13 | 32.1% → 31.9% | 439 → 426 | `main(String[])`                                                                                                                               | `org.jetbrains.kotlin.preloading.Preloader`                        |
|   -3.0% |   -13 | 32.1% → 31.9% | 439 → 426 | `run(String[])`                                                                                                                                | `org.jetbrains.kotlin.preloading.Preloader`                        |
|  -38.7% |   -12 |   2.3% → 1.4% |   31 → 19 | `G1EvacuateRegionsBaseTask::work(unsigned int)`                                                                                                | `<unknown>`                                                        |
|  -80.0% |   -12 |   1.1% → 0.2% |    15 → 3 | `G1EvacuateRegionsTask::evacuate_live_objects(G1ParScanThreadState*, unsigned int)`                                                            | `<unknown>`                                                        |
|  -80.0% |   -12 |   1.1% → 0.2% |    15 → 3 | `G1ParEvacuateFollowersClosure::do_void()`                                                                                                     | `<unknown>`                                                        |
| removed |   -12 |   0.9% → 0.0% |    12 → 0 | `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)`          | `<unknown>`                                                        |
|  -42.3% |   -11 |   1.9% → 1.1% |   26 → 15 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                                                                                  | `<unknown>`                                                        |
|  -45.8% |   -11 |   1.8% → 1.0% |   24 → 13 | `PhaseGVN::transform_no_reclaim(Node*)`                                                                                                        | `<unknown>`                                                        |
|  -23.4% |   -11 |   3.4% → 2.7% |   47 → 36 | `resolveCallAndSelectCandidate$default(FirCallResolver, FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`           |
|  -23.4% |   -11 |   3.4% → 2.7% |   47 → 36 | `resolveCallAndSelectCandidate(FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext)`                                       | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`           |
|  -20.4% |   -11 |   4.0% → 3.2% |   54 → 43 | `resumeTask(TowerResolveManager$SuspendedResolverTask)`                                                                                        | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager` |

##### Compiler

| Change | Delta |             % |   Samples | Function                                                                              | Location    |
| -----: | ----: | ------------: | --------: | ------------------------------------------------------------------------------------- | ----------- |
| -25.2% |   -32 |   9.3% → 7.1% |  127 → 95 | `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)`                               | `<unknown>` |
| -20.2% |   -22 |   8.0% → 6.5% |  109 → 87 | `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)`                         | `<unknown>` |
| -19.4% |   -21 |   7.9% → 6.5% |  108 → 87 | `PhaseIdealLoop::build_and_optimize()`                                                | `<unknown>` |
|  -6.2% |   -13 | 15.3% → 14.7% | 209 → 196 | `Compile::Optimize()`                                                                 | `<unknown>` |
| -45.8% |   -11 |   1.8% → 1.0% |   24 → 13 | `PhaseGVN::transform_no_reclaim(Node*)`                                               | `<unknown>` |
|  -1.7% |   -10 | 42.3% → 42.5% | 578 → 568 | `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)`             | `<unknown>` |
| -10.1% |   -10 |   7.2% → 6.7% |   99 → 89 | `Compilation::emit_lir()`                                                             | `<unknown>` |
| -28.6% |   -10 |   2.6% → 1.9% |   35 → 25 | `IntervalWalker::walk_to(int)`                                                        | `<unknown>` |
|  -1.6% |    -9 | 42.2% → 42.5% | 577 → 568 | `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)`                    | `<unknown>` |
| -15.3% |    -9 |   4.3% → 3.7% |   59 → 50 | `Compile::optimize_loops(PhaseIterGVN&, LoopOptsMode)`                                | `<unknown>` |
|  -1.1% |    -9 | 60.2% → 60.9% | 822 → 813 | `CompileBroker::invoke_compiler_on_method(CompileTask*)`                              | `<unknown>` |
| -25.7% |    -9 |   2.6% → 1.9% |   35 → 26 | `LinearScan::allocate_registers()`                                                    | `<unknown>` |
| -32.1% |    -9 |   2.0% → 1.4% |   28 → 19 | `LinearScanWalker::activate_current()`                                                | `<unknown>` |
| -27.3% |    -9 |   2.4% → 1.8% |   33 → 24 | `PhaseIdealLoop::build_loop_late(VectorSet&, Node_List&, Node_Stack&)`                | `<unknown>` |
| -14.9% |    -7 |   3.4% → 3.0% |   47 → 40 | `GraphBuilder::invoke(Bytecodes::Code)`                                               | `<unknown>` |
| -14.6% |    -6 |   3.0% → 2.6% |   41 → 35 | `GraphBuilder::try_inline(ciMethod*, bool, bool, Bytecodes::Code, Instruction*)`      | `<unknown>` |
| -14.6% |    -6 |   3.0% → 2.6% |   41 → 35 | `GraphBuilder::try_inline_full(ciMethod*, bool, bool, Bytecodes::Code, Instruction*)` | `<unknown>` |
| -46.2% |    -6 |   1.0% → 0.5% |    13 → 7 | `LIR_Assembler::record_non_safepoint_debug_info()`                                    | `<unknown>` |
|  -7.3% |    -6 |   6.0% → 5.7% |   82 → 76 | `LinearScan::do_linear_scan()`                                                        | `<unknown>` |
| -26.1% |    -6 |   1.7% → 1.3% |   23 → 17 | `PhaseIdealLoop::split_if_with_blocks(VectorSet&, Node_Stack&)`                       | `<unknown>` |

##### Native

|  Change | Delta |             % |   Samples | Function                                                                                                          | Location    |
| ------: | ----: | ------------: | --------: | ----------------------------------------------------------------------------------------------------------------- | ----------- |
|   -2.1% |   -19 | 67.2% → 67.3% | 918 → 899 | `Thread::call_run()`                                                                                              | `<unknown>` |
|   -2.1% |   -19 | 67.3% → 67.4% | 919 → 900 | `_pthread_start`                                                                                                  | `<unknown>` |
|   -2.1% |   -19 | 67.2% → 67.3% | 918 → 899 | `thread_native_entry(Thread*)`                                                                                    | `<unknown>` |
|   -2.1% |   -19 | 67.3% → 67.4% | 919 → 900 | `thread_start`                                                                                                    | `<unknown>` |
|  -18.3% |   -13 |   5.2% → 4.3% |   71 → 58 | `WorkerThread::run()`                                                                                             | `<unknown>` |
|  -29.4% |   -10 |   2.5% → 1.8% |   34 → 24 | `InstanceKlass::link_class_impl(JavaThread*)`                                                                     | `<unknown>` |
|  -23.5% |    -8 |   2.5% → 1.9% |   34 → 26 | `InstanceKlass::initialize_impl(JavaThread*)`                                                                     | `<unknown>` |
|  -42.1% |    -8 |   1.4% → 0.8% |   19 → 11 | `Parse::do_field_access(bool, bool)`                                                                              | `<unknown>` |
|  -31.8% |    -7 |   1.6% → 1.1% |   22 → 15 | `InterpreterRuntime::_new(JavaThread*, ConstantPool*, int)`                                                       | `<unknown>` |
|  -22.7% |    -5 |   1.6% → 1.3% |   22 → 17 | `ClassVerifier::verify_method(methodHandle const&, JavaThread*)`                                                  | `<unknown>` |
|  -29.4% |    -5 |   1.2% → 0.9% |   17 → 12 | `Dict::Insert(void*, void*, bool)`                                                                                | `<unknown>` |
| removed |    -5 |   0.4% → 0.0% |     5 → 0 | `G1BarrierSetC2::post_barrier(GraphKit*, Node*, Node*, Node*, Node*, unsigned int, Node*, BasicType, bool) const` | `<unknown>` |
|  -55.6% |    -5 |   0.7% → 0.3% |     9 → 4 | `Parse::do_get_xxx(Node*, ciField*, bool)`                                                                        | `<unknown>` |
|  -11.1% |    -5 |   3.3% → 3.0% |   45 → 40 | `PredictedCallGenerator::generate(JVMState*)`                                                                     | `<unknown>` |
|  -55.6% |    -5 |   0.7% → 0.3% |     9 → 4 | `SignatureStream::find_symbol()`                                                                                  | `<unknown>` |
|  -50.0% |    -5 |   0.7% → 0.4% |    10 → 5 | `SymbolTable::new_symbol(char const*, int)`                                                                       | `<unknown>` |
|  -55.6% |    -5 |   0.7% → 0.3% |     9 → 4 | `VMThread::inner_execute(VM_Operation*)`                                                                          | `<unknown>` |
|  -55.6% |    -5 |   0.7% → 0.3% |     9 → 4 | `VMThread::run()`                                                                                                 | `<unknown>` |
|  -21.7% |    -5 |   1.7% → 1.3% |   23 → 18 | `Verifier::verify(InstanceKlass*, bool, JavaThread*)`                                                             | `<unknown>` |
|  -35.7% |    -5 |   1.0% → 0.7% |    14 → 9 | `_platform_memset`                                                                                                | `<unknown>` |

##### Ours

| Change | Delta |             % |   Samples | Function                                                                                                                                                                                                                                                 | Location                                                               |
| -----: | ----: | ------------: | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|  -3.0% |   -13 | 32.1% → 31.9% | 439 → 426 | `main(String[])`                                                                                                                                                                                                                                         | `org.jetbrains.kotlin.preloading.Preloader`                            |
|  -3.0% |   -13 | 32.1% → 31.9% | 439 → 426 | `run(String[])`                                                                                                                                                                                                                                          | `org.jetbrains.kotlin.preloading.Preloader`                            |
| -23.4% |   -11 |   3.4% → 2.7% |   47 → 36 | `resolveCallAndSelectCandidate$default(FirCallResolver, FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)`                                                                                                           | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`               |
| -23.4% |   -11 |   3.4% → 2.7% |   47 → 36 | `resolveCallAndSelectCandidate(FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext)`                                                                                                                                                 | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`               |
| -20.4% |   -11 |   4.0% → 3.2% |   54 → 43 | `resumeTask(TowerResolveManager$SuspendedResolverTask)`                                                                                                                                                                                                  | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`     |
| -19.3% |   -11 |   4.2% → 3.4% |   57 → 46 | `runResolver$default(FirTowerResolver, CallInfo, ResolutionContext, CandidateCollector, CandidateFactory, int, Object)`                                                                                                                                  | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`        |
| -19.6% |   -11 |   4.1% → 3.4% |   56 → 45 | `runResolver(CallInfo, ResolutionContext, CandidateCollector, CandidateFactory)`                                                                                                                                                                         | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`        |
| -19.6% |   -11 |   4.1% → 3.4% |   56 → 45 | `runResolver(CallInfo, ResolutionContext, CandidateCollector, TowerResolveManager, CandidateFactory)`                                                                                                                                                    | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`        |
| -20.4% |   -11 |   4.0% → 3.2% |   54 → 43 | `runTasks()`                                                                                                                                                                                                                                             | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`     |
| -20.0% |   -10 |   3.7% → 3.0% |   50 → 40 | `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)`                                                                                                                                     | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask` |
| -17.5% |   -10 |   4.2% → 3.5% |   57 → 47 | `collectCandidates$default(FirCallResolver, FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`               |
| -17.5% |   -10 |   4.2% → 3.5% |   57 → 47 | `collectCandidates(FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext)`                                       | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`               |
|  -2.8% |   -10 | 25.8% → 25.6% | 352 → 342 | `exec(MessageCollector, Services, CommonCompilerArguments)`                                                                                                                                                                                              | `org.jetbrains.kotlin.cli.common.CLICompiler`                          |
| -20.0% |   -10 |   3.7% → 3.0% |   50 → 40 | `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)`                                                                                                                                                                     | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask` |
|  -2.6% |    -9 | 25.1% → 25.0% | 343 → 334 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)`                                                                                                                                                                                   | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                           |
|  -2.6% |    -9 | 25.1% → 25.0% | 343 → 334 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)`                                                                                                                                                                                    | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                           |
|  -2.5% |    -9 | 26.3% → 26.2% | 359 → 350 | `doMain(CLICompiler, String[])`                                                                                                                                                                                                                          | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`                |
|  -2.6% |    -9 | 25.1% → 25.0% | 343 → 334 | `execImpl(MessageCollector, Services, CommonCompilerArguments)`                                                                                                                                                                                          | `org.jetbrains.kotlin.cli.common.CLICompiler`                          |
|  -2.6% |    -9 | 25.0% → 24.9% | 342 → 333 | `execute(CommonCompilerArguments, Services, MessageCollector)`                                                                                                                                                                                           | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`                |
|  -2.6% |    -9 | 25.0% → 24.9% | 342 → 333 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)`                                                                                                            | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`                |

##### Standard library

|  Change | Delta |             % |   Samples | Function                                                                        | Location                                              |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------- | ----------------------------------------------------- |
|  -17.5% |   -10 |   4.2% → 3.5% |   57 → 47 | `resumeWith(Object)`                                                            | `kotlin.coroutines.jvm.internal.BaseContinuationImpl` |
|   -2.5% |    -9 | 26.4% → 26.3% | 360 → 351 | `invoke(Object, Object, Object)`                                                | `java.lang.invoke.LambdaForm$MH.0x0000007001009400`   |
|   -2.5% |    -9 | 26.4% → 26.3% | 360 → 351 | `invoke(Object, Object[])`                                                      | `java.lang.reflect.Method`                            |
|   -2.5% |    -9 | 26.4% → 26.3% | 360 → 351 | `invoke(Object, Object[])`                                                      | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
|   -2.5% |    -9 | 26.4% → 26.3% | 360 → 351 | `invokeExact_MT(Object, Object, Object, Object)`                                | `java.lang.invoke.Invokers$Holder`                    |
|   -2.5% |    -9 | 26.4% → 26.3% | 360 → 351 | `invokeImpl(Object, Object[])`                                                  | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
|   -2.5% |    -9 | 26.4% → 26.3% | 360 → 351 | `invokeStatic(Object, Object)`                                                  | `java.lang.invoke.LambdaForm$DMH.0x0000007001008000`  |
| removed |    -6 |   0.4% → 0.0% |     6 → 0 | `allocateInstance(Object)`                                                      | `java.lang.invoke.DirectMethodHandle`                 |
|   -8.6% |    -6 |   5.1% → 4.8% |   70 → 64 | `read(byte[], int, int)`                                                        | `java.util.zip.InflaterInputStream`                   |
|   -7.2% |    -5 |   5.1% → 4.8% |   69 → 64 | `inflate(byte[], int, int)`                                                     | `java.util.zip.Inflater`                              |
|   -7.4% |    -5 |   5.0% → 4.7% |   68 → 63 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)`                   | `java.util.zip.Inflater`                              |
| removed |    -4 |   0.3% → 0.0% |     4 → 0 | `allocateInstance(Class)`                                                       | `jdk.internal.misc.Unsafe`                            |
| removed |    -4 |   0.3% → 0.0% |     4 → 0 | `linkToTargetMethod(Object, Object, Object)`                                    | `java.lang.invoke.Invokers$Holder`                    |
| removed |    -4 |   0.3% → 0.0% |     4 → 0 | `newInvokeSpecial(Object, Object, Object)`                                      | `java.lang.invoke.DirectMethodHandle$Holder`          |
|   -4.7% |    -3 |   4.7% → 4.6% |   64 → 61 | `defineClass(String, byte[], int, int)`                                         | `java.lang.ClassLoader`                               |
|   -4.8% |    -3 |   4.5% → 4.4% |   62 → 59 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` | `java.lang.ClassLoader`                               |
|  -75.0% |    -3 |   0.3% → 0.1% |     4 → 1 | `linkToTargetMethod(Object, Object)`                                            | `java.lang.invoke.Invokers$Holder`                    |
| removed |    -3 |   0.2% → 0.0% |     3 → 0 | `newInstance(Object[])`                                                         | `java.lang.reflect.Constructor`                       |
| removed |    -3 |   0.2% → 0.0% |     3 → 0 | `newInstanceWithCaller(Object[], boolean, Class)`                               | `java.lang.reflect.Constructor`                       |
|  -75.0% |    -3 |   0.3% → 0.1% |     4 → 1 | `newInvokeSpecial(Object, Object)`                                              | `java.lang.invoke.DirectMethodHandle$Holder`          |

##### Garbage collector

|  Change | Delta |           % | Samples | Function                                                                                                                                                    | Location    |
| ------: | ----: | ----------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -38.7% |   -12 | 2.3% → 1.4% | 31 → 19 | `G1EvacuateRegionsBaseTask::work(unsigned int)`                                                                                                             | `<unknown>` |
|  -80.0% |   -12 | 1.1% → 0.2% |  15 → 3 | `G1EvacuateRegionsTask::evacuate_live_objects(G1ParScanThreadState*, unsigned int)`                                                                         | `<unknown>` |
|  -80.0% |   -12 | 1.1% → 0.2% |  15 → 3 | `G1ParEvacuateFollowersClosure::do_void()`                                                                                                                  | `<unknown>` |
| removed |   -12 | 0.9% → 0.0% |  12 → 0 | `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)`                       | `<unknown>` |
|  -42.3% |   -11 | 1.9% → 1.1% | 26 → 15 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                                                                                               | `<unknown>` |
|  -37.5% |    -6 | 1.2% → 0.7% | 16 → 10 | `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)`                                                                     | `<unknown>` |
|  -45.5% |    -5 | 0.8% → 0.4% |  11 → 6 | `G1CMTask::drain_local_queue(bool)`                                                                                                                         | `<unknown>` |
|  -66.7% |    -4 | 0.4% → 0.1% |   6 → 2 | `G1ParallelCleaningTask::work(unsigned int)`                                                                                                                | `<unknown>` |
|  -33.3% |    -4 | 0.9% → 0.6% |  12 → 8 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)`                              | `<unknown>` |
|  -20.0% |    -3 | 1.1% → 0.9% | 15 → 12 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)`                                                       | `<unknown>` |
|  -11.1% |    -2 | 1.3% → 1.2% | 18 → 16 | `G1CMConcurrentMarkingTask::work(unsigned int)`                                                                                                             | `<unknown>` |
|  -11.1% |    -2 | 1.3% → 1.2% | 18 → 16 | `G1CMTask::do_marking_step(double, bool, bool)`                                                                                                             | `<unknown>` |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `G1CMTask::make_reference_grey(oopDesc*)`                                                                                                                   | `<unknown>` |
|  -13.3% |    -2 | 1.1% → 1.0% | 15 → 13 | `G1EvacuateRegionsTask::scan_roots(G1ParScanThreadState*, unsigned int)`                                                                                    | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `G1ParScanThreadState::start_partial_objarray(G1HeapRegionAttr, oopDesc*, oopDesc*)`                                                                        | `<unknown>` |
|  -12.5% |    -2 | 1.2% → 1.0% | 16 → 14 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)`                                             | `<unknown>` |
|  -12.5% |    -2 | 1.2% → 1.0% | 16 → 14 | `G1RebuildRSAndScrubTask::work(unsigned int)`                                                                                                               | `<unknown>` |
|  -14.3% |    -2 | 1.0% → 0.9% | 14 → 12 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)`                                                                                            | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>(narrowOop*)`                                                                                        | `<unknown>` |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*, MemRegion)` | `<unknown>` |

##### JIT

|  Change | Delta |           % | Samples | Function                  | Location    |
| ------: | ----: | ----------: | ------: | ------------------------- | ----------- |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `I2C/C2I adapters(0xbb)`  | `<unknown>` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `vtable stub`             | `<unknown>` |
|  -33.3% |    -1 | 0.2% → 0.1% |   3 → 2 | `I2C/C2I adapters`        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `I2C/C2I adapters(0x)`    | `<unknown>` |
|  -50.0% |    -1 |        0.1% |   2 → 1 | `I2C/C2I adapters(0xbbb)` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------- | ----------- |
| +37.9% |   +11 | 100.0% | 29 → 40 | `ClassFileParser::parse_constant_pool(ClassFileStream const*, ConstantPool*, int, JavaThread*)` | `<unknown>` |

##### `completeCall(FirExpression, ResolutionMode, boolean)` (`org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                             | Location                                                                                      |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
|  +28.6% |    +8 | 96.6% → 90.0% | 28 → 36 | `transformFunctionCallInternal$org_jetbrains_kotlin_resolve(FirFunctionCall, ResolutionMode, FirExpressionsResolveTransformer$CallResolutionMode)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |
| +300.0% |    +3 |  3.4% → 10.0% |   1 → 4 | `completeCall$default(FirCallCompleter, FirExpression, ResolutionMode, boolean, int, Object)`                                                      | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`                                 |

##### `ClassFileParser::ClassFileParser(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const*, ClassFileParser::Publicity, JavaThread*)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                             | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------ | ----------- |
| +20.8% |   +10 | 100.0% | 48 → 58 | `KlassFactory::create_from_stream(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const&, JavaThread*)` | `<unknown>` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.FirFunctionCall`)

|  Change | Delta |             % | Samples | Caller                                                                                      | Location                                                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| +100.0% |    +4 | 30.8% → 34.8% |   4 → 8 | `checkElement(FirElement)`                                                                  | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |
|     new |    +3 |  0.0% → 13.0% |   0 → 3 | `acceptChildren(FirVisitor, Object)`                                                        | `org.jetbrains.kotlin.fir.expressions.impl.FirResolvedArgumentList`                     |
| +100.0% |    +3 | 23.1% → 26.1% |   3 → 6 | `convertToIrExpression$org_jetbrains_kotlin_fir2ir(FirExpression, boolean, ConeKotlinType)` | `org.jetbrains.kotlin.fir.backend.Fir2IrVisitor`                                        |
| +200.0% |    +2 |  7.7% → 13.0% |   1 → 3 | `acceptChildren(FirVisitor, Object)`                                                        | `org.jetbrains.kotlin.fir.declarations.impl.FirPropertyImpl`                            |
|  +50.0% |    +2 | 30.8% → 26.1% |   4 → 6 | `acceptChildren(FirVisitor, Object)`                                                        | `org.jetbrains.kotlin.fir.expressions.impl.FirContractCallBlock`                        |

##### `ClassFileParser::parse_constant_pool(ClassFileStream const*, ConstantPool*, int, JavaThread*)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                               | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------- | ----------- |
| +26.5% |    +9 | 100.0% | 34 → 43 | `ClassFileParser::parse_stream(ClassFileStream const*, JavaThread*)` | `<unknown>` |

##### `PhaseCCP::push_child_nodes_to_worklist(Unique_Node_List&, Node*) const` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                              | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------- | ----------- |
| +142.9% |   +10 | 87.5% → 100.0% |  7 → 17 | `PhaseCCP::analyze()`               | `<unknown>` |
| removed |    -1 |   12.5% → 0.0% |   1 → 0 | `PhaseCCP::PhaseCCP(PhaseIterGVN*)` | `<unknown>` |

##### `PhaseCCP::push_more_uses(Unique_Node_List&, Node*, Node const*) const` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                   | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| +900.0% |    +9 | 100.0% |  1 → 10 | `PhaseCCP::push_child_nodes_to_worklist(Unique_Node_List&, Node*) const` | `<unknown>` |

##### `PhaseCFG::do_global_code_motion()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| +32.1% |    +9 | 100.0% | 28 → 37 | `Compile::Code_Gen()` | `<unknown>` |

##### `PhaseCFG::global_code_motion()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| +36.0% |    +9 | 100.0% | 25 → 34 | `PhaseCFG::do_global_code_motion()` | `<unknown>` |

##### `SymbolTable::do_lookup(char const*, int, unsigned long)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                  | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
|  +66.7% |    +8 | 66.7% → 74.1% | 12 → 20 | `SymbolTable::lookup_only(char const*, int, unsigned int&)`                                             | `<unknown>` |
| +150.0% |    +3 | 11.1% → 18.5% |   2 → 5 | `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)` | `<unknown>` |
|  -75.0% |    -3 |  22.2% → 3.7% |   4 → 1 | `SymbolTable::new_symbol(char const*, int)`                                                             | `<unknown>` |
|     new |    +1 |   0.0% → 3.7% |   0 → 1 | `SymbolTable::new_symbol(Symbol const*, int, int)`                                                      | `<unknown>` |

##### `KlassFactory::create_from_stream(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const&, JavaThread*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                                                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +5 |   0.0% → 8.1% |   0 → 5 | `ClassLoader::load_class(Symbol*, bool, JavaThread*)`                                                                      | `<unknown>` |
|  +7.8% |    +4 | 94.4% → 88.7% | 51 → 55 | `SystemDictionary::resolve_class_from_stream(ClassFileStream*, Symbol*, Handle, ClassLoadInfo const&, JavaThread*)`        | `<unknown>` |
| -33.3% |    -1 |   5.6% → 3.2% |   3 → 2 | `SystemDictionary::resolve_hidden_class_from_stream(ClassFileStream*, Symbol*, Handle, ClassLoadInfo const&, JavaThread*)` | `<unknown>` |

##### `PhaseCCP::analyze()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------- | ----------- |
| +66.7% |    +8 | 100.0% | 12 → 20 | `PhaseCCP::PhaseCCP(PhaseIterGVN*)` | `<unknown>` |

##### `PhaseMacroExpand::expand_macro_nodes()` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                | Location    |
| ------: | ----: | -----: | ------: | --------------------- | ----------- |
| +100.0% |    +8 | 100.0% |  8 → 16 | `Compile::Optimize()` | `<unknown>` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.FirArgumentList`)

|  Change | Delta |              % | Samples | Caller                               | Location                                                              |
| ------: | ----: | -------------: | ------: | ------------------------------------ | --------------------------------------------------------------------- |
| +140.0% |    +7 | 100.0% → 92.3% |  5 → 12 | `acceptChildren(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.expressions.impl.FirFunctionCallImpl`       |
|     new |    +1 |    0.0% → 7.7% |   0 → 1 | `acceptChildren(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.expressions.impl.FirAnnotationCallImpl`     |
|     new |    +1 |    0.0% → 7.7% |   0 → 1 | `acceptChildren(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.expressions.impl.FirImplicitInvokeCallImpl` |

##### `acceptChildren(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.impl.FirResolvedArgumentList`)

|  Change | Delta |              % | Samples | Caller                            | Location                                                                                                                |
| ------: | ----: | -------------: | ------: | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| +120.0% |    +6 | 100.0% → 84.6% |  5 → 11 | `visitNestedElements(FirElement)` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`                                       |
|     new |    +2 |   0.0% → 15.4% |   0 → 2 | `visitElement(FirElement, Set)`   | `org.jetbrains.kotlin.fir.analysis.collectors.components.ControlFlowAnalysisDiagnosticComponent$LocalPropertyCollector` |

##### `completeIsSubTypeOf(TypeCheckerState, TypeSystemContext, KotlinTypeMarker, KotlinTypeMarker, boolean)` (`org.jetbrains.kotlin.types.AbstractTypeChecker`)

|  Change | Delta |      % | Samples | Caller                                                                       | Location                                         |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------------------- | ------------------------------------------------ |
| +133.3% |    +8 | 100.0% |  6 → 14 | `isSubtypeOf(TypeCheckerState, KotlinTypeMarker, KotlinTypeMarker, boolean)` | `org.jetbrains.kotlin.types.AbstractTypeChecker` |

##### `fixVariable(ConstraintSystemCompletionContext, VariableWithConstraints)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

| Change | Delta |             % | Samples | Caller                                                                                              | Location                                                               |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|    new |    +8 | 0.0% → 100.0% |   0 → 8 | `fixVariableIfReady(ConstraintSystemCompletionContext, VariableFixationFinder$VariableForFixation)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `fixVariableIfReady(ConstraintSystemCompletionContext, VariableFixationFinder$VariableForFixation)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

| Change | Delta |             % | Samples | Caller                                                                                                                                                                       | Location                                                               |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|    new |    +8 | 0.0% → 100.0% |   0 → 8 | `runCompletion(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `isSubtypeOf(TypeCheckerState, KotlinTypeMarker, KotlinTypeMarker, boolean)` (`org.jetbrains.kotlin.types.AbstractTypeChecker`)

|  Change | Delta |             % | Samples | Caller                                                                                                                              | Location                                                                                                           |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| +300.0% |    +6 | 33.3% → 57.1% |   2 → 8 | `isSubtypeOf$default(AbstractTypeChecker, TypeCheckerState, KotlinTypeMarker, KotlinTypeMarker, boolean, int, Object)`              | `org.jetbrains.kotlin.types.AbstractTypeChecker`                                                                   |
| +150.0% |    +6 | 66.7% → 71.4% |  4 → 10 | `runIsSubtypeOf$isSubtypeOf(ConstraintInjector$TypeCheckerStateForConstraintInjector, KotlinTypeMarker, boolean, KotlinTypeMarker)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |

##### `visitArgumentList(FirArgumentList, Object)` (`org.jetbrains.kotlin.fir.visitors.FirVisitor`)

|  Change | Delta |      % | Samples | Caller                       | Location                                               |
| ------: | ----: | -----: | ------: | ---------------------------- | ------------------------------------------------------ |
| +160.0% |    +8 | 100.0% |  5 → 13 | `accept(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.expressions.FirArgumentList` |

##### `CompileQueue::get(CompilerThread*)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                  | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------- | ----------- |
| +63.6% |    +7 | 100.0% | 11 → 18 | `CompileBroker::compiler_thread_loop()` | `<unknown>` |

##### `Matcher::xform(Node*, int)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location    |
| -----: | ----: | -----: | ------: | ------------------ | ----------- |
| +21.2% |    +7 | 100.0% | 33 → 40 | `Matcher::match()` | `<unknown>` |

##### `PhaseChaitin::elide_copy(Node*, int, Block*, Node_List*, Node_List*, bool)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                       | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------- | ----------- |
| +116.7% |    +7 | 100.0% |  6 → 13 | `PhaseChaitin::post_allocate_copy_removal()` | `<unknown>` |

##### `Compilation::build_hir()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
|  +8.5% |    +6 | 100.0% | 71 → 77 | `Compilation::compile_java_method()` | `<unknown>` |

##### `Matcher::Label_Root(Node const*, State*, Node*, Node*&)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                    | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- | ----------- |
| +150.0% |    +6 |        100.0% |  4 → 10 | `Matcher::match_tree(Node const*)`                        | `<unknown>` |
| +133.3% |    +4 | 75.0% → 70.0% |   3 → 7 | `Matcher::Label_Root(Node const*, State*, Node*, Node*&)` | `<unknown>` |

##### `Matcher::match_tree(Node const*)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------- | ----------- |
|  +57.1% |    +8 | 87.5% → 100.0% | 14 → 22 | `Matcher::xform(Node*, int)`          | `<unknown>` |
| removed |    -2 |   12.5% → 0.0% |   2 → 0 | `Matcher::match_sfpt(SafePointNode*)` | `<unknown>` |

##### `PhaseCCP::PhaseCCP(PhaseIterGVN*)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| +42.9% |    +6 | 100.0% | 14 → 20 | `Compile::Optimize()` | `<unknown>` |

##### `Compile::Code_Gen()` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                                                             | Location    |
| -----: | ----: | -----: | --------: | ------------------------------------------------------------------ | ----------- |
|  +1.7% |    +5 | 100.0% | 286 → 291 | `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` | `<unknown>` |

##### `Compile::remove_speculative_types(PhaseIterGVN&)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                | Location    |
| ------: | ----: | -----: | ------: | --------------------- | ----------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `Compile::Optimize()` | `<unknown>` |

##### `MachNode::rematerialize() const` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| +200.0% |    +4 | 66.7% → 75.0% |   2 → 6 | `PhaseChaitin::Split(unsigned int, ResourceArea*)` | `<unknown>` |
|     new |    +2 |  0.0% → 25.0% |   0 → 2 | `PhaseChaitin::build_ifg_physical(ResourceArea*)`  | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `PhaseChaitin::Register_Allocate()`                | `<unknown>` |

##### `Node_Backward_Iterator::next()` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                             | Location    |
| -----: | ----: | -------------: | ------: | -------------------------------------------------- | ----------- |
|    new |    +4 |   0.0% → 50.0% |   0 → 4 | `PhaseCFG::global_code_motion()`                   | `<unknown>` |
| +33.3% |    +1 | 100.0% → 50.0% |   3 → 4 | `PhaseCFG::schedule_late(VectorSet&, Node_Stack&)` | `<unknown>` |

##### `OopMapSort::sort()` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                            | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `ImmutableOopMap::ImmutableOopMap(OopMap const*)` | `<unknown>` |

##### `PhaseCFG::partial_latency_of_defs(Node*)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                              | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------- | ----------- |
| +200.0% |    +6 | 75.0% → 100.0% |   3 → 9 | `PhaseCFG::global_code_motion()`    | `<unknown>` |
| removed |    -1 |   25.0% → 0.0% |   1 → 0 | `PhaseCFG::do_global_code_motion()` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early(VectorSet&, Node_List&, Node_Stack&)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                 | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------- | ----------- |
| +50.0% |    +5 | 100.0% | 10 → 15 | `PhaseIdealLoop::build_and_optimize()` | `<unknown>` |

##### `ClassFileParser::parse_stream(ClassFileStream const*, JavaThread*)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                                                         | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +15.2% |    +7 | 100.0% | 46 → 53 | `ClassFileParser::ClassFileParser(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const*, ClassFileParser::Publicity, JavaThread*)` | `<unknown>` |

##### `SymbolTable::lookup_only(char const*, int, unsigned int&)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                  | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
| +38.9% |    +7 | 100.0% | 18 → 25 | `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)` | `<unknown>` |

##### `__psynch_cvwait` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                      | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| +87.5% |    +7 | 100.0% |  8 → 15 | `PlatformMonitor::wait(unsigned long long)` | `<unknown>` |

##### `CompiledIC::set_to_monomorphic(CompiledICInfo&)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                                                                                 | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| +300.0% |    +6 | 100.0% |   2 → 8 | `SharedRuntime::resolve_sub_helper_internal(methodHandle, frame const&, CompiledMethod*, bool, bool, Handle, CallInfo&, Bytecodes::Code, JavaThread*)` | `<unknown>` |

##### `InterpreterRuntime::resolve_from_cache(JavaThread*, Bytecodes::Code)` (`<unknown>`)

| Change | Delta |           % | Samples | Caller       | Location                                                          |
| -----: | ----: | ----------: | ------: | ------------ | ----------------------------------------------------------------- |
|    new |    +1 | 0.0% → 3.2% |   0 → 1 | `<clinit>()` | `kotlin.reflect.jvm.internal.impl.metadata.deserialization.Flags` |
|    new |    +1 | 0.0% → 3.2% |   0 → 1 | `<clinit>()` | `kotlinx.coroutines.Dispatchers`                                  |
|    new |    +1 | 0.0% → 3.2% |   0 → 1 | `<clinit>()` | `org.jetbrains.kotlin.diagnostics.LightTreePositioningStrategies` |
|    new |    +1 | 0.0% → 3.2% |   0 → 1 | `<clinit>()` | `org.jetbrains.kotlin.fir.analysis.diagnostics.FirErrors`         |
|    new |    +1 | 0.0% → 3.2% |   0 → 1 | `<clinit>()` | `sun.security.util.SecurityProviderConstants`                     |

##### `SignatureStream::SignatureStream(Symbol const*, bool)` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                                                                                                       | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `ciSignature::ciSignature(ciKlass*, constantPoolHandle const&, ciSymbol*)`                                                   | `<unknown>` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `ClassVerifier::translate_signature(Symbol*, sig_as_verification_types*)`                                                    | `<unknown>` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `ClassVerifier::verify_field_instructions(RawBytecodeStream*, StackMapFrame*, constantPoolHandle const&, bool, JavaThread*)` | `<unknown>` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `SystemDictionary::find_instance_or_array_klass(Thread*, Symbol*, Handle, Handle)`                                           | `<unknown>` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `SystemDictionary::find_method_handle_type(Symbol*, Klass*, JavaThread*)`                                                    | `<unknown>` |

##### `ClassLoader::load_class(Symbol*, bool, JavaThread*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `SystemDictionary::load_instance_class_impl(Symbol*, Handle, JavaThread*)` | `<unknown>` |

##### `ClassVerifier::verify_field_instructions(RawBytecodeStream*, StackMapFrame*, constantPoolHandle const&, bool, JavaThread*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                           | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------- | ----------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `ClassVerifier::verify_method(methodHandle const&, JavaThread*)` | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>(DIR_Chunk* const&)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                          | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +100.0% |    +6 | 54.5% → 75.0% |  6 → 12 | `DebugInformationRecorder::describe_scope(int, methodHandle const&, ciMethod*, int, bool, bool, bool, bool, bool, bool, DebugToken*, DebugToken*, DebugToken*)` | `<unknown>` |
|  -20.0% |    -1 | 45.5% → 25.0% |   5 → 4 | `DebugInformationRecorder::serialize_scope_values(GrowableArray<ScopeValue*>*)`                                                                                 | `<unknown>` |

##### `InstanceKlass::find_method_index(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                                                | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +35.7% |    +5 | 77.8% → 82.6% | 14 → 19 | `InstanceKlass::uncached_lookup_method(Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::PrivateLookupMode) const`                                      | `<unknown>` |
|     new |    +1 |   0.0% → 4.3% |   0 → 1 | `InstanceKlass::find_local_method(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)` | `<unknown>` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `InstanceKlass::initialize_impl(JavaThread*)`                                                                                                                         | `<unknown>` |

##### `Monitor::wait(unsigned long long)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| +45.5% |    +5 | 100.0% | 11 → 16 | `CompileQueue::get(CompilerThread*)` | `<unknown>` |

##### `Parse::do_ifnull(BoolTest::mask, Node*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------- | ----------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `Parse::do_one_bytecode()` | `<unknown>` |

##### `SharedRuntime::resolve_sub_helper_internal(methodHandle, frame const&, CompiledMethod*, bool, bool, Handle, CallInfo&, Bytecodes::Code, JavaThread*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                       | Location    |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------ | ----------- |
| +125.0% |    +5 | 100.0% |   4 → 9 | `SharedRuntime::resolve_sub_helper(bool, bool, JavaThread*)` | `<unknown>` |

##### `SystemDictionary::load_instance_class(Symbol*, Handle, JavaThread*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                   | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------- | ----------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `SystemDictionary::resolve_instance_class_or_null(Symbol*, Handle, Handle, JavaThread*)` | `<unknown>` |

##### `SystemDictionary::load_instance_class_impl(Symbol*, Handle, JavaThread*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                | Location    |
| ------: | ----: | -----: | ------: | --------------------------------------------------------------------- | ----------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `SystemDictionary::load_instance_class(Symbol*, Handle, JavaThread*)` | `<unknown>` |

##### `acceptChildren(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.impl.FirFunctionCallImpl`)

|  Change | Delta |              % | Samples | Caller                            | Location                                                                                                                |
| ------: | ----: | -------------: | ------: | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| +100.0% |    +5 | 100.0% → 83.3% |  5 → 10 | `visitNestedElements(FirElement)` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`                                       |
|     new |    +2 |   0.0% → 16.7% |   0 → 2 | `visitElement(FirElement, Set)`   | `org.jetbrains.kotlin.fir.analysis.collectors.components.ControlFlowAnalysisDiagnosticComponent$LocalPropertyCollector` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.FirReturnExpression`)

|  Change | Delta |             % | Samples | Caller                               | Location                                                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------ | --------------------------------------------------------------------------------------- |
| +200.0% |    +4 | 20.0% → 37.5% |   2 → 6 | `toIrStatement(FirStatement)`        | `org.jetbrains.kotlin.fir.backend.Fir2IrVisitor`                                        |
|  +42.9% |    +3 | 70.0% → 62.5% |  7 → 10 | `acceptChildren(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.expressions.impl.FirBlockImpl`                                |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `acceptChildren(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.expressions.impl.FirSingleExpressionBlock`                    |
|  -50.0% |    -1 |  20.0% → 6.3% |   2 → 1 | `checkElement(FirElement)`           | `org.jetbrains.kotlin.fir.analysis.collectors.CheckerRunningDiagnosticCollectorVisitor` |

##### `addConstraintIfCompatible(ConstraintSystemBuilder, KotlinTypeMarker, KotlinTypeMarker, ConstraintPosition, ConstraintKind)` (`org.jetbrains.kotlin.resolve.calls.inference.ConstraintSystemBuilderKt`)

| Change | Delta |      % | Samples | Caller                                                                                                              | Location                                                                 |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| +85.7% |    +6 | 100.0% |  7 → 13 | `addSubtypeConstraintIfCompatible(ConstraintSystemBuilder, KotlinTypeMarker, KotlinTypeMarker, ConstraintPosition)` | `org.jetbrains.kotlin.resolve.calls.inference.ConstraintSystemBuilderKt` |

##### `addSubtypeConstraintIfCompatible(ConstraintSystemBuilder, KotlinTypeMarker, KotlinTypeMarker, ConstraintPosition)` (`org.jetbrains.kotlin.resolve.calls.inference.ConstraintSystemBuilderKt`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                 | Location                                                                  |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| +100.0% |    +5 | 71.4% → 76.9% |  5 → 10 | `checkApplicabilityForArgumentType(ArgumentCheckingProcessor$ArgumentContext, ConeResolutionAtom, ConeKotlinType, ConstraintPosition)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ArgumentCheckingProcessor` |
|  +50.0% |    +1 | 28.6% → 23.1% |   2 → 3 | `addConstraintFromExpectedType(Candidate, ConeKotlinType, ResolutionMode)`                                                             | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`             |

##### `applyArgumentsWithReorderingIfNeeded(IrMemberAccessExpression, CallAndReferenceGenerator$ReceiverInfo, FirCall)` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`)

|  Change | Delta |      % | Samples | Caller                                                                                                      | Location                                                                |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `applyCallArguments(IrExpression, FirStatement, FirCallableSymbol, CallAndReferenceGenerator$ReceiverInfo)` | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator` |

##### `applyCallArguments(IrExpression, FirStatement, FirCallableSymbol, CallAndReferenceGenerator$ReceiverInfo)` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`)

|  Change | Delta |      % | Samples | Caller                                                                                                  | Location                                                                |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `applyReceiversAndArguments(IrExpression, FirStatement, FirCallableSymbol, IrExpression, IrExpression)` | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator` |

##### `applyReceiversAndArguments$default(CallAndReferenceGenerator, IrExpression, FirStatement, FirCallableSymbol, IrExpression, IrExpression, int, Object)` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`)

|  Change | Delta |              % | Samples | Caller                                                                                                             | Location                                                                |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| +500.0% |    +5 | 100.0% → 85.7% |   1 → 6 | `convertToIrCall(FirQualifiedAccessExpression, ConeKotlinType, IrExpression, IrDynamicOperator, boolean, boolean)` | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `convertToIrAnnotation(FirAnnotation)`                                                                             | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator` |

##### `applyReceiversAndArguments(IrExpression, FirStatement, FirCallableSymbol, IrExpression, IrExpression)` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`)

|  Change | Delta |      % | Samples | Caller                                                                                                                                                  | Location                                                                |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `applyReceiversAndArguments$default(CallAndReferenceGenerator, IrExpression, FirStatement, FirCallableSymbol, IrExpression, IrExpression, int, Object)` | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator` |

##### `check(CheckerSink, ResolutionContext, Candidate, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.stages.CheckExtensionReceiver`)

|  Change | Delta |      % | Samples | Caller                  | Location                                                                                 |
| ------: | ----: | -----: | ------: | ----------------------- | ---------------------------------------------------------------------------------------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1` |

##### `complete(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

| Change | Delta |      % | Samples | Caller                                                                                                                       | Location                                                      |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| +24.0% |    +6 | 100.0% | 25 → 31 | `runCompletionForCall(Candidate, ConstraintSystemCompletionMode, FirExpression, ConeKotlinType, PostponedArgumentsAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter` |

##### `convertArgument(FirExpression, FirValueParameter, ConeSubstitutor)` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`)

|  Change | Delta |      % | Samples | Caller                                                                                                            | Location                                                                |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `applyArgumentsWithReorderingIfNeeded(IrMemberAccessExpression, CallAndReferenceGenerator$ReceiverInfo, FirCall)` | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator` |

##### `areEqual(Object, Object)` (`kotlin.jvm.internal.Intrinsics`)

|  Change | Delta |            % | Samples | Caller                                                   | Location                                                                                    |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `buildDefaultFlow(CFGNode, Function2)`                   | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer`                                  |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `check(CheckerContext, DiagnosticReporter, FirProperty)` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirDestructuringDeclarationChecker` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `configure(FirLoopBuilder, FirLoopTarget, Function0)`    | `org.jetbrains.kotlin.fir.builder.AbstractRawFirBuilder`                                    |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `convertType(LighterASTNode)`                            | `org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirDeclarationBuilder`            |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `equals(Object)`                                         | `org.jetbrains.kotlin.name.ClassId`                                                         |

##### `findBootstrapClass(String)` (`java.lang.ClassLoader`)

|  Change | Delta |      % | Samples | Caller                             | Location                |
| ------: | ----: | -----: | ------: | ---------------------------------- | ----------------------- |
| +133.3% |    +4 | 100.0% |   3 → 7 | `findBootstrapClassOrNull(String)` | `java.lang.ClassLoader` |

##### `findBootstrapClassOrNull(String)` (`java.lang.ClassLoader`)

|  Change | Delta |              % | Samples | Caller                             | Location                |
| ------: | ----: | -------------: | ------: | ---------------------------------- | ----------------------- |
| +100.0% |    +3 | 100.0% → 85.7% |   3 → 6 | `loadClass(String, boolean)`       | `java.lang.ClassLoader` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `findBootstrapClassOrNull(String)` | `java.lang.System$2`    |

##### `update(byte[], int, int)` (`java.util.zip.CRC32`)

|  Change | Delta |      % | Samples | Caller                   | Location                       |
| ------: | ----: | -----: | ------: | ------------------------ | ------------------------------ |
| +400.0% |    +4 | 100.0% |   1 → 5 | `read(byte[], int, int)` | `java.util.zip.ZipInputStream` |

##### `updateBytes(int, byte[], int, int)` (`java.util.zip.CRC32`)

|  Change | Delta |      % | Samples | Caller                     | Location              |
| ------: | ----: | -----: | ------: | -------------------------- | --------------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `update(byte[], int, int)` | `java.util.zip.CRC32` |

##### `checkNotNullParameter(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|  Change | Delta |            % | Samples | Caller                                                                   | Location                                                                   |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| removed |    -2 | 33.3% → 0.0% |   2 → 0 | `extractValue(AbstractArrayMapOwner)`                                    | `org.jetbrains.kotlin.util.AbstractArrayMapOwner$AbstractArrayMapAccessor` |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `<init>(String, MethodNode, Interpreter, boolean, Function2)`            | `org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer`      |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `<init>(int, int, Object[], MutabilityOwnership)`                        | `kotlinx.collections.immutable.implementations.immutableMap.TrieNode`      |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `areEqual(IrClassifierSymbol, IrClassifierSymbol)`                       | `org.jetbrains.kotlin.ir.symbols.FqNameEqualityChecker`                    |
| removed |    -1 | 16.7% → 0.0% |   1 → 0 | `areEqualTypeConstructors(TypeConstructorMarker, TypeConstructorMarker)` | `org.jetbrains.kotlin.fir.types.ConeTypeContext`                           |

##### `add(Object)` (`java.util.HashSet`)

| Change | Delta |            % | Samples | Caller                                                                     | Location                                                                                           |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `processLabels(TemporaryVariablesEliminationTransformer$ControlFlowGraph)` | `org.jetbrains.kotlin.codegen.optimization.temporaryVals.TemporaryVariablesEliminationTransformer` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `toCollection(Object[], Collection)`                                       | `kotlin.collections.ArraysKt___ArraysKt`                                                           |

##### `addCount(long, int)` (`java.util.concurrent.ConcurrentHashMap`)

| Change | Delta |             % | Samples | Caller                            | Location                                 |
| -----: | ----: | ------------: | ------: | --------------------------------- | ---------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `putVal(Object, Object, boolean)` | `java.util.concurrent.ConcurrentHashMap` |

##### `clone()` (`java.lang.Object`)

| Change | Delta |            % | Samples | Caller                | Location                                              |
| -----: | ----: | -----------: | ------: | --------------------- | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `copyOf(byte[], int)` | `java.util.Arrays`                                    |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `values()`            | `org.jetbrains.kotlin.ir.types.SimpleTypeNullability` |

##### `findClassifierAcrossModuleDependencies(ModuleDescriptor, ClassId)` (`kotlin.reflect.jvm.internal.impl.descriptors.FindClassInModuleKt`)

|  Change | Delta |     % | Samples | Caller                                                         | Location                                                                          |
| ------: | ----: | ----: | ------: | -------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| +100.0% |    +1 | 50.0% |   1 → 2 | `computeClassifierDescriptor(int)`                             | `kotlin.reflect.jvm.internal.impl.serialization.deserialization.TypeDeserializer` |
| +100.0% |    +1 | 50.0% |   1 → 2 | `findClassAcrossModuleDependencies(ModuleDescriptor, ClassId)` | `kotlin.reflect.jvm.internal.impl.descriptors.FindClassInModuleKt`                |

##### `get(Object)` (`jdk.internal.util.ReferencedKeyMap`)

| Change | Delta |             % | Samples | Caller        | Location                             |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `get(Object)` | `jdk.internal.util.ReferencedKeySet` |

##### `get(Object)` (`jdk.internal.util.ReferencedKeySet`)

| Change | Delta |             % | Samples | Caller                              | Location                      |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `makeImpl(Class, Class[], boolean)` | `java.lang.invoke.MethodType` |

##### `getContributedClassifier(Name, LookupLocation)` (`kotlin.reflect.jvm.internal.impl.resolve.scopes.AbstractScopeAdapter`)

|  Change | Delta |      % | Samples | Caller                                                              | Location                                                           |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------- | ------------------------------------------------------------------ |
| +100.0% |    +2 | 100.0% |   2 → 4 | `findClassifierAcrossModuleDependencies(ModuleDescriptor, ClassId)` | `kotlin.reflect.jvm.internal.impl.descriptors.FindClassInModuleKt` |

##### `getNextEntry()` (`java.util.zip.ZipInputStream`)

| Change | Delta |             % | Samples | Caller                                                  | Location                                               |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------- | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `loadAllClassesFromJars(Collection, int, ClassHandler)` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `hasNext()` (`java.util.ServiceLoader$2`)

|  Change | Delta |      % | Samples | Caller      | Location                    |
| ------: | ----: | -----: | ------: | ----------- | --------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `hasNext()` | `java.util.ServiceLoader$3` |

##### `hasNext()` (`java.util.ServiceLoader$3`)

|  Change | Delta |             % | Samples | Caller                               | Location                                                       |
| ------: | ----: | ------------: | ------: | ------------------------------------ | -------------------------------------------------------------- |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `firstOrNull(Iterable)`              | `kotlin.collections.CollectionsKt___CollectionsKt`             |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `loadInstalledProviders()`           | `java.nio.file.spi.FileSystemProvider`                         |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `run(): List`                        | `java.lang.management.ManagementFactory$PlatformMBeanFinder$1` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `toCollection(Iterable, Collection)` | `kotlin.collections.CollectionsKt___CollectionsKt`             |

##### `hasNext()` (`java.util.ServiceLoader$ModuleServicesLookupIterator`)

| Change | Delta |             % | Samples | Caller      | Location                    |
| -----: | ----: | ------------: | ------: | ----------- | --------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `hasNext()` | `java.util.ServiceLoader$2` |

##### `isArray()` (`java.lang.Class`)

| Change | Delta |            % | Samples | Caller                        | Location                       |
| -----: | ----: | -----------: | ------: | ----------------------------- | ------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `getComponentType()`          | `java.lang.Class`              |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `isTypeVisible(Class, Class)` | `sun.invoke.util.VerifyAccess` |

##### `loadProvider(ServicesCatalog$ServiceProvider)` (`java.util.ServiceLoader`)

| Change | Delta |             % | Samples | Caller      | Location                                               |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `hasNext()` | `java.util.ServiceLoader$ModuleServicesLookupIterator` |

##### `put(Object, Object)` (`java.util.IdentityHashMap`)

| Change | Delta |            % | Samples | Caller                | Location                                        |
| -----: | ----: | -----------: | ------: | --------------------- | ----------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `convertToHashMap()`  | `org.jetbrains.kotlin.utils.SmartIdentityTable` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `set(Object, Object)` | `org.jetbrains.kotlin.utils.SmartIdentityTable` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` (`<unknown>`)

| Change | Delta |              % | Samples | Caller                                                           | Location    |
| -----: | ----: | -------------: | ------: | ---------------------------------------------------------------- | ----------- |
| +40.0% |    +2 | 100.0% → 87.5% |   5 → 7 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` | `<unknown>` |
|    new |    +1 |   0.0% → 12.5% |   0 → 1 | `G1CMTask::drain_local_queue(bool)`                              | `<unknown>` |

##### `G1BuildCandidateRegionsTask::G1BuildCandidateRegionsClosure::do_heap_region(HeapRegion*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `HeapRegionManager::par_iterate(HeapRegionClosure*, HeapRegionClaimer*, unsigned int) const` | `<unknown>` |

##### `G1BuildCandidateRegionsTask::work(unsigned int)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `WorkerThread::run()` | `<unknown>` |

##### `G1CMRootRegionScanTask::work(unsigned int)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `WorkerThread::run()` | `<unknown>` |

##### `G1CodeBlobClosure::do_code_blob(CodeBlob*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                   | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `G1ScanAndCountCodeBlobClosure::do_code_blob(CodeBlob*)` | `<unknown>` |

##### `G1CodeRootSet::add(nmethod*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `nmethod::oops_do(OopClosure*, bool)` | `<unknown>` |

##### `G1CodeRootSet::nmethods_do(CodeBlobClosure*) const` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `G1ScanCodeRootsClosure::do_heap_region(HeapRegion*)` | `<unknown>` |

##### `G1CollectedHeap::par_iterate_regions_array(HeapRegionClosure*, HeapRegionClaimer*, unsigned int const*, unsigned long, unsigned int) const` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                                                                    | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `G1RemSet::scan_collection_set_code_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases)` | `<unknown>` |

##### `G1ConcurrentMark::scan_root_region(MemRegion const*, unsigned int)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1CMRootRegionScanTask::work(unsigned int)` | `<unknown>` |

##### `G1RemSet::scan_collection_set_code_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                          | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `G1EvacuateRegionsBaseTask::work(unsigned int)` | `<unknown>` |

##### `G1ScanAndCountCodeBlobClosure::do_code_blob(CodeBlob*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                                                                                                                                                                                                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `void ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::ScanTask::do_safepoint_scan<G1CodeRootSetHashTable::iterate_at_safepoint(CodeBlobClosure*)::'lambda'(nmethod**)>(G1CodeRootSetHashTable::iterate_at_safepoint(CodeBlobClosure*)::'lambda'(nmethod**)&)` | `<unknown>` |

##### `G1ScanCodeRootsClosure::do_heap_region(HeapRegion*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                                                                                       | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `G1CollectedHeap::par_iterate_regions_array(HeapRegionClosure*, HeapRegionClaimer*, unsigned int const*, unsigned long, unsigned int) const` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RootRegionScanClosure*, oopDesc*, Klass*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                               | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1ConcurrentMark::scan_root_region(MemRegion const*, unsigned int)` | `<unknown>` |

##### `G1BlockOffsetTablePart::update_for_block_work(HeapWordImpl**, HeapWordImpl**)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `HeapRegion::fill_range_with_dead_objects(HeapWordImpl**, HeapWordImpl**)` | `<unknown>` |

##### `G1CardSet::add_to_array(void*, unsigned int)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                  | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CardSet::add_card(unsigned int, unsigned int, bool)` | `<unknown>` |

##### `G1CardSet::add_to_howl(void*, unsigned int, unsigned int, bool)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                  | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CardSet::add_card(unsigned int, unsigned int, bool)` | `<unknown>` |

##### `G1CardSetHashTable::get_or_add(unsigned int, bool*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                  | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CardSet::add_card(unsigned int, unsigned int, bool)` | `<unknown>` |

##### `G1CollectedHeap::unload_classes_and_code(char const*, BoolObjectClosure*, GCTimer*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                       | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1ConcurrentMark::remark()` | `<unknown>` |

##### `G1ConcurrentMark::mark_in_bitmap(unsigned int, oopDesc*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                             | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
|     new |    +2 | 0.0% → 100.0% |   0 → 2 | `ClassLoaderData::oops_do(OopClosure*, int, bool)` | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `G1CMTask::make_reference_grey(oopDesc*)`          | `<unknown>` |

##### `G1ConcurrentMark::remark()` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `VM_G1PauseConcurrent::doit()` | `<unknown>` |

##### `itable stub` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                      | Location                                                         |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getOwnTypeParameters()`                                                                    | `org.jetbrains.kotlin.fir.deserialization.FirTypeDeserializer`   |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `hasNotNullSupertype(TypeCheckerState, RigidTypeMarker, TypeCheckerState$SupertypesPolicy)` | `org.jetbrains.kotlin.types.AbstractNullabilityChecker`          |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `lowerBoundIfFlexible(TypeSystemContext, KotlinTypeMarker)`                                 | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt` |
|     new |    +1 |  0.0% → 33.3% |   0 → 1 | `unwrapStubTypeVariableConstructor(TypeSystemContext, TypeConstructorMarker)`               | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                                                        | Location                                                                                                      |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `<init>(FirSession, PendingDiagnosticReporter)`                                                                               | `org.jetbrains.kotlin.fir.analysis.collectors.components.AbstractDiagnosticCollectorComponent`                |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `check$findCycles(Set, List, List, FirTypeParameterSymbol)`                                                                   | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirCyclicTypeBoundsChecker`                           |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `check(CheckerContext, DiagnosticReporter, FirQualifiedAccessExpression)`                                                     | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirUpperBoundViolatedQualifiedAccessExpressionChecker` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `findFirstVariableForFixation(ConstraintSystemCompletionContext, List, List, ConstraintSystemCompletionMode, ConeKotlinType)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                                        |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `getAsFirStatement(LighterASTNode, String)`                                                                                   | `org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirExpressionBuilder`                               |

##### `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                 | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------ | ----------- |
| -33.8% |   -23 | 53.5% → 47.4% | 68 → 45 | `Compile::Optimize()`                                  | `<unknown>` |
| -15.3% |    -9 | 46.5% → 52.6% | 59 → 50 | `Compile::optimize_loops(PhaseIterGVN&, LoopOptsMode)` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                                                  | Location    |
| -----: | ----: | -----: | -------: | ------------------------------------------------------- | ----------- |
| -20.2% |   -22 | 100.0% | 109 → 87 | `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize()` (`<unknown>`)

| Change | Delta |      % |  Samples | Caller                                                        | Location    |
| -----: | ----: | -----: | -------: | ------------------------------------------------------------- | ----------- |
| -19.4% |   -21 | 100.0% | 108 → 87 | `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)` | `<unknown>` |

##### `Thread::call_run()` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                         | Location    |
| -----: | ----: | -----: | --------: | ------------------------------ | ----------- |
|  -2.1% |   -19 | 100.0% | 918 → 899 | `thread_native_entry(Thread*)` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller         | Location    |
| -----: | ----: | -----: | --------: | -------------- | ----------- |
|  -2.1% |   -19 | 100.0% | 919 → 900 | `thread_start` | `<unknown>` |

##### `thread_native_entry(Thread*)` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
|  -2.1% |   -19 | 100.0% | 918 → 899 | `_pthread_start` | `<unknown>` |

##### `Compile::Optimize()` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                                                             | Location    |
| -----: | ----: | -----: | --------: | ------------------------------------------------------------------ | ----------- |
|  -6.2% |   -13 | 100.0% | 209 → 196 | `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` | `<unknown>` |

##### `WorkerThread::run()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -18.3% |   -13 | 100.0% | 71 → 58 | `Thread::call_run()` | `<unknown>` |

##### `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

| Change | Delta |      % |   Samples | Caller           | Location                                    |
| -----: | ----: | -----: | --------: | ---------------- | ------------------------------------------- |
|  -3.0% |   -13 | 100.0% | 439 → 426 | `main(String[])` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `G1EvacuateRegionsBaseTask::work(unsigned int)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| -38.7% |   -12 | 100.0% | 31 → 19 | `WorkerThread::run()` | `<unknown>` |

##### `G1EvacuateRegionsTask::evacuate_live_objects(G1ParScanThreadState*, unsigned int)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| -80.0% |   -12 | 100.0% |  15 → 3 | `G1EvacuateRegionsBaseTask::work(unsigned int)` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                              | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------- | ----------- |
| -80.0% |   -12 | 100.0% |  15 → 3 | `G1EvacuateRegionsTask::evacuate_live_objects(G1ParScanThreadState*, unsigned int)` | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
| removed |   -12 | 100.0% → 0.0% |  12 → 0 | `G1ParEvacuateFollowersClosure::do_void()` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                                                                | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |   -10 | 38.5% → 0.0% |  10 → 0 | `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)` | `<unknown>` |
| removed |    -1 |  3.8% → 0.0% |   1 → 0 | `void G1ParCopyClosure<(G1Barrier)0, false>::do_oop_work<oopDesc*>(oopDesc**)`                                                        | `<unknown>` |

##### `PhaseGVN::transform_no_reclaim(Node*)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                                                                                                        | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -3 | 12.5% → 0.0% |   3 → 0 | `Parse::do_get_xxx(Node*, ciField*, bool)`                                                                                                                                    | `<unknown>` |
| removed |    -3 | 12.5% → 0.0% |   3 → 0 | `Parse::do_one_bytecode()`                                                                                                                                                    | `<unknown>` |
|  -66.7% |    -2 | 12.5% → 7.7% |   3 → 1 | `GraphKit::cast_not_null(Node*, bool)`                                                                                                                                        | `<unknown>` |
| removed |    -2 |  8.3% → 0.0% |   2 → 0 | `LoadNode::make(PhaseGVN&, Node*, Node*, Node*, TypePtr const*, Type const*, BasicType, MemNode::MemOrd, LoadNode::ControlDependency, bool, bool, bool, bool, unsigned char)` | `<unknown>` |
|     new |    +2 | 0.0% → 15.4% |   0 → 2 | `Parse::do_put_xxx(Node*, ciField*, bool)`                                                                                                                                    | `<unknown>` |

##### `resolveCallAndSelectCandidate$default(FirCallResolver, FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Caller                                                                                                                                             | Location                                                                                      |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| -23.4% |   -11 | 100.0% | 47 → 36 | `transformFunctionCallInternal$org_jetbrains_kotlin_resolve(FirFunctionCall, ResolutionMode, FirExpressionsResolveTransformer$CallResolutionMode)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirExpressionsResolveTransformer` |

##### `resolveCallAndSelectCandidate(FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Caller                                                                                                                                         | Location                                                 |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| -23.4% |   -11 | 100.0% | 47 → 36 | `resolveCallAndSelectCandidate$default(FirCallResolver, FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `resumeTask(TowerResolveManager$SuspendedResolverTask)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`)

| Change | Delta |      % | Samples | Caller       | Location                                                           |
| -----: | ----: | -----: | ------: | ------------ | ------------------------------------------------------------------ |
| -20.4% |   -11 | 100.0% | 54 → 43 | `runTasks()` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager` |

##### `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                                                   | Location    |
| -----: | ----: | -----: | --------: | -------------------------------------------------------- | ----------- |
|  -1.7% |   -10 | 100.0% | 578 → 568 | `CompileBroker::invoke_compiler_on_method(CompileTask*)` | `<unknown>` |

##### `Compilation::emit_lir()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -10.1% |   -10 | 100.0% | 99 → 89 | `Compilation::compile_java_method()` | `<unknown>` |

##### `IntervalWalker::walk_to(int)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                             | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------- |
| -30.3% |   -10 | 94.3% → 92.0% | 33 → 23 | `LinearScan::allocate_registers()` | `<unknown>` |

##### `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                                                                    | Location    |
| -----: | ----: | -----: | --------: | ------------------------------------------------------------------------- | ----------- |
|  -1.6% |    -9 | 100.0% | 577 → 568 | `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` | `<unknown>` |

##### `Compile::optimize_loops(PhaseIterGVN&, LoopOptsMode)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| -15.3% |    -9 | 100.0% | 59 → 50 | `Compile::Optimize()` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method(CompileTask*)` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller                                  | Location    |
| -----: | ----: | -----: | --------: | --------------------------------------- | ----------- |
|  -1.1% |    -9 | 100.0% | 822 → 813 | `CompileBroker::compiler_thread_loop()` | `<unknown>` |

##### `LinearScan::allocate_registers()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                         | Location    |
| -----: | ----: | -----: | ------: | ------------------------------ | ----------- |
| -25.7% |    -9 | 100.0% | 35 → 26 | `LinearScan::do_linear_scan()` | `<unknown>` |

##### `LinearScanWalker::activate_current()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                         | Location    |
| -----: | ----: | -----: | ------: | ------------------------------ | ----------- |
| -32.1% |    -9 | 100.0% | 28 → 19 | `IntervalWalker::walk_to(int)` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late(VectorSet&, Node_List&, Node_Stack&)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                 | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------- | ----------- |
| -27.3% |    -9 | 100.0% | 33 → 24 | `PhaseIdealLoop::build_and_optimize()` | `<unknown>` |

##### `GraphBuilder::invoke(Bytecodes::Code)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                           | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------ | ----------- |
| -14.9% |    -7 | 100.0% | 47 → 40 | `GraphBuilder::iterate_bytecodes_for_block(int)` | `<unknown>` |

##### `GraphBuilder::try_inline(ciMethod*, bool, bool, Bytecodes::Code, Instruction*)` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                                                    | Location    |
| ------: | ----: | ----------: | ------: | --------------------------------------------------------- | ----------- |
|  -14.6% |    -6 |      100.0% | 41 → 35 | `GraphBuilder::invoke(Bytecodes::Code)`                   | `<unknown>` |
| removed |    -1 | 2.4% → 0.0% |   1 → 0 | `GraphBuilder::iterate_bytecodes_for_block(int)`          | `<unknown>` |
|     new |    +1 | 0.0% → 2.9% |   0 → 1 | `GraphBuilder::try_method_handle_inline(ciMethod*, bool)` | `<unknown>` |

##### `GraphBuilder::try_inline_full(ciMethod*, bool, bool, Bytecodes::Code, Instruction*)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                           | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------- | ----------- |
| -14.6% |    -6 | 100.0% | 41 → 35 | `GraphBuilder::try_inline(ciMethod*, bool, bool, Bytecodes::Code, Instruction*)` | `<unknown>` |

##### `LIR_Assembler::record_non_safepoint_debug_info()` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                             | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
| -50.0% |    -5 | 76.9% → 71.4% |  10 → 5 | `LIR_Assembler::process_debug_info(LIR_Op*)`       | `<unknown>` |
| -33.3% |    -1 | 23.1% → 28.6% |   3 → 2 | `LIR_Assembler::add_call_info(int, CodeEmitInfo*)` | `<unknown>` |

##### `LinearScan::do_linear_scan()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                    | Location    |
| -----: | ----: | -----: | ------: | ------------------------- | ----------- |
|  -7.3% |    -6 | 100.0% | 82 → 76 | `Compilation::emit_lir()` | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks(VectorSet&, Node_Stack&)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                 | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------- | ----------- |
| -26.1% |    -6 | 100.0% | 23 → 17 | `PhaseIdealLoop::build_and_optimize()` | `<unknown>` |

##### `InstanceKlass::link_class_impl(JavaThread*)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                                                            | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------- | ----------- |
|  -27.3% |    -9 | 97.1% → 100.0% | 33 → 24 | `InstanceKlass::initialize_impl(JavaThread*)`                                                     | `<unknown>` |
| removed |    -1 |    2.9% → 0.0% |   1 → 0 | `get_class_declared_methods_helper(JNIEnv_*, _jclass*, unsigned char, bool, Klass*, JavaThread*)` | `<unknown>` |

##### `InstanceKlass::initialize_impl(JavaThread*)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                      | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------- | ----------- |
| -40.0% |    -8 | 58.8% → 46.2% | 20 → 12 | `InterpreterRuntime::_new(JavaThread*, ConstantPool*, int)` | `<unknown>` |

##### `Parse::do_field_access(bool, bool)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                  | Location    |
| -----: | ----: | -----: | ------: | ----------------------- | ----------- |
| -42.1% |    -8 | 100.0% | 19 → 11 | `Parse::do_one_block()` | `<unknown>` |

##### `InterpreterRuntime::_new(JavaThread*, ConstantPool*, int)` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller       | Location                                                        |
| ------: | ----: | ----------: | ------: | ------------ | --------------------------------------------------------------- |
|     new |    +1 | 0.0% → 6.7% |   0 → 1 | `<clinit>()` | `com.intellij.psi.impl.PsiDocumentManagerBase`                  |
|     new |    +1 | 0.0% → 6.7% |   0 → 1 | `<clinit>()` | `java.lang.reflect.Proxy`                                       |
| removed |    -1 | 4.5% → 0.0% |   1 → 0 | `<clinit>()` | `org.jetbrains.kotlin.backend.jvm.JvmLoweringPhasesKt`          |
|     new |    +1 | 0.0% → 6.7% |   0 → 1 | `<clinit>()` | `org.jetbrains.kotlin.fir.scopes.impl.FirTypeIntersectionScope` |
| removed |    -1 | 4.5% → 0.0% |   1 → 0 | `<clinit>()` | `org.jetbrains.kotlin.types.error.ErrorUtils`                   |

##### `ClassVerifier::verify_method(methodHandle const&, JavaThread*)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------------------------- | ----------- |
|  -19.0% |    -4 | 95.5% → 100.0% | 21 → 17 | `ClassVerifier::verify_class(JavaThread*)`            | `<unknown>` |
| removed |    -1 |    4.5% → 0.0% |   1 → 0 | `Verifier::verify(InstanceKlass*, bool, JavaThread*)` | `<unknown>` |

##### `Dict::Insert(void*, void*, bool)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|  -26.7% |    -4 | 88.2% → 91.7% | 15 → 11 | `Type::hashcons()`                           | `<unknown>` |
| removed |    -1 |   5.9% → 0.0% |   1 → 0 | `PhaseOutput::BuildOopMaps()`                | `<unknown>` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `TypeFunc::make(ciMethod*)`                  | `<unknown>` |
| removed |    -1 |   5.9% → 0.0% |   1 → 0 | `TypeInstPtr::cast_to_exactness(bool) const` | `<unknown>` |

##### `G1BarrierSetC2::post_barrier(GraphKit*, Node*, Node*, Node*, Node*, unsigned int, Node*, BasicType, bool) const` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------ | ----------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `ModRefBarrierSetC2::store_at_resolved(C2Access&, C2AccessValue&) const` | `<unknown>` |

##### `Parse::do_get_xxx(Node*, ciField*, bool)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                               | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------ | ----------- |
| -55.6% |    -5 | 100.0% |   9 → 4 | `Parse::do_field_access(bool, bool)` | `<unknown>` |

##### `PredictedCallGenerator::generate(JVMState*)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                        | Location    |
| ------: | ----: | -------------: | ------: | --------------------------------------------- | ----------- |
|  -24.0% |    -6 |  55.6% → 47.5% | 25 → 19 | `PredictedCallGenerator::generate(JVMState*)` | `<unknown>` |
|   -9.1% |    -4 | 97.8% → 100.0% | 44 → 40 | `Parse::do_call()`                            | `<unknown>` |
| removed |    -1 |    2.2% → 0.0% |   1 → 0 | `CallGenerator::do_late_inline_helper()`      | `<unknown>` |

##### `SignatureStream::find_symbol()` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                       | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -80.0% |    -4 | 55.6% → 25.0% |   5 → 1 | `StackMapFrame::set_locals_from_arg(methodHandle const&, VerificationType)`                                                  | `<unknown>` |
|     new |    +3 |  0.0% → 75.0% |   0 → 3 | `ClassVerifier::verify_field_instructions(RawBytecodeStream*, StackMapFrame*, constantPoolHandle const&, bool, JavaThread*)` | `<unknown>` |
| removed |    -2 |  22.2% → 0.0% |   2 → 0 | `ClassVerifier::translate_signature(Symbol*, sig_as_verification_types*)`                                                    | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `SystemDictionary::check_signature_loaders(Symbol*, Klass*, Handle, Handle, bool)`                                           | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `VerificationType::get_component(ClassVerifier*) const`                                                                      | `<unknown>` |

##### `SymbolTable::new_symbol(char const*, int)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------- | ----------- |
|  -55.6% |    -5 | 90.0% → 80.0% |   9 → 4 | `SignatureStream::find_symbol()`                                                          | `<unknown>` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `ClassPathImageEntry::open_stream_for_loader(JavaThread*, char const*, ClassLoaderData*)` | `<unknown>` |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `ciEnv::get_klass_by_name_impl(ciKlass*, constantPoolHandle const&, ciSymbol*, bool)`     | `<unknown>` |

##### `VMThread::inner_execute(VM_Operation*)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller            | Location    |
| -----: | ----: | -----: | ------: | ----------------- | ----------- |
| -55.6% |    -5 | 100.0% |   9 → 4 | `VMThread::run()` | `<unknown>` |

##### `VMThread::run()` (`<unknown>`)

| Change | Delta |      % | Samples | Caller               | Location    |
| -----: | ----: | -----: | ------: | -------------------- | ----------- |
| -55.6% |    -5 | 100.0% |   9 → 4 | `Thread::call_run()` | `<unknown>` |

##### `Verifier::verify(InstanceKlass*, bool, JavaThread*)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                        | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------- | ----------- |
| -21.7% |    -5 | 100.0% | 23 → 18 | `InstanceKlass::link_class_impl(JavaThread*)` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                                  | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 14.3% → 0.0% |   2 → 0 | `ConstMethod::allocate(ClassLoaderData*, int, InlineTableSizes*, ConstMethod::MethodType, JavaThread*)` | `<unknown>` |
| removed |    -2 | 14.3% → 0.0% |   2 → 0 | `PhaseIdealLoop::build_and_optimize()`                                                                  | `<unknown>` |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `ArenaBitMap::ArenaBitMap(Arena*, unsigned long, bool)`                                                 | `<unknown>` |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `BlockBegin::try_merge(ValueStack*, bool)`                                                              | `<unknown>` |
| removed |    -1 |  7.1% → 0.0% |   1 → 0 | `BlockListBuilder::make_block_at(int, BlockBegin*)`                                                     | `<unknown>` |

##### `runResolver$default(FirTowerResolver, CallInfo, ResolutionContext, CandidateCollector, CandidateFactory, int, Object)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`)

| Change | Delta |      % | Samples | Caller                                                                                                                                                                                                             | Location                                                 |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| -19.3% |   -11 | 100.0% | 57 → 46 | `collectCandidates(FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `runResolver(CallInfo, ResolutionContext, CandidateCollector, CandidateFactory)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`)

| Change | Delta |      % | Samples | Caller                                                                                                                  | Location                                                        |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| -19.6% |   -11 | 100.0% | 56 → 45 | `runResolver$default(FirTowerResolver, CallInfo, ResolutionContext, CandidateCollector, CandidateFactory, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver` |

##### `runResolver(CallInfo, ResolutionContext, CandidateCollector, TowerResolveManager, CandidateFactory)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`)

| Change | Delta |      % | Samples | Caller                                                                           | Location                                                        |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| -19.6% |   -11 | 100.0% | 56 → 45 | `runResolver(CallInfo, ResolutionContext, CandidateCollector, CandidateFactory)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver` |

##### `runTasks()` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`)

| Change | Delta |      % | Samples | Caller                                                                                                | Location                                                        |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| -20.4% |   -11 | 100.0% | 54 → 43 | `runResolver(CallInfo, ResolutionContext, CandidateCollector, TowerResolveManager, CandidateFactory)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver` |

##### `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                 | Location                                                                              |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
|  -18.9% |    -7 | 74.0% → 75.0% | 37 → 30 | `invokeSuspend(Object)`                                                                                                                | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask$processLevel$6` |
|  -60.0% |    -3 |  10.0% → 5.0% |   5 → 2 | `processLevelForRegularInvoke(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)`                                   | `org.jetbrains.kotlin.fir.resolve.calls.tower.InvokeFunctionResolveTask`              |
|  -20.0% |    -1 |         10.0% |   5 → 4 | `processCandidatesWithGivenImplicitReceiverAsValue(ImplicitReceiverValue, CallInfo, TowerGroup, Set, Set, Set, boolean, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`                    |
| +100.0% |    +1 |   2.0% → 5.0% |   1 → 2 | `processQualifierScopes(CallInfo, QualifierReceiver, Continuation)`                                                                    | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`                    |
| +100.0% |    +1 |   2.0% → 5.0% |   1 → 2 | `runResolverForExpressionReceiver(CallInfo, FirExpression, TowerGroup, Continuation)`                                                  | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask`                    |

##### `collectCandidates$default(FirCallResolver, FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |             % | Samples | Caller                                                                                                   | Location                                                 |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| -21.7% |   -10 | 80.7% → 76.6% | 46 → 36 | `resolveCallAndSelectCandidate(FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `collectCandidates(FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Caller                                                                                                                                                                                                                                                   | Location                                                 |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| -17.5% |   -10 | 100.0% | 57 → 47 | `collectCandidates$default(FirCallResolver, FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % |   Samples | Caller                                                   | Location                                      |
| -----: | ----: | -----: | --------: | -------------------------------------------------------- | --------------------------------------------- |
|  -2.8% |   -10 | 100.0% | 352 → 342 | `exec(PrintStream, Services, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`)

| Change | Delta |      % | Samples | Caller                                                                                                               | Location                                                               |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| -20.0% |   -10 | 100.0% | 50 → 40 | `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask` |

##### `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % |   Samples | Caller                                                          | Location                                      |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------- | --------------------------------------------- |
|  -2.6% |    -9 | 100.0% | 343 → 334 | `execImpl(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % |   Samples | Caller                                                                 | Location                                     |
| -----: | ----: | -----: | --------: | ---------------------------------------------------------------------- | -------------------------------------------- |
|  -2.6% |    -9 | 100.0% | 343 → 334 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doMain(CLICompiler, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

| Change | Delta |      % |   Samples | Caller           | Location                                               |
| -----: | ----: | -----: | --------: | ---------------- | ------------------------------------------------------ |
|  -2.5% |    -9 | 100.0% | 359 → 350 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % |   Samples | Caller                                                      | Location                                      |
| -----: | ----: | -----: | --------: | ----------------------------------------------------------- | --------------------------------------------- |
|  -2.6% |    -9 | 100.0% | 343 → 334 | `exec(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execute(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Caller                                                                | Location                                     |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------------- | -------------------------------------------- |
|  -2.6% |    -9 | 100.0% | 342 → 333 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Caller                                                         | Location                                                |
| -----: | ----: | -----: | --------: | -------------------------------------------------------------- | ------------------------------------------------------- |
|  -2.6% |    -9 | 100.0% | 342 → 333 | `execute(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `resumeWith(Object)` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

| Change | Delta |             % | Samples | Caller                                                             | Location                                                              |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------ | --------------------------------------------------------------------- |
| -20.4% |   -11 | 94.7% → 91.5% | 54 → 43 | `resumeTask(TowerResolveManager$SuspendedResolverTask)`            | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`    |
| +15.0% |    +3 | 35.1% → 48.9% | 20 → 23 | `processCandidate(Candidate, ResolutionContext, boolean, boolean)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |
|    new |    +1 |   0.0% → 2.1% |   0 → 1 | `resumeCancellableWith(Continuation, Object, Function1)`           | `kotlinx.coroutines.internal.DispatchedContinuationKt`                |

##### `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000007001009400`)

| Change | Delta |      % |   Samples | Caller                                           | Location                           |
| -----: | ----: | -----: | --------: | ------------------------------------------------ | ---------------------------------- |
|  -2.5% |    -9 | 100.0% | 360 → 351 | `invokeExact_MT(Object, Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `invoke(Object, Object[])` (`java.lang.reflect.Method`)

|  Change | Delta |           % |   Samples | Caller          | Location                                    |
| ------: | ----: | ----------: | --------: | --------------- | ------------------------------------------- |
|   -2.5% |    -9 |      100.0% | 360 → 351 | `run(String[])` | `org.jetbrains.kotlin.preloading.Preloader` |
| removed |    -1 | 0.3% → 0.0% |     1 → 0 | `rtVersion()`   | `com.intellij.util.lang.JavaVersion`        |

##### `invoke(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % |   Samples | Caller                     | Location                   |
| -----: | ----: | -----: | --------: | -------------------------- | -------------------------- |
|  -2.5% |    -9 | 100.0% | 360 → 351 | `invoke(Object, Object[])` | `java.lang.reflect.Method` |

##### `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`)

| Change | Delta |      % |   Samples | Caller                         | Location                                          |
| -----: | ----: | -----: | --------: | ------------------------------ | ------------------------------------------------- |
|  -2.5% |    -9 | 100.0% | 360 → 351 | `invokeImpl(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % |   Samples | Caller                     | Location                                          |
| -----: | ----: | -----: | --------: | -------------------------- | ------------------------------------------------- |
|  -2.5% |    -9 | 100.0% | 360 → 351 | `invoke(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000007001008000`)

| Change | Delta |      % |   Samples | Caller                           | Location                                            |
| -----: | ----: | -----: | --------: | -------------------------------- | --------------------------------------------------- |
|  -2.5% |    -9 | 100.0% | 360 → 351 | `invoke(Object, Object, Object)` | `java.lang.invoke.LambdaForm$MH.0x0000007001009400` |

##### `allocateInstance(Object)` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |            % | Samples | Caller                                     | Location                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------ | -------------------------------------------- |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `newInvokeSpecial(Object, Object)`         | `java.lang.invoke.DirectMethodHandle$Holder` |
| removed |    -3 | 50.0% → 0.0% |   3 → 0 | `newInvokeSpecial(Object, Object, Object)` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`)

|  Change | Delta |              % | Samples | Caller                   | Location                       |
| ------: | ----: | -------------: | ------: | ------------------------ | ------------------------------ |
|   -5.9% |    -4 | 97.1% → 100.0% | 68 → 64 | `read(byte[], int, int)` | `java.util.zip.ZipInputStream` |
| removed |    -2 |    2.9% → 0.0% |   2 → 0 | `getBytes()`             | `jdk.internal.loader.Resource` |

##### `inflate(byte[], int, int)` (`java.util.zip.Inflater`)

| Change | Delta |              % | Samples | Caller                   | Location                            |
| -----: | ----: | -------------: | ------: | ------------------------ | ----------------------------------- |
|  -8.7% |    -6 | 100.0% → 98.4% | 69 → 63 | `read(byte[], int, int)` | `java.util.zip.InflaterInputStream` |
|    new |    +1 |    0.0% → 1.6% |   0 → 1 | `inflate(byte[])`        | `java.util.zip.Inflater`            |

##### `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`)

| Change | Delta |      % | Samples | Caller                      | Location                 |
| -----: | ----: | -----: | ------: | --------------------------- | ------------------------ |
|  -7.4% |    -5 | 100.0% | 68 → 63 | `inflate(byte[], int, int)` | `java.util.zip.Inflater` |

##### `allocateInstance(Class)` (`jdk.internal.misc.Unsafe`)

|  Change | Delta |             % | Samples | Caller                     | Location                              |
| ------: | ----: | ------------: | ------: | -------------------------- | ------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `allocateInstance(Object)` | `java.lang.invoke.DirectMethodHandle` |

##### `linkToTargetMethod(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |            % | Samples | Caller                                                                                                                       | Location                                                               |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `getOrderedAllTypeVariables$collectAllTypeVariables(ConeResolutionAtom, LinkedHashSet, ConstraintSystemCompletionContext)`   | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `processFunctionsByName(Name, Function1)`                                                                                    | `org.jetbrains.kotlin.fir.scopes.impl.FirClassSubstitutionScope`       |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `runCompletionForCall(Candidate, ConstraintSystemCompletionMode, FirExpression, ConeKotlinType, PostponedArgumentsAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`          |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `unfoldStringConcatenation(IrStringConcatenation, IrInterpreterEnvironment)`                                                 | `org.jetbrains.kotlin.ir.interpreter.InstructionsUnfolderKt`           |

##### `newInvokeSpecial(Object, Object, Object)` (`java.lang.invoke.DirectMethodHandle$Holder`)

|  Change | Delta |             % | Samples | Caller                                       | Location                           |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ---------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `linkToTargetMethod(Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `defineClass(String, byte[], int, int)` (`java.lang.ClassLoader`)

| Change | Delta |      % | Samples | Caller              | Location                                                 |
| -----: | ----: | -----: | ------: | ------------------- | -------------------------------------------------------- |
|  -4.7% |    -3 | 100.0% | 64 → 61 | `findClass(String)` | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` (`java.lang.ClassLoader`)

| Change | Delta |      % | Samples | Caller                                                    | Location                |
| -----: | ----: | -----: | ------: | --------------------------------------------------------- | ----------------------- |
|  -4.8% |    -3 | 100.0% | 62 → 59 | `defineClass(String, byte[], int, int, ProtectionDomain)` | `java.lang.ClassLoader` |

##### `linkToTargetMethod(Object, Object)` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |             % | Samples | Caller                                   | Location                                                                        |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ------------------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(Name, FirTowerDataContext)`      | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerDataElementsForName`         |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `convertUnaryExpression(LighterASTNode)` | `org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirExpressionBuilder` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `createLazyAnnotations()`                | `org.jetbrains.kotlin.fir.lazy.AbstractFir2IrLazyDeclaration`                   |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `generateSequence(Object, Function1)`    | `kotlin.sequences.SequencesKt__SequencesKt`                                     |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `getReferenceApproximateToSuperType()`   | `org.jetbrains.kotlin.types.AbstractTypeApproximator`                           |

##### `newInstance(Object[])` (`java.lang.reflect.Constructor`)

|  Change | Delta |            % | Samples | Caller                                                               | Location                               |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------------------- | -------------------------------------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `newInstance()`                                                      | `java.util.ServiceLoader$ProviderImpl` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `newMappedByteBufferR(int, long, FileDescriptor, Runnable, boolean)` | `sun.nio.ch.Util`                      |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `newProxyInstance(Class, Constructor, InvocationHandler)`            | `java.lang.reflect.Proxy`              |

##### `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`)

|  Change | Delta |             % | Samples | Caller                  | Location                        |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `newInstance(Object[])` | `java.lang.reflect.Constructor` |

##### `newInvokeSpecial(Object, Object)` (`java.lang.invoke.DirectMethodHandle$Holder`)

| Change | Delta |      % | Samples | Caller                               | Location                           |
| -----: | ----: | -----: | ------: | ------------------------------------ | ---------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `linkToTargetMethod(Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -40.0% |    -6 | 93.8% → 90.0% |  15 → 9 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                                                                         | `<unknown>` |
| removed |    -1 |   6.3% → 0.0% |   1 → 0 | `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)` | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `void G1ParCopyClosure<(G1Barrier)0, false>::do_oop_work<oopDesc*>(oopDesc**)`                                                        | `<unknown>` |

##### `G1CMTask::drain_local_queue(bool)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                               | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------- | ----------- |
| -42.9% |    -3 | 63.6% → 66.7% |   7 → 4 | `G1CMBitMap::iterate(G1CMBitMapClosure*, MemRegion)` | `<unknown>` |
| -50.0% |    -2 | 36.4% → 33.3% |   4 → 2 | `G1CMTask::do_marking_step(double, bool, bool)`      | `<unknown>` |

##### `G1ParallelCleaningTask::work(unsigned int)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| -66.7% |    -4 | 100.0% |   6 → 2 | `WorkerThread::run()` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                                          | Location    |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| -33.3% |    -4 | 100.0% |  12 → 8 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                                                                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| -36.4% |    -4 | 73.3% → 58.3% |  11 → 7 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)` | `<unknown>` |
| +25.0% |    +1 | 26.7% → 41.7% |   4 → 5 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)`                | `<unknown>` |

##### `G1CMConcurrentMarkingTask::work(unsigned int)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| -11.1% |    -2 | 100.0% | 18 → 16 | `WorkerThread::run()` | `<unknown>` |

##### `G1CMTask::do_marking_step(double, bool, bool)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| -11.1% |    -2 | 100.0% | 18 → 16 | `G1CMConcurrentMarkingTask::work(unsigned int)` | `<unknown>` |

##### `G1CMTask::make_reference_grey(oopDesc*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                                                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 |  66.7% → 0.0% |   2 → 0 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CMObjArrayProcessor::process_slice(HeapWordImpl**)`                                                                            | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)`                                                                  | `<unknown>` |

##### `G1EvacuateRegionsTask::scan_roots(G1ParScanThreadState*, unsigned int)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| -13.3% |    -2 | 100.0% | 15 → 13 | `G1EvacuateRegionsBaseTask::work(unsigned int)` | `<unknown>` |

##### `G1ParScanThreadState::start_partial_objarray(G1HeapRegionAttr, oopDesc*, oopDesc*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                                                                                       | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| -12.5% |    -2 | 100.0% | 16 → 14 | `HeapRegionManager::par_iterate(HeapRegionClosure*, HeapRegionClaimer*, unsigned int) const` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work(unsigned int)` (`<unknown>`)

| Change | Delta |      % | Samples | Caller                | Location    |
| -----: | ----: | -----: | ------: | --------------------- | ----------- |
| -12.5% |    -2 | 100.0% | 16 → 14 | `WorkerThread::run()` | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                               | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------- | ----------- |
| -50.0% |    -5 | 71.4% → 41.7% |  10 → 5 | `G1CMTask::drain_local_queue(bool)`                  | `<unknown>` |
|    new |    +2 |  0.0% → 16.7% |   0 → 2 | `G1CMTask::do_marking_step(double, bool, bool)`      | `<unknown>` |
| +25.0% |    +1 | 28.6% → 41.7% |   4 → 5 | `G1CMBitMap::iterate(G1CMBitMapClosure*, MemRegion)` | `<unknown>` |

##### `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>(narrowOop*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `G1ParScanThreadState::start_partial_objarray(G1HeapRegionAttr, oopDesc*, oopDesc*)` | `<unknown>` |

##### `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*, MemRegion)` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller                                                 | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------ | ----------- |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `G1CMObjArrayProcessor::process_obj(oopDesc*)`         | `<unknown>` |
|  -50.0% |    -1 | 66.7% → 100.0% |   2 → 1 | `G1CMObjArrayProcessor::process_slice(HeapWordImpl**)` | `<unknown>` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                                                                                                                                                                                                                                                                      | Location                                                                                                           |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `<init>(FirSession, ScopeSession, ConeSubstitutor, ReturnTypeCalculator, ConeTypeApproximator, FirDataFlowAnalyzer, IntegerLiteralAndOperatorApproximationTransformer, FirSamResolver, BodyResolveContext, FirCallCompletionResultsWriterTransformer$Mode, boolean)`                                                                        | `org.jetbrains.kotlin.fir.resolve.transformers.FirCallCompletionResultsWriterTransformer`                          |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `<init>(KtSourceElement, FirResolvePhase, FirModuleData, FirDeclarationOrigin, FirDeclarationAttributes, FirDeclarationStatus, boolean, FirTypeRef, FirReceiverParameter, DeprecationsProvider, DeserializedContainerSource, ConeSimpleKotlinType, List, List, FirBlock, FirContractDescription, Name, FirNamedFunctionSymbol, List, List)` | `org.jetbrains.kotlin.fir.declarations.impl.FirNamedFunctionImpl`                                                  |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `addPossibleNewConstraint(TypeVariableMarker, Constraint)`                                                                                                                                                                                                                                                                                  | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `addValueParametersTo(List, FirBasedSymbol, FirRegularClassBuilder, MessageLite, AnnotationDeserializer$CallableKind, ProtoBuf$Class, FirValueParameterKind, boolean, List)`                                                                                                                                                                | `org.jetbrains.kotlin.fir.deserialization.FirMemberDeserializer`                                                   |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `calculateMethodFlags(IrFunction)`                                                                                                                                                                                                                                                                                                          | `org.jetbrains.kotlin.backend.jvm.codegen.FunctionCodegen`                                                         |

##### `vtable stub` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                      | Location                                                  |
| ------: | ----: | -----------: | ------: | --------------------------- | --------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `getDispatchReceiverType()` | `org.jetbrains.kotlin.fir.symbols.impl.FirCallableSymbol` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `hash(Object)`              | `kotlin.collections.builders.MapBuilder`                  |

##### `I2C/C2I adapters` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                                             | Location                                                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `addInitialEqualityConstraint(ConstraintInjector$Context, KotlinTypeMarker, KotlinTypeMarker, ConstraintPosition)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `exitVariableInitialization(MutableFlow, FirExpression, FirProperty, FirExpression, boolean)`                      | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer`                   |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `isVisible(FirVisibilityChecker, FirMemberDeclaration, CallInfo, FirExpression, boolean)`                          | `org.jetbrains.kotlin.fir.resolve.calls.VisibilityUtilsKt`                   |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `setContainingClassForStaticMemberAttr(FirCallableDeclaration, ConeClassLikeLookupTag)`                            | `org.jetbrains.kotlin.fir.ClassMembersKt`                                    |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `visitTypeOperator(IrTypeOperatorCall)`                                                                            | `org.jetbrains.kotlin.backend.jvm.lower.TypeOperatorLowering`                |

##### `I2C/C2I adapters(0x)` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                  | Location          |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `forName(String, boolean, ClassLoader)` | `java.lang.Class` |

##### `I2C/C2I adapters(0xbbb)` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                                                                                           | Location                                                                                      |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `isLocal()`                                                                                                      | `org.jetbrains.kotlin.fir.declarations.builder.FirNamedFunctionBuilder`                       |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `isProperType$lambda$0$0(AbstractVariableReadinessCalculator, VariableFixationFinder$Context, KotlinTypeMarker)` | `org.jetbrains.kotlin.resolve.calls.inference.components.AbstractVariableReadinessCalculator` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                      | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------- | ----------- |
|  +38.9% |    +7 | 62.1% → 62.5% | 18 → 25 | `SymbolTable::lookup_only(char const*, int, unsigned int&)` | `<unknown>` |
| +150.0% |    +3 |  6.9% → 12.5% |   2 → 5 | `SymbolTable::do_lookup(char const*, int, unsigned long)`   | `<unknown>` |
|  +50.0% |    +2 | 13.8% → 15.0% |   4 → 6 | `UTF8::is_legal_utf8(unsigned char const*, int, bool)`      | `<unknown>` |
| removed |    -1 |   3.4% → 0.0% |   1 → 0 | `_platform_memcmp`                                          | `<unknown>` |

##### `completeCall(FirExpression, ResolutionMode, boolean)` (`org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`)

|  Change | Delta |             % | Samples | Callee                                                                                                                                  | Location                                                                |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
|  +24.0% |    +6 | 86.2% → 77.5% | 25 → 31 | `runCompletionForCall(Candidate, ConstraintSystemCompletionMode, FirExpression, ConeKotlinType, PostponedArgumentsAnalyzer)`            | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`           |
|  +50.0% |    +1 |   6.9% → 7.5% |   2 → 3 | `addConstraintFromExpectedType(Candidate, ConeKotlinType, ResolutionMode)`                                                              | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`           |
|     new |    +1 |   0.0% → 2.5% |   0 → 1 | `computeCompletionMode(Candidate, InferenceComponents, ResolutionMode, ConeKotlinType)`                                                 | `org.jetbrains.kotlin.fir.resolve.inference.CompletionModeCalculatorKt` |
|     new |    +1 |   0.0% → 2.5% |   0 → 1 | `createCompletionResultsWriter$default(FirCallCompleter, ConeSubstitutor, FirCallCompletionResultsWriterTransformer$Mode, int, Object)` | `org.jetbrains.kotlin.fir.resolve.inference.FirCallCompleter`           |
| removed |    -1 |   3.4% → 0.0% |   1 → 0 | `initialTypeOfCandidate(ConeKotlinType, Candidate)`                                                                                     | `org.jetbrains.kotlin.fir.resolve.ResolveUtilsKt`                       |

##### `ClassFileParser::ClassFileParser(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const*, ClassFileParser::Publicity, JavaThread*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                            | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------- | ----------- |
|  +15.2% |    +7 | 95.8% → 91.4% | 46 → 53 | `ClassFileParser::parse_stream(ClassFileStream const*, JavaThread*)`                              | `<unknown>` |
| +150.0% |    +3 |   4.2% → 8.6% |   2 → 5 | `ClassFileParser::post_process_parsed_stream(ClassFileStream const*, ConstantPool*, JavaThread*)` | `<unknown>` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.FirFunctionCall`)

|  Change | Delta |             % | Samples | Callee                                               | Location                                                                                      |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | --------------------------------------------------------------------------------------------- |
|  +55.6% |    +5 | 69.2% → 60.9% |  9 → 14 | `visitFunctionCall(FirFunctionCall, Object)`         | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`             |
| +100.0% |    +4 | 30.8% → 34.8% |   4 → 8 | `visitFunctionCall(FirFunctionCall, Object)`         | `org.jetbrains.kotlin.fir.analysis.checkers.expression.ExpressionCheckersDiagnosticComponent` |
|  +75.0% |    +3 | 30.8% → 30.4% |   4 → 7 | `visitFunctionCall(FirFunctionCall, Object): Object` | `org.jetbrains.kotlin.fir.backend.Fir2IrVisitor`                                              |
|     new |    +2 |   0.0% → 8.7% |   0 → 2 | `visitFunctionCall(FirFunctionCall, Object)`         | `org.jetbrains.kotlin.fir.visitors.FirVisitor`                                                |

##### `ClassFileParser::parse_constant_pool(ClassFileStream const*, ConstantPool*, int, JavaThread*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                  | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
|  +37.9% |   +11 | 85.3% → 93.0% | 29 → 40 | `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)` | `<unknown>` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `ClassFileParser::skip_over_field_signature(char const*, bool, unsigned int, JavaThread*) const`        | `<unknown>` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `ClassFileParser::verify_legal_field_signature(Symbol const*, Symbol const*, JavaThread*) const`        | `<unknown>` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `ConstantPool::allocate_resolved_klasses(ClassLoaderData*, int, JavaThread*)`                           | `<unknown>` |

##### `PhaseCCP::push_child_nodes_to_worklist(Unique_Node_List&, Node*) const` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------- | ----------- |
| +900.0% |    +9 | 12.5% → 58.8% |  1 → 10 | `PhaseCCP::push_more_uses(Unique_Node_List&, Node*, Node const*) const`     | `<unknown>` |
|     new |    +1 |   0.0% → 5.9% |   0 → 1 | `CallNode::bottom_type() const`                                             | `<unknown>` |
|     new |    +1 |   0.0% → 5.9% |   0 → 1 | `PhaseCCP::push_and(Unique_Node_List&, Node const*, Node const*) const`     | `<unknown>` |
|  -50.0% |    -1 |  25.0% → 5.9% |   2 → 1 | `PhaseCCP::push_cast_ii(Unique_Node_List&, Node const*, Node const*) const` | `<unknown>` |

##### `PhaseCCP::push_more_uses(Unique_Node_List&, Node*, Node const*) const` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                      | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------- | ----------- |
|     new |    +3 |  0.0% → 30.0% |   0 → 3 | `PhaseCCP::push_loadp(Unique_Node_List&, Node const*) const`                | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `CallStaticJavaNode::Opcode() const`                                        | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `PhaseCCP::push_and(Unique_Node_List&, Node const*, Node const*) const`     | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `PhaseCCP::push_cast_ii(Unique_Node_List&, Node const*, Node const*) const` | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `PhaseCCP::push_catch(Unique_Node_List&, Node const*)`                      | `<unknown>` |

##### `PhaseCFG::do_global_code_motion()` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|  +36.0% |    +9 | 89.3% → 91.9% | 25 → 34 | `PhaseCFG::global_code_motion()`           | `<unknown>` |
|     new |    +2 |   0.0% → 5.4% |   0 → 2 | `PhaseCFG::build_dominator_tree()`         | `<unknown>` |
|  -50.0% |    -1 |   7.1% → 2.7% |   2 → 1 | `PhaseCFG::estimate_block_frequency()`     | `<unknown>` |
| removed |    -1 |   3.6% → 0.0% |   1 → 0 | `PhaseCFG::partial_latency_of_defs(Node*)` | `<unknown>` |

##### `PhaseCFG::global_code_motion()` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ----------- |
| +200.0% |    +6 | 12.0% → 26.5% |   3 → 9 | `PhaseCFG::partial_latency_of_defs(Node*)`                                 | `<unknown>` |
|     new |    +4 |  0.0% → 11.8% |   0 → 4 | `Node_Backward_Iterator::next()`                                           | `<unknown>` |
|  +37.5% |    +3 | 32.0% → 32.4% |  8 → 11 | `PhaseCFG::schedule_late(VectorSet&, Node_Stack&)`                         | `<unknown>` |
|  -60.0% |    -3 |  20.0% → 5.9% |   5 → 2 | `PhaseCFG::schedule_local(Block*, GrowableArray<int>&, VectorSet&, long*)` | `<unknown>` |
| removed |    -3 |  12.0% → 0.0% |   3 → 0 | `PhaseCFG::schedule_pinned_nodes(VectorSet&)`                              | `<unknown>` |

##### `SymbolTable::do_lookup(char const*, int, unsigned long)` (`<unknown>`)

|  Change | Delta |           % | Samples | Callee        | Location    |
| ------: | ----: | ----------: | ------: | ------------- | ----------- |
| removed |    -1 | 5.6% → 0.0% |   1 → 0 | `stub:memcmp` | `<unknown>` |

##### `KlassFactory::create_from_stream(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const&, JavaThread*)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                                                                         | Location    |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +20.8% |   +10 | 88.9% → 93.5% | 48 → 58 | `ClassFileParser::ClassFileParser(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const*, ClassFileParser::Publicity, JavaThread*)` | `<unknown>` |
| -33.3% |    -2 |  11.1% → 6.5% |   6 → 4 | `ClassFileParser::create_instance_klass(bool, ClassInstanceInfo const&, JavaThread*)`                                                          | `<unknown>` |

##### `PhaseCCP::analyze()` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                   | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------ | ----------- |
| +142.9% |   +10 | 58.3% → 85.0% |  7 → 17 | `PhaseCCP::push_child_nodes_to_worklist(Unique_Node_List&, Node*) const` | `<unknown>` |
|     new |    +1 |   0.0% → 5.0% |   0 → 1 | `CallNode::bottom_type() const`                                          | `<unknown>` |
|     new |    +1 |   0.0% → 5.0% |   0 → 1 | `IfNode::Value(PhaseGVN*) const`                                         | `<unknown>` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `LShiftLNode::Value(PhaseGVN*) const`                                    | `<unknown>` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `LoadBNode::Value(PhaseGVN*) const`                                      | `<unknown>` |

##### `PhaseMacroExpand::expand_macro_nodes()` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                          | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- | ----------- |
| +160.0% |    +8 | 62.5% → 81.3% |  5 → 13 | `PhaseIterGVN::optimize()`                                      | `<unknown>` |
|     new |    +2 |  0.0% → 12.5% |   0 → 2 | `PhaseMacroExpand::expand_arraycopy_node(ArrayCopyNode*)`       | `<unknown>` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `PhaseIterGVN::subsume_node(Node*, Node*)`                      | `<unknown>` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `PhaseMacroExpand::expand_subtypecheck_node(SubTypeCheckNode*)` | `<unknown>` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.FirArgumentList`)

|  Change | Delta |      % | Samples | Callee                                       | Location                                       |
| ------: | ----: | -----: | ------: | -------------------------------------------- | ---------------------------------------------- |
| +160.0% |    +8 | 100.0% |  5 → 13 | `visitArgumentList(FirArgumentList, Object)` | `org.jetbrains.kotlin.fir.visitors.FirVisitor` |

##### `acceptChildren(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.impl.FirResolvedArgumentList`)

|  Change | Delta |              % | Samples | Callee                       | Location                                                              |
| ------: | ----: | -------------: | ------: | ---------------------------- | --------------------------------------------------------------------- |
|     new |    +3 |   0.0% → 23.1% |   0 → 3 | `accept(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.expressions.FirFunctionCall`                |
|  +40.0% |    +2 | 100.0% → 53.8% |   5 → 7 | `accept(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.expressions.FirAnonymousFunctionExpression` |
| +100.0% |    +2 |  40.0% → 30.8% |   2 → 4 | `accept(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.expressions.FirPropertyAccessExpression`    |
|     new |    +1 |    0.0% → 7.7% |   0 → 1 | `accept(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.expressions.FirCallableReferenceAccess`     |
|     new |    +1 |    0.0% → 7.7% |   0 → 1 | `accept(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.expressions.FirImplicitInvokeCall`          |

##### `completeIsSubTypeOf(TypeCheckerState, TypeSystemContext, KotlinTypeMarker, KotlinTypeMarker, boolean)` (`org.jetbrains.kotlin.types.AbstractTypeChecker`)

|  Change | Delta |             % | Samples | Callee                                                                                                      | Location                                                                                      |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| +125.0% |    +5 | 66.7% → 64.3% |   4 → 9 | `isSubtypeOfForSingleClassifierType(TypeCheckerState, TypeSystemContext, RigidTypeMarker, RigidTypeMarker)` | `org.jetbrains.kotlin.types.AbstractTypeChecker`                                              |
|     new |    +3 |  0.0% → 21.4% |   0 → 3 | `checkSubtypeForSpecialCases(TypeCheckerState, TypeSystemContext, RigidTypeMarker, RigidTypeMarker)`        | `org.jetbrains.kotlin.types.AbstractTypeChecker`                                              |
| +100.0% |    +1 | 16.7% → 14.3% |   1 → 2 | `addSubtypeConstraint(KotlinTypeMarker, KotlinTypeMarker, boolean)`                                         | `org.jetbrains.kotlin.resolve.calls.inference.components.TypeCheckerStateForConstraintSystem` |
|     new |    +1 |   0.0% → 7.1% |   0 → 1 | `lowerBoundIfFlexible(TypeSystemContext, KotlinTypeMarker)`                                                 | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt`                              |
| +100.0% |    +1 | 16.7% → 14.3% |   1 → 2 | `prepareType(KotlinTypeMarker)`                                                                             | `org.jetbrains.kotlin.types.TypeCheckerState`                                                 |

##### `fixVariable(ConstraintSystemCompletionContext, VariableWithConstraints)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

| Change | Delta |            % | Samples | Callee                                                                                                                  | Location                                                                     |
| -----: | ----: | -----------: | ------: | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
|    new |    +5 | 0.0% → 62.5% |   0 → 5 | `fixVariable(TypeVariableMarker, KotlinTypeMarker, FixVariableConstraintPosition)`                                      | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl` |
|    new |    +3 | 0.0% → 37.5% |   0 → 3 | `findResultType(ResultTypeResolver$Context, VariableWithConstraints, TypeVariableDirectionCalculator$ResolveDirection)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ResultTypeResolver` |

##### `fixVariableIfReady(ConstraintSystemCompletionContext, VariableFixationFinder$VariableForFixation)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

| Change | Delta |             % | Samples | Callee                                                                    | Location                                                               |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
|    new |    +8 | 0.0% → 100.0% |   0 → 8 | `fixVariable(ConstraintSystemCompletionContext, VariableWithConstraints)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `isSubtypeOf(TypeCheckerState, KotlinTypeMarker, KotlinTypeMarker, boolean)` (`org.jetbrains.kotlin.types.AbstractTypeChecker`)

|  Change | Delta |      % | Samples | Callee                                                                                                  | Location                                         |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| +133.3% |    +8 | 100.0% |  6 → 14 | `completeIsSubTypeOf(TypeCheckerState, TypeSystemContext, KotlinTypeMarker, KotlinTypeMarker, boolean)` | `org.jetbrains.kotlin.types.AbstractTypeChecker` |

##### `visitArgumentList(FirArgumentList, Object)` (`org.jetbrains.kotlin.fir.visitors.FirVisitor`)

|  Change | Delta |              % | Samples | Callee                             | Location                                                                                                                |
| ------: | ----: | -------------: | ------: | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| +120.0% |    +6 | 100.0% → 84.6% |  5 → 11 | `visitElement(FirElement, Object)` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor`                                       |
|     new |    +2 |   0.0% → 15.4% |   0 → 2 | `visitElement(FirElement, Object)` | `org.jetbrains.kotlin.fir.analysis.collectors.components.ControlFlowAnalysisDiagnosticComponent$LocalPropertyCollector` |

##### `CompileQueue::get(CompilerThread*)` (`<unknown>`)

| Change | Delta |              % | Samples | Callee                                          | Location    |
| -----: | ----: | -------------: | ------: | ----------------------------------------------- | ----------- |
| +45.5% |    +5 | 100.0% → 88.9% | 11 → 16 | `Monitor::wait(unsigned long long)`             | `<unknown>` |
|    new |    +2 |   0.0% → 11.1% |   0 → 2 | `CompilationPolicy::select_task(CompileQueue*)` | `<unknown>` |

##### `Matcher::xform(Node*, int)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
|  +57.1% |    +8 | 42.4% → 55.0% | 14 → 22 | `Matcher::match_tree(Node const*)`    | `<unknown>` |
| removed |    -3 |   9.1% → 0.0% |   3 → 0 | `Matcher::match_sfpt(SafePointNode*)` | `<unknown>` |
| +200.0% |    +2 |   3.0% → 7.5% |   1 → 3 | `Node::clone() const`                 | `<unknown>` |
|  -16.7% |    -1 | 18.2% → 12.5% |   6 → 5 | `Arena::contains(void const*) const`  | `<unknown>` |

##### `PhaseChaitin::elide_copy(Node*, int, Block*, Node_List*, Node_List*, bool)` (`<unknown>`)

| Change | Delta |           % | Samples | Callee                                                                             | Location    |
| -----: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 7.7% |   0 → 1 | `PhaseChaitin::yank_if_dead_recurse(Node*, Node*, Block*, Node_List*, Node_List*)` | `<unknown>` |
|    new |    +1 | 0.0% → 7.7% |   0 → 1 | `iRegINoSpOper::type() const`                                                      | `<unknown>` |

##### `Compilation::build_hir()` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                            | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
| +133.3% |    +4 |   4.2% → 9.1% |   3 → 7 | `IR::compute_use_counts()`                        | `<unknown>` |
|  -33.3% |    -2 |   8.5% → 5.2% |   6 → 4 | `GlobalValueNumbering::GlobalValueNumbering(IR*)` | `<unknown>` |
|   +1.8% |    +1 | 78.9% → 74.0% | 56 → 57 | `IR::IR(Compilation*, ciMethod*, int)`            | `<unknown>` |
| +100.0% |    +1 |   1.4% → 2.6% |   1 → 2 | `IR::compute_code()`                              | `<unknown>` |
|  +33.3% |    +1 |   4.2% → 5.2% |   3 → 4 | `IR::eliminate_null_checks()`                     | `<unknown>` |

##### `Matcher::Label_Root(Node const*, State*, Node*, Node*&)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                         | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------- | ----------- |
| +133.3% |    +4 | 75.0% → 70.0% |   3 → 7 | `Matcher::Label_Root(Node const*, State*, Node*, Node*&)`      | `<unknown>` |
|     new |    +2 |  0.0% → 20.0% |   0 → 2 | `Arena::grow(unsigned long, AllocFailStrategy::AllocFailEnum)` | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `AddPNode::match_edge(unsigned int) const`                     | `<unknown>` |
|  +33.3% |    +1 | 75.0% → 40.0% |   3 → 4 | `State::DFA(int, Node const*)`                                 | `<unknown>` |
|     new |    +1 |  0.0% → 10.0% |   0 → 1 | `TypePtr::singleton() const`                                   | `<unknown>` |

##### `Matcher::match_tree(Node const*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                         | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------- | ----------- |
| +150.0% |    +6 | 25.0% → 45.5% |  4 → 10 | `Matcher::Label_Root(Node const*, State*, Node*, Node*&)`      | `<unknown>` |
|  -40.0% |    -2 | 31.3% → 13.6% |   5 → 3 | `Matcher::ReduceInst(State*, int, Node*&)`                     | `<unknown>` |
| removed |    -1 |   6.3% → 0.0% |   1 → 0 | `Arena::grow(unsigned long, AllocFailStrategy::AllocFailEnum)` | `<unknown>` |

##### `PhaseCCP::PhaseCCP(PhaseIterGVN*)` (`<unknown>`)

|  Change | Delta |              % | Samples | Callee                                                                   | Location    |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------ | ----------- |
|  +66.7% |    +8 | 85.7% → 100.0% | 12 → 20 | `PhaseCCP::analyze()`                                                    | `<unknown>` |
| removed |    -1 |    7.1% → 0.0% |   1 → 0 | `PhaseCCP::push_child_nodes_to_worklist(Unique_Node_List&, Node*) const` | `<unknown>` |
| removed |    -1 |    7.1% → 0.0% |   1 → 0 | `TypeRawPtr::add_offset(long) const`                                     | `<unknown>` |

##### `Compile::Code_Gen()` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                          | Location    |
| ------: | ----: | ------------: | --------: | ----------------------------------------------- | ----------- |
|  +32.1% |    +9 |  9.8% → 12.7% |   28 → 37 | `PhaseCFG::do_global_code_motion()`             | `<unknown>` |
|   -3.0% |    -5 | 58.4% → 55.7% | 167 → 162 | `PhaseChaitin::Register_Allocate()`             | `<unknown>` |
|   +8.2% |    +4 | 17.1% → 18.2% |   49 → 53 | `Matcher::match()`                              | `<unknown>` |
| removed |    -3 |   1.0% → 0.0% |     3 → 0 | `PhaseBlockLayout::PhaseBlockLayout(PhaseCFG&)` | `<unknown>` |
| removed |    -2 |   0.7% → 0.0% |     2 → 0 | `PhaseCFG::remove_empty_blocks()`               | `<unknown>` |

##### `Compile::remove_speculative_types(PhaseIterGVN&)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                     | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ----------- |
|     new |    +3 |  0.0% → 50.0% |   0 → 3 | `PhaseIterGVN::optimize()`                 | `<unknown>` |
|     new |    +2 |  0.0% → 33.3% |   0 → 2 | `PhaseIterGVN::remove_speculative_types()` | `<unknown>` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `Type::remove_speculative() const`         | `<unknown>` |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `TypePtr::remove_speculative() const`      | `<unknown>` |

##### `MachNode::rematerialize() const` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                        | Location    |
| -----: | ----: | -----------: | ------: | ----------------------------- | ----------- |
|    new |    +1 | 0.0% → 12.5% |   0 → 1 | `MachNode::ideal_reg() const` | `<unknown>` |

##### `Node_Backward_Iterator::next()` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                      | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 25.0% |   0 → 2 | `Node::needs_anti_dependence_check() const` | `<unknown>` |
|    new |    +1 | 0.0% → 12.5% |   0 → 1 | `MachProjNode::bottom_type() const`         | `<unknown>` |

##### `PhaseCFG::partial_latency_of_defs(Node*)` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                                  | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------- | ----------- |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `GrowableArrayWithAllocator<unsigned int, GrowableArray<unsigned int>>::expand_to(int)` | `<unknown>` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `loadNNode::pipeline() const`                                                           | `<unknown>` |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `tlsLoadPNode::pipeline() const`                                                        | `<unknown>` |

##### `PhaseIdealLoop::build_loop_early(VectorSet&, Node_List&, Node_Stack&)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                  | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------- | ----------- |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `CallStaticJavaNode::Opcode() const`    | `<unknown>` |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `Node::pinned() const`                  | `<unknown>` |
| +100.0% |    +1 | 10.0% → 13.3% |   1 → 2 | `PhaseIdealLoop::get_early_ctrl(Node*)` | `<unknown>` |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `StartNode::pinned() const`             | `<unknown>` |

##### `ClassFileParser::parse_stream(ClassFileStream const*, JavaThread*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                                                  | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +26.5% |    +9 | 73.9% → 81.1% | 34 → 43 | `ClassFileParser::parse_constant_pool(ClassFileStream const*, ConstantPool*, int, JavaThread*)`                                                         | `<unknown>` |
|  -44.4% |    -4 |  19.6% → 9.4% |   9 → 5 | `ClassFileParser::parse_methods(ClassFileStream const*, bool, bool*, bool*, bool*, JavaThread*)`                                                        | `<unknown>` |
|     new |    +2 |   0.0% → 3.8% |   0 → 2 | `ClassFileParser::parse_classfile_attributes(ClassFileStream const*, ConstantPool*, ClassFileParser::ClassAnnotationCollector*, JavaThread*)`           | `<unknown>` |
| +100.0% |    +1 |   2.2% → 3.8% |   1 → 2 | `ClassFileParser::parse_fields(ClassFileStream const*, bool, ClassFileParser::FieldAllocationCount*, ConstantPool*, int, unsigned short*, JavaThread*)` | `<unknown>` |
|  -50.0% |    -1 |   4.3% → 1.9% |   2 → 1 | `ClassFileParser::parse_interfaces(ClassFileStream const*, int, ConstantPool*, bool*, JavaThread*)`                                                     | `<unknown>` |

##### `SymbolTable::lookup_only(char const*, int, unsigned int&)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                       | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------ | ----------- |
| +66.7% |    +8 | 66.7% → 80.0% | 12 → 20 | `SymbolTable::do_lookup(char const*, int, unsigned long)`    | `<unknown>` |
| -66.7% |    -2 |  16.7% → 4.0% |   3 → 1 | `SymbolTable::lookup_shared(char const*, int, unsigned int)` | `<unknown>` |

##### `CompiledIC::set_to_monomorphic(CompiledICInfo&)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                              | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------- | ----------- |
|     new |    +4 |  0.0% → 50.0% |   0 → 4 | `CompiledDirectStaticCall::set_to_interpreted(methodHandle const&, unsigned char*)` | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `NativeMovConstReg::set_data(long)`                                                 | `<unknown>` |
| +100.0% |    +1 | 50.0% → 25.0% |   1 → 2 | `sys_icache_invalidate`                                                             | `<unknown>` |

##### `InterpreterRuntime::resolve_from_cache(JavaThread*, Bytecodes::Code)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                              | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------- | ----------- |
| +28.6% |    +2 | 28.0% → 29.0% |   7 → 9 | `InterpreterRuntime::resolve_get_put(JavaThread*, Bytecodes::Code)` | `<unknown>` |
| +11.1% |    +2 | 72.0% → 64.5% | 18 → 20 | `InterpreterRuntime::resolve_invoke(JavaThread*, Bytecodes::Code)`  | `<unknown>` |
|    new |    +2 |   0.0% → 6.5% |   0 → 2 | `InterpreterRuntime::resolve_invokedynamic(JavaThread*)`            | `<unknown>` |

##### `SignatureStream::SignatureStream(Symbol const*, bool)` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                    | Location    |
| -----: | ----: | -----------: | ------: | ------------------------- | ----------- |
|    new |    +3 | 0.0% → 50.0% |   0 → 3 | `SignatureStream::next()` | `<unknown>` |
|    new |    +3 | 0.0% → 50.0% |   0 → 3 | `_platform_memchr`        | `<unknown>` |

##### `ClassLoader::load_class(Symbol*, bool, JavaThread*)` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                                                                                             | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------ | ----------- |
|    new |    +5 | 0.0% → 83.3% |   0 → 5 | `KlassFactory::create_from_stream(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const&, JavaThread*)` | `<unknown>` |

##### `ClassVerifier::verify_field_instructions(RawBytecodeStream*, StackMapFrame*, constantPoolHandle const&, bool, JavaThread*)` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                                  | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------- | ----------- |
|    new |    +3 | 0.0% → 60.0% |   0 → 3 | `SignatureStream::find_symbol()`                        | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `ClassVerifier::create_temporary_symbol(Symbol*)`       | `<unknown>` |
|    new |    +1 | 0.0% → 20.0% |   0 → 1 | `SignatureStream::SignatureStream(Symbol const*, bool)` | `<unknown>` |

##### `Monitor::wait(unsigned long long)` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                      | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| +45.5% |    +5 | 100.0% | 11 → 16 | `PlatformMonitor::wait(unsigned long long)` | `<unknown>` |

##### `Parse::do_ifnull(BoolTest::mask, Node*)` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                                                    | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `Parse::adjust_map_after_if(BoolTest::mask, Node*, float, Parse::Block*)` | `<unknown>` |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `PreserveJVMState::PreserveJVMState(GraphKit*, bool)`                     | `<unknown>` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `GraphKit::create_and_xform_if(Node*, Node*, float, float)`               | `<unknown>` |

##### `SharedRuntime::resolve_sub_helper_internal(methodHandle, frame const&, CompiledMethod*, bool, bool, Handle, CallInfo&, Bytecodes::Code, JavaThread*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                            | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
| +300.0% |    +6 | 50.0% → 88.9% |   2 → 8 | `CompiledIC::set_to_monomorphic(CompiledICInfo&)` | `<unknown>` |
|  -50.0% |    -1 | 50.0% → 11.1% |   2 → 1 | `CompiledStaticCall::set(StaticCallInfo const&)`  | `<unknown>` |

##### `SystemDictionary::load_instance_class(Symbol*, Handle, JavaThread*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                                                     | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `SystemDictionary::load_instance_class_impl(Symbol*, Handle, JavaThread*)` | `<unknown>` |

##### `SystemDictionary::load_instance_class_impl(Symbol*, Handle, JavaThread*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| +500.0% |    +5 | 33.3% → 75.0% |   1 → 6 | `ClassLoader::load_class(Symbol*, bool, JavaThread*)`                                        | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `JavaCalls::call_virtual(JavaValue*, Handle, Klass*, Symbol*, Symbol*, Handle, JavaThread*)` | `<unknown>` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `PackageEntryTable::lookup_only(Symbol*)`                                                    | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `SymbolTable::new_symbol(Symbol const*, int, int)`                                           | `<unknown>` |

##### `acceptChildren(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.impl.FirFunctionCallImpl`)

|  Change | Delta |      % | Samples | Callee                       | Location                                               |
| ------: | ----: | -----: | ------: | ---------------------------- | ------------------------------------------------------ |
| +140.0% |    +7 | 100.0% |  5 → 12 | `accept(FirVisitor, Object)` | `org.jetbrains.kotlin.fir.expressions.FirArgumentList` |

##### `accept(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.FirReturnExpression`)

|  Change | Delta |             % | Samples | Callee                                                       | Location                                                                                      |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| +200.0% |    +4 | 20.0% → 37.5% |   2 → 6 | `visitReturnExpression(FirReturnExpression, Object): Object` | `org.jetbrains.kotlin.fir.backend.Fir2IrVisitor`                                              |
|  +25.0% |    +2 | 80.0% → 62.5% |  8 → 10 | `visitReturnExpression(FirReturnExpression, Object)`         | `org.jetbrains.kotlin.fir.visitors.FirDefaultVisitor`                                         |
|  -50.0% |    -1 |  20.0% → 6.3% |   2 → 1 | `visitReturnExpression(FirReturnExpression, Object)`         | `org.jetbrains.kotlin.fir.analysis.checkers.expression.ExpressionCheckersDiagnosticComponent` |

##### `addConstraintIfCompatible(ConstraintSystemBuilder, KotlinTypeMarker, KotlinTypeMarker, ConstraintPosition, ConstraintKind)` (`org.jetbrains.kotlin.resolve.calls.inference.ConstraintSystemBuilderKt`)

| Change | Delta |              % | Samples | Callee                                                                         | Location                                                                                      |
| -----: | ----: | -------------: | ------: | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| +57.1% |    +4 | 100.0% → 84.6% |  7 → 11 | `addSubtypeConstraint(KotlinTypeMarker, KotlinTypeMarker, ConstraintPosition)` | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl`                  |
|    new |    +1 |    0.0% → 7.7% |   0 → 1 | `closeTransaction()`                                                           | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl$TransactionState` |
|    new |    +1 |    0.0% → 7.7% |   0 → 1 | `rollbackTransaction()`                                                        | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl$TransactionState` |

##### `addSubtypeConstraintIfCompatible(ConstraintSystemBuilder, KotlinTypeMarker, KotlinTypeMarker, ConstraintPosition)` (`org.jetbrains.kotlin.resolve.calls.inference.ConstraintSystemBuilderKt`)

| Change | Delta |      % | Samples | Callee                                                                                                                       | Location                                                                 |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| +85.7% |    +6 | 100.0% |  7 → 13 | `addConstraintIfCompatible(ConstraintSystemBuilder, KotlinTypeMarker, KotlinTypeMarker, ConstraintPosition, ConstraintKind)` | `org.jetbrains.kotlin.resolve.calls.inference.ConstraintSystemBuilderKt` |

##### `applyArgumentsWithReorderingIfNeeded(IrMemberAccessExpression, CallAndReferenceGenerator$ReceiverInfo, FirCall)` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`)

|  Change | Delta |      % | Samples | Callee                                                               | Location                                                                |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `convertArgument(FirExpression, FirValueParameter, ConeSubstitutor)` | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator` |

##### `applyCallArguments(IrExpression, FirStatement, FirCallableSymbol, CallAndReferenceGenerator$ReceiverInfo)` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`)

|  Change | Delta |      % | Samples | Callee                                                                                                            | Location                                                                |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `applyArgumentsWithReorderingIfNeeded(IrMemberAccessExpression, CallAndReferenceGenerator$ReceiverInfo, FirCall)` | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator` |

##### `applyReceiversAndArguments$default(CallAndReferenceGenerator, IrExpression, FirStatement, FirCallableSymbol, IrExpression, IrExpression, int, Object)` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`)

|  Change | Delta |      % | Samples | Callee                                                                                                  | Location                                                                |
| ------: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `applyReceiversAndArguments(IrExpression, FirStatement, FirCallableSymbol, IrExpression, IrExpression)` | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator` |

##### `applyReceiversAndArguments(IrExpression, FirStatement, FirCallableSymbol, IrExpression, IrExpression)` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`)

|  Change | Delta |      % | Samples | Callee                                                                                                      | Location                                                                |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `applyCallArguments(IrExpression, FirStatement, FirCallableSymbol, CallAndReferenceGenerator$ReceiverInfo)` | `org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator` |

##### `check(CheckerSink, ResolutionContext, Candidate, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.stages.CheckExtensionReceiver`)

|  Change | Delta |              % | Samples | Callee                                                                                                                           | Location                                                               |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| +400.0% |    +4 | 100.0% → 71.4% |   1 → 5 | `resolveExtensionReceiver(CheckerSink, ResolutionContext, ImplicitArgumentDescription, Candidate, ConeKotlinType, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckExtensionReceiver` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `access$prepareImplicitArgument(ConeResolutionAtom, ConeKotlinType, FirSession)`                                                 | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStagesKt`     |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `getExpectedReceiverType(Candidate)`                                                                                             | `org.jetbrains.kotlin.fir.resolve.calls.stages.CheckExtensionReceiver` |

##### `complete(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` (`org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`)

| Change | Delta |      % | Samples | Callee                                                                                                                                                                       | Location                                                               |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| +24.0% |    +6 | 100.0% | 25 → 31 | `runCompletion(ConstraintSystemCompletionContext, ConstraintSystemCompletionMode, List, ConeKotlinType, ResolutionContext, ConstraintSystemCompleter$PostponedAtomAnalyzer)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter` |

##### `convertArgument(FirExpression, FirValueParameter, ConeSubstitutor)` (`org.jetbrains.kotlin.fir.backend.generators.CallAndReferenceGenerator`)

|  Change | Delta |              % | Samples | Callee                                                                                                                          | Location                                         |
| ------: | ----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| +500.0% |    +5 | 100.0% → 85.7% |   1 → 6 | `convertToIrExpression$org_jetbrains_kotlin_fir2ir$default(Fir2IrVisitor, FirExpression, boolean, ConeKotlinType, int, Object)` | `org.jetbrains.kotlin.fir.backend.Fir2IrVisitor` |

##### `areEqual(Object, Object)` (`kotlin.jvm.internal.Intrinsics`)

| Change | Delta |            % | Samples | Callee           | Location                                                  |
| -----: | ----: | -----------: | ------: | ---------------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `equals(Object)` | `java.lang.String`                                        |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `equals(Object)` | `org.jetbrains.kotlin.ir.types.impl.IrAbstractSimpleType` |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `equals(Object)` | `org.jetbrains.kotlin.name.ClassId`                       |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `equals(Object)` | `org.jetbrains.kotlin.name.FqName`                        |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `equals(Object)` | `org.jetbrains.kotlin.name.FqNameUnsafe`                  |

##### `findBootstrapClass(String)` (`java.lang.ClassLoader`)

| Change | Delta |              % | Samples | Callee                                          | Location    |
| -----: | ----: | -------------: | ------: | ----------------------------------------------- | ----------- |
| +66.7% |    +2 | 100.0% → 71.4% |   3 → 5 | `Java_java_lang_ClassLoader_findBootstrapClass` | `<unknown>` |
|    new |    +1 |   0.0% → 14.3% |   0 → 1 | `JVM_FindClassFromBootLoader`                   | `<unknown>` |

##### `findBootstrapClassOrNull(String)` (`java.lang.ClassLoader`)

|  Change | Delta |      % | Samples | Callee                       | Location                |
| ------: | ----: | -----: | ------: | ---------------------------- | ----------------------- |
| +133.3% |    +4 | 100.0% |   3 → 7 | `findBootstrapClass(String)` | `java.lang.ClassLoader` |

##### `update(byte[], int, int)` (`java.util.zip.CRC32`)

|  Change | Delta |      % | Samples | Callee                               | Location              |
| ------: | ----: | -----: | ------: | ------------------------------------ | --------------------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `updateBytes(int, byte[], int, int)` | `java.util.zip.CRC32` |

##### `updateBytes(int, byte[], int, int)` (`java.util.zip.CRC32`)

|  Change | Delta |      % | Samples | Callee             | Location    |
| ------: | ----: | -----: | ------: | ------------------ | ----------- |
| +400.0% |    +4 | 100.0% |   1 → 5 | `updateBytesCRC32` | `<unknown>` |

##### `checkNotNullParameter(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|  Change | Delta |             % | Samples | Callee                            | Location                         |
| ------: | ----: | ------------: | ------: | --------------------------------- | -------------------------------- |
| +100.0% |    +2 | 33.3% → 44.4% |   2 → 4 | `throwParameterIsNullNPE(String)` | `kotlin.jvm.internal.Intrinsics` |

##### `add(Object)` (`java.util.HashSet`)

| Change | Delta |            % | Samples | Callee                | Location            |
| -----: | ----: | -----------: | ------: | --------------------- | ------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `put(Object, Object)` | `java.util.HashMap` |

##### `addCount(long, int)` (`java.util.concurrent.ConcurrentHashMap`)

| Change | Delta |            % | Samples | Callee                                                         | Location                                 |
| -----: | ----: | -----------: | ------: | -------------------------------------------------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `transfer(ConcurrentHashMap$Node[], ConcurrentHashMap$Node[])` | `java.util.concurrent.ConcurrentHashMap` |

##### `clone()` (`java.lang.Object`)

| Change | Delta |            % | Samples | Callee      | Location    |
| -----: | ----: | -----------: | ------: | ----------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `JVM_Clone` | `<unknown>` |

##### `findClassifierAcrossModuleDependencies(ModuleDescriptor, ClassId)` (`kotlin.reflect.jvm.internal.impl.descriptors.FindClassInModuleKt`)

|  Change | Delta |      % | Samples | Callee                                           | Location                                                               |
| ------: | ----: | -----: | ------: | ------------------------------------------------ | ---------------------------------------------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `getContributedClassifier(Name, LookupLocation)` | `kotlin.reflect.jvm.internal.impl.resolve.scopes.AbstractScopeAdapter` |

##### `get(Object)` (`jdk.internal.util.ReferencedKeyMap`)

| Change | Delta |            % | Samples | Callee                    | Location                             |
| -----: | ----: | -----------: | ------: | ------------------------- | ------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `getNoCheckStale(Object)` | `jdk.internal.util.ReferencedKeyMap` |

##### `get(Object)` (`jdk.internal.util.ReferencedKeySet`)

| Change | Delta |             % | Samples | Callee        | Location                             |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `get(Object)` | `jdk.internal.util.ReferencedKeyMap` |

##### `getContributedClassifier(Name, LookupLocation)` (`kotlin.reflect.jvm.internal.impl.resolve.scopes.AbstractScopeAdapter`)

|  Change | Delta |     % | Samples | Callee                                           | Location                                                             |
| ------: | ----: | ----: | ------: | ------------------------------------------------ | -------------------------------------------------------------------- |
| +100.0% |    +1 | 50.0% |   1 → 2 | `getContributedClassifier(Name, LookupLocation)` | `kotlin.reflect.jvm.internal.impl.resolve.scopes.ChainedMemberScope` |
| +100.0% |    +1 | 50.0% |   1 → 2 | `getWorkerScope()`                               | `kotlin.reflect.jvm.internal.impl.resolve.scopes.LazyScopeAdapter`   |

##### `getNextEntry()` (`java.util.zip.ZipInputStream`)

| Change | Delta |            % | Samples | Callee         | Location                       |
| -----: | ----: | -----------: | ------: | -------------- | ------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `closeEntry()` | `java.util.zip.ZipInputStream` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `readLOC()`    | `java.util.zip.ZipInputStream` |

##### `hasNext()` (`java.util.ServiceLoader$2`)

| Change | Delta |            % | Samples | Callee      | Location                                               |
| -----: | ----: | -----------: | ------: | ----------- | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `hasNext()` | `java.util.ServiceLoader$ModuleServicesLookupIterator` |

##### `hasNext()` (`java.util.ServiceLoader$3`)

|  Change | Delta |      % | Samples | Callee      | Location                    |
| ------: | ----: | -----: | ------: | ----------- | --------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `hasNext()` | `java.util.ServiceLoader$2` |

##### `hasNext()` (`java.util.ServiceLoader$ModuleServicesLookupIterator`)

| Change | Delta |             % | Samples | Callee                                          | Location                  |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `loadProvider(ServicesCatalog$ServiceProvider)` | `java.util.ServiceLoader` |

##### `isArray()` (`java.lang.Class`)

| Change | Delta |             % | Samples | Callee             | Location    |
| -----: | ----: | ------------: | ------: | ------------------ | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `JVM_IsArrayClass` | `<unknown>` |

##### `loadProvider(ServicesCatalog$ServiceProvider)` (`java.util.ServiceLoader`)

| Change | Delta |            % | Samples | Callee                            | Location                  |
| -----: | ----: | -----------: | ------: | --------------------------------- | ------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `findStaticProviderMethod(Class)` | `java.util.ServiceLoader` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `forName(Module, String)`         | `java.lang.Class`         |

##### `put(Object, Object)` (`java.util.IdentityHashMap`)

| Change | Delta |            % | Samples | Callee              | Location                    |
| -----: | ----: | -----------: | ------: | ------------------- | --------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `hash(Object, int)` | `java.util.IdentityHashMap` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `resize(int)`       | `java.util.IdentityHashMap` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                   | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 12.5% |   0 → 1 | `MarkBitMap::check_mark(HeapWordImpl**)` | `<unknown>` |

##### `G1BuildCandidateRegionsTask::G1BuildCandidateRegionsClosure::do_heap_region(HeapRegion*)` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                | Location    |
| -----: | ----: | -----------: | ------: | ------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `HeapRegionRemSet::clear(bool, bool)` | `<unknown>` |

##### `G1BuildCandidateRegionsTask::work(unsigned int)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                       | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `HeapRegionManager::par_iterate(HeapRegionClosure*, HeapRegionClaimer*, unsigned int) const` | `<unknown>` |

##### `G1CMRootRegionScanTask::work(unsigned int)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                               | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `G1ConcurrentMark::scan_root_region(MemRegion const*, unsigned int)` | `<unknown>` |

##### `G1CodeBlobClosure::do_code_blob(CodeBlob*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                                     | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `nmethod::oops_do_process_weak(nmethod::OopsDoProcessor*)` | `<unknown>` |

##### `G1CodeRootSet::nmethods_do(CodeBlobClosure*) const` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                                                                                                                                                                                                                                                        | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `void ConcurrentHashTable<G1CodeRootSetHashTableConfig, (MEMFLAGS)5>::ScanTask::do_safepoint_scan<G1CodeRootSetHashTable::iterate_at_safepoint(CodeBlobClosure*)::'lambda'(nmethod**)>(G1CodeRootSetHashTable::iterate_at_safepoint(CodeBlobClosure*)::'lambda'(nmethod**)&)` | `<unknown>` |

##### `G1CollectedHeap::par_iterate_regions_array(HeapRegionClosure*, HeapRegionClaimer*, unsigned int const*, unsigned long, unsigned int) const` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                                | Location    |
| ------: | ----: | -----: | ------: | ----------------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `G1ScanCodeRootsClosure::do_heap_region(HeapRegion*)` | `<unknown>` |

##### `G1ConcurrentMark::scan_root_region(MemRegion const*, unsigned int)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                                                                              | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RootRegionScanClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `G1RemSet::scan_collection_set_code_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases)` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                                                                                                                       | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `G1CollectedHeap::par_iterate_regions_array(HeapRegionClosure*, HeapRegionClaimer*, unsigned int const*, unsigned long, unsigned int) const` | `<unknown>` |

##### `G1ScanAndCountCodeBlobClosure::do_code_blob(CodeBlob*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                       | Location    |
| ------: | ----: | -----: | ------: | -------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `G1CodeBlobClosure::do_code_blob(CodeBlob*)` | `<unknown>` |

##### `G1ScanCodeRootsClosure::do_heap_region(HeapRegion*)` (`<unknown>`)

|  Change | Delta |      % | Samples | Callee                                               | Location    |
| ------: | ----: | -----: | ------: | ---------------------------------------------------- | ----------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `G1CodeRootSet::nmethods_do(CodeBlobClosure*) const` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RootRegionScanClosure*, oopDesc*, Klass*)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                             | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ----------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `ClassLoaderData::oops_do(OopClosure*, int, bool)` | `<unknown>` |

##### `G1CardSet::add_to_howl(void*, unsigned int, unsigned int, bool)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `FreeListAllocator::release(void*)` | `<unknown>` |

##### `G1CollectedHeap::unload_classes_and_code(char const*, BoolObjectClosure*, GCTimer*)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                              | Location    |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ClassLoaderDataGraph::purge(bool)` | `<unknown>` |

##### `G1ConcurrentMark::mark_in_bitmap(unsigned int, oopDesc*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                   | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `MarkBitMap::check_mark(HeapWordImpl**)` | `<unknown>` |

##### `G1ConcurrentMark::remark()` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `G1CollectedHeap::unload_classes_and_code(char const*, BoolObjectClosure*, GCTimer*)` | `<unknown>` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                                           | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `SharedRuntime::fixup_callers_callsite(Method*, unsigned char*)` | `<unknown>` |

##### `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` (`<unknown>`)

|  Change | Delta |             % |  Samples | Callee                                                        | Location    |
| ------: | ----: | ------------: | -------: | ------------------------------------------------------------- | ----------- |
|  -20.2% |   -22 | 85.8% → 91.6% | 109 → 87 | `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)` | `<unknown>` |
|  -52.9% |    -9 |  13.4% → 8.4% |   17 → 8 | `PhaseIterGVN::optimize()`                                    | `<unknown>` |
| removed |    -1 |   0.8% → 0.0% |    1 → 0 | `_platform_memset`                                            | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)` (`<unknown>`)

|  Change | Delta |              % |  Samples | Callee                                 | Location    |
| ------: | ----: | -------------: | -------: | -------------------------------------- | ----------- |
|  -19.4% |   -21 | 99.1% → 100.0% | 108 → 87 | `PhaseIdealLoop::build_and_optimize()` | `<unknown>` |
| removed |    -1 |    0.9% → 0.0% |    1 → 0 | `_platform_memset`                     | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize()` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                  | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------- | ----------- |
|  -27.3% |    -9 | 30.6% → 27.6% | 33 → 24 | `PhaseIdealLoop::build_loop_late(VectorSet&, Node_List&, Node_Stack&)`  | `<unknown>` |
|  -26.1% |    -6 | 21.3% → 19.5% | 23 → 17 | `PhaseIdealLoop::split_if_with_blocks(VectorSet&, Node_Stack&)`         | `<unknown>` |
| removed |    -5 |   4.6% → 0.0% |   5 → 0 | `Node::pinned() const`                                                  | `<unknown>` |
|  +50.0% |    +5 |  9.3% → 17.2% | 10 → 15 | `PhaseIdealLoop::build_loop_early(VectorSet&, Node_List&, Node_Stack&)` | `<unknown>` |
|  -33.3% |    -3 |   8.3% → 6.9% |   9 → 6 | `PhaseIdealLoop::build_loop_tree()`                                     | `<unknown>` |

##### `Thread::call_run()` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee                            | Location    |
| -----: | ----: | ------------: | --------: | --------------------------------- | ----------- |
| -18.3% |   -13 |   7.7% → 6.5% |   71 → 58 | `WorkerThread::run()`             | `<unknown>` |
| -55.6% |    -5 |   1.0% → 0.4% |     9 → 4 | `VMThread::run()`                 | `<unknown>` |
|  -0.1% |    -1 | 91.1% → 92.9% | 836 → 835 | `JavaThread::thread_main_inner()` | `<unknown>` |

##### `_pthread_start` (`<unknown>`)

| Change | Delta |     % |   Samples | Callee                         | Location    |
| -----: | ----: | ----: | --------: | ------------------------------ | ----------- |
|  -2.1% |   -19 | 99.9% | 918 → 899 | `thread_native_entry(Thread*)` | `<unknown>` |

##### `thread_native_entry(Thread*)` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee               | Location    |
| -----: | ----: | -----: | --------: | -------------------- | ----------- |
|  -2.1% |   -19 | 100.0% | 918 → 899 | `Thread::call_run()` | `<unknown>` |

##### `thread_start` (`<unknown>`)

| Change | Delta |      % |   Samples | Callee           | Location    |
| -----: | ----: | -----: | --------: | ---------------- | ----------- |
|  -2.1% |   -19 | 100.0% | 919 → 900 | `_pthread_start` | `<unknown>` |

##### `Compile::Optimize()` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                  | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------- | ----------- |
|  -33.8% |   -23 | 32.5% → 23.0% | 68 → 45 | `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` | `<unknown>` |
|  -15.3% |    -9 | 28.2% → 25.5% | 59 → 50 | `Compile::optimize_loops(PhaseIterGVN&, LoopOptsMode)`  | `<unknown>` |
| +100.0% |    +8 |   3.8% → 8.2% |  8 → 16 | `PhaseMacroExpand::expand_macro_nodes()`                | `<unknown>` |
|  +42.9% |    +6 |  6.7% → 10.2% | 14 → 20 | `PhaseCCP::PhaseCCP(PhaseIterGVN*)`                     | `<unknown>` |
| +500.0% |    +5 |   0.5% → 3.1% |   1 → 6 | `Compile::remove_speculative_types(PhaseIterGVN&)`      | `<unknown>` |

##### `WorkerThread::run()` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                            | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------- | ----------- |
| -38.7% |   -12 | 43.7% → 32.8% | 31 → 19 | `G1EvacuateRegionsBaseTask::work(unsigned int)`   | `<unknown>` |
| -66.7% |    -4 |   8.5% → 3.4% |   6 → 2 | `G1ParallelCleaningTask::work(unsigned int)`      | `<unknown>` |
|    new |    +3 |   0.0% → 5.2% |   0 → 3 | `semaphore_wait_trap`                             | `<unknown>` |
|    new |    +2 |   0.0% → 3.4% |   0 → 2 | `G1BuildCandidateRegionsTask::work(unsigned int)` | `<unknown>` |
| -11.1% |    -2 | 25.4% → 27.6% | 18 → 16 | `G1CMConcurrentMarkingTask::work(unsigned int)`   | `<unknown>` |

##### `main(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

| Change | Delta |      % |   Samples | Callee          | Location                                    |
| -----: | ----: | -----: | --------: | --------------- | ------------------------------------------- |
|  -3.0% |   -13 | 100.0% | 439 → 426 | `run(String[])` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

|  Change | Delta |             % |   Samples | Callee                                                                       | Location                                               |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------------------------- | ------------------------------------------------------ |
|   -2.5% |    -9 | 82.0% → 82.4% | 360 → 351 | `invoke(Object, Object[])`                                                   | `java.lang.reflect.Method`                             |
|   -5.1% |    -4 | 17.8% → 17.4% |   78 → 74 | `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `addShutdownHook(Thread)`                                                    | `java.lang.Runtime`                                    |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `joining(CharSequence)`                                                      | `java.util.stream.Collectors`                          |

##### `G1EvacuateRegionsBaseTask::work(unsigned int)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                                    | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -80.0% |   -12 | 48.4% → 15.8% |  15 → 3 | `G1EvacuateRegionsTask::evacuate_live_objects(G1ParScanThreadState*, unsigned int)`                                                       | `<unknown>` |
|  -13.3% |    -2 | 48.4% → 68.4% | 15 → 13 | `G1EvacuateRegionsTask::scan_roots(G1ParScanThreadState*, unsigned int)`                                                                  | `<unknown>` |
| +200.0% |    +2 |  3.2% → 15.8% |   1 → 3 | `G1RemSet::scan_collection_set_code_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases)` | `<unknown>` |

##### `G1EvacuateRegionsTask::evacuate_live_objects(G1ParScanThreadState*, unsigned int)` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                     | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------ | ----------- |
| -80.0% |   -12 | 100.0% |  15 → 3 | `G1ParEvacuateFollowersClosure::do_void()` | `<unknown>` |

##### `G1ParEvacuateFollowersClosure::do_void()` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                                                                                | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |   -12 | 80.0% → 0.0% |  12 → 0 | `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)` | `<unknown>` |

##### `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                                  | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| removed |   -10 | 83.3% → 0.0% |  10 → 0 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                           | `<unknown>` |
| removed |    -1 |  8.3% → 0.0% |   1 → 0 | `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                                                                                                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| -40.0% |    -6 | 57.7% → 60.0% |  15 → 9 | `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)`                                                                                    | `<unknown>` |
| -20.0% |    -1 | 19.2% → 26.7% |   5 → 4 | `fwd_copy_again`                                                                                                                                                           | `<unknown>` |
|    new |    +1 |   0.0% → 6.7% |   0 → 1 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>(G1ScanEvacuatedObjClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `PhaseGVN::transform_no_reclaim(Node*)` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                    | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------------------- | ----------- |
| removed |    -3 | 12.5% → 0.0% |   3 → 0 | `AddPNode::Identity(PhaseGVN*)`           | `<unknown>` |
| removed |    -2 |  8.3% → 0.0% |   2 → 0 | `ConstraintCastNode::Identity(PhaseGVN*)` | `<unknown>` |
| removed |    -2 |  8.3% → 0.0% |   2 → 0 | `LoadNode::Value(PhaseGVN*) const`        | `<unknown>` |
| removed |    -2 |  8.3% → 0.0% |   2 → 0 | `TypeInstPtr::add_offset(long) const`     | `<unknown>` |
|     new |    +1 |  0.0% → 7.7% |   0 → 1 | `AddPNode::Ideal(PhaseGVN*, bool)`        | `<unknown>` |

##### `resolveCallAndSelectCandidate$default(FirCallResolver, FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Callee                                                                                                   | Location                                                 |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| -23.4% |   -11 | 100.0% | 47 → 36 | `resolveCallAndSelectCandidate(FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `resolveCallAndSelectCandidate(FirFunctionCall, ResolutionMode, CollectionLiteralOuterCandidateContext)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

|  Change | Delta |              % | Samples | Callee                                                                                                                                                                                                                                                   | Location                                                        |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
|  -21.7% |   -10 | 97.9% → 100.0% | 46 → 36 | `collectCandidates$default(FirCallResolver, FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`        |
| removed |    -1 |    2.1% → 0.0% |   1 → 0 | `getExplicitReceiver()`                                                                                                                                                                                                                                  | `org.jetbrains.kotlin.fir.expressions.impl.FirFunctionCallImpl` |

##### `resumeTask(TowerResolveManager$SuspendedResolverTask)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`)

| Change | Delta |      % | Samples | Callee               | Location                                              |
| -----: | ----: | -----: | ------: | -------------------- | ----------------------------------------------------- |
| -20.4% |   -11 | 100.0% | 54 → 43 | `resumeWith(Object)` | `kotlin.coroutines.jvm.internal.BaseContinuationImpl` |

##### `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` (`<unknown>`)

|  Change | Delta |              % |   Samples | Callee                                                             | Location    |
| ------: | ----: | -------------: | --------: | ------------------------------------------------------------------ | ----------- |
|   -1.6% |    -9 | 99.8% → 100.0% | 577 → 568 | `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` | `<unknown>` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `stringStream::~stringStream()`                                    | `<unknown>` |

##### `Compilation::emit_lir()` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                      | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------- | ----------- |
|  -7.3% |    -6 | 82.8% → 85.4% | 82 → 76 | `LinearScan::do_linear_scan()`              | `<unknown>` |
| -23.5% |    -4 | 17.2% → 14.6% | 17 → 13 | `BlockList::iterate_forward(BlockClosure*)` | `<unknown>` |

##### `IntervalWalker::walk_to(int)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                 | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ----------- |
| -32.1% |    -9 | 80.0% → 76.0% | 28 → 19 | `LinearScanWalker::activate_current()` | `<unknown>` |

##### `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                        | Location    |
| ------: | ----: | ------------: | --------: | --------------------------------------------- | ----------- |
|   -6.2% |   -13 | 36.2% → 34.5% | 209 → 196 | `Compile::Optimize()`                         | `<unknown>` |
|   +1.7% |    +5 | 49.6% → 51.2% | 286 → 291 | `Compile::Code_Gen()`                         | `<unknown>` |
|  -75.0% |    -3 |   0.7% → 0.2% |     4 → 1 | `CallGenerator::for_inline(ciMethod*, float)` | `<unknown>` |
| removed |    -2 |   0.3% → 0.0% |     2 → 0 | `Compile::inline_string_calls(bool)`          | `<unknown>` |
|   -2.9% |    -2 | 12.1% → 12.0% |   70 → 68 | `ParseGenerator::generate(JVMState*)`         | `<unknown>` |

##### `Compile::optimize_loops(PhaseIterGVN&, LoopOptsMode)` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                                  | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------------------- | ----------- |
| -15.3% |    -9 | 100.0% | 59 → 50 | `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method(CompileTask*)` (`<unknown>`)

|  Change | Delta |             % |   Samples | Callee                                                                                                                                                            | Location    |
| ------: | ----: | ------------: | --------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|   -1.7% |   -10 | 70.3% → 69.9% | 578 → 568 | `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)`                                                                                         | `<unknown>` |
| +100.0% |    +2 |   0.2% → 0.5% |     2 → 4 | `CompilationLog::log_compile(JavaThread*, CompileTask*)`                                                                                                          | `<unknown>` |
| +100.0% |    +2 |   0.2% → 0.5% |     2 → 4 | `ciEnv::get_method_from_handle(Method*)`                                                                                                                          | `<unknown>` |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `AccessInternal::PostRuntimeDispatch<G1BarrierSet::AccessBarrier<548964ull, G1BarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier(void*)` | `<unknown>` |
| removed |    -1 |   0.1% → 0.0% |     1 → 0 | `CompileBroker::update_compile_perf_data(CompilerThread*, methodHandle const&, bool)`                                                                             | `<unknown>` |

##### `LinearScan::allocate_registers()` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                         | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------- |
| -30.3% |   -10 | 94.3% → 88.5% | 33 → 23 | `IntervalWalker::walk_to(int)` | `<unknown>` |

##### `LinearScanWalker::activate_current()` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                   | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
|  -21.1% |    -4 | 67.9% → 78.9% | 19 → 15 | `LinearScanWalker::alloc_free_reg(Interval*)`            | `<unknown>` |
|  -66.7% |    -4 | 21.4% → 10.5% |   6 → 2 | `LinearScanWalker::split_and_spill_interval(Interval*)`  | `<unknown>` |
| removed |    -1 |   3.6% → 0.0% |   1 → 0 | `LinearScanWalker::alloc_locked_reg(Interval*)`          | `<unknown>` |
|     new |    +1 |   0.0% → 5.3% |   0 → 1 | `LinearScanWalker::combine_spilled_intervals(Interval*)` | `<unknown>` |
| removed |    -1 |   3.6% → 0.0% |   1 → 0 | `LinearScanWalker::split_for_spilling(Interval*)`        | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late(VectorSet&, Node_List&, Node_Stack&)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                   | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
| -21.7% |    -5 | 69.7% → 75.0% | 23 → 18 | `PhaseIdealLoop::build_loop_late_post_work(Node*, bool)` | `<unknown>` |
|    new |    +1 |   0.0% → 4.2% |   0 → 1 | `CatchNode::Opcode() const`                              | `<unknown>` |
|    new |    +1 |   0.0% → 4.2% |   0 → 1 | `DecodeNKlassNode::Opcode() const`                       | `<unknown>` |
|    new |    +1 |   0.0% → 4.2% |   0 → 1 | `ProjNode::is_CFG() const`                               | `<unknown>` |

##### `GraphBuilder::invoke(Bytecodes::Code)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                           | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------- | ----------- |
|  -14.6% |    -6 | 87.2% → 87.5% | 41 → 35 | `GraphBuilder::try_inline(ciMethod*, bool, bool, Bytecodes::Code, Instruction*)` | `<unknown>` |
|  +22.2% |    +2 | 19.1% → 27.5% |  9 → 11 | `ciBytecodeStream::get_method(bool&, ciSignature**)`                             | `<unknown>` |
|  -50.0% |    -1 |   4.3% → 2.5% |   2 → 1 | `GraphBuilder::append_with_bci(Instruction*, int)`                               | `<unknown>` |
|     new |    +1 |   0.0% → 2.5% |   0 → 1 | `GraphBuilder::args_list_for_profiling(ciMethod*, int&, bool)`                   | `<unknown>` |
| removed |    -1 |   2.1% → 0.0% |   1 → 0 | `GraphBuilder::null_check(Instruction*)`                                         | `<unknown>` |

##### `GraphBuilder::try_inline(ciMethod*, bool, bool, Bytecodes::Code, Instruction*)` (`<unknown>`)

| Change | Delta |           % | Samples | Callee                                                                                | Location    |
| -----: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------- | ----------- |
| -14.6% |    -6 |      100.0% | 41 → 35 | `GraphBuilder::try_inline_full(ciMethod*, bool, bool, Bytecodes::Code, Instruction*)` | `<unknown>` |
|    new |    +1 | 0.0% → 2.9% |   0 → 1 | `GraphBuilder::try_method_handle_inline(ciMethod*, bool)`                             | `<unknown>` |

##### `GraphBuilder::try_inline_full(ciMethod*, bool, bool, Bytecodes::Code, Instruction*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                    | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- | ----------- |
|  -50.0% |    -5 | 24.4% → 14.3% |  10 → 5 | `ciMethod::ensure_method_data()`                          | `<unknown>` |
| removed |    -2 |   4.9% → 0.0% |   2 → 0 | `CompilationPolicy::should_not_inline(ciEnv*, ciMethod*)` | `<unknown>` |
|  -40.0% |    -2 |  12.2% → 8.6% |   5 → 3 | `GraphBuilder::push_scope(ciMethod*, BlockBegin*)`        | `<unknown>` |
| removed |    -2 |   4.9% → 0.0% |   2 → 0 | `tlv_get_addr`                                            | `<unknown>` |
| removed |    -1 |   2.4% → 0.0% |   1 → 0 | `DirectiveSet::should_inline(ciMethod*)`                  | `<unknown>` |

##### `LIR_Assembler::record_non_safepoint_debug_info()` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                                                          | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -40.0% |    -4 | 76.9% → 85.7% |  10 → 6 | `DebugInformationRecorder::describe_scope(int, methodHandle const&, ciMethod*, int, bool, bool, bool, bool, bool, bool, DebugToken*, DebugToken*, DebugToken*)` | `<unknown>` |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `OopRecorder::find_index(Metadata*)`                                                                                                                            | `<unknown>` |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `methodHandle::~methodHandle()`                                                                                                                                 | `<unknown>` |

##### `LinearScan::do_linear_scan()` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                 | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------- | ----------- |
|  -25.7% |    -9 | 42.7% → 34.2% | 35 → 26 | `LinearScan::allocate_registers()`                                     | `<unknown>` |
| removed |    -2 |   2.4% → 0.0% |   2 → 0 | `LIR_OpVisitState::visit(LIR_Op*)`                                     | `<unknown>` |
|  +14.3% |    +2 | 17.1% → 21.1% | 14 → 16 | `LinearScan::assign_reg_num(GrowableArray<LIR_Op*>*, IntervalWalker*)` | `<unknown>` |
| +200.0% |    +2 |   1.2% → 3.9% |   1 → 3 | `LinearScan::eliminate_spill_moves()`                                  | `<unknown>` |
| removed |    -2 |   2.4% → 0.0% |   2 → 0 | `LinearScan::number_instructions()`                                    | `<unknown>` |

##### `PhaseIdealLoop::split_if_with_blocks(VectorSet&, Node_Stack&)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                           | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------- | ----------- |
|  -50.0% |    -4 | 34.8% → 23.5% |   8 → 4 | `PhaseIdealLoop::split_if_with_blocks_post(Node*)`               | `<unknown>` |
|  -50.0% |    -2 | 17.4% → 11.8% |   4 → 2 | `PhaseIdealLoop::do_split_if(Node*, RegionNode**, RegionNode**)` | `<unknown>` |
|  -33.3% |    -2 | 26.1% → 23.5% |   6 → 4 | `PhaseIdealLoop::split_if_with_blocks_pre(Node*)`                | `<unknown>` |
| removed |    -2 |   8.7% → 0.0% |   2 → 0 | `PhaseIdealLoop::try_move_store_after_loop(Node*)`               | `<unknown>` |
|     new |    +1 |   0.0% → 5.9% |   0 → 1 | `CallStaticJavaNode::Opcode() const`                             | `<unknown>` |

##### `InstanceKlass::link_class_impl(JavaThread*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                 | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------ | ----------- |
|  -21.7% |    -5 | 67.6% → 75.0% | 23 → 18 | `Verifier::verify(InstanceKlass*, bool, JavaThread*)`  | `<unknown>` |
|  -75.0% |    -3 |  11.8% → 4.2% |   4 → 1 | `InstanceKlass::rewrite_class(JavaThread*)`            | `<unknown>` |
|  -25.0% |    -1 | 11.8% → 12.5% |   4 → 3 | `DeoptimizationScope::deoptimize_marked()`             | `<unknown>` |
| +100.0% |    +1 |   2.9% → 8.3% |   1 → 2 | `InstanceKlass::link_methods(JavaThread*)`             | `<unknown>` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `JvmtiExport::post_class_prepare(JavaThread*, Klass*)` | `<unknown>` |

##### `InstanceKlass::initialize_impl(JavaThread*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                                                                | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -27.3% |    -9 | 97.1% → 92.3% | 33 → 24 | `InstanceKlass::link_class_impl(JavaThread*)`                                                                                                                         | `<unknown>` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `InstanceKlass::find_method_index(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)` | `<unknown>` |
|     new |    +1 |   0.0% → 3.8% |   0 → 1 | `ObjectSynchronizer::notifyall(Handle, JavaThread*)`                                                                                                                  | `<unknown>` |
|     new |    +1 |   0.0% → 3.8% |   0 → 1 | `PerfClassTraceTime::~PerfClassTraceTime()`                                                                                                                           | `<unknown>` |

##### `Parse::do_field_access(bool, bool)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                       | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------- | ----------- |
|  -55.6% |    -5 | 47.4% → 36.4% |   9 → 4 | `Parse::do_get_xxx(Node*, ciField*, bool)`   | `<unknown>` |
| removed |    -2 |  10.5% → 0.0% |   2 → 0 | `PhaseValues::uncached_makecon(Type const*)` | `<unknown>` |
|     new |    +2 |  0.0% → 18.2% |   0 → 2 | `ciBytecodeStream::get_field(bool&)`         | `<unknown>` |
|  -16.7% |    -1 | 31.6% → 45.5% |   6 → 5 | `Parse::do_put_xxx(Node*, ciField*, bool)`   | `<unknown>` |
| removed |    -1 |   5.3% → 0.0% |   1 → 0 | `Type::hashcons()`                           | `<unknown>` |

##### `InterpreterRuntime::_new(JavaThread*, ConstantPool*, int)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                     | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------- | ----------- |
| -40.0% |    -8 | 90.9% → 80.0% | 20 → 12 | `InstanceKlass::initialize_impl(JavaThread*)`                              | `<unknown>` |
| +50.0% |    +1 |  9.1% → 20.0% |   2 → 3 | `ConstantPool::klass_at_impl(constantPoolHandle const&, int, JavaThread*)` | `<unknown>` |

##### `ClassVerifier::verify_method(methodHandle const&, JavaThread*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                                                                               | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
|     new |    +5 |  0.0% → 29.4% |   0 → 5 | `ClassVerifier::verify_field_instructions(RawBytecodeStream*, StackMapFrame*, constantPoolHandle const&, bool, JavaThread*)`                                                         | `<unknown>` |
|  -60.0% |    -3 | 22.7% → 11.8% |   5 → 2 | `StackMapFrame::set_locals_from_arg(methodHandle const&, VerificationType)`                                                                                                          | `<unknown>` |
|     new |    +2 |  0.0% → 11.8% |   0 → 2 | `ClassVerifier::generate_code_data(methodHandle const&, unsigned int, JavaThread*)`                                                                                                  | `<unknown>` |
| removed |    -2 |   9.1% → 0.0% |   2 → 0 | `StackMapTable::StackMapTable(StackMapReader*, StackMapFrame*, unsigned short, unsigned short, char*, int, JavaThread*)`                                                             | `<unknown>` |
|  -20.0% |    -1 | 22.7% → 23.5% |   5 → 4 | `ClassVerifier::verify_invoke_instructions(RawBytecodeStream*, unsigned int, StackMapFrame*, bool, bool*, VerificationType, constantPoolHandle const&, StackMapTable*, JavaThread*)` | `<unknown>` |

##### `Dict::Insert(void*, void*, bool)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------- | ----------- |
| removed |    -2 |  11.8% → 0.0% |   2 → 0 | `Dict::doubhash()`                    | `<unknown>` |
|  -22.2% |    -2 | 52.9% → 58.3% |   9 → 7 | `Type::cmp(Type const*, Type const*)` | `<unknown>` |
| removed |    -2 |  11.8% → 0.0% |   2 → 0 | `TypeInstPtr::hash() const`           | `<unknown>` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `TypeInstPtr::eq(Type const*) const`  | `<unknown>` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `TypeNarrowPtr::hash() const`         | `<unknown>` |

##### `G1BarrierSetC2::post_barrier(GraphKit*, Node*, Node*, Node*, Node*, unsigned int, Node*, BasicType, bool) const` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                                                          | Location    |
| ------: | ----: | -----------: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -3 | 60.0% → 0.0% |   3 → 0 | `IdealKit::end_if()`                                                                                            | `<unknown>` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `CardTableBarrierSetC2::byte_map_base_node(GraphKit*) const`                                                    | `<unknown>` |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `IdealKit::load(Node*, Node*, Type const*, BasicType, int, bool, MemNode::MemOrd, LoadNode::ControlDependency)` | `<unknown>` |

##### `Parse::do_get_xxx(Node*, ciField*, bool)` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                                               | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -4 | 44.4% → 0.0% |   4 → 0 | `GraphKit::access_load_at(Node*, Node*, TypePtr const*, Type const*, BasicType, unsigned long long)` | `<unknown>` |
| removed |    -3 | 33.3% → 0.0% |   3 → 0 | `PhaseGVN::transform_no_reclaim(Node*)`                                                              | `<unknown>` |
|     new |    +2 | 0.0% → 50.0% |   0 → 2 | `GraphKit::make_constant_from_field(ciField*, Node*)`                                                | `<unknown>` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `Compile::alias_type(ciField*)`                                                                      | `<unknown>` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `PhaseValues::longcon(long)`                                                                         | `<unknown>` |

##### `PredictedCallGenerator::generate(JVMState*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                              | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------- | ----------- |
|  -24.0% |    -6 | 55.6% → 47.5% | 25 → 19 | `PredictedCallGenerator::generate(JVMState*)`                       | `<unknown>` |
| removed |    -3 |   6.7% → 0.0% |   3 → 0 | `GraphKit::null_check_common(Node*, BasicType, bool, Node**, bool)` | `<unknown>` |
|   -7.3% |    -3 | 91.1% → 95.0% | 41 → 38 | `ParseGenerator::generate(JVMState*)`                               | `<unknown>` |
|  -50.0% |    -1 |   4.4% → 2.5% |   2 → 1 | `GraphKit::subtype_check_receiver(Node*, ciKlass*, Node**)`         | `<unknown>` |
|     new |    +1 |   0.0% → 2.5% |   0 → 1 | `GraphKit::type_check_receiver(Node*, ciKlass*, float, Node**)`     | `<unknown>` |

##### `SignatureStream::find_symbol()` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                      | Location    |
| -----: | ----: | -----: | ------: | ------------------------------------------- | ----------- |
| -55.6% |    -5 | 100.0% |   9 → 4 | `SymbolTable::new_symbol(char const*, int)` | `<unknown>` |

##### `SymbolTable::new_symbol(char const*, int)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                       | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------ | ----------- |
| -75.0% |    -3 | 40.0% → 20.0% |   4 → 1 | `SymbolTable::do_lookup(char const*, int, unsigned long)`    | `<unknown>` |
| -50.0% |    -1 |         20.0% |   2 → 1 | `SymbolTable::lookup_shared(char const*, int, unsigned int)` | `<unknown>` |

##### `VMThread::inner_execute(VM_Operation*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------- |
|  -57.1% |    -4 | 77.8% → 75.0% |   7 → 3 | `SafepointSynchronize::begin()` | `<unknown>` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `SafepointSynchronize::end()`   | `<unknown>` |

##### `VMThread::run()` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                   | Location    |
| -----: | ----: | -----: | ------: | ---------------------------------------- | ----------- |
| -55.6% |    -5 | 100.0% |   9 → 4 | `VMThread::inner_execute(VM_Operation*)` | `<unknown>` |

##### `Verifier::verify(InstanceKlass*, bool, JavaThread*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                          | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------- | ----------- |
|  -19.0% |    -4 | 91.3% → 94.4% | 21 → 17 | `ClassVerifier::verify_class(JavaThread*)`                                      | `<unknown>` |
| removed |    -1 |   4.3% → 0.0% |   1 → 0 | `ClassVerifier::verify_method(methodHandle const&, JavaThread*)`                | `<unknown>` |
| removed |    -1 |   4.3% → 0.0% |   1 → 0 | `Verifier::inference_verify(InstanceKlass*, char*, unsigned long, JavaThread*)` | `<unknown>` |

##### `runResolver$default(FirTowerResolver, CallInfo, ResolutionContext, CandidateCollector, CandidateFactory, int, Object)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`)

| Change | Delta |             % | Samples | Callee                                                                           | Location                                                        |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| -19.6% |   -11 | 98.2% → 97.8% | 56 → 45 | `runResolver(CallInfo, ResolutionContext, CandidateCollector, CandidateFactory)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver` |

##### `runResolver(CallInfo, ResolutionContext, CandidateCollector, CandidateFactory)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`)

| Change | Delta |      % | Samples | Callee                                                                                                | Location                                                        |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| -19.6% |   -11 | 100.0% | 56 → 45 | `runResolver(CallInfo, ResolutionContext, CandidateCollector, TowerResolveManager, CandidateFactory)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver` |

##### `runResolver(CallInfo, ResolutionContext, CandidateCollector, TowerResolveManager, CandidateFactory)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver`)

| Change | Delta |             % | Samples | Callee       | Location                                                           |
| -----: | ----: | ------------: | ------: | ------------ | ------------------------------------------------------------------ |
| -20.4% |   -11 | 96.4% → 95.6% | 54 → 43 | `runTasks()` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager` |

##### `runTasks()` (`org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`)

| Change | Delta |      % | Samples | Callee                                                  | Location                                                           |
| -----: | ----: | -----: | ------: | ------------------------------------------------------- | ------------------------------------------------------------------ |
| -20.4% |   -11 | 100.0% | 54 → 43 | `resumeTask(TowerResolveManager$SuspendedResolverTask)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager` |

##### `access$processLevel(FirBaseTowerResolveTask, TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`)

| Change | Delta |      % | Samples | Callee                                                                               | Location                                                               |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| -20.0% |   -10 | 100.0% | 50 → 40 | `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask` |

##### `collectCandidates$default(FirCallResolver, FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext, int, Object)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |      % | Samples | Callee                                                                                                                                                                                                             | Location                                                 |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| -17.5% |   -10 | 100.0% | 57 → 47 | `collectCandidates(FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `collectCandidates(FirQualifiedAccessExpression, Name, CallKind, boolean, FirFunctionCallOrigin, List, ResolutionContext, CandidateCollector, FirElement, ResolutionMode, CollectionLiteralOuterCandidateContext)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

| Change | Delta |              % | Samples | Callee                                                                                                                  | Location                                                        |
| -----: | ----: | -------------: | ------: | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| -19.3% |   -11 | 100.0% → 97.9% | 57 → 46 | `runResolver$default(FirTowerResolver, CallInfo, ResolutionContext, CandidateCollector, CandidateFactory, int, Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver` |
|    new |    +1 |    0.0% → 2.1% |   0 → 1 | `reduceCandidates(CandidateCollector, ResolutionContext)`                                                               | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`        |

##### `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |             % |   Samples | Callee                                                          | Location                                      |
| -----: | ----: | ------------: | --------: | --------------------------------------------------------------- | --------------------------------------------- |
|  -2.6% |    -9 | 97.4% → 97.7% | 343 → 334 | `execImpl(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |
| -11.1% |    -1 |   2.6% → 2.3% |     9 → 8 | `<clinit>()`                                                    | `org.jetbrains.kotlin.cli.common.ArgumentsKt` |

##### `processLevel(TowerLevel, CallInfo, TowerGroup, ExplicitReceiverKind, Continuation)` (`org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask`)

|  Change | Delta |             % | Samples | Callee                                                                                                      | Location                                                                 |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
|  -18.8% |    -9 | 96.0% → 97.5% | 48 → 39 | `handleLevel(CandidateCollector, CandidateFactory, CallInfo, ExplicitReceiverKind, TowerGroup, TowerLevel)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerLevelHandler`         |
| removed |    -2 |   4.0% → 0.0% |   2 → 0 | `onSuccessfulLevel(TowerGroup)`                                                                             | `org.jetbrains.kotlin.fir.resolve.calls.tower.InvokeReceiverResolveTask` |
|     new |    +1 |   0.0% → 2.5% |   0 → 1 | `requestGroup(TowerGroup, Continuation)`                                                                    | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`       |

##### `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |      % |   Samples | Callee                                                                | Location                                     |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------------- | -------------------------------------------- |
|  -2.6% |    -9 | 100.0% | 343 → 334 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

| Change | Delta |     % |   Samples | Callee                                                         | Location                                                |
| -----: | ----: | ----: | --------: | -------------------------------------------------------------- | ------------------------------------------------------- |
|  -2.6% |    -9 | 99.7% | 342 → 333 | `execute(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `doMain(CLICompiler, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|  Change | Delta |              % |   Samples | Callee                                                                                             | Location                                                |
| ------: | ----: | -------------: | --------: | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|   -2.2% |    -8 | 99.7% → 100.0% | 358 → 350 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
| removed |    -1 |    0.3% → 0.0% |     1 → 0 | `setupIdeaStandaloneExecution()`                                                                   | `org.jetbrains.kotlin.cli.jvm.compiler.CompatKt`        |

##### `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

| Change | Delta |      % |   Samples | Callee                                                                 | Location                                     |
| -----: | ----: | -----: | --------: | ---------------------------------------------------------------------- | -------------------------------------------- |
|  -2.6% |    -9 | 100.0% | 343 → 334 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `execute(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Callee                                                                                                                                        | Location                                                |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|  -2.6% |    -9 | 100.0% | 342 → 333 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

| Change | Delta |      % |   Samples | Callee                                                                                              | Location                                                |
| -----: | ----: | -----: | --------: | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
|  -2.6% |    -9 | 100.0% | 342 → 333 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `resumeWith(Object)` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

| Change | Delta |             % | Samples | Callee                  | Location                                                                                                      |
| -----: | ----: | ------------: | ------: | ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| -18.9% |    -7 | 64.9% → 63.8% | 37 → 30 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask$processLevel$6`                         |
| +15.0% |    +3 | 35.1% → 48.9% | 20 → 23 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1`                      |
| -60.0% |    -3 |   8.8% → 4.3% |   5 → 2 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirInvokeResolveTowerExtension$enqueueResolverTasksForInvoke$3` |
| -22.2% |    -2 | 15.8% → 14.9% |   9 → 7 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$2`                      |
|    new |    +1 |   0.0% → 2.1% |   0 → 1 | `invokeSuspend(Object)` | `com.intellij.codeInsight.multiverse.CodeInsightContextManagerImpl$subscribeToChanges$1`                      |

##### `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000007001009400`)

| Change | Delta |      % |   Samples | Callee                         | Location                                             |
| -----: | ----: | -----: | --------: | ------------------------------ | ---------------------------------------------------- |
|  -2.5% |    -9 | 100.0% | 360 → 351 | `invokeStatic(Object, Object)` | `java.lang.invoke.LambdaForm$DMH.0x0000007001008000` |

##### `invoke(Object, Object[])` (`java.lang.reflect.Method`)

|  Change | Delta |           % |   Samples | Callee                     | Location                                          |
| ------: | ----: | ----------: | --------: | -------------------------- | ------------------------------------------------- |
|   -2.5% |    -9 |      100.0% | 360 → 351 | `invoke(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |
| removed |    -1 | 0.3% → 0.0% |     1 → 0 | `isCallerSensitive()`      | `java.lang.reflect.Method`                        |

##### `invoke(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % |   Samples | Callee                         | Location                                          |
| -----: | ----: | -----: | --------: | ------------------------------ | ------------------------------------------------- |
|  -2.5% |    -9 | 100.0% | 360 → 351 | `invokeImpl(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`)

| Change | Delta |      % |   Samples | Callee                           | Location                                            |
| -----: | ----: | -----: | --------: | -------------------------------- | --------------------------------------------------- |
|  -2.5% |    -9 | 100.0% | 360 → 351 | `invoke(Object, Object, Object)` | `java.lang.invoke.LambdaForm$MH.0x0000007001009400` |

##### `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

| Change | Delta |      % |   Samples | Callee                                           | Location                           |
| -----: | ----: | -----: | --------: | ------------------------------------------------ | ---------------------------------- |
|  -2.5% |    -9 | 100.0% | 360 → 351 | `invokeExact_MT(Object, Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000007001008000`)

| Change | Delta |      % |   Samples | Callee           | Location                                     |
| -----: | ----: | -----: | --------: | ---------------- | -------------------------------------------- |
|  -2.5% |    -9 | 100.0% | 360 → 351 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `allocateInstance(Object)` (`java.lang.invoke.DirectMethodHandle`)

|  Change | Delta |            % | Samples | Callee                    | Location                   |
| ------: | ----: | -----------: | ------: | ------------------------- | -------------------------- |
| removed |    -4 | 66.7% → 0.0% |   4 → 0 | `allocateInstance(Class)` | `jdk.internal.misc.Unsafe` |

##### `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`)

|  Change | Delta |             % | Samples | Callee                      | Location                                           |
| ------: | ----: | ------------: | ------: | --------------------------- | -------------------------------------------------- |
|   -8.7% |    -6 | 98.6% → 98.4% | 69 → 63 | `inflate(byte[], int, int)` | `java.util.zip.Inflater`                           |
|     new |    +1 |   0.0% → 1.6% |   0 → 1 | `fill()`                    | `java.util.zip.InflaterInputStream`                |
| removed |    -1 |   1.4% → 0.0% |   1 → 0 | `fill()`                    | `java.util.zip.ZipFile$ZipFileInflaterInputStream` |

##### `inflate(byte[], int, int)` (`java.util.zip.Inflater`)

|  Change | Delta |             % | Samples | Callee                                                        | Location                 |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------- | ------------------------ |
|   -7.4% |    -5 | 98.6% → 98.4% | 68 → 63 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` | `java.util.zip.Inflater` |
| removed |    -1 |   1.4% → 0.0% |   1 → 0 | `monitorenter_nofpu Runtime1 stub`                            | `<unknown>`              |
|     new |    +1 |   0.0% → 1.6% |   0 → 1 | `monitorexit_nofpu Runtime1 stub`                             | `<unknown>`              |

##### `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`)

|  Change | Delta |              % | Samples | Callee                                                                        | Location    |
| ------: | ----: | -------------: | ------: | ----------------------------------------------------------------------------- | ----------- |
|   -4.5% |    -3 | 97.1% → 100.0% | 66 → 63 | `Java_java_util_zip_Inflater_inflateBytesBytes`                               | `<unknown>` |
| removed |    -1 |    1.5% → 0.0% |   1 → 0 | `InterpreterRuntime::frequency_counter_overflow(JavaThread*, unsigned char*)` | `<unknown>` |

##### `allocateInstance(Class)` (`jdk.internal.misc.Unsafe`)

|  Change | Delta |             % | Samples | Callee                                                   | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `Unsafe_AllocateInstance(JNIEnv_*, _jobject*, _jclass*)` | `<unknown>` |

##### `linkToTargetMethod(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |             % | Samples | Callee                                     | Location                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | -------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `newInvokeSpecial(Object, Object, Object)` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `newInvokeSpecial(Object, Object, Object)` (`java.lang.invoke.DirectMethodHandle$Holder`)

|  Change | Delta |            % | Samples | Callee                                                     | Location                                                                                          |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `allocateInstance(Object)`                                 | `java.lang.invoke.DirectMethodHandle`                                                             |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `<init>(LinkedHashSet, ConstraintSystemCompletionContext)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter$$Lambda.0x000000e001699138` |

##### `defineClass(String, byte[], int, int)` (`java.lang.ClassLoader`)

| Change | Delta |      % | Samples | Callee                                                    | Location                |
| -----: | ----: | -----: | ------: | --------------------------------------------------------- | ----------------------- |
|  -4.7% |    -3 | 100.0% | 64 → 61 | `defineClass(String, byte[], int, int, ProtectionDomain)` | `java.lang.ClassLoader` |

##### `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` (`java.lang.ClassLoader`)

| Change | Delta |             % | Samples | Callee                                    | Location                                                 |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | -------------------------------------------------------- |
|  -3.4% |    -2 | 95.2% → 96.6% | 59 → 57 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>`                                              |
| +16.7% |    +2 | 19.4% → 23.7% | 12 → 14 | `loadClass(String)`                       | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `linkToTargetMethod(Object, Object)` (`java.lang.invoke.Invokers$Holder`)

| Change | Delta |      % | Samples | Callee                             | Location                                     |
| -----: | ----: | -----: | ------: | ---------------------------------- | -------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `newInvokeSpecial(Object, Object)` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `newInstance(Object[])` (`java.lang.reflect.Constructor`)

|  Change | Delta |             % | Samples | Callee                                            | Location                        |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `newInstanceWithCaller(Object[], boolean, Class)` | `java.lang.reflect.Constructor` |

##### `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`)

|  Change | Delta |            % | Samples | Callee                         | Location                                               |
| ------: | ----: | -----------: | ------: | ------------------------------ | ------------------------------------------------------ |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `acquireConstructorAccessor()` | `java.lang.reflect.Constructor`                        |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `newInstance(Object[])`        | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

##### `newInvokeSpecial(Object, Object)` (`java.lang.invoke.DirectMethodHandle$Holder`)

|  Change | Delta |            % | Samples | Callee                                  | Location                                                                                 |
| ------: | ----: | -----------: | ------: | --------------------------------------- | ---------------------------------------------------------------------------------------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `allocateInstance(Object)`              | `java.lang.invoke.DirectMethodHandle`                                                    |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `<init>(AbstractFir2IrLazyDeclaration)` | `org.jetbrains.kotlin.fir.lazy.AbstractFir2IrLazyDeclaration$$Lambda.0x000000e001795668` |

##### `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                                                                     | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 |  12.5% → 0.0% |   2 → 0 | `G1ParScanThreadState::start_partial_objarray(G1HeapRegionAttr, oopDesc*, oopDesc*)`                                                                                       | `<unknown>` |
|  -33.3% |    -2 | 37.5% → 40.0% |   6 → 4 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>(G1ScanEvacuatedObjClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `G1CMTask::drain_local_queue(bool)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                                                            | Location    |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| -50.0% |    -5 | 90.9% → 83.3% |  10 → 5 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)`                                                                  | `<unknown>` |
|    new |    +1 |  0.0% → 16.7% |   0 → 1 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `G1ParallelCleaningTask::work(unsigned int)` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                       | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------------- | ----------- |
| -66.7% |    -4 | 100.0% |   6 → 2 | `CodeCacheUnloadingTask::work(unsigned int)` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                | Location    |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------- | ----------- |
|  -36.4% |    -4 | 91.7% → 87.5% |  11 → 7 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)` | `<unknown>` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `CollectedHeap::fill_with_objects(HeapWordImpl**, unsigned long, bool)`                               | `<unknown>` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `HeapRegion::fill_range_with_dead_objects(HeapWordImpl**, HeapWordImpl**)`                            | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                                                                                                            | Location    |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| removed |    -2 | 13.3% → 0.0% |   2 → 0 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `G1CMConcurrentMarkingTask::work(unsigned int)` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                          | Location    |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | ----------- |
| -11.1% |    -2 | 100.0% | 18 → 16 | `G1CMTask::do_marking_step(double, bool, bool)` | `<unknown>` |

##### `G1CMTask::do_marking_step(double, bool, bool)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                           | Location    |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------- | ----------- |
|  -50.0% |    -2 | 22.2% → 12.5% |   4 → 2 | `G1CMTask::drain_local_queue(bool)`                              | `<unknown>` |
|     new |    +2 |  0.0% → 12.5% |   0 → 2 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` | `<unknown>` |
|   -7.7% |    -1 | 72.2% → 75.0% | 13 → 12 | `G1CMBitMap::iterate(G1CMBitMapClosure*, MemRegion)`             | `<unknown>` |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `TaskTerminator::offer_termination(TerminatorTerminator*)`       | `<unknown>` |

##### `G1CMTask::make_reference_grey(oopDesc*)` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                                                     | Location    |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------- | ----------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `G1ConcurrentMark::mark_in_bitmap(unsigned int, oopDesc*)` | `<unknown>` |

##### `G1EvacuateRegionsTask::scan_roots(G1ParScanThreadState*, unsigned int)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                                                           | Location    |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  -7.7% |    -1 | 86.7% → 92.3% | 13 → 12 | `G1RemSet::scan_heap_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases, bool)` | `<unknown>` |
| -50.0% |    -1 |  13.3% → 7.7% |   2 → 1 | `G1RootProcessor::evacuate_roots(G1ParScanThreadState*, unsigned int)`                                                           | `<unknown>` |

##### `G1ParScanThreadState::start_partial_objarray(G1HeapRegionAttr, oopDesc*, oopDesc*)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                               | Location    |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>(narrowOop*)` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)` (`<unknown>`)

| Change | Delta |             % | Samples | Callee                                                                                                                                            | Location    |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| -33.3% |    -4 | 75.0% → 57.1% |  12 → 8 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)`                    | `<unknown>` |
| +25.0% |    +1 | 25.0% → 35.7% |   4 → 5 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)`                                             | `<unknown>` |
|    new |    +1 |   0.0% → 7.1% |   0 → 1 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work(unsigned int)` (`<unknown>`)

| Change | Delta |      % | Samples | Callee                                                                                       | Location    |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| -12.5% |    -2 | 100.0% | 16 → 14 | `HeapRegionManager::par_iterate(HeapRegionClosure*, HeapRegionClaimer*, unsigned int) const` | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                                                                                            | Location    |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------- | ----------- |
|  +40.0% |    +2 | 35.7% → 58.3% |   5 → 7 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` | `<unknown>` |
|  -66.7% |    -2 |  21.4% → 8.3% |   3 → 1 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` | `<unknown>` |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `G1CMObjArrayProcessor::process_obj(oopDesc*)`                                                                                    | `<unknown>` |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `G1CMTask::make_reference_grey(oopDesc*)`                                                                                         | `<unknown>` |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `os::elapsedTime()`                                                                                                               | `<unknown>` |

##### `I2C/C2I adapters` (`<unknown>`)

| Change | Delta |            % | Samples | Callee                                                           | Location    |
| -----: | ----: | -----------: | ------: | ---------------------------------------------------------------- | ----------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `SharedRuntime::fixup_callers_callsite(Method*, unsigned char*)` | `<unknown>` |

##### `I2C/C2I adapters(0xbbb)` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee                  | Location    |
| ------: | ----: | -----------: | ------: | ----------------------- | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `sys_icache_invalidate` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +116.7% |    +7 | 0.4% → 1.0% |  6 → 13 | `__psynch_cvwait` ← `PlatformMonitor::wait(unsigned long long)` ← `Monitor::wait(unsigned long long)` ← `CompileQueue::get(CompilerThread*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `GraphBuilder::iterate_bytecodes_for_block(int)` ← `GraphBuilder::iterate_all_blocks(bool)` ← `GraphBuilder::GraphBuilder(Compilation*, IRScope*)` ← `IRScope::IRScope(Compilation*, IRScope*, int, ciMethod*, int, bool)` ← `IR::IR(Compilation*, ciMethod*, int)` ← `Compilation::build_hir()` ← `Compilation::compile_java_method()` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|     new |    +5 | 0.0% → 0.4% |   0 → 5 | `OopMapSort::sort()` ← `ImmutableOopMap::ImmutableOopMap(OopMap const*)` ← `ImmutableOopMapBuilder::build()` ← `ImmutableOopMapSet::build_from(OopMapSet const*)` ← `CodeBlob::CodeBlob(char const*, CompilerType, CodeBlobLayout const&, CodeBuffer*, int, int, OopMapSet*, bool, bool)` ← `CompiledMethod::CompiledMethod(Method*, char const*, CompilerType, int, int, CodeBuffer*, int, int, OopMapSet*, bool, bool)` ← `nmethod::nmethod(Method*, CompilerType, int, int, int, CodeOffsets*, int, DebugInformationRecorder*, Dependencies*, CodeBuffer*, int, OopMapSet*, ExceptionHandlerTable*, ImplicitExceptionTable*, AbstractCompiler*, CompLevel, char*, int, JVMCINMethodData*)` ← `nmethod::new_nmethod(methodHandle const&, int, int, CodeOffsets*, int, DebugInformationRecorder*, Dependencies*, CodeBuffer*, int, OopMapSet*, ExceptionHandlerTable*, ImplicitExceptionTable*, AbstractCompiler*, CompLevel, char*, int, JVMCINMethodData*)` ← `ciEnv::register_method(ciMethod*, int, CodeOffsets*, int, CodeBuffer*, int, OopMapSet*, ExceptionHandlerTable*, ImplicitExceptionTable*, AbstractCompiler*, bool, bool, bool, int, RTMState)` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start` |
| +500.0% |    +5 | 0.1% → 0.4% |   1 → 6 | `PhaseCFG::partial_latency_of_defs(Node*)` ← `PhaseCFG::global_code_motion()` ← `PhaseCFG::do_global_code_motion()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| +250.0% |    +5 | 0.1% → 0.5% |   2 → 7 | `PhaseChaitin::Select()` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  +83.3% |    +5 | 0.4% → 0.8% |  6 → 11 | `PhaseChaitin::elide_copy(Node*, int, Block*, Node_List*, Node_List*, bool)` ← `PhaseChaitin::post_allocate_copy_removal()` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `IndexSetIterator::advance_and_next()` ← `PhaseChaitin::build_ifg_physical(ResourceArea*)` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `LIR_OpVisitState::visit(LIR_Op*)` ← `LinearScan::build_intervals()` ← `LinearScan::do_linear_scan()` ← `Compilation::emit_lir()` ← `Compilation::compile_java_method()` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| +200.0% |    +4 | 0.1% → 0.4% |   2 → 6 | `Matcher::match_tree(Node const*)` ← `Matcher::xform(Node*, int)` ← `Matcher::match()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|     new |    +4 | 0.0% → 0.3% |   0 → 4 | `ValueStack::pin_stack_for_linear_scan()` ← `IR::compute_use_counts()` ← `Compilation::build_hir()` ← `Compilation::compile_java_method()` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +400.0% |    +4 | 0.1% → 0.4% |   1 → 5 | `updateBytesCRC32` ← `updateBytes(int, byte[], int, int)` (`java.util.zip.CRC32`) ← `update(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.ZipInputStream`) ← `read(byte[])` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars(Collection, int, ClassHandler)` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `Compile::identify_useful_nodes(Unique_Node_List&)` ← `PhaseRemoveUseless::PhaseRemoveUseless(PhaseGVN*, Unique_Node_List&, Phase::PhaseNumber)` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| +100.0% |    +3 | 0.2% → 0.4% |   3 → 6 | `LinearScan::assign_reg_num(GrowableArray<LIR_Op*>*, IntervalWalker*)` ← `LinearScan::do_linear_scan()` ← `Compilation::emit_lir()` ← `Compilation::compile_java_method()` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +150.0% |    +3 | 0.1% → 0.4% |   2 → 5 | `MachNode::rematerialize() const` ← `PhaseChaitin::Split(unsigned int, ResourceArea*)` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `Node_Backward_Iterator::next()` ← `PhaseCFG::global_code_motion()` ← `PhaseCFG::do_global_code_motion()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseCCP::push_more_uses(Unique_Node_List&, Node*, Node const*) const` ← `PhaseCCP::push_child_nodes_to_worklist(Unique_Node_List&, Node*) const` ← `PhaseCCP::analyze()` ← `PhaseCCP::PhaseCCP(PhaseIterGVN*)` ← `Compile::Optimize()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `PhaseCCP::transform(Node*)` ← `PhaseCCP::do_transform()` ← `Compile::Optimize()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `PhaseIterGVN::add_users_to_worklist(Node*)` ← `PhaseIterGVN::PhaseIterGVN(PhaseGVN*)` ← `Compile::Optimize()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| +300.0% |    +3 | 0.1% → 0.3% |   1 → 4 | `RegMask::is_aligned_pairs() const` ← `PhaseChaitin::get_spillcopy_wide(MachSpillCopyNode::SpillType, Node*, Node*, unsigned int)` ← `PhaseChaitin::split_DEF(Node*, Block*, int, unsigned int, Node**, Node**, GrowableArray<unsigned int>, int)` ← `PhaseChaitin::Split(unsigned int, ResourceArea*)` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|     new |    +3 | 0.0% → 0.2% |   0 → 3 | `semaphore_wait_trap` ← `WorkerThread::run()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|  -62.5% |    -5 | 0.6% → 0.2% |   8 → 3 | `PhaseChaitin::post_allocate_copy_removal()` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -83.3% |    -5 | 0.4% → 0.1% |   6 → 1 | `PhaseIdealLoop::build_loop_late(VectorSet&, Node_List&, Node_Stack&)` ← `PhaseIdealLoop::build_and_optimize()` ← `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)` ← `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` ← `Compile::Optimize()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                            |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)` ← `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)` ← `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)` ← `G1ParEvacuateFollowersClosure::do_void()` ← `G1EvacuateRegionsTask::evacuate_live_objects(G1ParScanThreadState*, unsigned int)` ← `G1EvacuateRegionsBaseTask::work(unsigned int)` ← `WorkerThread::run()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                           |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `DebugInformationRecorder::describe_scope(int, methodHandle const&, ciMethod*, int, bool, bool, bool, bool, bool, bool, DebugToken*, DebugToken*, DebugToken*)` ← `LIR_Assembler::record_non_safepoint_debug_info()` ← `LIR_Assembler::process_debug_info(LIR_Op*)` ← `LIR_Assembler::emit_lir_list(LIR_List*)` ← `LIR_Assembler::emit_code(BlockList*)` ← `Compilation::emit_code_body()` ← `Compilation::compile_java_method()` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                       |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `G1CardSet::add_card(unsigned int, unsigned int, bool)` ← `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)` ← `HeapRegionManager::par_iterate(HeapRegionClosure*, HeapRegionClaimer*, unsigned int) const` ← `G1RebuildRSAndScrubTask::work(unsigned int)` ← `WorkerThread::run()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                          |
|  -37.5% |    -3 | 0.6% → 0.4% |   8 → 5 | `LinearScan::build_intervals()` ← `LinearScan::do_linear_scan()` ← `Compilation::emit_lir()` ← `Compilation::compile_java_method()` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                     |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `Node::pinned() const` ← `PhaseIdealLoop::build_and_optimize()` ← `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)` ← `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` ← `Compile::Optimize()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                            |
|  -42.9% |    -3 | 0.5% → 0.3% |   7 → 4 | `PhaseAggressiveCoalesce::insert_copies(Matcher&)` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseCFG::schedule_pinned_nodes(VectorSet&)` ← `PhaseCFG::global_code_motion()` ← `PhaseCFG::do_global_code_motion()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                               |
|  -75.0% |    -3 | 0.3% → 0.1% |   4 → 1 | `PhaseIFG::effective_degree(unsigned int) const` ← `PhaseIFG::Compute_Effective_Degree()` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                      |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `PhaseIdealLoop::Dominators()` ← `PhaseIdealLoop::build_and_optimize()` ← `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)` ← `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` ← `Compile::Optimize()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                    |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `PhaseOutput::fill_buffer(CodeBuffer*, unsigned int*)` ← `PhaseOutput::Output()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -60.0% |    -3 | 0.4% → 0.1% |   5 → 2 | `inflate` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`java.util.zip.ZipInputStream`) ← `read(byte[])` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars(Collection, int, ClassHandler)` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`                                                                                                                                                                                                                                                              |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `Compile::final_graph_reshaping_walk(Node_Stack&, Node*, Final_Reshape_Counts&, Unique_Node_List&)` ← `Compile::final_graph_reshaping()` ← `Compile::Optimize()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                             |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `Compile::identify_useful_nodes(Unique_Node_List&)` ← `Matcher::specialize_generic_vector_operands()` ← `Matcher::match()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                           |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `ConnectionGraph::add_node_to_connection_graph(Node*, Unique_Node_List*)` ← `ConnectionGraph::compute_escape()` ← `ConnectionGraph::do_analysis(Compile*, PhaseIterGVN*)` ← `Compile::Optimize()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                            |
|  -50.0% |    -2 | 0.3% → 0.1% |   4 → 2 | `ConnectionGraph::compute_escape()` ← `ConnectionGraph::do_analysis(Compile*, PhaseIterGVN*)` ← `Compile::Optimize()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `DebugInformationRecorder::describe_scope(int, methodHandle const&, ciMethod*, int, bool, bool, bool, bool, bool, bool, DebugToken*, DebugToken*, DebugToken*)` ← `NonSafepointEmitter::emit_non_safepoint()` ← `NonSafepointEmitter::observe_instruction(Node*, int)` ← `PhaseOutput::fill_buffer(CodeBuffer*, unsigned int*)` ← `PhaseOutput::Output()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                            |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)` ← `G1ParScanThreadState::steal_and_trim_queue(GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>*)` ← `G1ParEvacuateFollowersClosure::do_void()` ← `G1EvacuateRegionsTask::evacuate_live_objects(G1ParScanThreadState*, unsigned int)` ← `G1EvacuateRegionsBaseTask::work(unsigned int)` ← `WorkerThread::run()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)` ← `G1ScanHRForRegionClosure::scan_memregion(unsigned int, MemRegion)` ← `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>(G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)&&)` ← `G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)` ← `G1ScanHRForRegionClosure::do_heap_region(HeapRegion*)` ← `G1RemSet::scan_heap_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases, bool)` ← `G1EvacuateRegionsTask::scan_roots(G1ParScanThreadState*, unsigned int)` ← `G1EvacuateRegionsBaseTask::work(unsigned int)` ← `WorkerThread::run()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start` |
