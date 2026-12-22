# Sampling profile

Collected 1,335 samples.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Compiler          | 46.5% |     621 |
| Native            | 35.1% |     468 |
| Ours              |  9.5% |     127 |
| Standard library  |  4.6% |      61 |
| Garbage collector |  3.2% |      43 |
| JIT               |  1.1% |      15 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── … 899 samples (67.3%) Thread::call_run()
│   ├── 835 samples (62.5%) JavaThread::thread_main_inner()
│   │   └── 833 samples (62.4%) CompileBroker::compiler_thread_loop()
│   │       ├── 813 samples (60.9%) CompileBroker::invoke_compiler_on_method(CompileTask*)
│   │       │   ├── 568 samples (42.5%) C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)
│   │       │   │   └── 568 samples (42.5%) Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)
│   │       │   │       └── 568 samples (42.5%) 9 more callees, led by (21.8%) Compile::Code_Gen()
│   │       │   └── 245 samples (18.4%) 5 more callees, led by (17.6%) Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)
│   │       └── … 16 samples (1.2%) PlatformMonitor::wait(unsigned long long)
│   │           ├── 13 samples (1.0%) __psynch_cvwait
│   │           └── … 3 samples (0.2%, self 0.9% globally) __psynch_mutexwait
│   └── 64 samples (4.8%) 4 more callees, led by (4.3%) WorkerThread::run()
├── 426 samples (31.9%) main(String[]) at org.jetbrains.kotlin.preloading.Preloader
│   └── 426 samples (31.9%) run(String[])
│       ├── … 348 samples (26.1%) exec(PrintStream, Services, MessageRenderer, String[]) at org.jetbrains.kotlin.cli.common.CLICompiler
│       │   └── 342 samples (25.6%) exec(MessageCollector, Services, CommonCompilerArguments)
│       │       ├── … 330 samples (24.7%) invoke(PhaseConfig, PhaserState, LoggingContext, Object) at org.jetbrains.kotlin.config.phaser.NamedCompilerPhase
│       │       │   ├── 307 samples (23.0%) phaseBody(LoggingContext, Object) at org.jetbrains.kotlin.cli.pipeline.PipelinePhase
│       │       │   │   └── 307 samples (23.0%) phaseBody(PipelineContext, PipelineArtifact)
│       │       │   │       ├── 218 samples (16.3%) executePhase(PipelineArtifact) at org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase
│       │       │   │       │   └── 218 samples (16.3%) executePhase(ConfigurationPipelineArtifact)
│       │       │   │       │       ├── 23 samples (1.7%) createEnvironmentAndSources(CompilerConfiguration, Disposable, String)
│       │       │   │       │       │   └── 22 samples (1.6%) createProjectEnvironment(CompilerConfiguration, Disposable, EnvironmentConfigFiles) at org.jetbrains.kotlin.cli.jvm.compiler.legacy.pipeline.JvmCompilerPipelineKt
│       │       │   │       │       │       ├── … 4 samples (0.3%) <init>(Disposable, boolean) at com.intellij.core.JavaCoreApplicationEnvironment
│       │       │   │       │       │       │   └── … 1 sample (0.1%, self 2.0% globally) SymbolTable::do_lookup(char const*, int, unsigned long)
│       │       │   │       │       │       └── 12 samples (0.9%) 4 more callees, led by (0.3%) <init>(Disposable, KotlinCoreApplicationEnvironment, CompilerConfiguration) at org.jetbrains.kotlin.cli.jvm.compiler.KotlinCoreEnvironment$ProjectEnvironment
│       │       │   │       │       ├── 18 samples (1.3%) prepareJvmSessions(List, Name, CompilerConfiguration, VfsBasedProjectEnvironment, AbstractProjectFileSearchScope, DependencyListForCliModule, Function1, Function1, Function2, Function1)
│       │       │   │       │       │   ├── 15 samples (1.1%) prepareSessions$default(SessionConstructionUtils, List, CompilerConfiguration, Name, TargetPlatform, boolean, DependencyListForCliModule, List, Function1, Function1, Function2, Function0, Function0, Function1, FirSessionProducer, Function4, int, Object) at org.jetbrains.kotlin.cli.common.SessionConstructionUtils …
│       │       │   │       │       │   └── … 1 sample (0.1%, self 1.7% globally) InstanceKlass::find_method_index(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)
│       │       │   │       │       └── 177 samples (13.3%) 3 more callees, led by (12.0%) resolveAndCheckFir(FirSession, List, BaseDiagnosticsCollector) at org.jetbrains.kotlin.fir.pipeline.FirUtilsKt
│       │       │   │       └── 89 samples (6.7%) 3 more callees, led by (4.2%) executePhase(PipelineArtifact) at org.jetbrains.kotlin.cli.pipeline.jvm.JvmBackendPipelinePhase
│       │       │   └── 23 samples (1.7%) 2 more callees, led by (1.4%) phaseBody(LoggingContext, Object) at org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase
│       │       └── 8 samples (0.6%) <clinit>() at org.jetbrains.kotlin.cli.common.ArgumentsKt …
│       └── … 68 samples (5.1%) read(byte[], int, int) at java.util.zip.ZipInputStream
│           └── … 62 samples (4.6%) Java_java_util_zip_Inflater_inflateBytesBytes
│               ├── 50 samples (3.7%) inflate_fast
│               ├── 9 samples (0.7%) inflate …
│               └── 3 samples (0.2%) jni_GetPrimitiveArrayCritical
│                   └── 3 samples (0.2%, self 0.8% globally) pthread_jit_write_protect_np
└── 9 samples (0.7%) 3 more root frames, led by (0.5%) [break_stack_range]
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                                                                                                                    | Location    |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 3.8% |      51 | `inflate_fast`                                                                                                                                                              | `<unknown>` |
| 2.0% |      27 | `SymbolTable::do_lookup(char const*, int, unsigned long)`                                                                                                                   | `<unknown>` |
| 1.7% |      23 | `InstanceKlass::find_method_index(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)`       | `<unknown>` |
| 1.7% |      23 | `tlv_get_addr`                                                                                                                                                              | `<unknown>` |
| 1.6% |      22 | `PhaseChaitin::Split(unsigned int, ResourceArea*)`                                                                                                                          | `<unknown>` |
| 1.2% |      16 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>(DIR_Chunk* const&)` | `<unknown>` |
| 1.1% |      15 | `__psynch_cvwait`                                                                                                                                                           | `<unknown>` |
| 1.0% |      14 | `IndexSetIterator::advance_and_next()`                                                                                                                                      | `<unknown>` |
| 1.0% |      14 | `PhaseChaitin::build_ifg_physical(ResourceArea*)`                                                                                                                           | `<unknown>` |
| 0.9% |      12 | `__psynch_mutexwait`                                                                                                                                                        | `<unknown>` |
| 0.8% |      11 | `PhaseChaitin::elide_copy(Node*, int, Block*, Node_List*, Node_List*, bool)`                                                                                                | `<unknown>` |
| 0.8% |      11 | `pthread_jit_write_protect_np`                                                                                                                                              | `<unknown>` |
| 0.7% |      10 | `PhaseIdealLoop::build_loop_early(VectorSet&, Node_List&, Node_Stack&)`                                                                                                     | `<unknown>` |
| 0.7% |       9 | `Matcher::xform(Node*, int)`                                                                                                                                                | `<unknown>` |
| 0.7% |       9 | `PhaseChaitin::gather_lrg_masks(bool)`                                                                                                                                      | `<unknown>` |
| 0.7% |       9 | `_platform_memset`                                                                                                                                                          | `<unknown>` |
| 0.7% |       9 | `sys_icache_invalidate`                                                                                                                                                     | `<unknown>` |
| 0.6% |       8 | `LIR_OpVisitState::visit(LIR_Op*)`                                                                                                                                          | `<unknown>` |
| 0.6% |       8 | `PhaseIterGVN::add_users_to_worklist(Node*)`                                                                                                                                | `<unknown>` |
| 0.5% |       7 | `LinearScanWalker::alloc_free_reg(Interval*)`                                                                                                                               | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Compiler

|    % | Samples | Function                                                                     | Location    |
| ---: | ------: | ---------------------------------------------------------------------------- | ----------- |
| 1.6% |      22 | `PhaseChaitin::Split(unsigned int, ResourceArea*)`                           | `<unknown>` |
| 1.0% |      14 | `IndexSetIterator::advance_and_next()`                                       | `<unknown>` |
| 1.0% |      14 | `PhaseChaitin::build_ifg_physical(ResourceArea*)`                            | `<unknown>` |
| 0.8% |      11 | `PhaseChaitin::elide_copy(Node*, int, Block*, Node_List*, Node_List*, bool)` | `<unknown>` |
| 0.7% |      10 | `PhaseIdealLoop::build_loop_early(VectorSet&, Node_List&, Node_Stack&)`      | `<unknown>` |
| 0.7% |       9 | `Matcher::xform(Node*, int)`                                                 | `<unknown>` |
| 0.7% |       9 | `PhaseChaitin::gather_lrg_masks(bool)`                                       | `<unknown>` |
| 0.6% |       8 | `LIR_OpVisitState::visit(LIR_Op*)`                                           | `<unknown>` |
| 0.6% |       8 | `PhaseIterGVN::add_users_to_worklist(Node*)`                                 | `<unknown>` |
| 0.5% |       7 | `LinearScanWalker::alloc_free_reg(Interval*)`                                | `<unknown>` |
| 0.5% |       7 | `LinearScanWalker::free_collect_inactive_fixed(Interval*)`                   | `<unknown>` |
| 0.5% |       7 | `MachNode::rematerialize() const`                                            | `<unknown>` |
| 0.5% |       7 | `PhaseChaitin::Select()`                                                     | `<unknown>` |
| 0.5% |       7 | `PhaseIdealLoop::build_loop_late_post_work(Node*, bool)`                     | `<unknown>` |
| 0.5% |       7 | `RelocIterator::set_limits(unsigned char*, unsigned char*)`                  | `<unknown>` |
| 0.4% |       6 | `GraphBuilder::iterate_bytecodes_for_block(int)`                             | `<unknown>` |
| 0.4% |       6 | `LinearScan::assign_reg_num(GrowableArray<LIR_Op*>*, IntervalWalker*)`       | `<unknown>` |
| 0.4% |       6 | `Matcher::match_tree(Node const*)`                                           | `<unknown>` |
| 0.4% |       6 | `PhaseCFG::partial_latency_of_defs(Node*)`                                   | `<unknown>` |
| 0.4% |       6 | `ciObjectFactory::get_metadata(Metadata*)`                                   | `<unknown>` |

##### Native

|    % | Samples | Function                                                                                                                                                                    | Location    |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 3.8% |      51 | `inflate_fast`                                                                                                                                                              | `<unknown>` |
| 2.0% |      27 | `SymbolTable::do_lookup(char const*, int, unsigned long)`                                                                                                                   | `<unknown>` |
| 1.7% |      23 | `InstanceKlass::find_method_index(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)`       | `<unknown>` |
| 1.7% |      23 | `tlv_get_addr`                                                                                                                                                              | `<unknown>` |
| 1.2% |      16 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>(DIR_Chunk* const&)` | `<unknown>` |
| 1.1% |      15 | `__psynch_cvwait`                                                                                                                                                           | `<unknown>` |
| 0.9% |      12 | `__psynch_mutexwait`                                                                                                                                                        | `<unknown>` |
| 0.8% |      11 | `pthread_jit_write_protect_np`                                                                                                                                              | `<unknown>` |
| 0.7% |       9 | `_platform_memset`                                                                                                                                                          | `<unknown>` |
| 0.7% |       9 | `sys_icache_invalidate`                                                                                                                                                     | `<unknown>` |
| 0.5% |       7 | `inflate_table`                                                                                                                                                             | `<unknown>` |
| 0.4% |       6 | `UTF8::is_legal_utf8(unsigned char const*, int, bool)`                                                                                                                      | `<unknown>` |
| 0.4% |       6 | `fwd_copy_again`                                                                                                                                                            | `<unknown>` |
| 0.4% |       5 | `Arena::contains(void const*) const`                                                                                                                                        | `<unknown>` |
| 0.4% |       5 | `resource_allocate_bytes(unsigned long, AllocFailStrategy::AllocFailEnum)`                                                                                                  | `<unknown>` |
| 0.4% |       5 | `updateBytesCRC32`                                                                                                                                                          | `<unknown>` |
| 0.3% |       4 | `ClassFileParser::skip_over_field_signature(char const*, bool, unsigned int, JavaThread*) const`                                                                            | `<unknown>` |
| 0.3% |       4 | `NullCheckEliminator::iterate_one(BlockBegin*)`                                                                                                                             | `<unknown>` |
| 0.3% |       4 | `SignatureStream::next()`                                                                                                                                                   | `<unknown>` |
| 0.3% |       4 | `SymbolTable::lookup_only(char const*, int, unsigned int&)`                                                                                                                 | `<unknown>` |

##### Ours

|    % | Samples | Function                                                                                                                                                                                  | Location                                                                                                          |
| ---: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 0.1% |       2 | `fullyExpandedTypeWithSource(ConeClassLikeType, FirTypeRef, FirSession)`                                                                                                                  | `org.jetbrains.kotlin.fir.analysis.checkers.FirUpperBoundViolatedHelpersKt`                                       |
| 0.1% |       2 | `resolveVariableAccessAndSelectCandidateImpl(FirQualifiedAccessExpression, boolean, ResolutionMode, boolean, FirElement, Function1)`                                                      | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                                                          |
| 0.1% |       1 | `<init>()`                                                                                                                                                                                | `org.jetbrains.kotlin.ir.types.AbstractIrTypeSubstitutor`                                                         |
| 0.1% |       1 | `<init>(Candidate, ConeKotlinType, ConstraintSystemCompletionContext, TrivialConstraintTypeInferenceOracle)`                                                                              | `org.jetbrains.kotlin.fir.resolve.inference.CalculatorForNestedCall`                                              |
| 0.1% |       1 | `<init>(CodedInputStream, ExtensionRegistryLite)`                                                                                                                                         | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`                                                |
| 0.1% |       1 | `<init>(CommonBackendContext, HeaderInfoBuilder)`                                                                                                                                         | `org.jetbrains.kotlin.backend.common.lower.loops.handlers.ReversedHandler`                                        |
| 0.1% |       1 | `<init>(ControlFlowGraph)`                                                                                                                                                                | `org.jetbrains.kotlin.fir.resolve.dfa.FirControlFlowGraphReferenceImpl`                                           |
| 0.1% |       1 | `<init>(JvmTypeFactory)`                                                                                                                                                                  | `org.jetbrains.kotlin.load.kotlin.JvmDescriptorTypeWriter`                                                        |
| 0.1% |       1 | `<init>(KtSourceElement, FirModuleData, FirDeclarationOrigin, FirTypeRef, FirPropertySymbol, FirDeclarationStatus, FirPropertyAccessorSymbol, FirResolvePhase, FirDeclarationAttributes)` | `org.jetbrains.kotlin.fir.declarations.impl.FirDefaultPropertyGetter`                                             |
| 0.1% |       1 | `<init>(Object)`                                                                                                                                                                          | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitValue$originalExpression$2`                                       |
| 0.1% |       1 | `<init>(Ref$BooleanRef, FirMissingDependencyClassProxy, CheckerContext, Set, Ref$ObjectRef)`                                                                                              | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirMissingDependencyClassProxy$$Lambda.0x0000007001709c88` |
| 0.1% |       1 | `<init>(ResolutionContext, ConstraintStorage)`                                                                                                                                            | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateFactory`                                               |
| 0.1% |       1 | `<init>(int, int, int, SourcePosition, FileMapping)`                                                                                                                                      | `org.jetbrains.kotlin.codegen.inline.RangeMapping`                                                                |
| 0.1% |       1 | `acceptChildren(FirVisitor, Object)`                                                                                                                                                      | `org.jetbrains.kotlin.fir.declarations.impl.FirReceiverParameterImpl`                                             |
| 0.1% |       1 | `acceptChildren(IrVisitor, Object)`                                                                                                                                                       | `org.jetbrains.kotlin.ir.expressions.IrMemberAccessExpression`                                                    |
| 0.1% |       1 | `addDeprecationIfPresent(DeclarationDescriptor, List)`                                                                                                                                    | `org.jetbrains.kotlin.resolve.deprecation.DeprecationResolver`                                                    |
| 0.1% |       1 | `addSubtypeConstraint(KotlinTypeMarker, KotlinTypeMarker, boolean)`                                                                                                                       | `org.jetbrains.kotlin.resolve.calls.inference.components.TypeCheckerStateForConstraintSystem`                     |
| 0.1% |       1 | `advance()`                                                                                                                                                                               | `org.jetbrains.kotlin.lexer._JetLexer`                                                                            |
| 0.1% |       1 | `analyzeInstruction(AbstractInsnNode, int, Frame, Frame, Frame)`                                                                                                                          | `org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`                                                   |
| 0.1% |       1 | `argumentsCount(KotlinTypeMarker)`                                                                                                                                                        | `org.jetbrains.kotlin.fir.types.ConeTypeContext`                                                                  |

##### Standard library

|    % | Samples | Function                                                | Location                                          |
| ---: | ------: | ------------------------------------------------------- | ------------------------------------------------- |
| 0.4% |       5 | `checkNotNullParameter(Object, String)`                 | `kotlin.jvm.internal.Intrinsics`                  |
| 0.3% |       4 | `areEqual(Object, Object)`                              | `kotlin.jvm.internal.Intrinsics`                  |
| 0.3% |       4 | `sanitizeStackTrace(Throwable)`                         | `kotlin.jvm.internal.Intrinsics`                  |
| 0.1% |       1 | `<init>()`                                              | `java.util.HashMap`                               |
| 0.1% |       1 | `<init>(Function0)`                                     | `kotlin.SafePublicationLazyImpl`                  |
| 0.1% |       1 | `<init>(String, String, LambdaForm, MethodType)`        | `java.lang.invoke.InvokerBytecodeGenerator`       |
| 0.1% |       1 | `<init>(int)`                                           | `java.lang.AbstractStringBuilder`                 |
| 0.1% |       1 | `add(Object)`                                           | `java.util.HashSet`                               |
| 0.1% |       1 | `addConstantMethodref(String, String, String, boolean)` | `jdk.internal.org.objectweb.asm.SymbolTable`      |
| 0.1% |       1 | `addCount(long, int)`                                   | `java.util.concurrent.ConcurrentHashMap`          |
| 0.1% |       1 | `append(char)`                                          | `java.lang.StringBuilder`                         |
| 0.1% |       1 | `asCollection(Object[], boolean)`                       | `kotlin.collections.CollectionsKt__CollectionsKt` |
| 0.1% |       1 | `boxingDescriptor(Wrapper)`                             | `java.lang.invoke.TypeConvertingMethodAdapter`    |
| 0.1% |       1 | `clear()`                                               | `java.util.HashMap`                               |
| 0.1% |       1 | `clone()`                                               | `java.lang.Object`                                |
| 0.1% |       1 | `computeIfAbsent(Object, Function)`                     | `java.util.HashMap`                               |
| 0.1% |       1 | `defineClass(String, Resource)`                         | `java.net.URLClassLoader`                         |
| 0.1% |       1 | `emptyList()`                                           | `kotlin.collections.CollectionsKt__CollectionsKt` |
| 0.1% |       1 | `entrySet()`                                            | `java.util.LinkedHashMap`                         |
| 0.1% |       1 | `equals(Object)`                                        | `java.lang.Object`                                |

##### Garbage collector

|    % | Samples | Function                                                                                                                                                                   | Location    |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 0.5% |       7 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)`                                          | `<unknown>` |
| 0.4% |       6 | `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)`                                                                                    | `<unknown>` |
| 0.4% |       6 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)`                          | `<unknown>` |
| 0.4% |       5 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>(G1ScanEvacuatedObjClosure*, oopDesc*, Klass*)` | `<unknown>` |
| 0.1% |       2 | `G1CardSet::add_card(unsigned int, unsigned int, bool)`                                                                                                                    | `<unknown>` |
| 0.1% |       2 | `G1CodeRootSet::add(nmethod*)`                                                                                                                                             | `<unknown>` |
| 0.1% |       2 | `G1ConcurrentMark::mark_in_bitmap(unsigned int, oopDesc*)`                                                                                                                 | `<unknown>` |
| 0.1% |       2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)`                                                                      | `<unknown>` |
| 0.1% |       1 | `G1BlockOffsetTablePart::update_for_block_work(HeapWordImpl**, HeapWordImpl**)`                                                                                            | `<unknown>` |
| 0.1% |       1 | `G1BuildCandidateRegionsTask::G1BuildCandidateRegionsClosure::do_heap_region(HeapRegion*)`                                                                                 | `<unknown>` |
| 0.1% |       1 | `G1CMBitMap::iterate(G1CMBitMapClosure*, MemRegion)`                                                                                                                       | `<unknown>` |
| 0.1% |       1 | `G1CMTask::make_reference_grey(oopDesc*)`                                                                                                                                  | `<unknown>` |
| 0.1% |       1 | `G1CardSet::add_to_array(void*, unsigned int)`                                                                                                                             | `<unknown>` |
| 0.1% |       1 | `G1CardSetHashTable::get_or_add(unsigned int, bool*)`                                                                                                                      | `<unknown>` |
| 0.1% |       1 | `G1MMUTracker::when_sec(double, double)`                                                                                                                                   | `<unknown>` |
| 0.1% |       1 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                                                                                                              | `<unknown>` |
| 0.1% |       1 | `void InstanceRefKlass::oop_oop_iterate<narrowOop, G1CMOopClosure>(oopDesc*, G1CMOopClosure*)`                                                                             | `<unknown>` |
| 0.1% |       1 | `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*, MemRegion)`                | `<unknown>` |
| 0.1% |       1 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)`                                          | `<unknown>` |

##### JIT

|    % | Samples | Function                   | Location    |
| ---: | ------: | -------------------------- | ----------- |
| 0.4% |       5 | `I2C/C2I adapters(0xb)`    | `<unknown>` |
| 0.3% |       4 | `I2C/C2I adapters(0xbb)`   | `<unknown>` |
| 0.2% |       3 | `itable stub`              | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbb)`  | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbbb)` | `<unknown>` |
| 0.1% |       1 | `zero_blocks`              | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `inflate_fast` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      51 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `SymbolTable::do_lookup(char const*, int, unsigned long)` (`<unknown>`)

|     % | Samples | Caller                                                                                                  | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
| 74.1% |      20 | `SymbolTable::lookup_only(char const*, int, unsigned int&)`                                             | `<unknown>` |
| 18.5% |       5 | `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)` | `<unknown>` |
|  3.7% |       1 | `SymbolTable::new_symbol(Symbol const*, int, int)`                                                      | `<unknown>` |
|  3.7% |       1 | `SymbolTable::new_symbol(char const*, int)`                                                             | `<unknown>` |

##### `InstanceKlass::find_method_index(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                                                | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 82.6% |      19 | `InstanceKlass::uncached_lookup_method(Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::PrivateLookupMode) const`                                      | `<unknown>` |
| 13.0% |       3 | `InstanceKlass::find_method(Symbol const*, Symbol const*) const`                                                                                                      | `<unknown>` |
|  4.3% |       1 | `InstanceKlass::find_local_method(Array<Method*> const*, Symbol const*, Symbol const*, Klass::OverpassLookupMode, Klass::StaticLookupMode, Klass::PrivateLookupMode)` | `<unknown>` |

##### `tlv_get_addr` (`<unknown>`)

|    % | Samples | Caller                                                    | Location    |
| ---: | ------: | --------------------------------------------------------- | ----------- |
| 8.7% |       2 | `PhaseCFG::hoist_to_cheaper_block(Block*, Block*, Node*)` | `<unknown>` |
| 8.7% |       2 | `PhaseLive::compute(unsigned int)`                        | `<unknown>` |
| 8.7% |       2 | `ResourceBitMap::ResourceBitMap(unsigned long, bool)`     | `<unknown>` |
| 4.3% |       1 | `BlockListBuilder::make_block_at(int, BlockBegin*)`       | `<unknown>` |
| 4.3% |       1 | `BlockListBuilder::set_leaders()`                         | `<unknown>` |

##### `PhaseChaitin::Split(unsigned int, ResourceArea*)` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      22 | `PhaseChaitin::Register_Allocate()` | `<unknown>` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>(DIR_Chunk* const&)` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                                          | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 75.0% |      12 | `DebugInformationRecorder::describe_scope(int, methodHandle const&, ciMethod*, int, bool, bool, bool, bool, bool, bool, DebugToken*, DebugToken*, DebugToken*)` | `<unknown>` |
| 25.0% |       4 | `DebugInformationRecorder::serialize_scope_values(GrowableArray<ScopeValue*>*)`                                                                                 | `<unknown>` |

##### `__psynch_cvwait` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |      15 | `PlatformMonitor::wait(unsigned long long)` | `<unknown>` |

##### `IndexSetIterator::advance_and_next()` (`<unknown>`)

|     % | Samples | Caller                                            | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 28.6% |       4 | `PhaseChaitin::build_ifg_physical(ResourceArea*)` | `<unknown>` |
| 21.4% |       3 | `PhaseIFG::effective_degree(unsigned int) const`  | `<unknown>` |
| 21.4% |       3 | `PhaseIFG::re_insert(unsigned int)`               | `<unknown>` |
| 14.3% |       2 | `PhaseIFG::SquareUp()`                            | `<unknown>` |
|  7.1% |       1 | `PhaseChaitin::build_ifg_virtual()`               | `<unknown>` |

##### `PhaseChaitin::build_ifg_physical(ResourceArea*)` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      14 | `PhaseChaitin::Register_Allocate()` | `<unknown>` |

##### `__psynch_mutexwait` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |      12 | `_pthread_mutex_firstfit_lock_slow` | `<unknown>` |

##### `PhaseChaitin::elide_copy(Node*, int, Block*, Node_List*, Node_List*, bool)` (`<unknown>`)

|      % | Samples | Caller                                       | Location    |
| -----: | ------: | -------------------------------------------- | ----------- |
| 100.0% |      11 | `PhaseChaitin::post_allocate_copy_removal()` | `<unknown>` |

##### `pthread_jit_write_protect_np` (`<unknown>`)

|     % | Samples | Caller                                                      | Location                                                     |
| ----: | ------: | ----------------------------------------------------------- | ------------------------------------------------------------ |
| 27.3% |       3 | `jni_GetPrimitiveArrayCritical`                             | `<unknown>`                                                  |
| 18.2% |       2 | `JVM_IHashCode`                                             | `<unknown>`                                                  |
|  9.1% |       1 | `<init>(String)`                                            | `java.text.MessageFormat`                                    |
|  9.1% |       1 | `InterpreterRuntime::newarray(JavaThread*, BasicType, int)` | `<unknown>`                                                  |
|  9.1% |       1 | `genAnnotations(IrDeclaration, List)`                       | `org.jetbrains.kotlin.backend.jvm.codegen.AnnotationCodegen` |

##### `PhaseIdealLoop::build_loop_early(VectorSet&, Node_List&, Node_Stack&)` (`<unknown>`)

|      % | Samples | Caller                                 | Location    |
| -----: | ------: | -------------------------------------- | ----------- |
| 100.0% |      10 | `PhaseIdealLoop::build_and_optimize()` | `<unknown>` |

##### `Matcher::xform(Node*, int)` (`<unknown>`)

|      % | Samples | Caller             | Location    |
| -----: | ------: | ------------------ | ----------- |
| 100.0% |       9 | `Matcher::match()` | `<unknown>` |

##### `PhaseChaitin::gather_lrg_masks(bool)` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       9 | `PhaseChaitin::Register_Allocate()` | `<unknown>` |

##### `_platform_memset` (`<unknown>`)

|     % | Samples | Caller                                                    | Location    |
| ----: | ------: | --------------------------------------------------------- | ----------- |
| 11.1% |       1 | `ArenaBitMap::ArenaBitMap(Arena*, unsigned long, bool)`   | `<unknown>` |
| 11.1% |       1 | `BlockBegin::try_merge(ValueStack*, bool)`                | `<unknown>` |
| 11.1% |       1 | `Compile::build_start_state(StartNode*, TypeFunc const*)` | `<unknown>` |
| 11.1% |       1 | `GraphBuilder::iterate_all_blocks(bool)`                  | `<unknown>` |
| 11.1% |       1 | `LinearScan::compute_local_live_sets()`                   | `<unknown>` |

##### `sys_icache_invalidate` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                                                                                                                                            | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 22.2% |       2 | `CompiledIC::set_to_monomorphic(CompiledICInfo&)`                                                                                                                                                                                                                 | `<unknown>` |
| 22.2% |       2 | `nmethod::nmethod(Method*, CompilerType, int, int, int, CodeOffsets*, int, DebugInformationRecorder*, Dependencies*, CodeBuffer*, int, OopMapSet*, ExceptionHandlerTable*, ImplicitExceptionTable*, AbstractCompiler*, CompLevel, char*, int, JVMCINMethodData*)` | `<unknown>` |
| 22.2% |       2 | `nmethod::oops_do_process_weak(nmethod::OopsDoProcessor*)`                                                                                                                                                                                                        | `<unknown>` |
| 11.1% |       1 | `CodeBuffer::copy_code_to(CodeBlob*)`                                                                                                                                                                                                                             | `<unknown>` |
| 11.1% |       1 | `CompiledDirectStaticCall::set_to_interpreted(methodHandle const&, unsigned char*)`                                                                                                                                                                               | `<unknown>` |

##### `LIR_OpVisitState::visit(LIR_Op*)` (`<unknown>`)

|     % | Samples | Caller                                                                 | Location    |
| ----: | ------: | ---------------------------------------------------------------------- | ----------- |
| 50.0% |       4 | `LinearScan::build_intervals()`                                        | `<unknown>` |
| 25.0% |       2 | `LinearScan::assign_reg_num(GrowableArray<LIR_Op*>*, IntervalWalker*)` | `<unknown>` |
| 25.0% |       2 | `LinearScan::compute_local_live_sets()`                                | `<unknown>` |

##### `PhaseIterGVN::add_users_to_worklist(Node*)` (`<unknown>`)

|     % | Samples | Caller                                                | Location    |
| ----: | ------: | ----------------------------------------------------- | ----------- |
| 37.5% |       3 | `PhaseIterGVN::PhaseIterGVN(PhaseGVN*)`               | `<unknown>` |
| 37.5% |       3 | `PhaseIterGVN::transform_old(Node*)`                  | `<unknown>` |
| 12.5% |       1 | `Node::set_req_X(unsigned int, Node*, PhaseIterGVN*)` | `<unknown>` |
| 12.5% |       1 | `RegionNode::Ideal(PhaseGVN*, bool)`                  | `<unknown>` |

##### `LinearScanWalker::alloc_free_reg(Interval*)` (`<unknown>`)

|      % | Samples | Caller                                 | Location    |
| -----: | ------: | -------------------------------------- | ----------- |
| 100.0% |       7 | `LinearScanWalker::activate_current()` | `<unknown>` |

##### `LinearScanWalker::free_collect_inactive_fixed(Interval*)` (`<unknown>`)

|      % | Samples | Caller                                        | Location    |
| -----: | ------: | --------------------------------------------- | ----------- |
| 100.0% |       7 | `LinearScanWalker::alloc_free_reg(Interval*)` | `<unknown>` |

##### `MachNode::rematerialize() const` (`<unknown>`)

|     % | Samples | Caller                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 71.4% |       5 | `PhaseChaitin::Split(unsigned int, ResourceArea*)` | `<unknown>` |
| 28.6% |       2 | `PhaseChaitin::build_ifg_physical(ResourceArea*)`  | `<unknown>` |

##### `PhaseChaitin::Select()` (`<unknown>`)

|      % | Samples | Caller                              | Location    |
| -----: | ------: | ----------------------------------- | ----------- |
| 100.0% |       7 | `PhaseChaitin::Register_Allocate()` | `<unknown>` |

##### `PhaseIdealLoop::build_loop_late_post_work(Node*, bool)` (`<unknown>`)

|     % | Samples | Caller                                                                 | Location    |
| ----: | ------: | ---------------------------------------------------------------------- | ----------- |
| 85.7% |       6 | `PhaseIdealLoop::build_loop_late(VectorSet&, Node_List&, Node_Stack&)` | `<unknown>` |
| 14.3% |       1 | `PhaseIdealLoop::build_and_optimize()`                                 | `<unknown>` |

##### `RelocIterator::set_limits(unsigned char*, unsigned char*)` (`<unknown>`)

|     % | Samples | Caller                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 71.4% |       5 | `trampoline_stub_Relocation::get_trampoline_for(unsigned char*, nmethod*)` | `<unknown>` |
| 14.3% |       1 | `CompiledIC::CompiledIC(CompiledMethod*, NativeCall*)`                     | `<unknown>` |
| 14.3% |       1 | `NativeMovConstReg::set_data(long)`                                        | `<unknown>` |

##### `inflate_table` (`<unknown>`)

|      % | Samples | Caller    | Location    |
| -----: | ------: | --------- | ----------- |
| 100.0% |       7 | `inflate` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` (`<unknown>`)

|     % | Samples | Caller                                                           | Location    |
| ----: | ------: | ---------------------------------------------------------------- | ----------- |
| 85.7% |       6 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` | `<unknown>` |
| 14.3% |       1 | `G1CMTask::drain_local_queue(bool)`                              | `<unknown>` |

##### `GraphBuilder::iterate_bytecodes_for_block(int)` (`<unknown>`)

|      % | Samples | Caller                                   | Location    |
| -----: | ------: | ---------------------------------------- | ----------- |
| 100.0% |       6 | `GraphBuilder::iterate_all_blocks(bool)` | `<unknown>` |

##### `LinearScan::assign_reg_num(GrowableArray<LIR_Op*>*, IntervalWalker*)` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |       6 | `LinearScan::do_linear_scan()` | `<unknown>` |

##### `Matcher::match_tree(Node const*)` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       6 | `Matcher::xform(Node*, int)` | `<unknown>` |

##### `PhaseCFG::partial_latency_of_defs(Node*)` (`<unknown>`)

|      % | Samples | Caller                           | Location    |
| -----: | ------: | -------------------------------- | ----------- |
| 100.0% |       6 | `PhaseCFG::global_code_motion()` | `<unknown>` |

##### `ciObjectFactory::get_metadata(Metadata*)` (`<unknown>`)

|     % | Samples | Caller                                                                 | Location    |
| ----: | ------: | ---------------------------------------------------------------------- | ----------- |
| 33.3% |       2 | `ciObjectFactory::get(oopDesc*)`                                       | `<unknown>` |
| 16.7% |       1 | `ciBytecodeStream::get_method(bool&, ciSignature**)`                   | `<unknown>` |
| 16.7% |       1 | `ciMethod::resolve_invoke(ciKlass*, ciKlass*, bool, bool)`             | `<unknown>` |
| 16.7% |       1 | `ciObjectFactory::create_new_metadata(Metadata*)`                      | `<unknown>` |
| 16.7% |       1 | `ciReceiverTypeData::translate_receiver_data_from(ProfileData const*)` | `<unknown>` |

##### `UTF8::is_legal_utf8(unsigned char const*, int, bool)` (`<unknown>`)

|      % | Samples | Caller                                                                                                  | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       6 | `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)` | `<unknown>` |

##### `fwd_copy_again` (`<unknown>`)

|     % | Samples | Caller                                                        | Location    |
| ----: | ------: | ------------------------------------------------------------- | ----------- |
| 66.7% |       4 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)` | `<unknown>` |
| 33.3% |       2 | `CodeBuffer::copy_code_to(CodeBlob*)`                         | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)` (`<unknown>`)

|     % | Samples | Caller                                                                         | Location    |
| ----: | ------: | ------------------------------------------------------------------------------ | ----------- |
| 83.3% |       5 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                  | `<unknown>` |
| 16.7% |       1 | `void G1ParCopyClosure<(G1Barrier)0, false>::do_oop_work<oopDesc*>(oopDesc**)` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` (`<unknown>`)

|     % | Samples | Caller                                                                                                          | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| 83.3% |       5 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)`           | `<unknown>` |
| 16.7% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)` | `<unknown>` |

##### `Arena::contains(void const*) const` (`<unknown>`)

|      % | Samples | Caller                       | Location    |
| -----: | ------: | ---------------------------- | ----------- |
| 100.0% |       5 | `Matcher::xform(Node*, int)` | `<unknown>` |

##### `resource_allocate_bytes(unsigned long, AllocFailStrategy::AllocFailEnum)` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                                                               | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 20.0% |       1 | `ClassFileParser::copy_localvariable_table(ConstMethod const*, int, unsigned short*, void const**, int, unsigned short*, void const**, JavaThread*)`                                 | `<unknown>` |
| 20.0% |       1 | `ClassVerifier::verify_invoke_instructions(RawBytecodeStream*, unsigned int, StackMapFrame*, bool, bool*, VerificationType, constantPoolHandle const&, StackMapTable*, JavaThread*)` | `<unknown>` |
| 20.0% |       1 | `CodeBuffer::finalize_oop_references(methodHandle const&)`                                                                                                                           | `<unknown>` |
| 20.0% |       1 | `LinearScanWalker::LinearScanWalker(LinearScan*, Interval*, Interval*)`                                                                                                              | `<unknown>` |
| 20.0% |       1 | `XHandlers::XHandlers(ciMethod*)`                                                                                                                                                    | `<unknown>` |

##### `updateBytesCRC32` (`<unknown>`)

|      % | Samples | Caller                               | Location              |
| -----: | ------: | ------------------------------------ | --------------------- |
| 100.0% |       5 | `updateBytes(int, byte[], int, int)` | `java.util.zip.CRC32` |

##### `checkNotNullParameter(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Caller                                               | Location                                                                                          |
| ----: | ------: | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 20.0% |       1 | `<init>(int, int, Object[], MutabilityOwnership)`    | `kotlinx.collections.immutable.implementations.immutableMap.TrieNode`                             |
| 20.0% |       1 | `areEqual(IrClassifierSymbol, IrClassifierSymbol)`   | `org.jetbrains.kotlin.ir.symbols.FqNameEqualityChecker`                                           |
| 20.0% |       1 | `getFirProvider(FirSession)`                         | `org.jetbrains.kotlin.fir.resolve.providers.FirProviderKt`                                        |
| 20.0% |       1 | `invoke(TowerGroup)`                                 | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager$1`                              |
| 20.0% |       1 | `visitMethod(int, String, String, String, String[])` | `org.jetbrains.kotlin.codegen.inline.InlineCodegenUtilsKt$getMethodNode$$inlined$getMethodNode$1` |

##### `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>(G1ScanEvacuatedObjClosure*, oopDesc*, Klass*)` (`<unknown>`)

|     % | Samples | Caller                                                                                  | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| 80.0% |       4 | `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)` | `<unknown>` |
| 20.0% |       1 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                           | `<unknown>` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|     % | Samples | Caller                                                                                                                        | Location                                                                                       |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 20.0% |       1 | `<init>(FirSession, PendingDiagnosticReporter)`                                                                               | `org.jetbrains.kotlin.fir.analysis.collectors.components.AbstractDiagnosticCollectorComponent` |
| 20.0% |       1 | `findFirstVariableForFixation(ConstraintSystemCompletionContext, List, List, ConstraintSystemCompletionMode, ConeKotlinType)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                         |
| 20.0% |       1 | `isValidIdentifier(String)`                                                                                                   | `org.jetbrains.kotlin.name.Name`                                                               |
| 20.0% |       1 | `joinFlow(Collection, Collection, boolean)`                                                                                   | `org.jetbrains.kotlin.fir.resolve.dfa.LogicSystem`                                             |
| 20.0% |       1 | `reversePositionIndex$CollectionsKt__ReversedViewsKt(List, int)`                                                              | `kotlin.collections.CollectionsKt__ReversedViewsKt`                                            |

##### `ClassFileParser::skip_over_field_signature(char const*, bool, unsigned int, JavaThread*) const` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                               | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 50.0% |       2 | `ClassFileParser::parse_localvariable_table(ClassFileStream const*, unsigned int, unsigned short, unsigned int, unsigned short*, bool, JavaThread*)` | `<unknown>` |
| 50.0% |       2 | `ClassFileParser::verify_legal_method_signature(Symbol const*, Symbol const*, JavaThread*) const`                                                    | `<unknown>` |

##### `NullCheckEliminator::iterate_one(BlockBegin*)` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |       4 | `Optimizer::eliminate_null_checks()` | `<unknown>` |

##### `SignatureStream::next()` (`<unknown>`)

|     % | Samples | Caller                                                                      | Location    |
| ----: | ------: | --------------------------------------------------------------------------- | ----------- |
| 75.0% |       3 | `SignatureStream::SignatureStream(Symbol const*, bool)`                     | `<unknown>` |
| 25.0% |       1 | `StackMapFrame::set_locals_from_arg(methodHandle const&, VerificationType)` | `<unknown>` |

##### `SymbolTable::lookup_only(char const*, int, unsigned int&)` (`<unknown>`)

|      % | Samples | Caller                                                                                                  | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       4 | `ClassFileParser::parse_constant_pool_entries(ClassFileStream const*, ConstantPool*, int, JavaThread*)` | `<unknown>` |

##### `areEqual(Object, Object)` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Caller                                                                               | Location                                                                         |
| ----: | ------: | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| 25.0% |       1 | `convertType(LighterASTNode)`                                                        | `org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirDeclarationBuilder` |
| 25.0% |       1 | `getValue(Object, Object)`                                                           | `org.jetbrains.kotlin.fir.caches.FirThreadUnsafeCache`                           |
| 25.0% |       1 | `hiddenStatusOfCall(FirCallableSymbol, boolean, boolean)`                            | `org.jetbrains.kotlin.fir.declarations.DeprecationUtilsKt`                       |
| 25.0% |       1 | `withNullability(ConeKotlinType, boolean, ConeTypeContext, ConeAttributes, boolean)` | `org.jetbrains.kotlin.fir.types.TypeUtilsKt`                                     |

##### `sanitizeStackTrace(Throwable)` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller                            | Location                         |
| -----: | ------: | --------------------------------- | -------------------------------- |
| 100.0% |       4 | `throwParameterIsNullNPE(String)` | `kotlin.jvm.internal.Intrinsics` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                                                                                                                                               | Location                                                                                                           |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 25.0% |       1 | `<init>(FirSession, ScopeSession, ConeSubstitutor, ReturnTypeCalculator, ConeTypeApproximator, FirDataFlowAnalyzer, IntegerLiteralAndOperatorApproximationTransformer, FirSamResolver, BodyResolveContext, FirCallCompletionResultsWriterTransformer$Mode, boolean)` | `org.jetbrains.kotlin.fir.resolve.transformers.FirCallCompletionResultsWriterTransformer`                          |
| 25.0% |       1 | `addPossibleNewConstraint(TypeVariableMarker, Constraint)`                                                                                                                                                                                                           | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
| 25.0% |       1 | `closeTransaction()`                                                                                                                                                                                                                                                 | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl$TransactionState`                      |
| 25.0% |       1 | `preprocessNodeBeforeInline(MethodNode, Map)`                                                                                                                                                                                                                        | `org.jetbrains.kotlin.codegen.inline.MethodInliner`                                                                |

##### `itable stub` (`<unknown>`)

|     % | Samples | Caller                                                                                      | Location                                                         |
| ----: | ------: | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 33.3% |       1 | `hasNotNullSupertype(TypeCheckerState, RigidTypeMarker, TypeCheckerState$SupertypesPolicy)` | `org.jetbrains.kotlin.types.AbstractNullabilityChecker`          |
| 33.3% |       1 | `lowerBoundIfFlexible(TypeSystemContext, KotlinTypeMarker)`                                 | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt` |
| 33.3% |       1 | `unwrapStubTypeVariableConstructor(TypeSystemContext, TypeConstructorMarker)`               | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt` |

##### `fullyExpandedTypeWithSource(ConeClassLikeType, FirTypeRef, FirSession)` (`org.jetbrains.kotlin.fir.analysis.checkers.FirUpperBoundViolatedHelpersKt`)

|      % | Samples | Caller                                                                                                                                   | Location                                                                    |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 100.0% |       2 | `checkUpperBoundViolated(CheckerContext, DiagnosticReporter, FirTypeRef, ConeClassLikeType, boolean, KtSourceElement, boolean, boolean)` | `org.jetbrains.kotlin.fir.analysis.checkers.FirUpperBoundViolatedHelpersKt` |

##### `resolveVariableAccessAndSelectCandidateImpl(FirQualifiedAccessExpression, boolean, ResolutionMode, boolean, FirElement, Function1)` (`org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`)

|      % | Samples | Caller                                                                                                                | Location                                                 |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 100.0% |       2 | `resolveVariableAccessAndSelectCandidate(FirQualifiedAccessExpression, boolean, boolean, FirElement, ResolutionMode)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver` |

##### `G1CardSet::add_card(unsigned int, unsigned int, bool)` (`<unknown>`)

|      % | Samples | Caller                                                                                                                                            | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       2 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `G1CodeRootSet::add(nmethod*)` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |       2 | `nmethod::oops_do(OopClosure*, bool)` | `<unknown>` |

##### `G1ConcurrentMark::mark_in_bitmap(unsigned int, oopDesc*)` (`<unknown>`)

|      % | Samples | Caller                                             | Location    |
| -----: | ------: | -------------------------------------------------- | ----------- |
| 100.0% |       2 | `ClassLoaderData::oops_do(OopClosure*, int, bool)` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)` (`<unknown>`)

|     % | Samples | Caller                                                                                                                         | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 50.0% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)`                | `<unknown>` |
| 50.0% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)` | `<unknown>` |

##### `<init>()` (`org.jetbrains.kotlin.ir.types.AbstractIrTypeSubstitutor`)

|      % | Samples | Caller     | Location                                              |
| -----: | ------: | ---------- | ----------------------------------------------------- |
| 100.0% |       1 | `<init>()` | `org.jetbrains.kotlin.ir.types.BaseIrTypeSubstitutor` |

##### `<init>(Candidate, ConeKotlinType, ConstraintSystemCompletionContext, TrivialConstraintTypeInferenceOracle)` (`org.jetbrains.kotlin.fir.resolve.inference.CalculatorForNestedCall`)

|      % | Samples | Caller                                                                                  | Location                                                                |
| -----: | ------: | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |       1 | `computeCompletionMode(Candidate, InferenceComponents, ResolutionMode, ConeKotlinType)` | `org.jetbrains.kotlin.fir.resolve.inference.CompletionModeCalculatorKt` |

##### `<init>(CodedInputStream, ExtensionRegistryLite)` (`org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value`)

|      % | Samples | Caller                                                        | Location                                                           |
| -----: | ------: | ------------------------------------------------------------- | ------------------------------------------------------------------ |
| 100.0% |       1 | `<init>(CodedInputStream, ExtensionRegistryLite, ProtoBuf$1)` | `org.jetbrains.kotlin.metadata.ProtoBuf$Annotation$Argument$Value` |

##### `<init>(CommonBackendContext, HeaderInfoBuilder)` (`org.jetbrains.kotlin.backend.common.lower.loops.handlers.ReversedHandler`)

|      % | Samples | Caller                                    | Location                                                           |
| -----: | ------: | ----------------------------------------- | ------------------------------------------------------------------ |
| 100.0% |       1 | `<init>(CommonBackendContext, Function0)` | `org.jetbrains.kotlin.backend.common.lower.RangeHeaderInfoBuilder` |

##### `<init>(ControlFlowGraph)` (`org.jetbrains.kotlin.fir.resolve.dfa.FirControlFlowGraphReferenceImpl`)

|      % | Samples | Caller                      | Location                                                   |
| -----: | ------: | --------------------------- | ---------------------------------------------------------- |
| 100.0% |       1 | `exitFunction(FirFunction)` | `org.jetbrains.kotlin.fir.resolve.dfa.FirDataFlowAnalyzer` |

##### `<init>(JvmTypeFactory)` (`org.jetbrains.kotlin.load.kotlin.JvmDescriptorTypeWriter`)

|      % | Samples | Caller     | Location                                                    |
| -----: | ------: | ---------- | ----------------------------------------------------------- |
| 100.0% |       1 | `<init>()` | `org.jetbrains.kotlin.codegen.signature.JvmSignatureWriter` |

##### `<init>(KtSourceElement, FirModuleData, FirDeclarationOrigin, FirTypeRef, FirPropertySymbol, FirDeclarationStatus, FirPropertyAccessorSymbol, FirResolvePhase, FirDeclarationAttributes)` (`org.jetbrains.kotlin.fir.declarations.impl.FirDefaultPropertyGetter`)

|      % | Samples | Caller                                                                                                                                                                                                                   | Location                                                              |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| 100.0% |       1 | `<init>(KtSourceElement, FirModuleData, FirDeclarationOrigin, FirTypeRef, FirPropertySymbol, FirDeclarationStatus, FirPropertyAccessorSymbol, FirResolvePhase, FirDeclarationAttributes, int, DefaultConstructorMarker)` | `org.jetbrains.kotlin.fir.declarations.impl.FirDefaultPropertyGetter` |

##### `<init>(Object)` (`org.jetbrains.kotlin.fir.resolve.calls.ImplicitValue$originalExpression$2`)

|      % | Samples | Caller                                            | Location                                               |
| -----: | ------: | ------------------------------------------------- | ------------------------------------------------------ |
| 100.0% |       1 | `<init>(ConeKotlinType, ConeKotlinType, boolean)` | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitValue` |

##### `<init>(Ref$BooleanRef, FirMissingDependencyClassProxy, CheckerContext, Set, Ref$ObjectRef)` (`org.jetbrains.kotlin.fir.analysis.checkers.expression.FirMissingDependencyClassProxy$$Lambda.0x0000007001709c88`)

|      % | Samples | Caller                                                             | Location                                             |
| -----: | ------: | ------------------------------------------------------------------ | ---------------------------------------------------- |
| 100.0% |       1 | `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` | `java.lang.invoke.LambdaForm$DMH.0x0000007001550000` |

##### `<init>(ResolutionContext, ConstraintStorage)` (`org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateFactory`)

|      % | Samples | Caller                                | Location                                                            |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------------------- |
| 100.0% |       1 | `<init>(ResolutionContext, CallInfo)` | `org.jetbrains.kotlin.fir.resolve.calls.candidate.CandidateFactory` |

##### `<init>(int, int, int, SourcePosition, FileMapping)` (`org.jetbrains.kotlin.codegen.inline.RangeMapping`)

|      % | Samples | Caller                                          | Location                                          |
| -----: | ------: | ----------------------------------------------- | ------------------------------------------------- |
| 100.0% |       1 | `mapNewInterval(int, int, int, SourcePosition)` | `org.jetbrains.kotlin.codegen.inline.FileMapping` |

##### `acceptChildren(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.declarations.impl.FirReceiverParameterImpl`)

|      % | Samples | Caller                            | Location                                                                          |
| -----: | ------: | --------------------------------- | --------------------------------------------------------------------------------- |
| 100.0% |       1 | `visitNestedElements(FirElement)` | `org.jetbrains.kotlin.fir.analysis.collectors.AbstractDiagnosticCollectorVisitor` |

##### `acceptChildren(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrMemberAccessExpression`)

|      % | Samples | Caller                                         | Location                                        |
| -----: | ------: | ---------------------------------------------- | ----------------------------------------------- |
| 100.0% |       1 | `acceptChildrenVoid(IrElement, IrVisitorVoid)` | `org.jetbrains.kotlin.ir.visitors.IrVisitorsKt` |

##### `addDeprecationIfPresent(DeclarationDescriptor, List)` (`org.jetbrains.kotlin.resolve.deprecation.DeprecationResolver`)

|      % | Samples | Caller                                      | Location                                                       |
| -----: | ------: | ------------------------------------------- | -------------------------------------------------------------- |
| 100.0% |       1 | `getOwnDeprecations(DeclarationDescriptor)` | `org.jetbrains.kotlin.resolve.deprecation.DeprecationResolver` |

##### `addSubtypeConstraint(KotlinTypeMarker, KotlinTypeMarker, boolean)` (`org.jetbrains.kotlin.resolve.calls.inference.components.TypeCheckerStateForConstraintSystem`)

|      % | Samples | Caller                                                                                                  | Location                                         |
| -----: | ------: | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| 100.0% |       1 | `completeIsSubTypeOf(TypeCheckerState, TypeSystemContext, KotlinTypeMarker, KotlinTypeMarker, boolean)` | `org.jetbrains.kotlin.types.AbstractTypeChecker` |

##### `advance()` (`org.jetbrains.kotlin.lexer._JetLexer`)

|      % | Samples | Caller          | Location                         |
| -----: | ------: | --------------- | -------------------------------- |
| 100.0% |       1 | `locateToken()` | `com.intellij.lexer.FlexAdapter` |

##### `analyzeInstruction(AbstractInsnNode, int, Frame, Frame, Frame)` (`org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`)

|      % | Samples | Caller              | Location                                                        |
| -----: | ------: | ------------------- | --------------------------------------------------------------- |
| 100.0% |       1 | `analyzeMainLoop()` | `org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer` |

##### `argumentsCount(KotlinTypeMarker)` (`org.jetbrains.kotlin.fir.types.ConeTypeContext`)

|      % | Samples | Caller                         | Location                                             |
| -----: | ------: | ------------------------------ | ---------------------------------------------------- |
| 100.0% |       1 | `size(TypeArgumentListMarker)` | `org.jetbrains.kotlin.types.model.TypeSystemContext` |

##### `<init>()` (`java.util.HashMap`)

|      % | Samples | Caller        | Location                  |
| -----: | ------: | ------------- | ------------------------- |
| 100.0% |       1 | `<init>(Map)` | `java.util.LinkedHashMap` |

##### `<init>(Function0)` (`kotlin.SafePublicationLazyImpl`)

|      % | Samples | Caller                                  | Location                   |
| -----: | ------: | --------------------------------------- | -------------------------- |
| 100.0% |       1 | `lazy(LazyThreadSafetyMode, Function0)` | `kotlin.LazyKt__LazyJVMKt` |

##### `<init>(String, String, LambdaForm, MethodType)` (`java.lang.invoke.InvokerBytecodeGenerator`)

|      % | Samples | Caller                                   | Location                                    |
| -----: | ------: | ---------------------------------------- | ------------------------------------------- |
| 100.0% |       1 | `<init>(String, LambdaForm, MethodType)` | `java.lang.invoke.InvokerBytecodeGenerator` |

##### `<init>(int)` (`java.lang.AbstractStringBuilder`)

|      % | Samples | Caller     | Location                  |
| -----: | ------: | ---------- | ------------------------- |
| 100.0% |       1 | `<init>()` | `java.lang.StringBuilder` |

##### `add(Object)` (`java.util.HashSet`)

|      % | Samples | Caller                               | Location                                 |
| -----: | ------: | ------------------------------------ | ---------------------------------------- |
| 100.0% |       1 | `toCollection(Object[], Collection)` | `kotlin.collections.ArraysKt___ArraysKt` |

##### `addConstantMethodref(String, String, String, boolean)` (`jdk.internal.org.objectweb.asm.SymbolTable`)

|      % | Samples | Caller                                                  | Location                                      |
| -----: | ------: | ------------------------------------------------------- | --------------------------------------------- |
| 100.0% |       1 | `visitMethodInsn(int, String, String, String, boolean)` | `jdk.internal.org.objectweb.asm.MethodWriter` |

##### `addCount(long, int)` (`java.util.concurrent.ConcurrentHashMap`)

|      % | Samples | Caller                            | Location                                 |
| -----: | ------: | --------------------------------- | ---------------------------------------- |
| 100.0% |       1 | `putVal(Object, Object, boolean)` | `java.util.concurrent.ConcurrentHashMap` |

##### `append(char)` (`java.lang.StringBuilder`)

|      % | Samples | Caller                                         | Location                                          |
| -----: | ------: | ---------------------------------------------- | ------------------------------------------------- |
| 100.0% |       1 | `readSourceFileWithMapping(InputStreamReader)` | `org.jetbrains.kotlin.KtSourceFileLinesMappingKt` |

##### `asCollection(Object[], boolean)` (`kotlin.collections.CollectionsKt__CollectionsKt`)

|      % | Samples | Caller                  | Location                                          |
| -----: | ------: | ----------------------- | ------------------------------------------------- |
| 100.0% |       1 | `arrayListOf(Object[])` | `kotlin.collections.CollectionsKt__CollectionsKt` |

##### `boxingDescriptor(Wrapper)` (`java.lang.invoke.TypeConvertingMethodAdapter`)

|      % | Samples | Caller         | Location                                       |
| -----: | ------: | -------------- | ---------------------------------------------- |
| 100.0% |       1 | `box(Wrapper)` | `java.lang.invoke.TypeConvertingMethodAdapter` |

##### `clear()` (`java.util.HashMap`)

|      % | Samples | Caller    | Location                  |
| -----: | ------: | --------- | ------------------------- |
| 100.0% |       1 | `clear()` | `java.util.LinkedHashMap` |

##### `clone()` (`java.lang.Object`)

|      % | Samples | Caller     | Location                                              |
| -----: | ------: | ---------- | ----------------------------------------------------- |
| 100.0% |       1 | `values()` | `org.jetbrains.kotlin.ir.types.SimpleTypeNullability` |

##### `computeIfAbsent(Object, Function)` (`java.util.HashMap`)

|      % | Samples | Caller                                    | Location                                                                    |
| -----: | ------: | ----------------------------------------- | --------------------------------------------------------------------------- |
| 100.0% |       1 | `trackDeclaration(IrDeclaration, Object)` | `org.jetbrains.kotlin.backend.common.linkage.issues.SignatureClashDetector` |

##### `defineClass(String, Resource)` (`java.net.URLClassLoader`)

|      % | Samples | Caller         | Location                    |
| -----: | ------: | -------------- | --------------------------- |
| 100.0% |       1 | `run(): Class` | `java.net.URLClassLoader$1` |

##### `emptyList()` (`kotlin.collections.CollectionsKt__CollectionsKt`)

|      % | Samples | Caller                                                                                                  | Location                                                        |
| -----: | ------: | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| 100.0% |       1 | `<init>(int, int, IrDeclarationOrigin, IrFactory, Name, IrTypeParameterSymbol, Variance, int, boolean)` | `org.jetbrains.kotlin.ir.declarations.impl.IrTypeParameterImpl` |

##### `entrySet()` (`java.util.LinkedHashMap`)

|      % | Samples | Caller                                                         | Location                                                                                  |
| -----: | ------: | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |       1 | `transformFunctionCall(FirFunctionCall, ExpectedArgumentType)` | `org.jetbrains.kotlin.fir.resolve.transformers.FirCallCompletionResultsWriterTransformer` |

##### `equals(Object)` (`java.lang.Object`)

|      % | Samples | Caller                     | Location                         |
| -----: | ------: | -------------------------- | -------------------------------- |
| 100.0% |       1 | `areEqual(Object, Object)` | `kotlin.jvm.internal.Intrinsics` |

##### `G1BlockOffsetTablePart::update_for_block_work(HeapWordImpl**, HeapWordImpl**)` (`<unknown>`)

|      % | Samples | Caller                                                                     | Location    |
| -----: | ------: | -------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `HeapRegion::fill_range_with_dead_objects(HeapWordImpl**, HeapWordImpl**)` | `<unknown>` |

##### `G1BuildCandidateRegionsTask::G1BuildCandidateRegionsClosure::do_heap_region(HeapRegion*)` (`<unknown>`)

|      % | Samples | Caller                                                                                       | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `HeapRegionManager::par_iterate(HeapRegionClosure*, HeapRegionClaimer*, unsigned int) const` | `<unknown>` |

##### `G1CMBitMap::iterate(G1CMBitMapClosure*, MemRegion)` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |       1 | `G1CMTask::do_marking_step(double, bool, bool)` | `<unknown>` |

##### `G1CMTask::make_reference_grey(oopDesc*)` (`<unknown>`)

|      % | Samples | Caller                                                 | Location    |
| -----: | ------: | ------------------------------------------------------ | ----------- |
| 100.0% |       1 | `G1CMObjArrayProcessor::process_slice(HeapWordImpl**)` | `<unknown>` |

##### `G1CardSet::add_to_array(void*, unsigned int)` (`<unknown>`)

|      % | Samples | Caller                                                  | Location    |
| -----: | ------: | ------------------------------------------------------- | ----------- |
| 100.0% |       1 | `G1CardSet::add_card(unsigned int, unsigned int, bool)` | `<unknown>` |

##### `G1CardSetHashTable::get_or_add(unsigned int, bool*)` (`<unknown>`)

|      % | Samples | Caller                                                  | Location    |
| -----: | ------: | ------------------------------------------------------- | ----------- |
| 100.0% |       1 | `G1CardSet::add_card(unsigned int, unsigned int, bool)` | `<unknown>` |

##### `G1MMUTracker::when_sec(double, double)` (`<unknown>`)

|      % | Samples | Caller                                                                                        | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `G1Policy::calculate_young_desired_length(unsigned long, unsigned long, unsigned long) const` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)` (`<unknown>`)

|      % | Samples | Caller                                                              | Location    |
| -----: | ------: | ------------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `G1ScanHRForRegionClosure::scan_memregion(unsigned int, MemRegion)` | `<unknown>` |

##### `void InstanceRefKlass::oop_oop_iterate<narrowOop, G1CMOopClosure>(oopDesc*, G1CMOopClosure*)` (`<unknown>`)

|      % | Samples | Caller                                                           | Location    |
| -----: | ------: | ---------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` | `<unknown>` |

##### `void OopOopIterateBoundedDispatch<G1CMOopClosure>::Table::oop_oop_iterate_bounded<ObjArrayKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*, MemRegion)` (`<unknown>`)

|      % | Samples | Caller                                                 | Location    |
| -----: | ------: | ------------------------------------------------------ | ----------- |
| 100.0% |       1 | `G1CMObjArrayProcessor::process_slice(HeapWordImpl**)` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` (`<unknown>`)

|      % | Samples | Caller                                                           | Location    |
| -----: | ------: | ---------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` | `<unknown>` |

##### `I2C/C2I adapters(0xbbbb)` (`<unknown>`)

|      % | Samples | Caller                                                                                  | Location                                  |
| -----: | ------: | --------------------------------------------------------------------------------------- | ----------------------------------------- |
| 100.0% |       1 | `setContainingClassForStaticMemberAttr(FirCallableDeclaration, ConeClassLikeLookupTag)` | `org.jetbrains.kotlin.fir.ClassMembersKt` |

##### `zero_blocks` (`<unknown>`)

|      % | Samples | Caller        | Location                        |
| -----: | ------: | ------------- | ------------------------------- |
| 100.0% |       1 | `<init>(int)` | `java.io.ByteArrayOutputStream` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                                                  | Location                                                |
| ----: | ------: | ------------------------------------------------------------------------- | ------------------------------------------------------- |
| 67.4% |     900 | `_pthread_start`                                                          | `<unknown>`                                             |
| 67.4% |     900 | `thread_start`                                                            | `<unknown>`                                             |
| 67.3% |     899 | `Thread::call_run()`                                                      | `<unknown>`                                             |
| 67.3% |     899 | `thread_native_entry(Thread*)`                                            | `<unknown>`                                             |
| 62.5% |     835 | `JavaThread::thread_main_inner()`                                         | `<unknown>`                                             |
| 62.4% |     833 | `CompileBroker::compiler_thread_loop()`                                   | `<unknown>`                                             |
| 60.9% |     813 | `CompileBroker::invoke_compiler_on_method(CompileTask*)`                  | `<unknown>`                                             |
| 42.5% |     568 | `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` | `<unknown>`                                             |
| 42.5% |     568 | `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)`        | `<unknown>`                                             |
| 31.9% |     426 | `main(String[])`                                                          | `org.jetbrains.kotlin.preloading.Preloader`             |
| 31.9% |     426 | `run(String[])`                                                           | `org.jetbrains.kotlin.preloading.Preloader`             |
| 26.3% |     351 | `invoke(Object, Object, Object)`                                          | `java.lang.invoke.LambdaForm$MH.0x0000007001009400`     |
| 26.3% |     351 | `invoke(Object, Object[])`                                                | `java.lang.reflect.Method`                              |
| 26.3% |     351 | `invoke(Object, Object[])`                                                | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| 26.3% |     351 | `invokeExact_MT(Object, Object, Object, Object)`                          | `java.lang.invoke.Invokers$Holder`                      |
| 26.3% |     351 | `invokeImpl(Object, Object[])`                                            | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| 26.3% |     351 | `invokeStatic(Object, Object)`                                            | `java.lang.invoke.LambdaForm$DMH.0x0000007001008000`    |
| 26.3% |     351 | `main(String[])`                                                          | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |
| 26.3% |     351 | `main(String[])`                                                          | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`  |
| 26.2% |     350 | `doMain(CLICompiler, String[])`                                           | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Compiler

|     % | Samples | Function                                                                                                | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
| 62.4% |     833 | `CompileBroker::compiler_thread_loop()`                                                                 | `<unknown>` |
| 60.9% |     813 | `CompileBroker::invoke_compiler_on_method(CompileTask*)`                                                | `<unknown>` |
| 42.5% |     568 | `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)`                               | `<unknown>` |
| 42.5% |     568 | `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)`                                      | `<unknown>` |
| 21.8% |     291 | `Compile::Code_Gen()`                                                                                   | `<unknown>` |
| 17.5% |     234 | `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` | `<unknown>` |
| 17.5% |     234 | `Compilation::compile_method()`                                                                         | `<unknown>` |
| 16.0% |     214 | `Compilation::compile_java_method()`                                                                    | `<unknown>` |
| 14.7% |     196 | `Compile::Optimize()`                                                                                   | `<unknown>` |
| 12.1% |     162 | `PhaseChaitin::Register_Allocate()`                                                                     | `<unknown>` |
|  7.1% |      95 | `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)`                                                 | `<unknown>` |
|  6.7% |      89 | `Compilation::emit_lir()`                                                                               | `<unknown>` |
|  6.5% |      87 | `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)`                                           | `<unknown>` |
|  6.5% |      87 | `PhaseIdealLoop::build_and_optimize()`                                                                  | `<unknown>` |
|  5.8% |      77 | `Compilation::build_hir()`                                                                              | `<unknown>` |
|  5.7% |      76 | `LinearScan::do_linear_scan()`                                                                          | `<unknown>` |
|  4.3% |      57 | `GraphBuilder::GraphBuilder(Compilation*, IRScope*)`                                                    | `<unknown>` |
|  4.2% |      56 | `PhaseIterGVN::optimize()`                                                                              | `<unknown>` |
|  4.0% |      53 | `Matcher::match()`                                                                                      | `<unknown>` |
|  3.9% |      52 | `GraphBuilder::iterate_all_blocks(bool)`                                                                | `<unknown>` |

##### Native

|     % | Samples | Function                                                                                                                                       | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 67.4% |     900 | `_pthread_start`                                                                                                                               | `<unknown>` |
| 67.4% |     900 | `thread_start`                                                                                                                                 | `<unknown>` |
| 67.3% |     899 | `Thread::call_run()`                                                                                                                           | `<unknown>` |
| 67.3% |     899 | `thread_native_entry(Thread*)`                                                                                                                 | `<unknown>` |
| 62.5% |     835 | `JavaThread::thread_main_inner()`                                                                                                              | `<unknown>` |
| 17.6% |     235 | `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)`                                                                        | `<unknown>` |
|  5.2% |      69 | `Parse::Parse(JVMState*, ciMethod*, float)`                                                                                                    | `<unknown>` |
|  5.2% |      69 | `ParseGenerator::generate(JVMState*)`                                                                                                          | `<unknown>` |
|  5.1% |      68 | `Parse::do_all_blocks()`                                                                                                                       | `<unknown>` |
|  5.0% |      67 | `Parse::do_one_block()`                                                                                                                        | `<unknown>` |
|  4.7% |      63 | `Java_java_util_zip_Inflater_inflateBytesBytes`                                                                                                | `<unknown>` |
|  4.6% |      62 | `KlassFactory::create_from_stream(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const&, JavaThread*)`                             | `<unknown>` |
|  4.6% |      61 | `Parse::do_call()`                                                                                                                             | `<unknown>` |
|  4.3% |      58 | `ClassFileParser::ClassFileParser(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const*, ClassFileParser::Publicity, JavaThread*)` | `<unknown>` |
|  4.3% |      58 | `WorkerThread::run()`                                                                                                                          | `<unknown>` |
|  4.3% |      57 | `IR::IR(Compilation*, ciMethod*, int)`                                                                                                         | `<unknown>` |
|  4.3% |      57 | `IRScope::IRScope(Compilation*, IRScope*, int, ciMethod*, int, bool)`                                                                          | `<unknown>` |
|  4.3% |      57 | `JVM_DefineClassWithSource`                                                                                                                    | `<unknown>` |
|  4.3% |      57 | `Java_java_lang_ClassLoader_defineClass1`                                                                                                      | `<unknown>` |
|  4.3% |      57 | `SystemDictionary::resolve_class_from_stream(ClassFileStream*, Symbol*, Handle, ClassLoadInfo const&, JavaThread*)`                            | `<unknown>` |

##### Ours

|     % | Samples | Function                                                                                                                                      | Location                                                    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 31.9% |     426 | `main(String[])`                                                                                                                              | `org.jetbrains.kotlin.preloading.Preloader`                 |
| 31.9% |     426 | `run(String[])`                                                                                                                               | `org.jetbrains.kotlin.preloading.Preloader`                 |
| 26.3% |     351 | `main(String[])`                                                                                                                              | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
| 26.3% |     351 | `main(String[])`                                                                                                                              | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`      |
| 26.2% |     350 | `doMain(CLICompiler, String[])`                                                                                                               | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
| 26.2% |     350 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)`                                            | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
| 26.1% |     349 | `doMainNoExit(CLICompiler, String[], MessageRenderer)`                                                                                        | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
| 26.1% |     349 | `exec(PrintStream, MessageRenderer, String[])`                                                                                                | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| 26.1% |     349 | `exec(PrintStream, Services, MessageRenderer, String[])`                                                                                      | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| 25.6% |     342 | `exec(MessageCollector, Services, CommonCompilerArguments)`                                                                                   | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| 25.0% |     334 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)`                                                                        | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
| 25.0% |     334 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)`                                                                         | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
| 25.0% |     334 | `execImpl(MessageCollector, Services, CommonCompilerArguments)`                                                                               | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| 24.9% |     333 | `execute(CommonCompilerArguments, Services, MessageCollector)`                                                                                | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| 24.9% |     333 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| 24.9% |     333 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)`                                           | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| 24.9% |     332 | `runPhasedPipeline(ArgumentsPipelineArtifact)`                                                                                                | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| 24.7% |     330 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`                                                                                    | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |
| 24.7% |     330 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`                                                                                    | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`     |
| 24.7% |     330 | `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)`                                                                          | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`        |

##### Standard library

|     % | Samples | Function                                                                        | Location                                              |
| ----: | ------: | ------------------------------------------------------------------------------- | ----------------------------------------------------- |
| 26.3% |     351 | `invoke(Object, Object, Object)`                                                | `java.lang.invoke.LambdaForm$MH.0x0000007001009400`   |
| 26.3% |     351 | `invoke(Object, Object[])`                                                      | `java.lang.reflect.Method`                            |
| 26.3% |     351 | `invoke(Object, Object[])`                                                      | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
| 26.3% |     351 | `invokeExact_MT(Object, Object, Object, Object)`                                | `java.lang.invoke.Invokers$Holder`                    |
| 26.3% |     351 | `invokeImpl(Object, Object[])`                                                  | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
| 26.3% |     351 | `invokeStatic(Object, Object)`                                                  | `java.lang.invoke.LambdaForm$DMH.0x0000007001008000`  |
|  5.2% |      69 | `loadClass(String, boolean)`                                                    | `java.lang.ClassLoader`                               |
|  5.2% |      69 | `read(byte[], int, int)`                                                        | `java.util.zip.ZipInputStream`                        |
|  5.1% |      68 | `read(byte[])`                                                                  | `java.io.FilterInputStream`                           |
|  4.8% |      64 | `inflate(byte[], int, int)`                                                     | `java.util.zip.Inflater`                              |
|  4.8% |      64 | `read(byte[], int, int)`                                                        | `java.util.zip.InflaterInputStream`                   |
|  4.7% |      63 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)`                   | `java.util.zip.Inflater`                              |
|  4.6% |      62 | `defineClass(String, byte[], int, int, ProtectionDomain)`                       | `java.lang.ClassLoader`                               |
|  4.6% |      61 | `defineClass(String, byte[], int, int)`                                         | `java.lang.ClassLoader`                               |
|  4.4% |      59 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` | `java.lang.ClassLoader`                               |
|  3.5% |      47 | `resumeWith(Object)`                                                            | `kotlin.coroutines.jvm.internal.BaseContinuationImpl` |
|  1.2% |      16 | `getValue()`                                                                    | `kotlin.SafePublicationLazyImpl`                      |
|  1.2% |      16 | `getValue()`                                                                    | `kotlin.UnsafeLazyImpl`                               |
|  1.0% |      13 | `getValue()`                                                                    | `kotlin.SynchronizedLazyImpl`                         |
|  0.7% |       9 | `checkNotNullParameter(Object, String)`                                         | `kotlin.jvm.internal.Intrinsics`                      |

##### Garbage collector

|    % | Samples | Function                                                                                                                                                                                                                                                            | Location    |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 1.4% |      19 | `G1EvacuateRegionsBaseTask::work(unsigned int)`                                                                                                                                                                                                                     | `<unknown>` |
| 1.2% |      16 | `G1CMConcurrentMarkingTask::work(unsigned int)`                                                                                                                                                                                                                     | `<unknown>` |
| 1.2% |      16 | `G1CMTask::do_marking_step(double, bool, bool)`                                                                                                                                                                                                                     | `<unknown>` |
| 1.2% |      16 | `HeapRegionManager::par_iterate(HeapRegionClosure*, HeapRegionClaimer*, unsigned int) const`                                                                                                                                                                        | `<unknown>` |
| 1.1% |      15 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                                                                                                                                                                                                       | `<unknown>` |
| 1.0% |      14 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)`                                                                                                                                                     | `<unknown>` |
| 1.0% |      14 | `G1RebuildRSAndScrubTask::work(unsigned int)`                                                                                                                                                                                                                       | `<unknown>` |
| 1.0% |      13 | `G1EvacuateRegionsTask::scan_roots(G1ParScanThreadState*, unsigned int)`                                                                                                                                                                                            | `<unknown>` |
| 0.9% |      12 | `G1CMBitMap::iterate(G1CMBitMapClosure*, MemRegion)`                                                                                                                                                                                                                | `<unknown>` |
| 0.9% |      12 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)`                                                                                                                                                               | `<unknown>` |
| 0.9% |      12 | `G1RemSet::scan_heap_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases, bool)`                                                                                                                                    | `<unknown>` |
| 0.9% |      12 | `G1ScanHRForRegionClosure::do_heap_region(HeapRegion*)`                                                                                                                                                                                                             | `<unknown>` |
| 0.9% |      12 | `G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)`                                                                                                                                                                                                            | `<unknown>` |
| 0.9% |      12 | `G1ScanHRForRegionClosure::scan_memregion(unsigned int, MemRegion)`                                                                                                                                                                                                 | `<unknown>` |
| 0.9% |      12 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)`                                                                                                                                                                                                    | `<unknown>` |
| 0.9% |      12 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>(G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)&&)` | `<unknown>` |
| 0.8% |      11 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)`                                                                                                                   | `<unknown>` |
| 0.7% |      10 | `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)`                                                                                                                                                                             | `<unknown>` |
| 0.6% |       8 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)`                                                                                                                                      | `<unknown>` |
| 0.6% |       8 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)`                                                                                                                                   | `<unknown>` |

##### JIT

|    % | Samples | Function                    | Location    |
| ---: | ------: | --------------------------- | ----------- |
| 0.4% |       6 | `I2C/C2I adapters(0xb)`     | `<unknown>` |
| 0.3% |       4 | `I2C/C2I adapters(0xbb)`    | `<unknown>` |
| 0.2% |       3 | `itable stub`               | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbb)`   | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbbb)`  | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbbbb)` | `<unknown>` |
| 0.1% |       1 | `zero_blocks`               | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`<unknown>`)

|      % | Samples | Caller         | Location    |
| -----: | ------: | -------------- | ----------- |
| 100.0% |     900 | `thread_start` | `<unknown>` |

##### `Thread::call_run()` (`<unknown>`)

|      % | Samples | Caller                         | Location    |
| -----: | ------: | ------------------------------ | ----------- |
| 100.0% |     899 | `thread_native_entry(Thread*)` | `<unknown>` |

##### `thread_native_entry(Thread*)` (`<unknown>`)

|      % | Samples | Caller           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     899 | `_pthread_start` | `<unknown>` |

##### `JavaThread::thread_main_inner()` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |     835 | `Thread::call_run()` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop()` (`<unknown>`)

|      % | Samples | Caller                            | Location    |
| -----: | ------: | --------------------------------- | ----------- |
| 100.0% |     833 | `JavaThread::thread_main_inner()` | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method(CompileTask*)` (`<unknown>`)

|      % | Samples | Caller                                  | Location    |
| -----: | ------: | --------------------------------------- | ----------- |
| 100.0% |     813 | `CompileBroker::compiler_thread_loop()` | `<unknown>` |

##### `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` (`<unknown>`)

|      % | Samples | Caller                                                   | Location    |
| -----: | ------: | -------------------------------------------------------- | ----------- |
| 100.0% |     568 | `CompileBroker::invoke_compiler_on_method(CompileTask*)` | `<unknown>` |

##### `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` (`<unknown>`)

|      % | Samples | Caller                                                                    | Location    |
| -----: | ------: | ------------------------------------------------------------------------- | ----------- |
| 100.0% |     568 | `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` | `<unknown>` |

##### `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     426 | `main(String[])` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000007001009400`)

|      % | Samples | Caller                                           | Location                           |
| -----: | ------: | ------------------------------------------------ | ---------------------------------- |
| 100.0% |     351 | `invokeExact_MT(Object, Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `invoke(Object, Object[])` (`java.lang.reflect.Method`)

|      % | Samples | Caller                                                                            | Location                                                                |
| -----: | ------: | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 100.0% |     351 | `run(String[])`                                                                   | `org.jetbrains.kotlin.preloading.Preloader`                             |
|   0.3% |       1 | `parsePreprocessedCommandLineArguments(List, CommonToolArguments, Lazy, boolean)` | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt` |

##### `invoke(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Caller                     | Location                   |
| -----: | ------: | -------------------------- | -------------------------- |
| 100.0% |     351 | `invoke(Object, Object[])` | `java.lang.reflect.Method` |

##### `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`)

|      % | Samples | Caller                         | Location                                          |
| -----: | ------: | ------------------------------ | ------------------------------------------------- |
| 100.0% |     351 | `invokeImpl(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Caller                     | Location                                          |
| -----: | ------: | -------------------------- | ------------------------------------------------- |
| 100.0% |     351 | `invoke(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000007001008000`)

|      % | Samples | Caller                           | Location                                            |
| -----: | ------: | -------------------------------- | --------------------------------------------------- |
| 100.0% |     351 | `invoke(Object, Object, Object)` | `java.lang.invoke.LambdaForm$MH.0x0000007001009400` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller                         | Location                                             |
| -----: | ------: | ------------------------------ | ---------------------------------------------------- |
| 100.0% |     351 | `invokeStatic(Object, Object)` | `java.lang.invoke.LambdaForm$DMH.0x0000007001008000` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

|      % | Samples | Caller           | Location                                     |
| -----: | ------: | ---------------- | -------------------------------------------- |
| 100.0% |     351 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doMain(CLICompiler, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller           | Location                                               |
| -----: | ------: | ---------------- | ------------------------------------------------------ |
| 100.0% |     350 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller                          | Location                                                |
| -----: | ------: | ------------------------------- | ------------------------------------------------------- |
| 100.0% |     350 | `doMain(CLICompiler, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller                                                                                             | Location                                                |
| -----: | ------: | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     349 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec(PrintStream, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller                                                 | Location                                                |
| -----: | ------: | ------------------------------------------------------ | ------------------------------------------------------- |
| 100.0% |     349 | `doMainNoExit(CLICompiler, String[], MessageRenderer)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec(PrintStream, Services, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller                                         | Location                                      |
| -----: | ------: | ---------------------------------------------- | --------------------------------------------- |
| 100.0% |     349 | `exec(PrintStream, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller                                                   | Location                                      |
| -----: | ------: | -------------------------------------------------------- | --------------------------------------------- |
| 100.0% |     342 | `exec(PrintStream, Services, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller                                                          | Location                                      |
| -----: | ------: | --------------------------------------------------------------- | --------------------------------------------- |
| 100.0% |     334 | `execImpl(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller                                                                 | Location                                     |
| -----: | ------: | ---------------------------------------------------------------------- | -------------------------------------------- |
| 100.0% |     334 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller                                                      | Location                                      |
| -----: | ------: | ----------------------------------------------------------- | --------------------------------------------- |
| 100.0% |     334 | `exec(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execute(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                                                                | Location                                     |
| -----: | ------: | --------------------------------------------------------------------- | -------------------------------------------- |
| 100.0% |     333 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                                                         | Location                                                |
| -----: | ------: | -------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     333 | `execute(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                                                                                                                                        | Location                                                |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     333 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `runPhasedPipeline(ArgumentsPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                                                                                              | Location                                                |
| -----: | ------: | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     332 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Samples | Caller                                                               | Location                                             |
| -----: | ------: | -------------------------------------------------------------------- | ---------------------------------------------------- |
| 100.0% |     330 | `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Samples | Caller                                                                | Location                                                          |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |     330 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`            | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`       |
|   5.8% |      19 | `invoke(PhaseConfig, PhaserState, LoweringContext, IrModuleFragment)` | `org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase` |
|   1.2% |       4 | `runPhase(NamedCompilerPhase, Object, boolean)`                       | `org.jetbrains.kotlin.backend.common.phaser.PhaseEngine`          |

##### `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Samples | Caller                                         | Location                                                |
| -----: | ------: | ---------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     330 | `runPhasedPipeline(ArgumentsPipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `Compile::Code_Gen()` (`<unknown>`)

|      % | Samples | Caller                                                             | Location    |
| -----: | ------: | ------------------------------------------------------------------ | ----------- |
| 100.0% |     291 | `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` | `<unknown>` |

##### `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` (`<unknown>`)

|      % | Samples | Caller                                                   | Location    |
| -----: | ------: | -------------------------------------------------------- | ----------- |
| 100.0% |     235 | `CompileBroker::invoke_compiler_on_method(CompileTask*)` | `<unknown>` |

##### `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` (`<unknown>`)

|      % | Samples | Caller                                                                  | Location    |
| -----: | ------: | ----------------------------------------------------------------------- | ----------- |
| 100.0% |     234 | `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` | `<unknown>` |

##### `Compilation::compile_method()` (`<unknown>`)

|      % | Samples | Caller                                                                                                  | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |     234 | `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` | `<unknown>` |

##### `Compilation::compile_java_method()` (`<unknown>`)

|      % | Samples | Caller                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |     214 | `Compilation::compile_method()` | `<unknown>` |

##### `Compile::Optimize()` (`<unknown>`)

|      % | Samples | Caller                                                             | Location    |
| -----: | ------: | ------------------------------------------------------------------ | ----------- |
| 100.0% |     196 | `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` | `<unknown>` |

##### `PhaseChaitin::Register_Allocate()` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |     162 | `Compile::Code_Gen()` | `<unknown>` |

##### `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` (`<unknown>`)

|     % | Samples | Caller                                                 | Location    |
| ----: | ------: | ------------------------------------------------------ | ----------- |
| 52.6% |      50 | `Compile::optimize_loops(PhaseIterGVN&, LoopOptsMode)` | `<unknown>` |
| 47.4% |      45 | `Compile::Optimize()`                                  | `<unknown>` |

##### `Compilation::emit_lir()` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      89 | `Compilation::compile_java_method()` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)` (`<unknown>`)

|      % | Samples | Caller                                                  | Location    |
| -----: | ------: | ------------------------------------------------------- | ----------- |
| 100.0% |      87 | `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize()` (`<unknown>`)

|      % | Samples | Caller                                                        | Location    |
| -----: | ------: | ------------------------------------------------------------- | ----------- |
| 100.0% |      87 | `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)` | `<unknown>` |

##### `Compilation::build_hir()` (`<unknown>`)

|      % | Samples | Caller                               | Location    |
| -----: | ------: | ------------------------------------ | ----------- |
| 100.0% |      77 | `Compilation::compile_java_method()` | `<unknown>` |

##### `LinearScan::do_linear_scan()` (`<unknown>`)

|      % | Samples | Caller                    | Location    |
| -----: | ------: | ------------------------- | ----------- |
| 100.0% |      76 | `Compilation::emit_lir()` | `<unknown>` |

##### `Parse::Parse(JVMState*, ciMethod*, float)` (`<unknown>`)

|      % | Samples | Caller                                | Location    |
| -----: | ------: | ------------------------------------- | ----------- |
| 100.0% |      69 | `ParseGenerator::generate(JVMState*)` | `<unknown>` |

##### `ParseGenerator::generate(JVMState*)` (`<unknown>`)

|     % | Samples | Caller                                                             | Location    |
| ----: | ------: | ------------------------------------------------------------------ | ----------- |
| 98.6% |      68 | `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` | `<unknown>` |
| 55.1% |      38 | `PredictedCallGenerator::generate(JVMState*)`                      | `<unknown>` |
| 52.2% |      36 | `Parse::do_call()`                                                 | `<unknown>` |
|  1.4% |       1 | `CallGenerator::do_late_inline_helper()`                           | `<unknown>` |

##### `loadClass(String, boolean)` (`java.lang.ClassLoader`)

|     % | Samples | Caller                       | Location                                                 |
| ----: | ------: | ---------------------------- | -------------------------------------------------------- |
| 98.6% |      68 | `loadClass(String, boolean)` | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
|  1.4% |       1 | `loadClass(String)`          | `java.lang.ClassLoader`                                  |

##### `read(byte[], int, int)` (`java.util.zip.ZipInputStream`)

|     % | Samples | Caller         | Location                       |
| ----: | ------: | -------------- | ------------------------------ |
| 98.6% |      68 | `read(byte[])` | `java.io.FilterInputStream`    |
|  1.4% |       1 | `closeEntry()` | `java.util.zip.ZipInputStream` |

##### `Parse::do_all_blocks()` (`<unknown>`)

|      % | Samples | Caller                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |      68 | `Parse::Parse(JVMState*, ciMethod*, float)` | `<unknown>` |

##### `read(byte[])` (`java.io.FilterInputStream`)

|      % | Samples | Caller                                                  | Location                                               |
| -----: | ------: | ------------------------------------------------------- | ------------------------------------------------------ |
| 100.0% |      68 | `loadAllClassesFromJars(Collection, int, ClassHandler)` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `Parse::do_one_block()` (`<unknown>`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |      67 | `Parse::do_all_blocks()` | `<unknown>` |

##### `inflate(byte[], int, int)` (`java.util.zip.Inflater`)

|     % | Samples | Caller                   | Location                            |
| ----: | ------: | ------------------------ | ----------------------------------- |
| 98.4% |      63 | `read(byte[], int, int)` | `java.util.zip.InflaterInputStream` |
|  1.6% |       1 | `inflate(byte[])`        | `java.util.zip.Inflater`            |

##### `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`)

|      % | Samples | Caller                   | Location                       |
| -----: | ------: | ------------------------ | ------------------------------ |
| 100.0% |      64 | `read(byte[], int, int)` | `java.util.zip.ZipInputStream` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

|      % | Samples | Caller                                                        | Location                 |
| -----: | ------: | ------------------------------------------------------------- | ------------------------ |
| 100.0% |      63 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` | `java.util.zip.Inflater` |

##### `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`)

|      % | Samples | Caller                      | Location                 |
| -----: | ------: | --------------------------- | ------------------------ |
| 100.0% |      63 | `inflate(byte[], int, int)` | `java.util.zip.Inflater` |

##### `KlassFactory::create_from_stream(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const&, JavaThread*)` (`<unknown>`)

|     % | Samples | Caller                                                                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 88.7% |      55 | `SystemDictionary::resolve_class_from_stream(ClassFileStream*, Symbol*, Handle, ClassLoadInfo const&, JavaThread*)`        | `<unknown>` |
|  8.1% |       5 | `ClassLoader::load_class(Symbol*, bool, JavaThread*)`                                                                      | `<unknown>` |
|  3.2% |       2 | `SystemDictionary::resolve_hidden_class_from_stream(ClassFileStream*, Symbol*, Handle, ClassLoadInfo const&, JavaThread*)` | `<unknown>` |

##### `defineClass(String, byte[], int, int, ProtectionDomain)` (`java.lang.ClassLoader`)

|     % | Samples | Caller                                              | Location                          |
| ----: | ------: | --------------------------------------------------- | --------------------------------- |
| 98.4% |      61 | `defineClass(String, byte[], int, int)`             | `java.lang.ClassLoader`           |
|  1.6% |       1 | `defineClass(String, byte[], int, int, CodeSource)` | `java.security.SecureClassLoader` |

##### `Parse::do_call()` (`<unknown>`)

|      % | Samples | Caller                  | Location    |
| -----: | ------: | ----------------------- | ----------- |
| 100.0% |      61 | `Parse::do_one_block()` | `<unknown>` |

##### `defineClass(String, byte[], int, int)` (`java.lang.ClassLoader`)

|      % | Samples | Caller              | Location                                                 |
| -----: | ------: | ------------------- | -------------------------------------------------------- |
| 100.0% |      61 | `findClass(String)` | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` (`java.lang.ClassLoader`)

|      % | Samples | Caller                                                    | Location                |
| -----: | ------: | --------------------------------------------------------- | ----------------------- |
| 100.0% |      59 | `defineClass(String, byte[], int, int, ProtectionDomain)` | `java.lang.ClassLoader` |

##### `ClassFileParser::ClassFileParser(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const*, ClassFileParser::Publicity, JavaThread*)` (`<unknown>`)

|      % | Samples | Caller                                                                                                             | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------ | ----------- |
| 100.0% |      58 | `KlassFactory::create_from_stream(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const&, JavaThread*)` | `<unknown>` |

##### `WorkerThread::run()` (`<unknown>`)

|      % | Samples | Caller               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |      58 | `Thread::call_run()` | `<unknown>` |

##### `GraphBuilder::GraphBuilder(Compilation*, IRScope*)` (`<unknown>`)

|      % | Samples | Caller                                                                | Location    |
| -----: | ------: | --------------------------------------------------------------------- | ----------- |
| 100.0% |      57 | `IRScope::IRScope(Compilation*, IRScope*, int, ciMethod*, int, bool)` | `<unknown>` |

##### `IR::IR(Compilation*, ciMethod*, int)` (`<unknown>`)

|      % | Samples | Caller                     | Location    |
| -----: | ------: | -------------------------- | ----------- |
| 100.0% |      57 | `Compilation::build_hir()` | `<unknown>` |

##### `IRScope::IRScope(Compilation*, IRScope*, int, ciMethod*, int, bool)` (`<unknown>`)

|      % | Samples | Caller                                             | Location    |
| -----: | ------: | -------------------------------------------------- | ----------- |
| 100.0% |      57 | `IR::IR(Compilation*, ciMethod*, int)`             | `<unknown>` |
|   1.8% |       1 | `GraphBuilder::push_scope(ciMethod*, BlockBegin*)` | `<unknown>` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|     % | Samples | Caller                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 98.2% |      56 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>` |
|  1.8% |       1 | `Java_java_lang_ClassLoader_defineClass2` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|      % | Samples | Caller                                                                          | Location                |
| -----: | ------: | ------------------------------------------------------------------------------- | ----------------------- |
| 100.0% |      57 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` | `java.lang.ClassLoader` |

##### `SystemDictionary::resolve_class_from_stream(ClassFileStream*, Symbol*, Handle, ClassLoadInfo const&, JavaThread*)` (`<unknown>`)

|      % | Samples | Caller                                                                                                          | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      57 | `jvm_define_class_common(char const*, _jobject*, signed char const*, int, _jobject*, char const*, JavaThread*)` | `<unknown>` |

##### `PhaseIterGVN::optimize()` (`<unknown>`)

|     % | Samples | Caller                                                    | Location    |
| ----: | ------: | --------------------------------------------------------- | ----------- |
| 53.6% |      30 | `Compile::Optimize()`                                     | `<unknown>` |
| 23.2% |      13 | `PhaseMacroExpand::expand_macro_nodes()`                  | `<unknown>` |
| 14.3% |       8 | `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)`   | `<unknown>` |
|  5.4% |       3 | `Compile::remove_speculative_types(PhaseIterGVN&)`        | `<unknown>` |
|  3.6% |       2 | `Compile::process_for_post_loop_opts_igvn(PhaseIterGVN&)` | `<unknown>` |

##### `Matcher::match()` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      53 | `Compile::Code_Gen()` | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks(bool)` (`<unknown>`)

|      % | Samples | Caller                                                                                | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      52 | `GraphBuilder::GraphBuilder(Compilation*, IRScope*)`                                  | `<unknown>` |
|  59.6% |      31 | `GraphBuilder::try_inline_full(ciMethod*, bool, bool, Bytecodes::Code, Instruction*)` | `<unknown>` |

##### `resumeWith(Object)` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|     % | Samples | Caller                                                             | Location                                                              |
| ----: | ------: | ------------------------------------------------------------------ | --------------------------------------------------------------------- |
| 91.5% |      43 | `resumeTask(TowerResolveManager$SuspendedResolverTask)`            | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`    |
| 48.9% |      23 | `processCandidate(Candidate, ResolutionContext, boolean, boolean)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |
|  2.1% |       1 | `resumeCancellableWith(Continuation, Object, Function1)`           | `kotlinx.coroutines.internal.DispatchedContinuationKt`                |
|  2.1% |       1 | `run()`                                                            | `kotlinx.coroutines.DispatchedTask`                                   |

##### `G1EvacuateRegionsBaseTask::work(unsigned int)` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      19 | `WorkerThread::run()` | `<unknown>` |

##### `getValue()` (`kotlin.SafePublicationLazyImpl`)

|     % | Samples | Caller                     | Location                                                               |
| ----: | ------: | -------------------------- | ---------------------------------------------------------------------- |
| 50.0% |       8 | `getJavaField()`           | `kotlin.reflect.jvm.internal.DescriptorKProperty`                      |
| 25.0% |       4 | `getCallablesIndex()`      | `org.jetbrains.kotlin.fir.scopes.impl.FirClassDeclaredMemberScopeImpl` |
| 18.8% |       3 | `getDeclarations()`        | `org.jetbrains.kotlin.fir.java.FirLazyJavaDeclarationList`             |
| 12.5% |       2 | `getCallableNamesCached()` | `org.jetbrains.kotlin.fir.scopes.impl.AbstractFirUseSiteMemberScope`   |
| 12.5% |       2 | `getImplicitScope()`       | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitReceiverValue`         |

##### `getValue()` (`kotlin.UnsafeLazyImpl`)

|     % | Samples | Caller                                                       | Location                                                                                                                        |
| ----: | ------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| 68.8% |      11 | `resolveVariableAccessAndSelectCandidateImpl$lambda$1(Lazy)` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver`                                                                        |
| 12.5% |       2 | `getClassifierResolverResult()`                              | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.PlainJavaClassifierType`                                              |
|  6.3% |       1 | `approximateParametrizedType$lambda$1(Lazy)`                 | `org.jetbrains.kotlin.types.AbstractTypeApproximator`                                                                           |
|  6.3% |       1 | `doApproximateCapturedType$lambda$4(Lazy)`                   | `org.jetbrains.kotlin.types.AbstractTypeApproximator`                                                                           |
|  6.3% |       1 | `getSamResolver()`                                           | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformer$BodyResolveTransformerComponents` |

##### `G1CMConcurrentMarkingTask::work(unsigned int)` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      16 | `WorkerThread::run()` | `<unknown>` |

##### `G1CMTask::do_marking_step(double, bool, bool)` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      16 | `G1CMConcurrentMarkingTask::work(unsigned int)` | `<unknown>` |

##### `HeapRegionManager::par_iterate(HeapRegionClosure*, HeapRegionClaimer*, unsigned int) const` (`<unknown>`)

|     % | Samples | Caller                                            | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 87.5% |      14 | `G1RebuildRSAndScrubTask::work(unsigned int)`     | `<unknown>` |
| 12.5% |       2 | `G1BuildCandidateRegionsTask::work(unsigned int)` | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)` (`<unknown>`)

|     % | Samples | Caller                                                              | Location    |
| ----: | ------: | ------------------------------------------------------------------- | ----------- |
| 80.0% |      12 | `G1ScanHRForRegionClosure::scan_memregion(unsigned int, MemRegion)` | `<unknown>` |
| 20.0% |       3 | `G1ParEvacuateFollowersClosure::do_void()`                          | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)` (`<unknown>`)

|      % | Samples | Caller                                                                                       | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      14 | `HeapRegionManager::par_iterate(HeapRegionClosure*, HeapRegionClaimer*, unsigned int) const` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work(unsigned int)` (`<unknown>`)

|      % | Samples | Caller                | Location    |
| -----: | ------: | --------------------- | ----------- |
| 100.0% |      14 | `WorkerThread::run()` | `<unknown>` |

##### `getValue()` (`kotlin.SynchronizedLazyImpl`)

|     % | Samples | Caller                           | Location                                                                 |
| ----: | ------: | -------------------------------- | ------------------------------------------------------------------------ |
| 23.1% |       3 | `getInstance()`                  | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$Companion`                |
| 15.4% |       2 | `getMyCallableNames()`           | `org.jetbrains.kotlin.fir.scopes.jvm.JvmMappedScope`                     |
| 15.4% |       2 | `getMyChildren()`                | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile`                |
|  7.7% |       1 | `getDefaultPerformanceManager()` | `org.jetbrains.kotlin.cli.common.CLICompiler`                            |
|  7.7% |       1 | `getMAP()`                       | `org.jetbrains.kotlin.fir.analysis.diagnostics.FirErrorsDefaultMessages` |

##### `G1EvacuateRegionsTask::scan_roots(G1ParScanThreadState*, unsigned int)` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      13 | `G1EvacuateRegionsBaseTask::work(unsigned int)` | `<unknown>` |

##### `G1CMBitMap::iterate(G1CMBitMapClosure*, MemRegion)` (`<unknown>`)

|      % | Samples | Caller                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      12 | `G1CMTask::do_marking_step(double, bool, bool)` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)` (`<unknown>`)

|     % | Samples | Caller                                                                                                                         | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| 58.3% |       7 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)` | `<unknown>` |
| 41.7% |       5 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)`                | `<unknown>` |

##### `G1RemSet::scan_heap_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases, bool)` (`<unknown>`)

|      % | Samples | Caller                                                                   | Location    |
| -----: | ------: | ------------------------------------------------------------------------ | ----------- |
| 100.0% |      12 | `G1EvacuateRegionsTask::scan_roots(G1ParScanThreadState*, unsigned int)` | `<unknown>` |

##### `G1ScanHRForRegionClosure::do_heap_region(HeapRegion*)` (`<unknown>`)

|      % | Samples | Caller                                                                                                                           | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      12 | `G1RemSet::scan_heap_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases, bool)` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)` (`<unknown>`)

|      % | Samples | Caller                                                  | Location    |
| -----: | ------: | ------------------------------------------------------- | ----------- |
| 100.0% |      12 | `G1ScanHRForRegionClosure::do_heap_region(HeapRegion*)` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_memregion(unsigned int, MemRegion)` (`<unknown>`)

|      % | Samples | Caller                                                                                                                                                                                                                                                              | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      12 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>(G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)&&)` | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` (`<unknown>`)

|     % | Samples | Caller                                               | Location    |
| ----: | ------: | ---------------------------------------------------- | ----------- |
| 41.7% |       5 | `G1CMBitMap::iterate(G1CMBitMapClosure*, MemRegion)` | `<unknown>` |
| 41.7% |       5 | `G1CMTask::drain_local_queue(bool)`                  | `<unknown>` |
| 16.7% |       2 | `G1CMTask::do_marking_step(double, bool, bool)`      | `<unknown>` |

##### `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>(G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)&&)` (`<unknown>`)

|      % | Samples | Caller                                                   | Location    |
| -----: | ------: | -------------------------------------------------------- | ----------- |
| 100.0% |      12 | `G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` (`<unknown>`)

|     % | Samples | Caller                                                                                                          | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| 90.9% |      10 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)`           | `<unknown>` |
|  9.1% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)` (`<unknown>`)

|     % | Samples | Caller                                                                         | Location    |
| ----: | ------: | ------------------------------------------------------------------------------ | ----------- |
| 90.0% |       9 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)`                  | `<unknown>` |
| 10.0% |       1 | `void G1ParCopyClosure<(G1Barrier)0, false>::do_oop_work<oopDesc*>(oopDesc**)` | `<unknown>` |

##### `checkNotNullParameter(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Caller                                                                | Location                                                              |
| ----: | ------: | --------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 11.1% |       1 | `<init>(int, int, Object[], MutabilityOwnership)`                     | `kotlinx.collections.immutable.implementations.immutableMap.TrieNode` |
| 11.1% |       1 | `areEqual(IrClassifierSymbol, IrClassifierSymbol)`                    | `org.jetbrains.kotlin.ir.symbols.FqNameEqualityChecker`               |
| 11.1% |       1 | `getAnnotationByClassId(FirAnnotationContainer, ClassId, FirSession)` | `org.jetbrains.kotlin.fir.declarations.FirAnnotationUtilsKt`          |
| 11.1% |       1 | `getFirProvider(FirSession)`                                          | `org.jetbrains.kotlin.fir.resolve.providers.FirProviderKt`            |
| 11.1% |       1 | `getValue(AbstractArrayMapOwner, KProperty)`                          | `org.jetbrains.kotlin.util.NullableArrayMapAccessor`                  |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)` (`<unknown>`)

|      % | Samples | Caller                                                                                                          | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |       8 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)` | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` (`<unknown>`)

|     % | Samples | Caller                                                           | Location    |
| ----: | ------: | ---------------------------------------------------------------- | ----------- |
| 87.5% |       7 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` | `<unknown>` |
| 12.5% |       1 | `G1CMTask::drain_local_queue(bool)`                              | `<unknown>` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|     % | Samples | Caller                                                                                                                        | Location                                                                                       |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 16.7% |       1 | `<init>(FirSession, PendingDiagnosticReporter)`                                                                               | `org.jetbrains.kotlin.fir.analysis.collectors.components.AbstractDiagnosticCollectorComponent` |
| 16.7% |       1 | `findFirstVariableForFixation(ConstraintSystemCompletionContext, List, List, ConstraintSystemCompletionMode, ConeKotlinType)` | `org.jetbrains.kotlin.fir.resolve.inference.ConstraintSystemCompleter`                         |
| 16.7% |       1 | `getAsFirStatement(LighterASTNode, String)`                                                                                   | `org.jetbrains.kotlin.fir.lightTree.converter.LightTreeRawFirExpressionBuilder`                |
| 16.7% |       1 | `isValidIdentifier(String)`                                                                                                   | `org.jetbrains.kotlin.name.Name`                                                               |
| 16.7% |       1 | `joinFlow(Collection, Collection, boolean)`                                                                                   | `org.jetbrains.kotlin.fir.resolve.dfa.LogicSystem`                                             |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|     % | Samples | Caller                                                                                                                                                                                                                                                               | Location                                                                                                           |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 25.0% |       1 | `<init>(FirSession, ScopeSession, ConeSubstitutor, ReturnTypeCalculator, ConeTypeApproximator, FirDataFlowAnalyzer, IntegerLiteralAndOperatorApproximationTransformer, FirSamResolver, BodyResolveContext, FirCallCompletionResultsWriterTransformer$Mode, boolean)` | `org.jetbrains.kotlin.fir.resolve.transformers.FirCallCompletionResultsWriterTransformer`                          |
| 25.0% |       1 | `addPossibleNewConstraint(TypeVariableMarker, Constraint)`                                                                                                                                                                                                           | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
| 25.0% |       1 | `closeTransaction()`                                                                                                                                                                                                                                                 | `org.jetbrains.kotlin.resolve.calls.inference.model.NewConstraintSystemImpl$TransactionState`                      |
| 25.0% |       1 | `preprocessNodeBeforeInline(MethodNode, Map)`                                                                                                                                                                                                                        | `org.jetbrains.kotlin.codegen.inline.MethodInliner`                                                                |

##### `itable stub` (`<unknown>`)

|     % | Samples | Caller                                                                                      | Location                                                         |
| ----: | ------: | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 33.3% |       1 | `hasNotNullSupertype(TypeCheckerState, RigidTypeMarker, TypeCheckerState$SupertypesPolicy)` | `org.jetbrains.kotlin.types.AbstractNullabilityChecker`          |
| 33.3% |       1 | `lowerBoundIfFlexible(TypeSystemContext, KotlinTypeMarker)`                                 | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt` |
| 33.3% |       1 | `unwrapStubTypeVariableConstructor(TypeSystemContext, TypeConstructorMarker)`               | `org.jetbrains.kotlin.types.model.TypeSystemContextContextualKt` |

##### `I2C/C2I adapters(0xbbbb)` (`<unknown>`)

|      % | Samples | Caller                                                                                  | Location                                  |
| -----: | ------: | --------------------------------------------------------------------------------------- | ----------------------------------------- |
| 100.0% |       1 | `setContainingClassForStaticMemberAttr(FirCallableDeclaration, ConeClassLikeLookupTag)` | `org.jetbrains.kotlin.fir.ClassMembersKt` |

##### `I2C/C2I adapters(0xbbbbb)` (`<unknown>`)

|      % | Samples | Caller                                                                                                             | Location                                                                     |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| 100.0% |       1 | `addInitialEqualityConstraint(ConstraintInjector$Context, KotlinTypeMarker, KotlinTypeMarker, ConstraintPosition)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector` |

##### `zero_blocks` (`<unknown>`)

|      % | Samples | Caller        | Location                        |
| -----: | ------: | ------------- | ------------------------------- |
| 100.0% |       1 | `<init>(int)` | `java.io.ByteArrayOutputStream` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`<unknown>`)

|     % | Samples | Callee                         | Location    |
| ----: | ------: | ------------------------------ | ----------- |
| 99.9% |     899 | `thread_native_entry(Thread*)` | `<unknown>` |
|  0.1% |       1 | `ThreadJavaMain`               | `<unknown>` |

##### `thread_start` (`<unknown>`)

|      % | Samples | Callee           | Location    |
| -----: | ------: | ---------------- | ----------- |
| 100.0% |     900 | `_pthread_start` | `<unknown>` |

##### `Thread::call_run()` (`<unknown>`)

|     % | Samples | Callee                            | Location    |
| ----: | ------: | --------------------------------- | ----------- |
| 92.9% |     835 | `JavaThread::thread_main_inner()` | `<unknown>` |
|  6.5% |      58 | `WorkerThread::run()`             | `<unknown>` |
|  0.4% |       4 | `VMThread::run()`                 | `<unknown>` |
|  0.1% |       1 | `ConcurrentGCThread::run()`       | `<unknown>` |
|  0.1% |       1 | `WatcherThread::run()`            | `<unknown>` |

##### `thread_native_entry(Thread*)` (`<unknown>`)

|      % | Samples | Callee               | Location    |
| -----: | ------: | -------------------- | ----------- |
| 100.0% |     899 | `Thread::call_run()` | `<unknown>` |

##### `JavaThread::thread_main_inner()` (`<unknown>`)

|     % | Samples | Callee                                                          | Location    |
| ----: | ------: | --------------------------------------------------------------- | ----------- |
| 99.8% |     833 | `CompileBroker::compiler_thread_loop()`                         | `<unknown>` |
|  0.2% |       2 | `ServiceThread::service_thread_entry(JavaThread*, JavaThread*)` | `<unknown>` |

##### `CompileBroker::compiler_thread_loop()` (`<unknown>`)

|     % | Samples | Callee                                                   | Location    |
| ----: | ------: | -------------------------------------------------------- | ----------- |
| 97.6% |     813 | `CompileBroker::invoke_compiler_on_method(CompileTask*)` | `<unknown>` |
|  2.2% |      18 | `CompileQueue::get(CompilerThread*)`                     | `<unknown>` |
|  0.1% |       1 | `HandleMark::~HandleMark()`                              | `<unknown>` |
|  0.1% |       1 | `ciEnv::ciEnv(CompileTask*)`                             | `<unknown>` |

##### `CompileBroker::invoke_compiler_on_method(CompileTask*)` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                                            | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 69.9% |     568 | `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)`                                                                                         | `<unknown>` |
| 28.9% |     235 | `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)`                                                                                           | `<unknown>` |
|  0.5% |       4 | `CompilationLog::log_compile(JavaThread*, CompileTask*)`                                                                                                          | `<unknown>` |
|  0.5% |       4 | `ciEnv::get_method_from_handle(Method*)`                                                                                                                          | `<unknown>` |
|  0.1% |       1 | `AccessInternal::PostRuntimeDispatch<G1BarrierSet::AccessBarrier<548964ull, G1BarrierSet>, (AccessInternal::BarrierType)2, 548964ull>::oop_access_barrier(void*)` | `<unknown>` |

##### `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` (`<unknown>`)

|      % | Samples | Callee                                                             | Location    |
| -----: | ------: | ------------------------------------------------------------------ | ----------- |
| 100.0% |     568 | `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` | `<unknown>` |

##### `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` (`<unknown>`)

|     % | Samples | Callee                                                                                     | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------ | ----------- |
| 51.2% |     291 | `Compile::Code_Gen()`                                                                      | `<unknown>` |
| 34.5% |     196 | `Compile::Optimize()`                                                                      | `<unknown>` |
| 12.0% |      68 | `ParseGenerator::generate(JVMState*)`                                                      | `<unknown>` |
|  1.2% |       7 | `PhaseRemoveUseless::PhaseRemoveUseless(PhaseGVN*, Unique_Node_List&, Phase::PhaseNumber)` | `<unknown>` |
|  0.4% |       2 | `TypeFunc::make(ciMethod*)`                                                                | `<unknown>` |

##### `main(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Samples | Callee          | Location                                    |
| -----: | ------: | --------------- | ------------------------------------------- |
| 100.0% |     426 | `run(String[])` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

|     % | Samples | Callee                                                                       | Location                                               |
| ----: | ------: | ---------------------------------------------------------------------------- | ------------------------------------------------------ |
| 82.4% |     351 | `invoke(Object, Object[])`                                                   | `java.lang.reflect.Method`                             |
| 17.4% |      74 | `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |
|  0.2% |       1 | `joining(CharSequence)`                                                      | `java.util.stream.Collectors`                          |

##### `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000007001009400`)

|      % | Samples | Callee                         | Location                                             |
| -----: | ------: | ------------------------------ | ---------------------------------------------------- |
| 100.0% |     351 | `invokeStatic(Object, Object)` | `java.lang.invoke.LambdaForm$DMH.0x0000007001008000` |

##### `invoke(Object, Object[])` (`java.lang.reflect.Method`)

|      % | Samples | Callee                     | Location                                          |
| -----: | ------: | -------------------------- | ------------------------------------------------- |
| 100.0% |     351 | `invoke(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |
|   0.3% |       1 | `acquireMethodAccessor()`  | `java.lang.reflect.Method`                        |

##### `invoke(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Callee                         | Location                                          |
| -----: | ------: | ------------------------------ | ------------------------------------------------- |
| 100.0% |     351 | `invokeImpl(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`)

|      % | Samples | Callee                           | Location                                            |
| -----: | ------: | -------------------------------- | --------------------------------------------------- |
| 100.0% |     351 | `invoke(Object, Object, Object)` | `java.lang.invoke.LambdaForm$MH.0x0000007001009400` |

##### `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Callee                                           | Location                           |
| -----: | ------: | ------------------------------------------------ | ---------------------------------- |
| 100.0% |     351 | `invokeExact_MT(Object, Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000007001008000`)

|      % | Samples | Callee           | Location                                     |
| -----: | ------: | ---------------- | -------------------------------------------- |
| 100.0% |     351 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Callee           | Location                                               |
| -----: | ------: | ---------------- | ------------------------------------------------------ |
| 100.0% |     351 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

|     % | Samples | Callee                          | Location                                                |
| ----: | ------: | ------------------------------- | ------------------------------------------------------- |
| 99.7% |     350 | `doMain(CLICompiler, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
|  0.3% |       1 | `<init>()`                      | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |

##### `doMain(CLICompiler, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Callee                                                                                             | Location                                                |
| -----: | ------: | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     350 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|     % | Samples | Callee                                                 | Location                                                |
| ----: | ------: | ------------------------------------------------------ | ------------------------------------------------------- |
| 99.7% |     349 | `doMainNoExit(CLICompiler, String[], MessageRenderer)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
|  0.3% |       1 | `defaultMessageRenderer()`                             | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Callee                                         | Location                                      |
| -----: | ------: | ---------------------------------------------- | --------------------------------------------- |
| 100.0% |     349 | `exec(PrintStream, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(PrintStream, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Callee                                                   | Location                                      |
| -----: | ------: | -------------------------------------------------------- | --------------------------------------------- |
| 100.0% |     349 | `exec(PrintStream, Services, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(PrintStream, Services, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|     % | Samples | Callee                                                                               | Location                                                                |
| ----: | ------: | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| 98.0% |     342 | `exec(MessageCollector, Services, CommonCompilerArguments)`                          | `org.jetbrains.kotlin.cli.common.CLICompiler`                           |
|  1.7% |       6 | `parseCommandLineArguments$default(List, CommonToolArguments, boolean, int, Object)` | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt` |
|  0.3% |       1 | `createArguments(): CommonCompilerArguments`                                         | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                            |

##### `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|     % | Samples | Callee                                                          | Location                                      |
| ----: | ------: | --------------------------------------------------------------- | --------------------------------------------- |
| 97.7% |     334 | `execImpl(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |
|  2.3% |       8 | `<clinit>()`                                                    | `org.jetbrains.kotlin.cli.common.ArgumentsKt` |

##### `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Callee                                                                | Location                                     |
| -----: | ------: | --------------------------------------------------------------------- | -------------------------------------------- |
| 100.0% |     334 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|     % | Samples | Callee                                                         | Location                                                |
| ----: | ------: | -------------------------------------------------------------- | ------------------------------------------------------- |
| 99.7% |     333 | `execute(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
|  0.3% |       1 | `getDefaultPerformanceManager()`                               | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Callee                                                                 | Location                                     |
| -----: | ------: | ---------------------------------------------------------------------- | -------------------------------------------- |
| 100.0% |     334 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `execute(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee                                                                                                                                        | Location                                                |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     333 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee                                                                                              | Location                                                |
| -----: | ------: | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     333 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|     % | Samples | Callee                                         | Location                                                            |
| ----: | ------: | ---------------------------------------------- | ------------------------------------------------------------------- |
| 99.7% |     332 | `runPhasedPipeline(ArgumentsPipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`             |
|  0.3% |       1 | `<init>(MessageCollector, boolean, boolean)`   | `org.jetbrains.kotlin.cli.common.messages.GroupingMessageCollector` |

##### `runPhasedPipeline(ArgumentsPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|     % | Samples | Callee                                                                          | Location                                                                    |
| ----: | ------: | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 99.4% |     330 | `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)`            | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`                        |
|  0.6% |       2 | `reportToMessageCollector(BaseDiagnosticsCollector, MessageCollector, boolean)` | `org.jetbrains.kotlin.cli.common.fir.FirDiagnosticsCompilerResultsReporter` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Samples | Callee                                                     | Location                                                |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     330 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Samples | Callee                              | Location                                                         |
| -----: | ------: | ----------------------------------- | ---------------------------------------------------------------- |
| 100.0% |     330 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
|   5.8% |      19 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase`   |
|   1.2% |       4 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.ModuleLoweringPhase` |

##### `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Samples | Callee                                                     | Location                                                    |
| -----: | ------: | ---------------------------------------------------------- | ----------------------------------------------------------- |
| 100.0% |     330 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |

##### `Compile::Code_Gen()` (`<unknown>`)

|     % | Samples | Callee                                                                               | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------ | ----------- |
| 55.7% |     162 | `PhaseChaitin::Register_Allocate()`                                                  | `<unknown>` |
| 18.2% |      53 | `Matcher::match()`                                                                   | `<unknown>` |
| 12.7% |      37 | `PhaseCFG::do_global_code_motion()`                                                  | `<unknown>` |
| 11.0% |      32 | `PhaseOutput::Output()`                                                              | `<unknown>` |
|  1.4% |       4 | `PhaseOutput::install_code(ciMethod*, int, AbstractCompiler*, bool, bool, RTMState)` | `<unknown>` |

##### `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` (`<unknown>`)

|     % | Samples | Callee                                                                                                  | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------- | ----------- |
| 99.6% |     234 | `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` | `<unknown>` |
|  0.4% |       1 | `Chunk::next_chop()`                                                                                    | `<unknown>` |

##### `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` (`<unknown>`)

|      % | Samples | Callee                          | Location    |
| -----: | ------: | ------------------------------- | ----------- |
| 100.0% |     234 | `Compilation::compile_method()` | `<unknown>` |

##### `Compilation::compile_method()` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                                                                         | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 91.5% |     214 | `Compilation::compile_java_method()`                                                                                                                                                           | `<unknown>` |
|  7.7% |      18 | `ciEnv::register_method(ciMethod*, int, CodeOffsets*, int, CodeBuffer*, int, OopMapSet*, ExceptionHandlerTable*, ImplicitExceptionTable*, AbstractCompiler*, bool, bool, bool, int, RTMState)` | `<unknown>` |
|  0.4% |       1 | `Arena::grow(unsigned long, AllocFailStrategy::AllocFailEnum)`                                                                                                                                 | `<unknown>` |
|  0.4% |       1 | `ciBaseObject::ident()`                                                                                                                                                                        | `<unknown>` |

##### `Compilation::compile_java_method()` (`<unknown>`)

|     % | Samples | Callee                           | Location    |
| ----: | ------: | -------------------------------- | ----------- |
| 41.6% |      89 | `Compilation::emit_lir()`        | `<unknown>` |
| 36.0% |      77 | `Compilation::build_hir()`       | `<unknown>` |
| 21.0% |      45 | `Compilation::emit_code_body()`  | `<unknown>` |
|  1.4% |       3 | `ciMethod::ensure_method_data()` | `<unknown>` |

##### `Compile::Optimize()` (`<unknown>`)

|     % | Samples | Callee                                                  | Location    |
| ----: | ------: | ------------------------------------------------------- | ----------- |
| 25.5% |      50 | `Compile::optimize_loops(PhaseIterGVN&, LoopOptsMode)`  | `<unknown>` |
| 23.0% |      45 | `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` | `<unknown>` |
| 15.3% |      30 | `PhaseIterGVN::optimize()`                              | `<unknown>` |
| 10.2% |      20 | `PhaseCCP::PhaseCCP(PhaseIterGVN*)`                     | `<unknown>` |
|  8.2% |      16 | `PhaseMacroExpand::expand_macro_nodes()`                | `<unknown>` |

##### `PhaseChaitin::Register_Allocate()` (`<unknown>`)

|     % | Samples | Callee                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 21.6% |      35 | `PhaseChaitin::Split(unsigned int, ResourceArea*)` | `<unknown>` |
| 14.8% |      24 | `PhaseChaitin::build_ifg_physical(ResourceArea*)`  | `<unknown>` |
|  9.9% |      16 | `PhaseChaitin::gather_lrg_masks(bool)`             | `<unknown>` |
|  9.9% |      16 | `PhaseChaitin::post_allocate_copy_removal()`       | `<unknown>` |
|  8.6% |      14 | `PhaseLive::compute(unsigned int)`                 | `<unknown>` |

##### `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` (`<unknown>`)

|     % | Samples | Callee                                                        | Location    |
| ----: | ------: | ------------------------------------------------------------- | ----------- |
| 91.6% |      87 | `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)` | `<unknown>` |
|  8.4% |       8 | `PhaseIterGVN::optimize()`                                    | `<unknown>` |

##### `Compilation::emit_lir()` (`<unknown>`)

|     % | Samples | Callee                                      | Location    |
| ----: | ------: | ------------------------------------------- | ----------- |
| 85.4% |      76 | `LinearScan::do_linear_scan()`              | `<unknown>` |
| 14.6% |      13 | `BlockList::iterate_forward(BlockClosure*)` | `<unknown>` |

##### `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)` (`<unknown>`)

|      % | Samples | Callee                                 | Location    |
| -----: | ------: | -------------------------------------- | ----------- |
| 100.0% |      87 | `PhaseIdealLoop::build_and_optimize()` | `<unknown>` |

##### `PhaseIdealLoop::build_and_optimize()` (`<unknown>`)

|     % | Samples | Callee                                                                  | Location    |
| ----: | ------: | ----------------------------------------------------------------------- | ----------- |
| 27.6% |      24 | `PhaseIdealLoop::build_loop_late(VectorSet&, Node_List&, Node_Stack&)`  | `<unknown>` |
| 19.5% |      17 | `PhaseIdealLoop::split_if_with_blocks(VectorSet&, Node_Stack&)`         | `<unknown>` |
| 17.2% |      15 | `PhaseIdealLoop::build_loop_early(VectorSet&, Node_List&, Node_Stack&)` | `<unknown>` |
| 10.3% |       9 | `PhaseIdealLoop::Dominators()`                                          | `<unknown>` |
|  6.9% |       6 | `PhaseIdealLoop::build_loop_tree()`                                     | `<unknown>` |

##### `Compilation::build_hir()` (`<unknown>`)

|     % | Samples | Callee                                            | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 74.0% |      57 | `IR::IR(Compilation*, ciMethod*, int)`            | `<unknown>` |
|  9.1% |       7 | `IR::compute_use_counts()`                        | `<unknown>` |
|  5.2% |       4 | `GlobalValueNumbering::GlobalValueNumbering(IR*)` | `<unknown>` |
|  5.2% |       4 | `IR::eliminate_null_checks()`                     | `<unknown>` |
|  2.6% |       2 | `IR::compute_code()`                              | `<unknown>` |

##### `LinearScan::do_linear_scan()` (`<unknown>`)

|     % | Samples | Callee                                                                 | Location    |
| ----: | ------: | ---------------------------------------------------------------------- | ----------- |
| 34.2% |      26 | `LinearScan::allocate_registers()`                                     | `<unknown>` |
| 21.1% |      16 | `LinearScan::assign_reg_num(GrowableArray<LIR_Op*>*, IntervalWalker*)` | `<unknown>` |
| 17.1% |      13 | `LinearScan::build_intervals()`                                        | `<unknown>` |
| 11.8% |       9 | `LinearScan::compute_local_live_sets()`                                | `<unknown>` |
|  3.9% |       3 | `LinearScan::eliminate_spill_moves()`                                  | `<unknown>` |

##### `Parse::Parse(JVMState*, ciMethod*, float)` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 98.6% |      68 | `Parse::do_all_blocks()`    | `<unknown>` |
|  2.9% |       2 | `Parse::create_entry_map()` | `<unknown>` |
|  2.9% |       2 | `Parse::init_blocks()`      | `<unknown>` |
|  1.4% |       1 | `Parse::do_exits()`         | `<unknown>` |
|  1.4% |       1 | `ciMethod::method_data()`   | `<unknown>` |

##### `ParseGenerator::generate(JVMState*)` (`<unknown>`)

|      % | Samples | Callee                                      | Location    |
| -----: | ------: | ------------------------------------------- | ----------- |
| 100.0% |      69 | `Parse::Parse(JVMState*, ciMethod*, float)` | `<unknown>` |

##### `loadClass(String, boolean)` (`java.lang.ClassLoader`)

|     % | Samples | Callee                             | Location                                                 |
| ----: | ------: | ---------------------------------- | -------------------------------------------------------- |
| 89.9% |      62 | `findClass(String)`                | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
|  8.7% |       6 | `findBootstrapClassOrNull(String)` | `java.lang.ClassLoader`                                  |
|  1.4% |       1 | `findClass(String)`                | `java.net.URLClassLoader`                                |
|  1.4% |       1 | `mach_absolute_time`               | `<unknown>`                                              |

##### `read(byte[], int, int)` (`java.util.zip.ZipInputStream`)

|     % | Samples | Callee                     | Location                            |
| ----: | ------: | -------------------------- | ----------------------------------- |
| 92.8% |      64 | `read(byte[], int, int)`   | `java.util.zip.InflaterInputStream` |
|  7.2% |       5 | `update(byte[], int, int)` | `java.util.zip.CRC32`               |

##### `Parse::do_all_blocks()` (`<unknown>`)

|     % | Samples | Callee                                    | Location    |
| ----: | ------: | ----------------------------------------- | ----------- |
| 98.5% |      67 | `Parse::do_one_block()`                   | `<unknown>` |
|  2.9% |       2 | `Parse::merge_common(Parse::Block*, int)` | `<unknown>` |

##### `read(byte[])` (`java.io.FilterInputStream`)

|      % | Samples | Callee                   | Location                       |
| -----: | ------: | ------------------------ | ------------------------------ |
| 100.0% |      68 | `read(byte[], int, int)` | `java.util.zip.ZipInputStream` |

##### `Parse::do_one_block()` (`<unknown>`)

|     % | Samples | Callee                                | Location    |
| ----: | ------: | ------------------------------------- | ----------- |
| 91.0% |      61 | `Parse::do_call()`                    | `<unknown>` |
| 16.4% |      11 | `Parse::do_field_access(bool, bool)`  | `<unknown>` |
| 13.4% |       9 | `Parse::do_one_bytecode()`            | `<unknown>` |
|  4.5% |       3 | `Parse::array_load(BasicType)`        | `<unknown>` |
|  4.5% |       3 | `Parse::do_if(BoolTest::mask, Node*)` | `<unknown>` |

##### `inflate(byte[], int, int)` (`java.util.zip.Inflater`)

|     % | Samples | Callee                                                        | Location                 |
| ----: | ------: | ------------------------------------------------------------- | ------------------------ |
| 98.4% |      63 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` | `java.util.zip.Inflater` |
|  1.6% |       1 | `monitorexit_nofpu Runtime1 stub`                             | `<unknown>`              |

##### `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`)

|     % | Samples | Callee                      | Location                            |
| ----: | ------: | --------------------------- | ----------------------------------- |
| 98.4% |      63 | `inflate(byte[], int, int)` | `java.util.zip.Inflater`            |
|  1.6% |       1 | `fill()`                    | `java.util.zip.InflaterInputStream` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`<unknown>`)

|     % | Samples | Callee                          | Location    |
| ----: | ------: | ------------------------------- | ----------- |
| 81.0% |      51 | `inflate_fast`                  | `<unknown>` |
| 14.3% |       9 | `inflate`                       | `<unknown>` |
|  4.8% |       3 | `jni_GetPrimitiveArrayCritical` | `<unknown>` |

##### `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`)

|      % | Samples | Callee                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      63 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `<unknown>` |

##### `KlassFactory::create_from_stream(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const&, JavaThread*)` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                         | Location    |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 93.5% |      58 | `ClassFileParser::ClassFileParser(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const*, ClassFileParser::Publicity, JavaThread*)` | `<unknown>` |
|  6.5% |       4 | `ClassFileParser::create_instance_klass(bool, ClassInstanceInfo const&, JavaThread*)`                                                          | `<unknown>` |

##### `defineClass(String, byte[], int, int, ProtectionDomain)` (`java.lang.ClassLoader`)

|     % | Samples | Callee                                                                          | Location                |
| ----: | ------: | ------------------------------------------------------------------------------- | ----------------------- |
| 95.2% |      59 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` | `java.lang.ClassLoader` |
|  3.2% |       2 | `postDefineClass(Class, ProtectionDomain)`                                      | `java.lang.ClassLoader` |
|  1.6% |       1 | `preDefineClass(String, ProtectionDomain)`                                      | `java.lang.ClassLoader` |

##### `Parse::do_call()` (`<unknown>`)

|     % | Samples | Callee                                                                                  | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------- | ----------- |
| 65.6% |      40 | `PredictedCallGenerator::generate(JVMState*)`                                           | `<unknown>` |
| 59.0% |      36 | `ParseGenerator::generate(JVMState*)`                                                   | `<unknown>` |
| 23.0% |      14 | `Compile::call_generator(ciMethod*, int, bool, JVMState*, bool, float, ciKlass*, bool)` | `<unknown>` |
|  3.3% |       2 | `LibraryIntrinsic::generate(JVMState*)`                                                 | `<unknown>` |
|  3.3% |       2 | `ciBytecodeStream::get_method(bool&, ciSignature**)`                                    | `<unknown>` |

##### `defineClass(String, byte[], int, int)` (`java.lang.ClassLoader`)

|      % | Samples | Callee                                                    | Location                |
| -----: | ------: | --------------------------------------------------------- | ----------------------- |
| 100.0% |      61 | `defineClass(String, byte[], int, int, ProtectionDomain)` | `java.lang.ClassLoader` |

##### `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` (`java.lang.ClassLoader`)

|     % | Samples | Callee                                    | Location                                                 |
| ----: | ------: | ----------------------------------------- | -------------------------------------------------------- |
| 96.6% |      57 | `Java_java_lang_ClassLoader_defineClass1` | `<unknown>`                                              |
| 23.7% |      14 | `loadClass(String)`                       | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `ClassFileParser::ClassFileParser(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const*, ClassFileParser::Publicity, JavaThread*)` (`<unknown>`)

|     % | Samples | Callee                                                                                            | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------- | ----------- |
| 91.4% |      53 | `ClassFileParser::parse_stream(ClassFileStream const*, JavaThread*)`                              | `<unknown>` |
|  8.6% |       5 | `ClassFileParser::post_process_parsed_stream(ClassFileStream const*, ConstantPool*, JavaThread*)` | `<unknown>` |

##### `WorkerThread::run()` (`<unknown>`)

|     % | Samples | Callee                                            | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 32.8% |      19 | `G1EvacuateRegionsBaseTask::work(unsigned int)`   | `<unknown>` |
| 27.6% |      16 | `G1CMConcurrentMarkingTask::work(unsigned int)`   | `<unknown>` |
| 24.1% |      14 | `G1RebuildRSAndScrubTask::work(unsigned int)`     | `<unknown>` |
|  5.2% |       3 | `semaphore_wait_trap`                             | `<unknown>` |
|  3.4% |       2 | `G1BuildCandidateRegionsTask::work(unsigned int)` | `<unknown>` |

##### `GraphBuilder::GraphBuilder(Compilation*, IRScope*)` (`<unknown>`)

|     % | Samples | Callee                                                            | Location    |
| ----: | ------: | ----------------------------------------------------------------- | ----------- |
| 91.2% |      52 | `GraphBuilder::iterate_all_blocks(bool)`                          | `<unknown>` |
|  5.3% |       3 | `BlockBegin::iterate_preorder(BlockClosure*)`                     | `<unknown>` |
|  3.5% |       2 | `BlockListBuilder::BlockListBuilder(Compilation*, IRScope*, int)` | `<unknown>` |

##### `IR::IR(Compilation*, ciMethod*, int)` (`<unknown>`)

|      % | Samples | Callee                                                                | Location    |
| -----: | ------: | --------------------------------------------------------------------- | ----------- |
| 100.0% |      57 | `IRScope::IRScope(Compilation*, IRScope*, int, ciMethod*, int, bool)` | `<unknown>` |

##### `IRScope::IRScope(Compilation*, IRScope*, int, ciMethod*, int, bool)` (`<unknown>`)

|      % | Samples | Callee                                               | Location    |
| -----: | ------: | ---------------------------------------------------- | ----------- |
| 100.0% |      57 | `GraphBuilder::GraphBuilder(Compilation*, IRScope*)` | `<unknown>` |
|   1.8% |       1 | `XHandlers::XHandlers(ciMethod*)`                    | `<unknown>` |

##### `JVM_DefineClassWithSource` (`<unknown>`)

|      % | Samples | Callee                                                                                                          | Location    |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      57 | `jvm_define_class_common(char const*, _jobject*, signed char const*, int, _jobject*, char const*, JavaThread*)` | `<unknown>` |

##### `Java_java_lang_ClassLoader_defineClass1` (`<unknown>`)

|     % | Samples | Callee                      | Location    |
| ----: | ------: | --------------------------- | ----------- |
| 98.2% |      56 | `JVM_DefineClassWithSource` | `<unknown>` |
|  1.8% |       1 | `jni_GetStringUTFRegion`    | `<unknown>` |

##### `SystemDictionary::resolve_class_from_stream(ClassFileStream*, Symbol*, Handle, ClassLoadInfo const&, JavaThread*)` (`<unknown>`)

|     % | Samples | Callee                                                                                                             | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------ | ----------- |
| 96.5% |      55 | `KlassFactory::create_from_stream(ClassFileStream*, Symbol*, ClassLoaderData*, ClassLoadInfo const&, JavaThread*)` | `<unknown>` |
|  1.8% |       1 | `SystemDictionary::define_instance_class(InstanceKlass*, Handle, JavaThread*)`                                     | `<unknown>` |
|  1.8% |       1 | `SystemDictionary::find_or_define_helper(Symbol*, Handle, InstanceKlass*, JavaThread*)`                            | `<unknown>` |

##### `PhaseIterGVN::optimize()` (`<unknown>`)

|     % | Samples | Callee                               | Location    |
| ----: | ------: | ------------------------------------ | ----------- |
| 89.3% |      50 | `PhaseIterGVN::transform_old(Node*)` | `<unknown>` |
|  1.8% |       1 | `BoolNode::hash() const`             | `<unknown>` |
|  1.8% |       1 | `Node::Identity(PhaseGVN*)`          | `<unknown>` |
|  1.8% |       1 | `TypeInt::singleton() const`         | `<unknown>` |

##### `Matcher::match()` (`<unknown>`)

|     % | Samples | Callee                                             | Location    |
| ----: | ------: | -------------------------------------------------- | ----------- |
| 75.5% |      40 | `Matcher::xform(Node*, int)`                       | `<unknown>` |
|  9.4% |       5 | `Matcher::find_shared(Node*)`                      | `<unknown>` |
|  1.9% |       1 | `CallNode::match(ProjNode const*, Matcher const*)` | `<unknown>` |
|  1.9% |       1 | `CatchNode::Opcode() const`                        | `<unknown>` |
|  1.9% |       1 | `ConNode::Opcode() const`                          | `<unknown>` |

##### `GraphBuilder::iterate_all_blocks(bool)` (`<unknown>`)

|     % | Samples | Callee                                           | Location    |
| ----: | ------: | ------------------------------------------------ | ----------- |
| 98.1% |      51 | `GraphBuilder::iterate_bytecodes_for_block(int)` | `<unknown>` |
|  1.9% |       1 | `_platform_memset`                               | `<unknown>` |

##### `resumeWith(Object)` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|     % | Samples | Callee                  | Location                                                                                                      |
| ----: | ------: | ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| 63.8% |      30 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask$processLevel$6`                         |
| 48.9% |      23 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1`                      |
| 14.9% |       7 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$2`                      |
|  6.4% |       3 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$1`                      |
|  4.3% |       2 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirInvokeResolveTowerExtension$enqueueResolverTasksForInvoke$3` |

##### `G1EvacuateRegionsBaseTask::work(unsigned int)` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                    | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 68.4% |      13 | `G1EvacuateRegionsTask::scan_roots(G1ParScanThreadState*, unsigned int)`                                                                  | `<unknown>` |
| 15.8% |       3 | `G1EvacuateRegionsTask::evacuate_live_objects(G1ParScanThreadState*, unsigned int)`                                                       | `<unknown>` |
| 15.8% |       3 | `G1RemSet::scan_collection_set_code_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases)` | `<unknown>` |

##### `getValue()` (`kotlin.SafePublicationLazyImpl`)

|     % | Samples | Callee     | Location                                                                                          |
| ----: | ------: | ---------- | ------------------------------------------------------------------------------------------------- |
| 50.0% |       8 | `invoke()` | `kotlin.reflect.jvm.internal.DescriptorKProperty$$Lambda$0`                                       |
| 25.0% |       4 | `invoke()` | `org.jetbrains.kotlin.fir.scopes.impl.FirClassDeclaredMemberScopeImpl$$Lambda.0x0000007001627d80` |
| 18.8% |       3 | `invoke()` | `org.jetbrains.kotlin.fir.java.FirLazyJavaDeclarationList$$Lambda.0x000000700160f098`             |
| 12.5% |       2 | `invoke()` | `org.jetbrains.kotlin.fir.scopes.impl.AbstractFirUseSiteMemberScope$$Lambda.0x000000700162f710`   |
|  6.3% |       1 | `invoke()` | `org.jetbrains.kotlin.builtins.BuiltInsLoader$Companion$$Lambda.0x0000007001759a18`               |

##### `getValue()` (`kotlin.UnsafeLazyImpl`)

|     % | Samples | Callee     | Location                                                                                                                                                   |
| ----: | ------: | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 68.8% |      11 | `invoke()` | `org.jetbrains.kotlin.fir.resolve.calls.FirCallResolver$$Lambda.0x00000070016828a0`                                                                        |
| 12.5% |       2 | `invoke()` | `org.jetbrains.kotlin.load.java.structure.impl.classFiles.BinaryClassSignatureParser$$Lambda.0x000000700160b4b8`                                           |
|  6.3% |       1 | `invoke()` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.FirAbstractBodyResolveTransformer$BodyResolveTransformerComponents$$Lambda.0x0000007001596e60` |
|  6.3% |       1 | `invoke()` | `org.jetbrains.kotlin.types.AbstractTypeApproximator$$Lambda.0x000000700169b7d0`                                                                           |
|  6.3% |       1 | `invoke()` | `org.jetbrains.kotlin.types.AbstractTypeApproximator$$Lambda.0x00000070016c3130`                                                                           |

##### `G1CMConcurrentMarkingTask::work(unsigned int)` (`<unknown>`)

|      % | Samples | Callee                                          | Location    |
| -----: | ------: | ----------------------------------------------- | ----------- |
| 100.0% |      16 | `G1CMTask::do_marking_step(double, bool, bool)` | `<unknown>` |

##### `G1CMTask::do_marking_step(double, bool, bool)` (`<unknown>`)

|     % | Samples | Callee                                                           | Location    |
| ----: | ------: | ---------------------------------------------------------------- | ----------- |
| 75.0% |      12 | `G1CMBitMap::iterate(G1CMBitMapClosure*, MemRegion)`             | `<unknown>` |
| 12.5% |       2 | `G1CMTask::drain_local_queue(bool)`                              | `<unknown>` |
| 12.5% |       2 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` | `<unknown>` |

##### `HeapRegionManager::par_iterate(HeapRegionClosure*, HeapRegionClaimer*, unsigned int) const` (`<unknown>`)

|     % | Samples | Callee                                                                                                          | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------- |
| 87.5% |      14 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)` | `<unknown>` |
| 12.5% |       2 | `G1BuildCandidateRegionsTask::G1BuildCandidateRegionsClosure::do_heap_region(HeapRegion*)`                      | `<unknown>` |

##### `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 60.0% |       9 | `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)`                                                                                    | `<unknown>` |
| 26.7% |       4 | `fwd_copy_again`                                                                                                                                                           | `<unknown>` |
|  6.7% |       1 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>(G1ScanEvacuatedObjClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region(HeapRegion*, HeapWordImpl**)` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                            | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 57.1% |       8 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)`                    | `<unknown>` |
| 35.7% |       5 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)`                                             | `<unknown>` |
|  7.1% |       1 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `G1RebuildRSAndScrubTask::work(unsigned int)` (`<unknown>`)

|      % | Samples | Callee                                                                                       | Location    |
| -----: | ------: | -------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      14 | `HeapRegionManager::par_iterate(HeapRegionClosure*, HeapRegionClaimer*, unsigned int) const` | `<unknown>` |

##### `getValue()` (`kotlin.SynchronizedLazyImpl`)

|     % | Samples | Callee     | Location                                                                                         |
| ----: | ------: | ---------- | ------------------------------------------------------------------------------------------------ |
| 23.1% |       3 | `invoke()` | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$$Lambda.0x0000007001755fe8`                       |
| 15.4% |       2 | `invoke()` | `org.jetbrains.kotlin.cli.jvm.modules.CoreJrtVirtualFile$$Lambda.0x0000007001390000`             |
| 15.4% |       2 | `invoke()` | `org.jetbrains.kotlin.fir.scopes.jvm.JvmMappedScope$$Lambda.0x000000700163b1a0`                  |
|  7.7% |       1 | `invoke()` | `org.jetbrains.kotlin.cli.common.CLICompiler$$Lambda.0x000000700100a000`                         |
|  7.7% |       1 | `invoke()` | `org.jetbrains.kotlin.diagnostics.KtDiagnosticFactoryToRendererMapKt$$Lambda.0x0000007001141e48` |

##### `G1EvacuateRegionsTask::scan_roots(G1ParScanThreadState*, unsigned int)` (`<unknown>`)

|     % | Samples | Callee                                                                                                                           | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 92.3% |      12 | `G1RemSet::scan_heap_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases, bool)` | `<unknown>` |
|  7.7% |       1 | `G1RootProcessor::evacuate_roots(G1ParScanThreadState*, unsigned int)`                                                           | `<unknown>` |

##### `G1CMBitMap::iterate(G1CMBitMapClosure*, MemRegion)` (`<unknown>`)

|     % | Samples | Callee                                                           | Location    |
| ----: | ------: | ---------------------------------------------------------------- | ----------- |
| 41.7% |       5 | `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` | `<unknown>` |
| 33.3% |       4 | `G1CMTask::drain_local_queue(bool)`                              | `<unknown>` |
| 16.7% |       2 | `thread_chkstk_darwin`                                           | `<unknown>` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                            | Location    |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 83.3% |      10 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `G1RemSet::scan_heap_roots(G1ParScanThreadState*, unsigned int, G1GCPhaseTimes::GCParPhases, G1GCPhaseTimes::GCParPhases, bool)` (`<unknown>`)

|      % | Samples | Callee                                                  | Location    |
| -----: | ------: | ------------------------------------------------------- | ----------- |
| 100.0% |      12 | `G1ScanHRForRegionClosure::do_heap_region(HeapRegion*)` | `<unknown>` |

##### `G1ScanHRForRegionClosure::do_heap_region(HeapRegion*)` (`<unknown>`)

|      % | Samples | Callee                                                   | Location    |
| -----: | ------: | -------------------------------------------------------- | ----------- |
| 100.0% |      12 | `G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)` (`<unknown>`)

|      % | Samples | Callee                                                                                                                                                                                                                                                              | Location    |
| -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 100.0% |      12 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>(G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)&&)` | `<unknown>` |

##### `G1ScanHRForRegionClosure::scan_memregion(unsigned int, MemRegion)` (`<unknown>`)

|      % | Samples | Callee                                                        | Location    |
| -----: | ------: | ------------------------------------------------------------- | ----------- |
| 100.0% |      12 | `G1ParScanThreadState::trim_queue_to_threshold(unsigned int)` | `<unknown>` |

##### `void G1CMTask::process_grey_task_entry<true>(G1TaskQueueEntry)` (`<unknown>`)

|     % | Samples | Callee                                                                                                                            | Location    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 58.3% |       7 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` | `<unknown>` |
| 16.7% |       2 | `G1CMObjArrayProcessor::process_slice(HeapWordImpl**)`                                                                            | `<unknown>` |
|  8.3% |       1 | `os::elapsedTime()`                                                                                                               | `<unknown>` |
|  8.3% |       1 | `void InstanceRefKlass::oop_oop_iterate<narrowOop, G1CMOopClosure>(oopDesc*, G1CMOopClosure*)`                                    | `<unknown>` |
|  8.3% |       1 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>(G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)&&)` (`<unknown>`)

|      % | Samples | Callee                                                              | Location    |
| -----: | ------: | ------------------------------------------------------------------- | ----------- |
| 100.0% |      12 | `G1ScanHRForRegionClosure::scan_memregion(unsigned int, MemRegion)` | `<unknown>` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1RebuildRemSetClosure*, oopDesc*, Klass*)` (`<unknown>`)

|     % | Samples | Callee                                                  | Location    |
| ----: | ------: | ------------------------------------------------------- | ----------- |
| 45.5% |       5 | `G1CardSet::add_card(unsigned int, unsigned int, bool)` | `<unknown>` |

##### `G1ParScanThreadState::do_copy_to_survivor_space(G1HeapRegionAttr, oopDesc*, markWord)` (`<unknown>`)

|     % | Samples | Callee                                                                                                                                                                     | Location    |
| ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| 40.0% |       4 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>(G1ScanEvacuatedObjClosure*, oopDesc*, Klass*)` | `<unknown>` |

##### `checkNotNullParameter(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Callee                            | Location                         |
| ----: | ------: | --------------------------------- | -------------------------------- |
| 44.4% |       4 | `throwParameterIsNullNPE(String)` | `kotlin.jvm.internal.Intrinsics` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb(HeapRegion*, HeapWordImpl**, HeapWordImpl**)` (`<unknown>`)

|     % | Samples | Callee                                                                                                | Location    |
| ----: | ------: | ----------------------------------------------------------------------------------------------------- | ----------- |
| 87.5% |       7 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object(HeapRegion*, HeapWordImpl**)` | `<unknown>` |
| 12.5% |       1 | `HeapRegion::fill_range_with_dead_objects(HeapWordImpl**, HeapWordImpl**)`                            | `<unknown>` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>(G1CMOopClosure*, oopDesc*, Klass*)` (`<unknown>`)

|     % | Samples | Callee                                   | Location    |
| ----: | ------: | ---------------------------------------- | ----------- |
| 12.5% |       1 | `MarkBitMap::check_mark(HeapWordImpl**)` | `<unknown>` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|     % | Samples | Callee                                                           | Location    |
| ----: | ------: | ---------------------------------------------------------------- | ----------- |
| 16.7% |       1 | `SharedRuntime::fixup_callers_callsite(Method*, unsigned char*)` | `<unknown>` |

##### `I2C/C2I adapters(0xbbbbb)` (`<unknown>`)

|      % | Samples | Callee                                                           | Location    |
| -----: | ------: | ---------------------------------------------------------------- | ----------- |
| 100.0% |       1 | `SharedRuntime::fixup_callers_callsite(Method*, unsigned char*)` | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.4% |      46 | `inflate_fast` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`java.util.zip.ZipInputStream`) ← `read(byte[])` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars(Collection, int, ClassHandler)` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`                                                                                                                                         |
| 1.6% |      22 | `PhaseChaitin::Split(unsigned int, ResourceArea*)` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                             |
| 1.0% |      14 | `PhaseChaitin::build_ifg_physical(ResourceArea*)` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                              |
| 1.0% |      13 | `__psynch_cvwait` ← `PlatformMonitor::wait(unsigned long long)` ← `Monitor::wait(unsigned long long)` ← `CompileQueue::get(CompilerThread*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.8% |      11 | `PhaseChaitin::elide_copy(Node*, int, Block*, Node_List*, Node_List*, bool)` ← `PhaseChaitin::post_allocate_copy_removal()` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                    |
| 0.7% |       9 | `Matcher::xform(Node*, int)` ← `Matcher::match()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                                    |
| 0.7% |       9 | `PhaseChaitin::gather_lrg_masks(bool)` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                         |
| 0.5% |       7 | `LinearScanWalker::alloc_free_reg(Interval*)` ← `LinearScanWalker::activate_current()` ← `IntervalWalker::walk_to(int)` ← `LinearScan::allocate_registers()` ← `LinearScan::do_linear_scan()` ← `Compilation::emit_lir()` ← `Compilation::compile_java_method()` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                        |
| 0.5% |       7 | `LinearScanWalker::free_collect_inactive_fixed(Interval*)` ← `LinearScanWalker::alloc_free_reg(Interval*)` ← `LinearScanWalker::activate_current()` ← `IntervalWalker::walk_to(int)` ← `LinearScan::allocate_registers()` ← `LinearScan::do_linear_scan()` ← `Compilation::emit_lir()` ← `Compilation::compile_java_method()` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`           |
| 0.5% |       7 | `PhaseChaitin::Select()` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                                                       |
| 0.5% |       7 | `PhaseIdealLoop::build_loop_early(VectorSet&, Node_List&, Node_Stack&)` ← `PhaseIdealLoop::build_and_optimize()` ← `PhaseIdealLoop::PhaseIdealLoop(PhaseIterGVN&, LoopOptsMode)` ← `PhaseIdealLoop::optimize(PhaseIterGVN&, LoopOptsMode)` ← `Compile::Optimize()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                           |
| 0.5% |       7 | `inflate_table` ← `inflate` ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`java.util.zip.ZipInputStream`) ← `read(byte[])` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars(Collection, int, ClassHandler)` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`                                                                                                                            |
| 0.4% |       6 | `LinearScan::assign_reg_num(GrowableArray<LIR_Op*>*, IntervalWalker*)` ← `LinearScan::do_linear_scan()` ← `Compilation::emit_lir()` ← `Compilation::compile_java_method()` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                              |
| 0.4% |       6 | `Matcher::match_tree(Node const*)` ← `Matcher::xform(Node*, int)` ← `Matcher::match()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                               |
| 0.4% |       6 | `PhaseCFG::partial_latency_of_defs(Node*)` ← `PhaseCFG::global_code_motion()` ← `PhaseCFG::do_global_code_motion()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                  |
| 0.4% |       5 | `Arena::contains(void const*) const` ← `Matcher::xform(Node*, int)` ← `Matcher::match()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                                                             |
| 0.4% |       5 | `GraphBuilder::iterate_bytecodes_for_block(int)` ← `GraphBuilder::iterate_all_blocks(bool)` ← `GraphBuilder::GraphBuilder(Compilation*, IRScope*)` ← `IRScope::IRScope(Compilation*, IRScope*, int, ciMethod*, int, bool)` ← `IR::IR(Compilation*, ciMethod*, int)` ← `Compilation::build_hir()` ← `Compilation::compile_java_method()` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start` |
| 0.4% |       5 | `LinearScan::build_intervals()` ← `LinearScan::do_linear_scan()` ← `Compilation::emit_lir()` ← `Compilation::compile_java_method()` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                     |
| 0.4% |       5 | `LinearScan::compute_local_live_sets()` ← `LinearScan::do_linear_scan()` ← `Compilation::emit_lir()` ← `Compilation::compile_java_method()` ← `Compilation::compile_method()` ← `Compilation::Compilation(AbstractCompiler*, ciEnv*, ciMethod*, int, BufferBlob*, bool, DirectiveSet*)` ← `Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                             |
| 0.4% |       5 | `MachNode::rematerialize() const` ← `PhaseChaitin::Split(unsigned int, ResourceArea*)` ← `PhaseChaitin::Register_Allocate()` ← `Compile::Code_Gen()` ← `Compile::Compile(ciEnv*, ciMethod*, int, Options, DirectiveSet*)` ← `C2Compiler::compile_method(ciEnv*, ciMethod*, int, bool, DirectiveSet*)` ← `CompileBroker::invoke_compiler_on_method(CompileTask*)` ← `CompileBroker::compiler_thread_loop()` ← `JavaThread::thread_main_inner()` ← `Thread::call_run()` ← `thread_native_entry(Thread*)` ← `_pthread_start` ← `thread_start`                                                                                                                                                                                                                                                         |
