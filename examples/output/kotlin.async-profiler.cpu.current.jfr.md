# Sampling profile

Collected 1,366 samples in a 4.89s recording.

| Category          |     % | Samples |
| ----------------- | ----: | ------: |
| Compiler          | 43.1% |     589 |
| Native            | 38.6% |     527 |
| Ours              |  9.3% |     127 |
| Standard library  |  4.9% |      67 |
| Garbage collector |  3.0% |      41 |
| JIT               |  1.1% |      15 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── … 911 samples (66.7%) Thread::call_run at libjvm.dylib
│   ├── 838 samples (61.3%) JavaThread::thread_main_inner
│   │   └── 835 samples (61.1%) CompileBroker::compiler_thread_loop
│   │       ├── 812 samples (59.4%) CompileBroker::invoke_compiler_on_method
│   │       │   ├── 546 samples (40.0%) C2Compiler::compile_method
│   │       │   │   └── 546 samples (40.0%) Compile::Compile
│   │       │   │       ├── 270 samples (19.8%) Compile::Code_Gen
│   │       │   │       │   ├── 142 samples (10.4%) PhaseChaitin::Register_Allocate
│   │       │   │       │   │   ├── 12 samples (0.9%) PhaseChaitin::Select
│   │       │   │       │   │   │   ├── 7 samples (0.5%) PhaseIFG::re_insert
│   │       │   │       │   │   │   └── 4 samples (0.3%, self 1.5% globally) IndexSetIterator::advance_and_next
│   │       │   │       │   │   └── 130 samples (9.5%) 19 more callees, led by (1.8%) PhaseChaitin::build_ifg_physical
│   │       │   │       │   └── 128 samples (9.4%) 9 more callees, led by (3.9%) Matcher::match
│   │       │   │       └── 276 samples (20.2%) 6 more callees, led by (14.6%) Compile::Optimize
│   │       │   ├── … 256 samples (18.7%) Compilation::compile_method at libjvm.dylib
│   │       │   │   ├── 230 samples (16.8%) Compilation::compile_java_method
│   │       │   │   │   ├── 88 samples (6.4%) Compilation::emit_lir
│   │       │   │   │   │   ├── 70 samples (5.1%) LinearScan::do_linear_scan
│   │       │   │   │   │   │   ├── 13 samples (1.0%) LinearScan::build_intervals
│   │       │   │   │   │   │   │   └── 3 samples (0.2%, self 2.9% globally) tlv_get_addr at libdyld.dylib
│   │       │   │   │   │   │   └── 57 samples (4.2%) 11 more callees, led by (2.0%) LinearScan::allocate_registers
│   │       │   │   │   │   └── 18 samples (1.3%) BlockList::iterate_forward …
│   │       │   │   │   └── 142 samples (10.4%) 4 more callees, led by (6.5%) Compilation::build_hir
│   │       │   │   └── 26 samples (1.9%) ciEnv::register_method …
│   │       │   └── 3 samples (0.2%) ciEnv::ciEnv
│   │       └── … 19 samples (1.4%) __psynch_cvwait at libsystem_kernel.dylib
│   └── 73 samples (5.3%) 2 more callees, led by (5.0%) WorkerThread::run
├── 445 samples (32.6%) main(String[]) at org.jetbrains.kotlin.preloading.Preloader
│   └── 445 samples (32.6%) run(String[])
│       ├── … 364 samples (26.6%) exec(PrintStream, Services, MessageRenderer, String[]) at org.jetbrains.kotlin.cli.common.CLICompiler
│       │   └── … 354 samples (25.9%) doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector) at org.jetbrains.kotlin.cli.jvm.K2JVMCompiler
│       │       └── … 350 samples (25.6%) invoke(PhaseConfig, PhaserState, LoggingContext, Object) at org.jetbrains.kotlin.config.phaser.NamedCompilerPhase
│       │           ├── 323 samples (23.6%) phaseBody(LoggingContext, Object) at org.jetbrains.kotlin.cli.pipeline.PipelinePhase
│       │           │   └── 323 samples (23.6%) phaseBody(PipelineContext, PipelineArtifact) …
│       │           └── 27 samples (2.0%) 2 more callees, led by (1.5%) phaseBody(LoggingContext, Object) at org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase
│       └── … 69 samples (5.1%) read(byte[], int, int) at java.util.zip.ZipInputStream
│           └── … 63 samples (4.6%) Java_java_util_zip_Inflater_inflateBytesBytes at libzip.dylib
│               ├── 44 samples (3.2%) inflate_fast
│               └── 19 samples (1.4%) 3 more callees, led by (1.0%) inflate
└── 9 samples (0.7%) 2 more root frames, led by (0.6%) break_stack_range
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                                                                                                                                 | Location                         |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| 3.2% |      44 | `inflate_fast`                                                                                                                                           | `libzip.dylib`                   |
| 2.9% |      40 | `tlv_get_addr`                                                                                                                                           | `libdyld.dylib`                  |
| 1.8% |      25 | `__psynch_mutexwait`                                                                                                                                     | `libsystem_kernel.dylib`         |
| 1.8% |      24 | `SymbolTable::do_lookup`                                                                                                                                 | `libjvm.dylib`                   |
| 1.7% |      23 | `__psynch_cvwait`                                                                                                                                        | `libsystem_kernel.dylib`         |
| 1.5% |      21 | `IndexSetIterator::advance_and_next`                                                                                                                     | `libjvm.dylib`                   |
| 1.4% |      19 | `pthread_jit_write_protect_np`                                                                                                                           | `libsystem_pthread.dylib`        |
| 1.2% |      17 | `PhaseChaitin::build_ifg_physical`                                                                                                                       | `libjvm.dylib`                   |
| 1.0% |      14 | `PhaseChaitin::Split`                                                                                                                                    | `libjvm.dylib`                   |
| 1.0% |      14 | `PhaseIdealLoop::build_loop_late_post_work`                                                                                                              | `libjvm.dylib`                   |
| 1.0% |      13 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `libjvm.dylib`                   |
| 0.9% |      12 | `InstanceKlass::find_method_index`                                                                                                                       | `libjvm.dylib`                   |
| 0.8% |      11 | `PhaseChaitin::elide_copy`                                                                                                                               | `libjvm.dylib`                   |
| 0.8% |      11 | `PhaseChaitin::gather_lrg_masks`                                                                                                                         | `libjvm.dylib`                   |
| 0.7% |       9 | `IntervalWalker::walk_to`                                                                                                                                | `libjvm.dylib`                   |
| 0.7% |       9 | `checkNotNullParameter(Object, String)`                                                                                                                  | `kotlin.jvm.internal.Intrinsics` |
| 0.7% |       9 | `fwd_copy_again`                                                                                                                                         | `libjvm.dylib`                   |
| 0.7% |       9 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                                                   | `libjvm.dylib`                   |
| 0.6% |       8 | `PhaseIterGVN::add_users_to_worklist`                                                                                                                    | `libjvm.dylib`                   |
| 0.6% |       8 | `Unique_Node_List::remove`                                                                                                                               | `libjvm.dylib`                   |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Compiler

|    % | Samples | Function                                    | Location       |
| ---: | ------: | ------------------------------------------- | -------------- |
| 1.5% |      21 | `IndexSetIterator::advance_and_next`        | `libjvm.dylib` |
| 1.2% |      17 | `PhaseChaitin::build_ifg_physical`          | `libjvm.dylib` |
| 1.0% |      14 | `PhaseChaitin::Split`                       | `libjvm.dylib` |
| 1.0% |      14 | `PhaseIdealLoop::build_loop_late_post_work` | `libjvm.dylib` |
| 0.8% |      11 | `PhaseChaitin::elide_copy`                  | `libjvm.dylib` |
| 0.8% |      11 | `PhaseChaitin::gather_lrg_masks`            | `libjvm.dylib` |
| 0.7% |       9 | `IntervalWalker::walk_to`                   | `libjvm.dylib` |
| 0.6% |       8 | `PhaseIterGVN::add_users_to_worklist`       | `libjvm.dylib` |
| 0.6% |       8 | `Unique_Node_List::remove`                  | `libjvm.dylib` |
| 0.5% |       7 | `Compile::identify_useful_nodes`            | `libjvm.dylib` |
| 0.5% |       7 | `PhaseIdealLoop::build_loop_late`           | `libjvm.dylib` |
| 0.5% |       7 | `ciObjectFactory::get_metadata`             | `libjvm.dylib` |
| 0.4% |       6 | `LIR_OpVisitState::visit`                   | `libjvm.dylib` |
| 0.4% |       6 | `PhaseIdealLoop::build_loop_early`          | `libjvm.dylib` |
| 0.4% |       6 | `PhaseLive::add_liveout`                    | `libjvm.dylib` |
| 0.4% |       5 | `IndexSet::initialize`                      | `libjvm.dylib` |
| 0.4% |       5 | `LinearScan::assign_reg_num`                | `libjvm.dylib` |
| 0.4% |       5 | `LinearScan::build_intervals`               | `libjvm.dylib` |
| 0.4% |       5 | `LinearScanWalker::alloc_free_reg`          | `libjvm.dylib` |
| 0.4% |       5 | `Matcher::xform`                            | `libjvm.dylib` |

##### Native

|    % | Samples | Function                                                                                                                                                 | Location                   |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| 3.2% |      44 | `inflate_fast`                                                                                                                                           | `libzip.dylib`             |
| 2.9% |      40 | `tlv_get_addr`                                                                                                                                           | `libdyld.dylib`            |
| 1.8% |      25 | `__psynch_mutexwait`                                                                                                                                     | `libsystem_kernel.dylib`   |
| 1.8% |      24 | `SymbolTable::do_lookup`                                                                                                                                 | `libjvm.dylib`             |
| 1.7% |      23 | `__psynch_cvwait`                                                                                                                                        | `libsystem_kernel.dylib`   |
| 1.4% |      19 | `pthread_jit_write_protect_np`                                                                                                                           | `libsystem_pthread.dylib`  |
| 1.0% |      13 | `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` | `libjvm.dylib`             |
| 0.9% |      12 | `InstanceKlass::find_method_index`                                                                                                                       | `libjvm.dylib`             |
| 0.7% |       9 | `fwd_copy_again`                                                                                                                                         | `libjvm.dylib`             |
| 0.6% |       8 | `resource_allocate_bytes`                                                                                                                                | `libjvm.dylib`             |
| 0.6% |       8 | `sys_icache_invalidate`                                                                                                                                  | `libsystem_platform.dylib` |
| 0.4% |       6 | `Arena::contains`                                                                                                                                        | `libjvm.dylib`             |
| 0.4% |       6 | `_platform_memmove`                                                                                                                                      | `libsystem_platform.dylib` |
| 0.4% |       6 | `inflate`                                                                                                                                                | `libzip.dylib`             |
| 0.4% |       5 | `Dictionary::find`                                                                                                                                       | `libjvm.dylib`             |
| 0.4% |       5 | `SymbolTable::lookup_only`                                                                                                                               | `libjvm.dylib`             |
| 0.4% |       5 | `_platform_memset`                                                                                                                                       | `libsystem_platform.dylib` |
| 0.4% |       5 | `bsearch`                                                                                                                                                | `libsystem_c.dylib`        |
| 0.4% |       5 | `inflate_table`                                                                                                                                          | `libzip.dylib`             |
| 0.4% |       5 | `vmSymbols::find_sid`                                                                                                                                    | `libjvm.dylib`             |

##### Ours

|    % | Samples | Function                                                                                                                                                                                                                                    | Location                                                                                                           |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 0.1% |       2 | `getNonDispatchParameters(IrFunction)`                                                                                                                                                                                                      | `org.jetbrains.kotlin.ir.util.IrUtilsKt`                                                                           |
| 0.1% |       1 | `<init>()`                                                                                                                                                                                                                                  | `org.jetbrains.kotlin.fir.symbols.impl.FirVariableSymbol`                                                          |
| 0.1% |       1 | `<init>()`                                                                                                                                                                                                                                  | `org.jetbrains.kotlin.ir.expressions.IrExpression`                                                                 |
| 0.1% |       1 | `<init>(CodedInputStream, ExtensionRegistryLite)`                                                                                                                                                                                           | `org.jetbrains.kotlin.metadata.ProtoBuf$Function`                                                                  |
| 0.1% |       1 | `<init>(ConeTypeApproximator, TypeApproximatorConfiguration)`                                                                                                                                                                               | `org.jetbrains.kotlin.fir.types.ConeTypeApproximator$$Lambda.0x000000800168fdb8`                                   |
| 0.1% |       1 | `<init>(FqName, FqName, Name, ClassId, FqName)`                                                                                                                                                                                             | `org.jetbrains.kotlin.name.CallableId`                                                                             |
| 0.1% |       1 | `<init>(NameResolver, TypeTable, VersionRequirementTable, FirModuleData, FqName, FqName, FirTypeDeserializer, AnnotationDeserializer, FirConstDeserializer, FirKDocDeserializer, DeserializedContainerSource, FirRegularClassSymbol, List)` | `org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext`                                               |
| 0.1% |       1 | `<init>(SmartList$1)`                                                                                                                                                                                                                       | `org.jetbrains.kotlin.utils.SmartList$SingletonIteratorBase`                                                       |
| 0.1% |       1 | `<init>(String, MethodNode, Interpreter, boolean, Function2, int, DefaultConstructorMarker)`                                                                                                                                                | `org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer`                                              |
| 0.1% |       1 | `<init>(Type, KotlinTypeMarker)`                                                                                                                                                                                                            | `org.jetbrains.kotlin.codegen.StackValue$OnStack`                                                                  |
| 0.1% |       1 | `<init>(int, int)`                                                                                                                                                                                                                          | `org.jetbrains.org.objectweb.asm.tree.analysis.Frame`                                                              |
| 0.1% |       1 | `accept(IrVisitor, Object)`                                                                                                                                                                                                                 | `org.jetbrains.kotlin.ir.expressions.IrConst`                                                                      |
| 0.1% |       1 | `accept(IrVisitor, Object)`                                                                                                                                                                                                                 | `org.jetbrains.kotlin.ir.expressions.IrReturn`                                                                     |
| 0.1% |       1 | `acceptChildren(FirVisitor, Object)`                                                                                                                                                                                                        | `org.jetbrains.kotlin.fir.expressions.impl.FirReturnExpressionImpl`                                                |
| 0.1% |       1 | `addNonLocalTowerDataElements(List)`                                                                                                                                                                                                        | `org.jetbrains.kotlin.fir.declarations.FirTowerDataContext`                                                        |
| 0.1% |       1 | `addPossibleNewConstraint(TypeVariableMarker, Constraint)`                                                                                                                                                                                  | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |
| 0.1% |       1 | `analyze()`                                                                                                                                                                                                                                 | `org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`                                                    |
| 0.1% |       1 | `approximateParametrizedType$lambda$0(AbstractTypeApproximator, TypeApproximatorConfiguration, AbstractTypeApproximator$Cache, KotlinTypeMarker, int)`                                                                                      | `org.jetbrains.kotlin.types.AbstractTypeApproximator`                                                              |
| 0.1% |       1 | `check(CheckerContext, DiagnosticReporter, FirAnnotationCall)`                                                                                                                                                                              | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirAnnotationExpressionChecker`                             |
| 0.1% |       1 | `check(CheckerContext, DiagnosticReporter, FirDeclaration)`                                                                                                                                                                                 | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirCyclicTypeBoundsChecker`                                |

##### Standard library

|    % | Samples | Function                                      | Location                                      |
| ---: | ------: | --------------------------------------------- | --------------------------------------------- |
| 0.7% |       9 | `checkNotNullParameter(Object, String)`       | `kotlin.jvm.internal.Intrinsics`              |
| 0.3% |       4 | `sanitizeStackTrace(Throwable)`               | `kotlin.jvm.internal.Intrinsics`              |
| 0.1% |       2 | `equals(Object)`                              | `java.lang.Object`                            |
| 0.1% |       2 | `newNode(int, Object, Object, HashMap$Node)`  | `java.util.LinkedHashMap`                     |
| 0.1% |       2 | `next()`                                      | `java.util.ArrayList$Itr`                     |
| 0.1% |       1 | `<init>()`                                    | `java.util.ArrayList`                         |
| 0.1% |       1 | `<init>()`                                    | `java.util.HashMap`                           |
| 0.1% |       1 | `<init>(InputStream, Object, Charset)`        | `sun.nio.cs.StreamDecoder`                    |
| 0.1% |       1 | `<init>(KClassImpl)`                          | `kotlin.reflect.jvm.internal.KClassImpl$Data` |
| 0.1% |       1 | `<init>(Label)`                               | `jdk.internal.org.objectweb.asm.Frame`        |
| 0.1% |       1 | `<init>(boolean)`                             | `java.util.zip.Inflater`                      |
| 0.1% |       1 | `<init>(int, float, int)`                     | `java.util.concurrent.ConcurrentHashMap`      |
| 0.1% |       1 | `addType(String)`                             | `jdk.internal.org.objectweb.asm.SymbolTable`  |
| 0.1% |       1 | `areEqual(Object, Object)`                    | `kotlin.jvm.internal.Intrinsics`              |
| 0.1% |       1 | `asTypeCached(MethodType)`                    | `java.lang.invoke.MethodHandle`               |
| 0.1% |       1 | `checkAndAddEntry(int, int, ZipCoder)`        | `java.util.zip.ZipFile$Source`                |
| 0.1% |       1 | `checkIndex(int, int)`                        | `java.util.Objects`                           |
| 0.1% |       1 | `checkNotNull(Object)`                        | `kotlin.jvm.internal.Intrinsics`              |
| 0.1% |       1 | `checkNotNull(Object, String)`                | `kotlin.jvm.internal.Intrinsics`              |
| 0.1% |       1 | `checkNotNullExpressionValue(Object, String)` | `kotlin.jvm.internal.Intrinsics`              |

##### Garbage collector

|    % | Samples | Function                                                                                                                     | Location       |
| ---: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 0.7% |       9 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                       | `libjvm.dylib` |
| 0.4% |       5 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `libjvm.dylib` |
| 0.3% |       4 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                               | `libjvm.dylib` |
| 0.2% |       3 | `G1CardSet::add_to_howl`                                                                                                     | `libjvm.dylib` |
| 0.2% |       3 | `G1CodeRootSet::add`                                                                                                         | `libjvm.dylib` |
| 0.2% |       3 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                                                     | `libjvm.dylib` |
| 0.1% |       2 | `G1CardSet::add_card`                                                                                                        | `libjvm.dylib` |
| 0.1% |       2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`                                            | `libjvm.dylib` |
| 0.1% |       2 | `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>`                      | `libjvm.dylib` |
| 0.1% |       1 | `G1CMIsAliveClosure::do_object_b`                                                                                            | `libjvm.dylib` |
| 0.1% |       1 | `G1CardSetHashTable::get_or_add`                                                                                             | `libjvm.dylib` |
| 0.1% |       1 | `G1ConcurrentMark::mark_in_bitmap`                                                                                           | `libjvm.dylib` |
| 0.1% |       1 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                                            | `libjvm.dylib` |
| 0.1% |       1 | `G1ParScanThreadState::trim_queue_to_threshold`                                                                              | `libjvm.dylib` |
| 0.1% |       1 | `g1_post_barrier_slow`                                                                                                       | `<unknown>`    |
| 0.1% |       1 | `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>`                                                                     | `libjvm.dylib` |
| 0.1% |       1 | `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>`                               | `libjvm.dylib` |

##### JIT

|    % | Samples | Function                     | Location    |
| ---: | ------: | ---------------------------- | ----------- |
| 0.4% |       6 | `I2C/C2I adapters(0xb)`      | `<unknown>` |
| 0.1% |       2 | `I2C/C2I adapters(0xba)`     | `<unknown>` |
| 0.1% |       2 | `I2C/C2I adapters(0xbb)`     | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbaaaab)` | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbba)`    | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbb)`    | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbbb)`   | `<unknown>` |
| 0.1% |       1 | `vtable stub`                | `<unknown>` |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `checkNotNullParameter(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       9 | `kotlin.jvm.internal.Intrinsics:130` |

##### `sanitizeStackTrace(Throwable)` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       4 | `kotlin.jvm.internal.Intrinsics:253` |

##### `getNonDispatchParameters(IrFunction)` (`org.jetbrains.kotlin.ir.util.IrUtilsKt`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       2 | `org.jetbrains.kotlin.ir.util.IrUtilsKt:219` |

##### `equals(Object)` (`java.lang.Object`)

|      % | Samples | Location               |
| -----: | ------: | ---------------------- |
| 100.0% |       2 | `java.lang.Object:164` |

##### `newNode(int, Object, Object, HashMap$Node)` (`java.util.LinkedHashMap`)

|      % | Samples | Location                      |
| -----: | ------: | ----------------------------- |
| 100.0% |       2 | `java.util.LinkedHashMap:281` |

##### `next()` (`java.util.ArrayList$Itr`)

|      % | Samples | Location                       |
| -----: | ------: | ------------------------------ |
| 100.0% |       2 | `java.util.ArrayList$Itr:1049` |

##### `<init>()` (`org.jetbrains.kotlin.fir.symbols.impl.FirVariableSymbol`)

|      % | Samples | Location                                                     |
| -----: | ------: | ------------------------------------------------------------ |
| 100.0% |       1 | `org.jetbrains.kotlin.fir.symbols.impl.FirVariableSymbol:27` |

##### `<init>()` (`org.jetbrains.kotlin.ir.expressions.IrExpression`)

|      % | Samples | Location                                              |
| -----: | ------: | ----------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.ir.expressions.IrExpression:19` |

##### `<init>(CodedInputStream, ExtensionRegistryLite)` (`org.jetbrains.kotlin.metadata.ProtoBuf$Function`)

|      % | Samples | Location                                                |
| -----: | ------: | ------------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.metadata.ProtoBuf$Function:16542` |

##### `<init>(FqName, FqName, Name, ClassId, FqName)` (`org.jetbrains.kotlin.name.CallableId`)

|      % | Samples | Location                                  |
| -----: | ------: | ----------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.name.CallableId:45` |

##### `<init>(NameResolver, TypeTable, VersionRequirementTable, FirModuleData, FqName, FqName, FirTypeDeserializer, AnnotationDeserializer, FirConstDeserializer, FirKDocDeserializer, DeserializedContainerSource, FirRegularClassSymbol, List)` (`org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext`)

|      % | Samples | Location                                                                |
| -----: | ------: | ----------------------------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext:43` |

##### `<init>(SmartList$1)` (`org.jetbrains.kotlin.utils.SmartList$SingletonIteratorBase`)

|      % | Samples | Location                                                         |
| -----: | ------: | ---------------------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.utils.SmartList$SingletonIteratorBase:238` |

##### `<init>(String, MethodNode, Interpreter, boolean, Function2, int, DefaultConstructorMarker)` (`org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer`)

|      % | Samples | Location                                                                 |
| -----: | ------: | ------------------------------------------------------------------------ |
| 100.0% |       1 | `org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer:47` |

##### `<init>(Type, KotlinTypeMarker)` (`org.jetbrains.kotlin.codegen.StackValue$OnStack`)

|      % | Samples | Location                                              |
| -----: | ------: | ----------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.codegen.StackValue$OnStack:407` |

##### `<init>(int, int)` (`org.jetbrains.org.objectweb.asm.tree.analysis.Frame`)

|      % | Samples | Location                                                 |
| -----: | ------: | -------------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.org.objectweb.asm.tree.analysis.Frame:96` |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrConst`)

|      % | Samples | Location                                         |
| -----: | ------: | ------------------------------------------------ |
| 100.0% |       1 | `org.jetbrains.kotlin.ir.expressions.IrConst:22` |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrReturn`)

|      % | Samples | Location                                          |
| -----: | ------: | ------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.ir.expressions.IrReturn:24` |

##### `acceptChildren(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.impl.FirReturnExpressionImpl`)

|      % | Samples | Location                                                               |
| -----: | ------: | ---------------------------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.fir.expressions.impl.FirReturnExpressionImpl:40` |

##### `addNonLocalTowerDataElements(List)` (`org.jetbrains.kotlin.fir.declarations.FirTowerDataContext`)

|      % | Samples | Location                                                        |
| -----: | ------: | --------------------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.fir.declarations.FirTowerDataContext:131` |

##### `addPossibleNewConstraint(TypeVariableMarker, Constraint)` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector`)

|      % | Samples | Location                                                                                                               |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector:289` |

##### `analyze()` (`org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`)

|      % | Samples | Location                                                           |
| -----: | ------: | ------------------------------------------------------------------ |
| 100.0% |       1 | `org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer:51` |

##### `approximateParametrizedType$lambda$0(AbstractTypeApproximator, TypeApproximatorConfiguration, AbstractTypeApproximator$Cache, KotlinTypeMarker, int)` (`org.jetbrains.kotlin.types.AbstractTypeApproximator`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.types.AbstractTypeApproximator:763` |

##### `check(CheckerContext, DiagnosticReporter, FirAnnotationCall)` (`org.jetbrains.kotlin.fir.analysis.checkers.expression.FirAnnotationExpressionChecker`)

|      % | Samples | Location                                                                                  |
| -----: | ------: | ----------------------------------------------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirAnnotationExpressionChecker:57` |

##### `check(CheckerContext, DiagnosticReporter, FirDeclaration)` (`org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirCyclicTypeBoundsChecker`)

|      % | Samples | Location                                                                               |
| -----: | ------: | -------------------------------------------------------------------------------------- |
| 100.0% |       1 | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirCyclicTypeBoundsChecker:23` |

##### `<init>()` (`java.util.ArrayList`)

|      % | Samples | Location                  |
| -----: | ------: | ------------------------- |
| 100.0% |       1 | `java.util.ArrayList:169` |

##### `<init>()` (`java.util.HashMap`)

|      % | Samples | Location                |
| -----: | ------: | ----------------------- |
| 100.0% |       1 | `java.util.HashMap:478` |

##### `<init>(InputStream, Object, Charset)` (`sun.nio.cs.StreamDecoder`)

|      % | Samples | Location                       |
| -----: | ------: | ------------------------------ |
| 100.0% |       1 | `sun.nio.cs.StreamDecoder:308` |

##### `<init>(KClassImpl)` (`kotlin.reflect.jvm.internal.KClassImpl$Data`)

|      % | Samples | Location                                          |
| -----: | ------: | ------------------------------------------------- |
| 100.0% |       1 | `kotlin.reflect.jvm.internal.KClassImpl$Data:234` |

##### `<init>(Label)` (`jdk.internal.org.objectweb.asm.Frame`)

|      % | Samples | Location                                   |
| -----: | ------: | ------------------------------------------ |
| 100.0% |       1 | `jdk.internal.org.objectweb.asm.Frame:275` |

##### `<init>(boolean)` (`java.util.zip.Inflater`)

|      % | Samples | Location                     |
| -----: | ------: | ---------------------------- |
| 100.0% |       1 | `java.util.zip.Inflater:133` |

##### `<init>(int, float, int)` (`java.util.concurrent.ConcurrentHashMap`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       1 | `java.util.concurrent.ConcurrentHashMap:900` |

##### `addType(String)` (`jdk.internal.org.objectweb.asm.SymbolTable`)

|      % | Samples | Location                                          |
| -----: | ------: | ------------------------------------------------- |
| 100.0% |       1 | `jdk.internal.org.objectweb.asm.SymbolTable:1180` |

##### `areEqual(Object, Object)` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       1 | `kotlin.jvm.internal.Intrinsics:169` |

##### `asTypeCached(MethodType)` (`java.lang.invoke.MethodHandle`)

|      % | Samples | Location                            |
| -----: | ------: | ----------------------------------- |
| 100.0% |       1 | `java.lang.invoke.MethodHandle:874` |

##### `checkAndAddEntry(int, int, ZipCoder)` (`java.util.zip.ZipFile$Source`)

|      % | Samples | Location                            |
| -----: | ------: | ----------------------------------- |
| 100.0% |       1 | `java.util.zip.ZipFile$Source:1274` |

##### `checkIndex(int, int)` (`java.util.Objects`)

|      % | Samples | Location                |
| -----: | ------: | ----------------------- |
| 100.0% |       1 | `java.util.Objects:385` |

##### `checkNotNull(Object)` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Location                            |
| -----: | ------: | ----------------------------------- |
| 100.0% |       1 | `kotlin.jvm.internal.Intrinsics:24` |

##### `checkNotNull(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Location                            |
| -----: | ------: | ----------------------------------- |
| 100.0% |       1 | `kotlin.jvm.internal.Intrinsics:30` |

##### `checkNotNullExpressionValue(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Location                            |
| -----: | ------: | ----------------------------------- |
| 100.0% |       1 | `kotlin.jvm.internal.Intrinsics:92` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `inflate_fast` (`libzip.dylib`)

|      % | Samples | Caller                                          | Location       |
| -----: | ------: | ----------------------------------------------- | -------------- |
| 100.0% |      44 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `libzip.dylib` |

##### `tlv_get_addr` (`libdyld.dylib`)

|    % | Samples | Caller                                         | Location       |
| ---: | ------: | ---------------------------------------------- | -------------- |
| 7.5% |       3 | `LinearScan::build_intervals`                  | `libjvm.dylib` |
| 5.0% |       2 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |
| 5.0% |       2 | `GraphBuilder::invoke`                         | `libjvm.dylib` |
| 5.0% |       2 | `TypeInterfaces::intersection_with`            | `libjvm.dylib` |
| 2.5% |       1 | `AddPNode::Identity`                           | `libjvm.dylib` |

##### `__psynch_mutexwait` (`libsystem_kernel.dylib`)

|      % | Samples | Caller                              | Location                  |
| -----: | ------: | ----------------------------------- | ------------------------- |
| 100.0% |      25 | `_pthread_mutex_firstfit_lock_slow` | `libsystem_pthread.dylib` |

##### `SymbolTable::do_lookup` (`libjvm.dylib`)

|     % | Samples | Caller                                         | Location       |
| ----: | ------: | ---------------------------------------------- | -------------- |
| 75.0% |      18 | `SymbolTable::lookup_only`                     | `libjvm.dylib` |
| 16.7% |       4 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |
|  8.3% |       2 | `SymbolTable::new_symbol`                      | `libjvm.dylib` |

##### `__psynch_cvwait` (`libsystem_kernel.dylib`)

|      % | Samples | Caller                  | Location       |
| -----: | ------: | ----------------------- | -------------- |
| 100.0% |      23 | `PlatformMonitor::wait` | `libjvm.dylib` |

##### `IndexSetIterator::advance_and_next` (`libjvm.dylib`)

|     % | Samples | Caller                             | Location       |
| ----: | ------: | ---------------------------------- | -------------- |
| 19.0% |       4 | `PhaseChaitin::Select`             | `libjvm.dylib` |
| 19.0% |       4 | `PhaseChaitin::build_ifg_physical` | `libjvm.dylib` |
| 19.0% |       4 | `PhaseIFG::SquareUp`               | `libjvm.dylib` |
| 14.3% |       3 | `PhaseIFG::re_insert`              | `libjvm.dylib` |
|  9.5% |       2 | `PhaseIFG::effective_degree`       | `libjvm.dylib` |

##### `pthread_jit_write_protect_np` (`libsystem_pthread.dylib`)

|     % | Samples | Caller                                   | Location               |
| ----: | ------: | ---------------------------------------- | ---------------------- |
| 26.3% |       5 | `jni_GetPrimitiveArrayCritical`          | `libjvm.dylib`         |
| 10.5% |       2 | `InterpreterRuntime::anewarray`          | `libjvm.dylib`         |
| 10.5% |       2 | `Unsafe_AllocateInstance`                | `libjvm.dylib`         |
|  5.3% |       1 | `<init>(String, int)`                    | `java.math.BigInteger` |
|  5.3% |       1 | `InterpreterRuntime::resolve_from_cache` | `libjvm.dylib`         |

##### `PhaseChaitin::build_ifg_physical` (`libjvm.dylib`)

|      % | Samples | Caller                            | Location       |
| -----: | ------: | --------------------------------- | -------------- |
| 100.0% |      17 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseChaitin::Split` (`libjvm.dylib`)

|      % | Samples | Caller                            | Location       |
| -----: | ------: | --------------------------------- | -------------- |
| 100.0% |      14 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`libjvm.dylib`)

|      % | Samples | Caller                            | Location       |
| -----: | ------: | --------------------------------- | -------------- |
| 100.0% |      14 | `PhaseIdealLoop::build_loop_late` | `libjvm.dylib` |

##### `DIR_Chunk* GrowableArrayWithAllocator<DIR_Chunk*, GrowableArray<DIR_Chunk*>>::insert_sorted<&DIR_Chunk::compare(DIR_Chunk* const&, DIR_Chunk* const&)>` (`libjvm.dylib`)

|     % | Samples | Caller                                             | Location       |
| ----: | ------: | -------------------------------------------------- | -------------- |
| 92.3% |      12 | `DebugInformationRecorder::describe_scope`         | `libjvm.dylib` |
|  7.7% |       1 | `DebugInformationRecorder::serialize_scope_values` | `libjvm.dylib` |

##### `InstanceKlass::find_method_index` (`libjvm.dylib`)

|     % | Samples | Caller                                  | Location       |
| ----: | ------: | --------------------------------------- | -------------- |
| 75.0% |       9 | `InstanceKlass::uncached_lookup_method` | `libjvm.dylib` |
| 25.0% |       3 | `InstanceKlass::find_method`            | `libjvm.dylib` |

##### `PhaseChaitin::elide_copy` (`libjvm.dylib`)

|      % | Samples | Caller                                     | Location       |
| -----: | ------: | ------------------------------------------ | -------------- |
| 100.0% |      11 | `PhaseChaitin::post_allocate_copy_removal` | `libjvm.dylib` |

##### `PhaseChaitin::gather_lrg_masks` (`libjvm.dylib`)

|      % | Samples | Caller                            | Location       |
| -----: | ------: | --------------------------------- | -------------- |
| 100.0% |      11 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `IntervalWalker::walk_to` (`libjvm.dylib`)

|     % | Samples | Caller                           | Location       |
| ----: | ------: | -------------------------------- | -------------- |
| 66.7% |       6 | `IntervalWalker::walk_to`        | `libjvm.dylib` |
| 22.2% |       2 | `LinearScan::allocate_registers` | `libjvm.dylib` |
| 11.1% |       1 | `LinearScan::compute_oop_map`    | `libjvm.dylib` |

##### `checkNotNullParameter(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Caller                                      | Location                                                  |
| ----: | ------: | ------------------------------------------- | --------------------------------------------------------- |
| 11.1% |       1 | `<init>(FqName, FqName, Name)`              | `org.jetbrains.kotlin.name.CallableId`                    |
| 11.1% |       1 | `<init>(FqName, Name)`                      | `org.jetbrains.kotlin.name.CallableId`                    |
| 11.1% |       1 | `buildLazyValueForMap(JavaAnnotationOwner)` | `org.jetbrains.kotlin.load.java.structure.JavaElementsKt` |
| 11.1% |       1 | `compactIfPossible(List)`                   | `org.jetbrains.kotlin.utils.CollectionsKt`                |
| 11.1% |       1 | `getOrCreateKotlinClass(Class)`             | `kotlin.reflect.jvm.internal.CachesKt`                    |

##### `fwd_copy_again` (`libjvm.dylib`)

|     % | Samples | Caller                                          | Location       |
| ----: | ------: | ----------------------------------------------- | -------------- |
| 88.9% |       8 | `G1ParScanThreadState::trim_queue_to_threshold` | `libjvm.dylib` |
| 11.1% |       1 | `CodeBuffer::copy_code_to`                      | `libjvm.dylib` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`)

|     % | Samples | Caller                                                                            | Location       |
| ----: | ------: | --------------------------------------------------------------------------------- | -------------- |
| 88.9% |       8 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`          | `libjvm.dylib` |
| 11.1% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `libjvm.dylib` |

##### `PhaseIterGVN::add_users_to_worklist` (`libjvm.dylib`)

|     % | Samples | Caller                        | Location       |
| ----: | ------: | ----------------------------- | -------------- |
| 37.5% |       3 | `PhaseIterGVN::transform_old` | `libjvm.dylib` |
| 25.0% |       2 | `PhaseIterGVN::PhaseIterGVN`  | `libjvm.dylib` |
| 12.5% |       1 | `Compile::Optimize`           | `libjvm.dylib` |
| 12.5% |       1 | `IfNode::dominated_by`        | `libjvm.dylib` |
| 12.5% |       1 | `Node::remove_dead_region`    | `libjvm.dylib` |

##### `Unique_Node_List::remove` (`libjvm.dylib`)

|      % | Samples | Caller                                    | Location       |
| -----: | ------: | ----------------------------------------- | -------------- |
| 100.0% |       8 | `PhaseIterGVN::remove_globally_dead_node` | `libjvm.dylib` |

##### `resource_allocate_bytes` (`libjvm.dylib`)

|     % | Samples | Caller                                       | Location       |
| ----: | ------: | -------------------------------------------- | -------------- |
| 12.5% |       1 | `BlockBegin::BlockBegin`                     | `libjvm.dylib` |
| 12.5% |       1 | `CompiledMethod::cleanup_inline_caches_impl` | `libjvm.dylib` |
| 12.5% |       1 | `Interval::new_split_child`                  | `libjvm.dylib` |
| 12.5% |       1 | `LinearScan::compute_debug_info_for_scope`   | `libjvm.dylib` |
| 12.5% |       1 | `LinearScanWalker::split_before_usage`       | `libjvm.dylib` |

##### `sys_icache_invalidate` (`libsystem_platform.dylib`)

|     % | Samples | Caller                                        | Location       |
| ----: | ------: | --------------------------------------------- | -------------- |
| 37.5% |       3 | `CompiledIC::set_to_monomorphic`              | `libjvm.dylib` |
| 25.0% |       2 | `nmethod::oops_do_process_weak`               | `libjvm.dylib` |
| 12.5% |       1 | `CodeBuffer::copy_code_to`                    | `libjvm.dylib` |
| 12.5% |       1 | `CodeCache::make_marked_nmethods_deoptimized` | `libjvm.dylib` |
| 12.5% |       1 | `nmethod::nmethod`                            | `libjvm.dylib` |

##### `Compile::identify_useful_nodes` (`libjvm.dylib`)

|     % | Samples | Caller                                        | Location       |
| ----: | ------: | --------------------------------------------- | -------------- |
| 71.4% |       5 | `PhaseRemoveUseless::PhaseRemoveUseless`      | `libjvm.dylib` |
| 28.6% |       2 | `Matcher::specialize_generic_vector_operands` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_late` (`libjvm.dylib`)

|      % | Samples | Caller                               | Location       |
| -----: | ------: | ------------------------------------ | -------------- |
| 100.0% |       7 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `ciObjectFactory::get_metadata` (`libjvm.dylib`)

|     % | Samples | Caller                           | Location       |
| ----: | ------: | -------------------------------- | -------------- |
| 28.6% |       2 | `ciBytecodeStream::get_method`   | `libjvm.dylib` |
| 28.6% |       2 | `ciEnv::get_klass_by_index_impl` | `libjvm.dylib` |
| 28.6% |       2 | `ciEnv::get_klass_by_name_impl`  | `libjvm.dylib` |
| 14.3% |       1 | `ciMethod::ensure_method_data`   | `libjvm.dylib` |

##### `LIR_OpVisitState::visit` (`libjvm.dylib`)

|     % | Samples | Caller                        | Location       |
| ----: | ------: | ----------------------------- | -------------- |
| 50.0% |       3 | `LinearScan::assign_reg_num`  | `libjvm.dylib` |
| 33.3% |       2 | `LinearScan::do_linear_scan`  | `libjvm.dylib` |
| 16.7% |       1 | `LinearScan::build_intervals` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_early` (`libjvm.dylib`)

|      % | Samples | Caller                               | Location       |
| -----: | ------: | ------------------------------------ | -------------- |
| 100.0% |       6 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `PhaseLive::add_liveout` (`libjvm.dylib`)

|      % | Samples | Caller               | Location       |
| -----: | ------: | -------------------- | -------------- |
| 100.0% |       6 | `PhaseLive::compute` | `libjvm.dylib` |

##### `Arena::contains` (`libjvm.dylib`)

|      % | Samples | Caller           | Location       |
| -----: | ------: | ---------------- | -------------- |
| 100.0% |       6 | `Matcher::xform` | `libjvm.dylib` |

##### `_platform_memmove` (`libsystem_platform.dylib`)

|     % | Samples | Caller                                    | Location        |
| ----: | ------: | ----------------------------------------- | --------------- |
| 33.3% |       2 | `inflate`                                 | `libzip.dylib`  |
| 16.7% |       1 | `CompileBroker::update_compile_perf_data` | `libjvm.dylib`  |
| 16.7% |       1 | `Java_java_lang_ClassLoader_defineClass1` | `libjava.dylib` |
| 16.7% |       1 | `PhaseIdealLoop::set_idom`                | `libjvm.dylib`  |
| 16.7% |       1 | `PhaseOutput::Output`                     | `libjvm.dylib`  |

##### `inflate` (`libzip.dylib`)

|      % | Samples | Caller                                          | Location       |
| -----: | ------: | ----------------------------------------------- | -------------- |
| 100.0% |       6 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `libzip.dylib` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|     % | Samples | Caller                                                                                                                              | Location                                                           |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| 16.7% |       1 | `buildParameters()`                                                                                                                 | `org.jetbrains.kotlin.codegen.inline.ParametersBuilder`            |
| 16.7% |       1 | `equals(Object)`                                                                                                                    | `org.jetbrains.kotlin.load.java.structure.impl.JavaElementImpl`    |
| 16.7% |       1 | `getChild(KtSourceElement, Set, int, int, boolean)`                                                                                 | `org.jetbrains.kotlin.fir.analysis.FirSourceUtilsKt`               |
| 16.7% |       1 | `loadFunction$default(FirMemberDeserializer, ProtoBuf$Function, ProtoBuf$Class, FirClassSymbol, FirDeclarationOrigin, int, Object)` | `org.jetbrains.kotlin.fir.deserialization.FirMemberDeserializer`   |
| 16.7% |       1 | `prepareImplicitArgument(ConeResolutionAtom, ConeKotlinType, FirSession)`                                                           | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStagesKt` |

##### `IndexSet::initialize` (`libjvm.dylib`)

|     % | Samples | Caller               | Location       |
| ----: | ------: | -------------------- | -------------- |
| 60.0% |       3 | `PhaseIFG::init`     | `libjvm.dylib` |
| 40.0% |       2 | `PhaseLive::compute` | `libjvm.dylib` |

##### `LinearScan::assign_reg_num` (`libjvm.dylib`)

|      % | Samples | Caller                       | Location       |
| -----: | ------: | ---------------------------- | -------------- |
| 100.0% |       5 | `LinearScan::do_linear_scan` | `libjvm.dylib` |

##### `LinearScan::build_intervals` (`libjvm.dylib`)

|      % | Samples | Caller                       | Location       |
| -----: | ------: | ---------------------------- | -------------- |
| 100.0% |       5 | `LinearScan::do_linear_scan` | `libjvm.dylib` |

##### `LinearScanWalker::alloc_free_reg` (`libjvm.dylib`)

|      % | Samples | Caller                               | Location       |
| -----: | ------: | ------------------------------------ | -------------- |
| 100.0% |       5 | `LinearScanWalker::activate_current` | `libjvm.dylib` |

##### `Matcher::xform` (`libjvm.dylib`)

|      % | Samples | Caller           | Location       |
| -----: | ------: | ---------------- | -------------- |
| 100.0% |       5 | `Matcher::match` | `libjvm.dylib` |

##### `Dictionary::find` (`libjvm.dylib`)

|     % | Samples | Caller                                                       | Location       |
| ----: | ------: | ------------------------------------------------------------ | -------------- |
| 80.0% |       4 | `SystemDictionary::resolve_instance_class_or_null`           | `libjvm.dylib` |
| 20.0% |       1 | `SystemDictionary::find_constrained_instance_or_array_klass` | `libjvm.dylib` |

##### `SymbolTable::lookup_only` (`libjvm.dylib`)

|      % | Samples | Caller                                         | Location       |
| -----: | ------: | ---------------------------------------------- | -------------- |
| 100.0% |       5 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |

##### `_platform_memset` (`libsystem_platform.dylib`)

|     % | Samples | Caller                                | Location       |
| ----: | ------: | ------------------------------------- | -------------- |
| 20.0% |       1 | `Compilation::build_hir`              | `libjvm.dylib` |
| 20.0% |       1 | `Compile::Code_Gen`                   | `libjvm.dylib` |
| 20.0% |       1 | `GraphBuilder::iterate_all_blocks`    | `libjvm.dylib` |
| 20.0% |       1 | `LinearScan::compute_local_live_sets` | `libjvm.dylib` |
| 20.0% |       1 | `MemAllocator::allocate`              | `libjvm.dylib` |

##### `bsearch` (`libsystem_c.dylib`)

|      % | Samples | Caller                           | Location       |
| -----: | ------: | -------------------------------- | -------------- |
| 100.0% |       5 | `encoding_for_logical_immediate` | `libjvm.dylib` |

##### `inflate_table` (`libzip.dylib`)

|      % | Samples | Caller    | Location       |
| -----: | ------: | --------- | -------------- |
| 100.0% |       5 | `inflate` | `libzip.dylib` |

##### `vmSymbols::find_sid` (`libjvm.dylib`)

|      % | Samples | Caller                        | Location       |
| -----: | ------: | ----------------------------- | -------------- |
| 100.0% |       5 | `ciObjectFactory::get_symbol` | `libjvm.dylib` |

##### `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` (`libjvm.dylib`)

|      % | Samples | Caller                                            | Location       |
| -----: | ------: | ------------------------------------------------- | -------------- |
| 100.0% |       5 | `G1ParScanThreadState::do_copy_to_survivor_space` | `libjvm.dylib` |

##### `sanitizeStackTrace(Throwable)` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller                            | Location                         |
| -----: | ------: | --------------------------------- | -------------------------------- |
| 100.0% |       4 | `throwParameterIsNullNPE(String)` | `kotlin.jvm.internal.Intrinsics` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`)

|      % | Samples | Caller                                         | Location       |
| -----: | ------: | ---------------------------------------------- | -------------- |
| 100.0% |       4 | `void G1CMTask::process_grey_task_entry<true>` | `libjvm.dylib` |

##### `G1CardSet::add_to_howl` (`libjvm.dylib`)

|      % | Samples | Caller                | Location       |
| -----: | ------: | --------------------- | -------------- |
| 100.0% |       3 | `G1CardSet::add_card` | `libjvm.dylib` |

##### `G1CodeRootSet::add` (`libjvm.dylib`)

|      % | Samples | Caller             | Location       |
| -----: | ------: | ------------------ | -------------- |
| 100.0% |       3 | `nmethod::oops_do` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`libjvm.dylib`)

|      % | Samples | Caller                                                                            | Location       |
| -----: | ------: | --------------------------------------------------------------------------------- | -------------- |
| 100.0% |       3 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `libjvm.dylib` |

##### `getNonDispatchParameters(IrFunction)` (`org.jetbrains.kotlin.ir.util.IrUtilsKt`)

|      % | Samples | Caller                                                | Location                                                         |
| -----: | ------: | ----------------------------------------------------- | ---------------------------------------------------------------- |
| 100.0% |       2 | `mapSignature(IrFunction, boolean, boolean, boolean)` | `org.jetbrains.kotlin.backend.jvm.mapping.MethodSignatureMapper` |

##### `equals(Object)` (`java.lang.Object`)

|      % | Samples | Caller                     | Location                         |
| -----: | ------: | -------------------------- | -------------------------------- |
| 100.0% |       2 | `areEqual(Object, Object)` | `kotlin.jvm.internal.Intrinsics` |

##### `newNode(int, Object, Object, HashMap$Node)` (`java.util.LinkedHashMap`)

|      % | Samples | Caller                                          | Location            |
| -----: | ------: | ----------------------------------------------- | ------------------- |
| 100.0% |       2 | `putVal(int, Object, Object, boolean, boolean)` | `java.util.HashMap` |

##### `next()` (`java.util.ArrayList$Itr`)

|     % | Samples | Caller                                                      | Location                                                           |
| ----: | ------: | ----------------------------------------------------------- | ------------------------------------------------------------------ |
| 50.0% |       1 | `convertFunctionContent(IrFunction, FirFunction, FirClass)` | `org.jetbrains.kotlin.fir.backend.generators.ClassMemberGenerator` |
| 50.0% |       1 | `zip(Iterable, Object[])`                                   | `kotlin.collections.CollectionsKt___CollectionsKt`                 |

##### `G1CardSet::add_card` (`libjvm.dylib`)

|      % | Samples | Caller                                                                                                 | Location       |
| -----: | ------: | ------------------------------------------------------------------------------------------------------ | -------------- |
| 100.0% |       2 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`libjvm.dylib`)

|      % | Samples | Caller                                                                             | Location       |
| -----: | ------: | ---------------------------------------------------------------------------------- | -------------- |
| 100.0% |       2 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `libjvm.dylib` |

##### `void OopOopIterateDispatch<G1RootRegionScanClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`)

|      % | Samples | Caller                               | Location       |
| -----: | ------: | ------------------------------------ | -------------- |
| 100.0% |       2 | `G1ConcurrentMark::scan_root_region` | `libjvm.dylib` |

##### `I2C/C2I adapters(0xba)` (`<unknown>`)

|     % | Samples | Caller                              | Location                                                  |
| ----: | ------: | ----------------------------------- | --------------------------------------------------------- |
| 50.0% |       1 | `computeIfAbsent(Object, Function)` | `java.util.concurrent.ConcurrentHashMap`                  |
| 50.0% |       1 | `get(int)`                          | `org.jetbrains.kotlin.metadata.deserialization.TypeTable` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|     % | Samples | Caller                                                     | Location                                                          |
| ----: | ------: | ---------------------------------------------------------- | ----------------------------------------------------------------- |
| 50.0% |       1 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase` |
| 50.0% |       1 | `serializeAnnotation(ClassId, Map)`                        | `org.jetbrains.kotlin.fir.serialization.FirAnnotationSerializer`  |

##### `<init>()` (`org.jetbrains.kotlin.fir.symbols.impl.FirVariableSymbol`)

|      % | Samples | Caller                             | Location                                                  |
| -----: | ------: | ---------------------------------- | --------------------------------------------------------- |
| 100.0% |       1 | `<init>(DefaultConstructorMarker)` | `org.jetbrains.kotlin.fir.symbols.impl.FirVariableSymbol` |

##### `<init>()` (`org.jetbrains.kotlin.ir.expressions.IrExpression`)

|      % | Samples | Caller     | Location                                     |
| -----: | ------: | ---------- | -------------------------------------------- |
| 100.0% |       1 | `<init>()` | `org.jetbrains.kotlin.ir.expressions.IrLoop` |

##### `<init>(CodedInputStream, ExtensionRegistryLite)` (`org.jetbrains.kotlin.metadata.ProtoBuf$Function`)

|      % | Samples | Caller                                                        | Location                                          |
| -----: | ------: | ------------------------------------------------------------- | ------------------------------------------------- |
| 100.0% |       1 | `<init>(CodedInputStream, ExtensionRegistryLite, ProtoBuf$1)` | `org.jetbrains.kotlin.metadata.ProtoBuf$Function` |

##### `<init>(ConeTypeApproximator, TypeApproximatorConfiguration)` (`org.jetbrains.kotlin.fir.types.ConeTypeApproximator$$Lambda.0x000000800168fdb8`)

|      % | Samples | Caller                                     | Location                                     |
| -----: | ------: | ------------------------------------------ | -------------------------------------------- |
| 100.0% |       1 | `newInvokeSpecial(Object, Object, Object)` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `<init>(FqName, FqName, Name, ClassId, FqName)` (`org.jetbrains.kotlin.name.CallableId`)

|      % | Samples | Caller                         | Location                               |
| -----: | ------: | ------------------------------ | -------------------------------------- |
| 100.0% |       1 | `<init>(FqName, FqName, Name)` | `org.jetbrains.kotlin.name.CallableId` |

##### `<init>(NameResolver, TypeTable, VersionRequirementTable, FirModuleData, FqName, FqName, FirTypeDeserializer, AnnotationDeserializer, FirConstDeserializer, FirKDocDeserializer, DeserializedContainerSource, FirRegularClassSymbol, List)` (`org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext`)

|      % | Samples | Caller                                                                                                                                                                                                                                                                                                          | Location                                                                       |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 100.0% |       1 | `createRootContext(NameResolver, TypeTable, FirModuleData, VersionRequirementTable, AnnotationDeserializer, FirTypeDeserializer$FlexibleTypeFactory, FirConstDeserializer, FirKDocDeserializer, FqName, FqName, List, DeserializedContainerSource, FirRegularClassSymbol, EffectiveVisibility, FirBasedSymbol)` | `org.jetbrains.kotlin.fir.deserialization.FirDeserializationContext$Companion` |

##### `<init>(SmartList$1)` (`org.jetbrains.kotlin.utils.SmartList$SingletonIteratorBase`)

|      % | Samples | Caller              | Location                                                 |
| -----: | ------: | ------------------- | -------------------------------------------------------- |
| 100.0% |       1 | `<init>(SmartList)` | `org.jetbrains.kotlin.utils.SmartList$SingletonIterator` |

##### `<init>(String, MethodNode, Interpreter, boolean, Function2, int, DefaultConstructorMarker)` (`org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer`)

|      % | Samples | Caller                          | Location                                                                                   |
| -----: | ------: | ------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `transform(String, MethodNode)` | `org.jetbrains.kotlin.codegen.optimization.RedundantCheckCastEliminationMethodTransformer` |

##### `<init>(Type, KotlinTypeMarker)` (`org.jetbrains.kotlin.codegen.StackValue$OnStack`)

|      % | Samples | Caller                                                                                                   | Location                                                     |
| -----: | ------: | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |       1 | `genOrGetLocal$org_jetbrains_kotlin_backend_jvm_codegen(IrExpression, Type, IrType, BlockInfo, boolean)` | `org.jetbrains.kotlin.backend.jvm.codegen.ExpressionCodegen` |

##### `<init>(int, int)` (`org.jetbrains.org.objectweb.asm.tree.analysis.Frame`)

|      % | Samples | Caller                      | Location                                                              |
| -----: | ------: | --------------------------- | --------------------------------------------------------------------- |
| 100.0% |       1 | `_init_$lambda$0(int, int)` | `org.jetbrains.kotlin.codegen.optimization.common.FastMethodAnalyzer` |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrConst`)

|      % | Samples | Caller                              | Location                                       |
| -----: | ------: | ----------------------------------- | ---------------------------------------------- |
| 100.0% |       1 | `acceptChildren(IrVisitor, Object)` | `org.jetbrains.kotlin.ir.expressions.IrBranch` |

##### `accept(IrVisitor, Object)` (`org.jetbrains.kotlin.ir.expressions.IrReturn`)

|      % | Samples | Caller                              | Location                                          |
| -----: | ------: | ----------------------------------- | ------------------------------------------------- |
| 100.0% |       1 | `acceptChildren(IrVisitor, Object)` | `org.jetbrains.kotlin.ir.expressions.IrBlockBody` |

##### `acceptChildren(FirVisitor, Object)` (`org.jetbrains.kotlin.fir.expressions.impl.FirReturnExpressionImpl`)

|      % | Samples | Caller                          | Location                                                                                                                |
| -----: | ------: | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `visitElement(FirElement, Set)` | `org.jetbrains.kotlin.fir.analysis.collectors.components.ControlFlowAnalysisDiagnosticComponent$LocalPropertyCollector` |

##### `addNonLocalTowerDataElements(List)` (`org.jetbrains.kotlin.fir.declarations.FirTowerDataContext`)

|      % | Samples | Caller                                                                  | Location                                                                        |
| -----: | ------: | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |       1 | `withScopesForClass(FirClass, SessionAndScopeSessionHolder, Function0)` | `org.jetbrains.kotlin.fir.resolve.transformers.body.resolve.BodyResolveContext` |

##### `addPossibleNewConstraint(TypeVariableMarker, Constraint)` (`org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector`)

|      % | Samples | Caller                                                                                  | Location                                                                                                           |
| -----: | ------: | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `addNewIncorporatedConstraint(TypeVariableMarker, KotlinTypeMarker, ConstraintContext)` | `org.jetbrains.kotlin.resolve.calls.inference.components.ConstraintInjector$TypeCheckerStateForConstraintInjector` |

##### `analyze()` (`org.jetbrains.kotlin.codegen.optimization.common.FastAnalyzer`)

|      % | Samples | Caller                                        | Location                                            |
| -----: | ------: | --------------------------------------------- | --------------------------------------------------- |
| 100.0% |       1 | `preprocessNodeBeforeInline(MethodNode, Map)` | `org.jetbrains.kotlin.codegen.inline.MethodInliner` |

##### `approximateParametrizedType$lambda$0(AbstractTypeApproximator, TypeApproximatorConfiguration, AbstractTypeApproximator$Cache, KotlinTypeMarker, int)` (`org.jetbrains.kotlin.types.AbstractTypeApproximator`)

|      % | Samples | Caller     | Location                                                                         |
| -----: | ------: | ---------- | -------------------------------------------------------------------------------- |
| 100.0% |       1 | `invoke()` | `org.jetbrains.kotlin.types.AbstractTypeApproximator$$Lambda.0x000000800169fb60` |

##### `check(CheckerContext, DiagnosticReporter, FirAnnotationCall)` (`org.jetbrains.kotlin.fir.analysis.checkers.expression.FirAnnotationExpressionChecker`)

|      % | Samples | Caller                                                    | Location                                                                               |
| -----: | ------: | --------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 100.0% |       1 | `check(CheckerContext, DiagnosticReporter, FirStatement)` | `org.jetbrains.kotlin.fir.analysis.checkers.expression.FirAnnotationExpressionChecker` |

##### `check(CheckerContext, DiagnosticReporter, FirDeclaration)` (`org.jetbrains.kotlin.fir.analysis.checkers.declaration.FirCyclicTypeBoundsChecker`)

|      % | Samples | Caller                                                   | Location                                                                                        |
| -----: | ------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `visitValueParameter(FirValueParameter, CheckerContext)` | `org.jetbrains.kotlin.fir.analysis.checkers.declaration.DeclarationCheckersDiagnosticComponent` |

##### `<init>()` (`java.util.ArrayList`)

|      % | Samples | Caller                                                                  | Location                                                    |
| -----: | ------: | ----------------------------------------------------------------------- | ----------------------------------------------------------- |
| 100.0% |       1 | `traverseOnce(ControlFlowGraph, PathAwareControlFlowGraphVisitor, Map)` | `org.jetbrains.kotlin.fir.analysis.cfa.util.CfgTraverserKt` |

##### `<init>()` (`java.util.HashMap`)

|      % | Samples | Caller          | Location                             |
| -----: | ------: | --------------- | ------------------------------------ |
| 100.0% |       1 | `parse(String)` | `com.intellij.util.lang.JavaVersion` |

##### `<init>(InputStream, Object, Charset)` (`sun.nio.cs.StreamDecoder`)

|      % | Samples | Caller                                               | Location                   |
| -----: | ------: | ---------------------------------------------------- | -------------------------- |
| 100.0% |       1 | `forInputStreamReader(InputStream, Object, Charset)` | `sun.nio.cs.StreamDecoder` |

##### `<init>(KClassImpl)` (`kotlin.reflect.jvm.internal.KClassImpl$Data`)

|      % | Samples | Caller                      | Location                                 |
| -----: | ------: | --------------------------- | ---------------------------------------- |
| 100.0% |       1 | `data$lambda$0(KClassImpl)` | `kotlin.reflect.jvm.internal.KClassImpl` |

##### `<init>(Label)` (`jdk.internal.org.objectweb.asm.Frame`)

|      % | Samples | Caller              | Location                                      |
| -----: | ------: | ------------------- | --------------------------------------------- |
| 100.0% |       1 | `visitLabel(Label)` | `jdk.internal.org.objectweb.asm.MethodWriter` |

##### `<init>(boolean)` (`java.util.zip.Inflater`)

|      % | Samples | Caller                                                                                | Location                                                          |
| -----: | ------: | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |       1 | `contentsToByteArray$lambda$0(ZipEntryDescription, LargeDynamicMappedBuffer$Mapping)` | `org.jetbrains.kotlin.cli.jvm.compiler.jarfs.ZipImplementationKt` |

##### `<init>(int, float, int)` (`java.util.concurrent.ConcurrentHashMap`)

|      % | Samples | Caller        | Location                                 |
| -----: | ------: | ------------- | ---------------------------------------- |
| 100.0% |       1 | `<init>(int)` | `java.util.concurrent.ConcurrentHashMap` |

##### `addType(String)` (`jdk.internal.org.objectweb.asm.SymbolTable`)

|      % | Samples | Caller                                   | Location                               |
| -----: | ------: | ---------------------------------------- | -------------------------------------- |
| 100.0% |       1 | `execute(int, int, Symbol, SymbolTable)` | `jdk.internal.org.objectweb.asm.Frame` |

##### `areEqual(Object, Object)` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller        | Location                              |
| -----: | ------: | ------------- | ------------------------------------- |
| 100.0% |       1 | `add(Object)` | `org.jetbrains.kotlin.utils.SmartSet` |

##### `asTypeCached(MethodType)` (`java.lang.invoke.MethodHandle`)

|      % | Samples | Caller               | Location                        |
| -----: | ------: | -------------------- | ------------------------------- |
| 100.0% |       1 | `asType(MethodType)` | `java.lang.invoke.MethodHandle` |

##### `checkAndAddEntry(int, int, ZipCoder)` (`java.util.zip.ZipFile$Source`)

|      % | Samples | Caller                   | Location                       |
| -----: | ------: | ------------------------ | ------------------------------ |
| 100.0% |       1 | `initCEN(int, ZipCoder)` | `java.util.zip.ZipFile$Source` |

##### `checkIndex(int, int)` (`java.util.Objects`)

|      % | Samples | Caller     | Location              |
| -----: | ------: | ---------- | --------------------- |
| 100.0% |       1 | `get(int)` | `java.util.ArrayList` |

##### `checkNotNull(Object)` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller                                    | Location                                                                                           |
| -----: | ------: | ----------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 100.0% |       1 | `simplifyTrivialInstructions(MethodNode)` | `org.jetbrains.kotlin.codegen.optimization.temporaryVals.TemporaryVariablesEliminationTransformer` |

##### `checkNotNull(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller     | Location                                        |
| -----: | ------: | ---------- | ----------------------------------------------- |
| 100.0% |       1 | `<init>()` | `org.jetbrains.kotlin.util.AttributeArrayOwner` |

##### `checkNotNullExpressionValue(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|      % | Samples | Caller              | Location                                                                            |
| -----: | ------: | ------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |       1 | `getClassId(Class)` | `kotlin.reflect.jvm.internal.impl.descriptors.runtime.structure.ReflectClassUtilKt` |

##### `G1CMIsAliveClosure::do_object_b` (`libjvm.dylib`)

|      % | Samples | Caller                                                                 | Location       |
| -----: | ------: | ---------------------------------------------------------------------- | -------------- |
| 100.0% |       1 | `void WeakProcessor::Task::work<G1CMIsAliveClosure, DoNothingClosure>` | `libjvm.dylib` |

##### `G1CardSetHashTable::get_or_add` (`libjvm.dylib`)

|      % | Samples | Caller                | Location       |
| -----: | ------: | --------------------- | -------------- |
| 100.0% |       1 | `G1CardSet::add_card` | `libjvm.dylib` |

##### `G1ConcurrentMark::mark_in_bitmap` (`libjvm.dylib`)

|      % | Samples | Caller                          | Location       |
| -----: | ------: | ------------------------------- | -------------- |
| 100.0% |       1 | `G1CMTask::make_reference_grey` | `libjvm.dylib` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`libjvm.dylib`)

|      % | Samples | Caller                                          | Location       |
| -----: | ------: | ----------------------------------------------- | -------------- |
| 100.0% |       1 | `G1ParScanThreadState::trim_queue_to_threshold` | `libjvm.dylib` |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`libjvm.dylib`)

|      % | Samples | Caller                                       | Location       |
| -----: | ------: | -------------------------------------------- | -------------- |
| 100.0% |       1 | `G1ParScanThreadState::steal_and_trim_queue` | `libjvm.dylib` |

##### `g1_post_barrier_slow` (`<unknown>`)

|      % | Samples | Caller                                          | Location            |
| -----: | ------: | ----------------------------------------------- | ------------------- |
| 100.0% |       1 | `putVal(int, Object, Object, boolean, boolean)` | `java.util.HashMap` |

##### `void G1ScanEvacuatedObjClosure::do_oop_work<narrowOop>` (`libjvm.dylib`)

|      % | Samples | Caller                                         | Location       |
| -----: | ------: | ---------------------------------------------- | -------------- |
| 100.0% |       1 | `G1ParScanThreadState::start_partial_objarray` | `libjvm.dylib` |

##### `void OopOopIterateDispatch<G1CMOopClosure>::Table::oop_oop_iterate<ObjArrayKlass, narrowOop>` (`libjvm.dylib`)

|      % | Samples | Caller                                         | Location       |
| -----: | ------: | ---------------------------------------------- | -------------- |
| 100.0% |       1 | `void G1CMTask::process_grey_task_entry<true>` | `libjvm.dylib` |

##### `I2C/C2I adapters(0xbaaaab)` (`<unknown>`)

|      % | Samples | Caller       | Location                            |
| -----: | ------: | ------------ | ----------------------------------- |
| 100.0% |       1 | `asString()` | `org.jetbrains.kotlin.name.ClassId` |

##### `I2C/C2I adapters(0xbba)` (`<unknown>`)

|      % | Samples | Caller      | Location            |
| -----: | ------: | ----------- | ------------------- |
| 100.0% |       1 | `toArray()` | `java.util.HashSet` |

##### `I2C/C2I adapters(0xbbb)` (`<unknown>`)

|      % | Samples | Caller                        | Location                                         |
| -----: | ------: | ----------------------------- | ------------------------------------------------ |
| 100.0% |       1 | `visitThrow(IrThrow, Object)` | `org.jetbrains.kotlin.ir.visitors.IrTransformer` |

##### `I2C/C2I adapters(0xbbbb)` (`<unknown>`)

|      % | Samples | Caller                                       | Location                                                                                   |
| -----: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `<init>(CheckerContext, DiagnosticReporter)` | `org.jetbrains.kotlin.fir.analysis.checkers.extra.FirUnusedExpressionChecker$UsageVisitor` |

##### `vtable stub` (`<unknown>`)

|      % | Samples | Caller                          | Location                                                  |
| -----: | ------: | ------------------------------- | --------------------------------------------------------- |
| 100.0% |       1 | `getHasNoInfer(ConeKotlinType)` | `org.jetbrains.kotlin.fir.types.CompilerConeAttributesKt` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                         | Location                                                |
| ----: | ------: | ------------------------------------------------ | ------------------------------------------------------- |
| 66.8% |     912 | `_pthread_start`                                 | `libsystem_pthread.dylib`                               |
| 66.8% |     912 | `thread_start`                                   | `libsystem_pthread.dylib`                               |
| 66.7% |     911 | `Thread::call_run`                               | `libjvm.dylib`                                          |
| 66.7% |     911 | `thread_native_entry`                            | `libjvm.dylib`                                          |
| 61.3% |     838 | `JavaThread::thread_main_inner`                  | `libjvm.dylib`                                          |
| 61.1% |     835 | `CompileBroker::compiler_thread_loop`            | `libjvm.dylib`                                          |
| 59.4% |     812 | `CompileBroker::invoke_compiler_on_method`       | `libjvm.dylib`                                          |
| 40.0% |     546 | `C2Compiler::compile_method`                     | `libjvm.dylib`                                          |
| 40.0% |     546 | `Compile::Compile`                               | `libjvm.dylib`                                          |
| 32.6% |     445 | `main(String[])`                                 | `org.jetbrains.kotlin.preloading.Preloader`             |
| 32.6% |     445 | `run(String[])`                                  | `org.jetbrains.kotlin.preloading.Preloader`             |
| 27.0% |     369 | `invoke(Object, Object, Object)`                 | `java.lang.invoke.LambdaForm$MH.0x0000008001009800`     |
| 27.0% |     369 | `invoke(Object, Object[])`                       | `java.lang.reflect.Method`                              |
| 27.0% |     369 | `invoke(Object, Object[])`                       | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| 27.0% |     369 | `invokeExact_MT(Object, Object, Object, Object)` | `java.lang.invoke.Invokers$Holder`                      |
| 27.0% |     369 | `invokeImpl(Object, Object[])`                   | `jdk.internal.reflect.DirectMethodHandleAccessor`       |
| 27.0% |     369 | `invokeStatic(Object, Object)`                   | `java.lang.invoke.LambdaForm$DMH.0x0000008001008400`    |
| 27.0% |     369 | `main(String[])`                                 | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |
| 27.0% |     369 | `main(String[])`                                 | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`  |
| 26.9% |     367 | `doMain(CLICompiler, String[])`                  | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Compiler

|     % | Samples | Function                                    | Location       |
| ----: | ------: | ------------------------------------------- | -------------- |
| 61.1% |     835 | `CompileBroker::compiler_thread_loop`       | `libjvm.dylib` |
| 59.4% |     812 | `CompileBroker::invoke_compiler_on_method`  | `libjvm.dylib` |
| 40.0% |     546 | `C2Compiler::compile_method`                | `libjvm.dylib` |
| 40.0% |     546 | `Compile::Compile`                          | `libjvm.dylib` |
| 19.8% |     270 | `Compile::Code_Gen`                         | `libjvm.dylib` |
| 18.7% |     256 | `Compilation::Compilation`                  | `libjvm.dylib` |
| 18.7% |     256 | `Compilation::compile_method`               | `libjvm.dylib` |
| 16.8% |     230 | `Compilation::compile_java_method`          | `libjvm.dylib` |
| 14.6% |     200 | `Compile::Optimize`                         | `libjvm.dylib` |
| 10.4% |     142 | `PhaseChaitin::Register_Allocate`           | `libjvm.dylib` |
|  8.3% |     114 | `PhaseIdealLoop::optimize`                  | `libjvm.dylib` |
|  7.4% |     101 | `PhaseIdealLoop::PhaseIdealLoop`            | `libjvm.dylib` |
|  7.3% |     100 | `PhaseIdealLoop::build_and_optimize`        | `libjvm.dylib` |
|  6.5% |      89 | `Compilation::build_hir`                    | `libjvm.dylib` |
|  6.4% |      88 | `Compilation::emit_lir`                     | `libjvm.dylib` |
|  5.2% |      71 | `GraphBuilder::GraphBuilder`                | `libjvm.dylib` |
|  5.1% |      70 | `LinearScan::do_linear_scan`                | `libjvm.dylib` |
|  4.6% |      63 | `GraphBuilder::iterate_all_blocks`          | `libjvm.dylib` |
|  4.6% |      63 | `GraphBuilder::iterate_bytecodes_for_block` | `libjvm.dylib` |
|  4.0% |      54 | `GraphBuilder::invoke`                      | `libjvm.dylib` |

##### Native

|     % | Samples | Function                                        | Location                  |
| ----: | ------: | ----------------------------------------------- | ------------------------- |
| 66.8% |     912 | `_pthread_start`                                | `libsystem_pthread.dylib` |
| 66.8% |     912 | `thread_start`                                  | `libsystem_pthread.dylib` |
| 66.7% |     911 | `Thread::call_run`                              | `libjvm.dylib`            |
| 66.7% |     911 | `thread_native_entry`                           | `libjvm.dylib`            |
| 61.3% |     838 | `JavaThread::thread_main_inner`                 | `libjvm.dylib`            |
| 18.8% |     257 | `Compiler::compile_method`                      | `libjvm.dylib`            |
|  5.2% |      71 | `IR::IR`                                        | `libjvm.dylib`            |
|  5.2% |      71 | `IRScope::IRScope`                              | `libjvm.dylib`            |
|  5.0% |      68 | `WorkerThread::run`                             | `libjvm.dylib`            |
|  4.8% |      65 | `Parse::Parse`                                  | `libjvm.dylib`            |
|  4.8% |      65 | `ParseGenerator::generate`                      | `libjvm.dylib`            |
|  4.6% |      63 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `libzip.dylib`            |
|  4.5% |      62 | `Java_java_lang_ClassLoader_defineClass1`       | `libjava.dylib`           |
|  4.5% |      61 | `Parse::do_all_blocks`                          | `libjvm.dylib`            |
|  4.5% |      61 | `Parse::do_one_block`                           | `libjvm.dylib`            |
|  4.4% |      60 | `JVM_DefineClassWithSource`                     | `libjvm.dylib`            |
|  4.4% |      60 | `KlassFactory::create_from_stream`              | `libjvm.dylib`            |
|  4.4% |      60 | `SystemDictionary::resolve_class_from_stream`   | `libjvm.dylib`            |
|  4.4% |      60 | `jvm_define_class_common`                       | `libjvm.dylib`            |
|  4.2% |      57 | `ClassFileParser::ClassFileParser`              | `libjvm.dylib`            |

##### Ours

|     % | Samples | Function                                                                                                                                      | Location                                                    |
| ----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 32.6% |     445 | `main(String[])`                                                                                                                              | `org.jetbrains.kotlin.preloading.Preloader`                 |
| 32.6% |     445 | `run(String[])`                                                                                                                               | `org.jetbrains.kotlin.preloading.Preloader`                 |
| 27.0% |     369 | `main(String[])`                                                                                                                              | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
| 27.0% |     369 | `main(String[])`                                                                                                                              | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`      |
| 26.9% |     367 | `doMain(CLICompiler, String[])`                                                                                                               | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
| 26.9% |     367 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)`                                            | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
| 26.8% |     366 | `doMainNoExit(CLICompiler, String[], MessageRenderer)`                                                                                        | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion`     |
| 26.8% |     366 | `exec(PrintStream, MessageRenderer, String[])`                                                                                                | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| 26.8% |     366 | `exec(PrintStream, Services, MessageRenderer, String[])`                                                                                      | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| 26.4% |     361 | `exec(MessageCollector, Services, CommonCompilerArguments)`                                                                                   | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| 25.9% |     354 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)`                                                                        | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
| 25.9% |     354 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)`                                                                         | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`                |
| 25.9% |     354 | `execImpl(MessageCollector, Services, CommonCompilerArguments)`                                                                               | `org.jetbrains.kotlin.cli.common.CLICompiler`               |
| 25.8% |     353 | `execute(CommonCompilerArguments, Services, MessageCollector)`                                                                                | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| 25.8% |     353 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| 25.8% |     353 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)`                                           | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| 25.7% |     351 | `runPhasedPipeline(ArgumentsPipelineArtifact)`                                                                                                | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`     |
| 25.6% |     350 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`                                                                                    | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |
| 25.6% |     350 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`                                                                                    | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`     |
| 25.6% |     350 | `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)`                                                                          | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`        |

##### Standard library

|     % | Samples | Function                                                                        | Location                                              |
| ----: | ------: | ------------------------------------------------------------------------------- | ----------------------------------------------------- |
| 27.0% |     369 | `invoke(Object, Object, Object)`                                                | `java.lang.invoke.LambdaForm$MH.0x0000008001009800`   |
| 27.0% |     369 | `invoke(Object, Object[])`                                                      | `java.lang.reflect.Method`                            |
| 27.0% |     369 | `invoke(Object, Object[])`                                                      | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
| 27.0% |     369 | `invokeExact_MT(Object, Object, Object, Object)`                                | `java.lang.invoke.Invokers$Holder`                    |
| 27.0% |     369 | `invokeImpl(Object, Object[])`                                                  | `jdk.internal.reflect.DirectMethodHandleAccessor`     |
| 27.0% |     369 | `invokeStatic(Object, Object)`                                                  | `java.lang.invoke.LambdaForm$DMH.0x0000008001008400`  |
|  5.3% |      72 | `loadClass(String, boolean)`                                                    | `java.lang.ClassLoader`                               |
|  5.1% |      69 | `read(byte[])`                                                                  | `java.io.FilterInputStream`                           |
|  5.1% |      69 | `read(byte[], int, int)`                                                        | `java.util.zip.ZipInputStream`                        |
|  4.8% |      65 | `defineClass(String, byte[], int, int)`                                         | `java.lang.ClassLoader`                               |
|  4.8% |      65 | `defineClass(String, byte[], int, int, ProtectionDomain)`                       | `java.lang.ClassLoader`                               |
|  4.8% |      65 | `read(byte[], int, int)`                                                        | `java.util.zip.InflaterInputStream`                   |
|  4.7% |      64 | `inflate(byte[], int, int)`                                                     | `java.util.zip.Inflater`                              |
|  4.6% |      63 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)`                   | `java.util.zip.Inflater`                              |
|  4.5% |      62 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` | `java.lang.ClassLoader`                               |
|  3.5% |      48 | `resumeWith(Object)`                                                            | `kotlin.coroutines.jvm.internal.BaseContinuationImpl` |
|  1.3% |      18 | `getValue()`                                                                    | `kotlin.SynchronizedLazyImpl`                         |
|  1.0% |      13 | `checkNotNullParameter(Object, String)`                                         | `kotlin.jvm.internal.Intrinsics`                      |
|  0.9% |      12 | `getValue()`                                                                    | `kotlin.SafePublicationLazyImpl`                      |
|  0.7% |       9 | `buildCallSite()`                                                               | `java.lang.invoke.InnerClassLambdaMetafactory`        |

##### Garbage collector

|    % | Samples | Function                                                                                               | Location       |
| ---: | ------: | ------------------------------------------------------------------------------------------------------ | -------------- |
| 1.9% |      26 | `G1EvacuateRegionsBaseTask::work`                                                                      | `libjvm.dylib` |
| 1.5% |      20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region`                     | `libjvm.dylib` |
| 1.5% |      20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb`                      | `libjvm.dylib` |
| 1.5% |      20 | `G1RebuildRSAndScrubTask::work`                                                                        | `libjvm.dylib` |
| 1.5% |      20 | `HeapRegionManager::par_iterate`                                                                       | `libjvm.dylib` |
| 1.3% |      18 | `G1ParScanThreadState::trim_queue_to_threshold`                                                        | `libjvm.dylib` |
| 1.2% |      17 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                               | `libjvm.dylib` |
| 1.1% |      15 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib` |
| 1.0% |      13 | `G1ParEvacuateFollowersClosure::do_void`                                                               | `libjvm.dylib` |
| 0.9% |      12 | `G1EvacuateRegionsTask::evacuate_live_objects`                                                         | `libjvm.dylib` |
| 0.8% |      11 | `G1ParScanThreadState::steal_and_trim_queue`                                                           | `libjvm.dylib` |
| 0.7% |       9 | `G1EvacuateRegionsTask::scan_roots`                                                                    | `libjvm.dylib` |
| 0.6% |       8 | `G1CMConcurrentMarkingTask::work`                                                                      | `libjvm.dylib` |
| 0.6% |       8 | `G1CMTask::do_marking_step`                                                                            | `libjvm.dylib` |
| 0.6% |       8 | `G1ParallelCleaningTask::work`                                                                         | `libjvm.dylib` |
| 0.6% |       8 | `G1RemSet::scan_heap_roots`                                                                            | `libjvm.dylib` |
| 0.6% |       8 | `G1ScanHRForRegionClosure::do_heap_region`                                                             | `libjvm.dylib` |
| 0.6% |       8 | `G1ScanHRForRegionClosure::scan_heap_roots`                                                            | `libjvm.dylib` |
| 0.6% |       8 | `G1ScanHRForRegionClosure::scan_memregion`                                                             | `libjvm.dylib` |
| 0.5% |       7 | `G1ParScanThreadState::do_copy_to_survivor_space`                                                      | `libjvm.dylib` |

##### JIT

|    % | Samples | Function                     | Location    |
| ---: | ------: | ---------------------------- | ----------- |
| 0.4% |       6 | `I2C/C2I adapters(0xb)`      | `<unknown>` |
| 0.1% |       2 | `I2C/C2I adapters(0xba)`     | `<unknown>` |
| 0.1% |       2 | `I2C/C2I adapters(0xbb)`     | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbaaaab)` | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbba)`    | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbb)`    | `<unknown>` |
| 0.1% |       1 | `I2C/C2I adapters(0xbbbb)`   | `<unknown>` |
| 0.1% |       1 | `vtable stub`                | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`libsystem_pthread.dylib`)

|      % | Samples | Caller         | Location                  |
| -----: | ------: | -------------- | ------------------------- |
| 100.0% |     912 | `thread_start` | `libsystem_pthread.dylib` |

##### `Thread::call_run` (`libjvm.dylib`)

|      % | Samples | Caller                | Location       |
| -----: | ------: | --------------------- | -------------- |
| 100.0% |     911 | `thread_native_entry` | `libjvm.dylib` |

##### `thread_native_entry` (`libjvm.dylib`)

|      % | Samples | Caller           | Location                  |
| -----: | ------: | ---------------- | ------------------------- |
| 100.0% |     911 | `_pthread_start` | `libsystem_pthread.dylib` |

##### `JavaThread::thread_main_inner` (`libjvm.dylib`)

|      % | Samples | Caller             | Location       |
| -----: | ------: | ------------------ | -------------- |
| 100.0% |     838 | `Thread::call_run` | `libjvm.dylib` |

##### `CompileBroker::compiler_thread_loop` (`libjvm.dylib`)

|      % | Samples | Caller                          | Location       |
| -----: | ------: | ------------------------------- | -------------- |
| 100.0% |     835 | `JavaThread::thread_main_inner` | `libjvm.dylib` |

##### `CompileBroker::invoke_compiler_on_method` (`libjvm.dylib`)

|      % | Samples | Caller                                | Location       |
| -----: | ------: | ------------------------------------- | -------------- |
| 100.0% |     812 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |

##### `C2Compiler::compile_method` (`libjvm.dylib`)

|      % | Samples | Caller                                     | Location       |
| -----: | ------: | ------------------------------------------ | -------------- |
| 100.0% |     546 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |

##### `Compile::Compile` (`libjvm.dylib`)

|      % | Samples | Caller                       | Location       |
| -----: | ------: | ---------------------------- | -------------- |
| 100.0% |     546 | `C2Compiler::compile_method` | `libjvm.dylib` |

##### `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Samples | Caller           | Location                                    |
| -----: | ------: | ---------------- | ------------------------------------------- |
| 100.0% |     445 | `main(String[])` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000008001009800`)

|      % | Samples | Caller                                           | Location                           |
| -----: | ------: | ------------------------------------------------ | ---------------------------------- |
| 100.0% |     369 | `invokeExact_MT(Object, Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `invoke(Object, Object[])` (`java.lang.reflect.Method`)

|      % | Samples | Caller                                                                            | Location                                                                                  |
| -----: | ------: | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 100.0% |     369 | `run(String[])`                                                                   | `org.jetbrains.kotlin.preloading.Preloader`                                               |
|   0.3% |       1 | `loadGetRecordComponents(Class)`                                                  | `kotlin.reflect.jvm.internal.impl.descriptors.runtime.structure.Java16SealedRecordLoader` |
|   0.3% |       1 | `parsePreprocessedCommandLineArguments(List, CommonToolArguments, Lazy, boolean)` | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt`                   |

##### `invoke(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Caller                     | Location                   |
| -----: | ------: | -------------------------- | -------------------------- |
| 100.0% |     369 | `invoke(Object, Object[])` | `java.lang.reflect.Method` |

##### `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`)

|      % | Samples | Caller                         | Location                                          |
| -----: | ------: | ------------------------------ | ------------------------------------------------- |
| 100.0% |     369 | `invokeImpl(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Caller                     | Location                                          |
| -----: | ------: | -------------------------- | ------------------------------------------------- |
| 100.0% |     369 | `invoke(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000008001008400`)

|      % | Samples | Caller                           | Location                                            |
| -----: | ------: | -------------------------------- | --------------------------------------------------- |
| 100.0% |     369 | `invoke(Object, Object, Object)` | `java.lang.invoke.LambdaForm$MH.0x0000008001009800` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller                         | Location                                             |
| -----: | ------: | ------------------------------ | ---------------------------------------------------- |
| 100.0% |     369 | `invokeStatic(Object, Object)` | `java.lang.invoke.LambdaForm$DMH.0x0000008001008400` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

|      % | Samples | Caller           | Location                                     |
| -----: | ------: | ---------------- | -------------------------------------------- |
| 100.0% |     369 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doMain(CLICompiler, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller           | Location                                               |
| -----: | ------: | ---------------- | ------------------------------------------------------ |
| 100.0% |     367 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller                          | Location                                                |
| -----: | ------: | ------------------------------- | ------------------------------------------------------- |
| 100.0% |     367 | `doMain(CLICompiler, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Caller                                                                                             | Location                                                |
| -----: | ------: | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     366 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec(PrintStream, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller                                                 | Location                                                |
| -----: | ------: | ------------------------------------------------------ | ------------------------------------------------------- |
| 100.0% |     366 | `doMainNoExit(CLICompiler, String[], MessageRenderer)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `exec(PrintStream, Services, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller                                         | Location                                      |
| -----: | ------: | ---------------------------------------------- | --------------------------------------------- |
| 100.0% |     366 | `exec(PrintStream, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller                                                   | Location                                      |
| -----: | ------: | -------------------------------------------------------- | --------------------------------------------- |
| 100.0% |     361 | `exec(PrintStream, Services, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller                                                          | Location                                      |
| -----: | ------: | --------------------------------------------------------------- | --------------------------------------------- |
| 100.0% |     354 | `execImpl(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Caller                                                                 | Location                                     |
| -----: | ------: | ---------------------------------------------------------------------- | -------------------------------------------- |
| 100.0% |     354 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Caller                                                      | Location                                      |
| -----: | ------: | ----------------------------------------------------------- | --------------------------------------------- |
| 100.0% |     354 | `exec(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `execute(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                                                                | Location                                     |
| -----: | ------: | --------------------------------------------------------------------- | -------------------------------------------- |
| 100.0% |     353 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                                                         | Location                                                |
| -----: | ------: | -------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     353 | `execute(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                                                                                                                                        | Location                                                |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     353 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `runPhasedPipeline(ArgumentsPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Caller                                                                                              | Location                                                |
| -----: | ------: | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     351 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Samples | Caller                                                               | Location                                             |
| -----: | ------: | -------------------------------------------------------------------- | ---------------------------------------------------- |
| 100.0% |     350 | `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Samples | Caller                                                                | Location                                                          |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 100.0% |     350 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)`            | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase`       |
|   5.7% |      20 | `invoke(PhaseConfig, PhaserState, LoweringContext, IrModuleFragment)` | `org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase` |
|   2.0% |       7 | `runPhase(NamedCompilerPhase, Object, boolean)`                       | `org.jetbrains.kotlin.backend.common.phaser.PhaseEngine`          |

##### `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Samples | Caller                                         | Location                                                |
| -----: | ------: | ---------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     350 | `runPhasedPipeline(ArgumentsPipelineArtifact)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `Compile::Code_Gen` (`libjvm.dylib`)

|      % | Samples | Caller             | Location       |
| -----: | ------: | ------------------ | -------------- |
| 100.0% |     270 | `Compile::Compile` | `libjvm.dylib` |

##### `Compiler::compile_method` (`libjvm.dylib`)

|      % | Samples | Caller                                     | Location       |
| -----: | ------: | ------------------------------------------ | -------------- |
| 100.0% |     257 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |

##### `Compilation::Compilation` (`libjvm.dylib`)

|      % | Samples | Caller                     | Location       |
| -----: | ------: | -------------------------- | -------------- |
| 100.0% |     256 | `Compiler::compile_method` | `libjvm.dylib` |

##### `Compilation::compile_method` (`libjvm.dylib`)

|      % | Samples | Caller                     | Location       |
| -----: | ------: | -------------------------- | -------------- |
| 100.0% |     256 | `Compilation::Compilation` | `libjvm.dylib` |

##### `Compilation::compile_java_method` (`libjvm.dylib`)

|      % | Samples | Caller                        | Location       |
| -----: | ------: | ----------------------------- | -------------- |
| 100.0% |     230 | `Compilation::compile_method` | `libjvm.dylib` |

##### `Compile::Optimize` (`libjvm.dylib`)

|      % | Samples | Caller             | Location       |
| -----: | ------: | ------------------ | -------------- |
| 100.0% |     200 | `Compile::Compile` | `libjvm.dylib` |

##### `PhaseChaitin::Register_Allocate` (`libjvm.dylib`)

|      % | Samples | Caller              | Location       |
| -----: | ------: | ------------------- | -------------- |
| 100.0% |     142 | `Compile::Code_Gen` | `libjvm.dylib` |

##### `PhaseIdealLoop::optimize` (`libjvm.dylib`)

|     % | Samples | Caller                    | Location       |
| ----: | ------: | ------------------------- | -------------- |
| 60.5% |      69 | `Compile::Optimize`       | `libjvm.dylib` |
| 39.5% |      45 | `Compile::optimize_loops` | `libjvm.dylib` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`libjvm.dylib`)

|      % | Samples | Caller                     | Location       |
| -----: | ------: | -------------------------- | -------------- |
| 100.0% |     101 | `PhaseIdealLoop::optimize` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_and_optimize` (`libjvm.dylib`)

|      % | Samples | Caller                           | Location       |
| -----: | ------: | -------------------------------- | -------------- |
| 100.0% |     100 | `PhaseIdealLoop::PhaseIdealLoop` | `libjvm.dylib` |

##### `Compilation::build_hir` (`libjvm.dylib`)

|      % | Samples | Caller                             | Location       |
| -----: | ------: | ---------------------------------- | -------------- |
| 100.0% |      89 | `Compilation::compile_java_method` | `libjvm.dylib` |

##### `Compilation::emit_lir` (`libjvm.dylib`)

|      % | Samples | Caller                             | Location       |
| -----: | ------: | ---------------------------------- | -------------- |
| 100.0% |      88 | `Compilation::compile_java_method` | `libjvm.dylib` |

##### `loadClass(String, boolean)` (`java.lang.ClassLoader`)

|     % | Samples | Caller                       | Location                                                 |
| ----: | ------: | ---------------------------- | -------------------------------------------------------- |
| 98.6% |      71 | `loadClass(String, boolean)` | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
|  1.4% |       1 | `loadClass(String)`          | `java.lang.ClassLoader`                                  |

##### `GraphBuilder::GraphBuilder` (`libjvm.dylib`)

|      % | Samples | Caller             | Location       |
| -----: | ------: | ------------------ | -------------- |
| 100.0% |      71 | `IRScope::IRScope` | `libjvm.dylib` |

##### `IR::IR` (`libjvm.dylib`)

|      % | Samples | Caller                   | Location       |
| -----: | ------: | ------------------------ | -------------- |
| 100.0% |      71 | `Compilation::build_hir` | `libjvm.dylib` |

##### `IRScope::IRScope` (`libjvm.dylib`)

|      % | Samples | Caller   | Location       |
| -----: | ------: | -------- | -------------- |
| 100.0% |      71 | `IR::IR` | `libjvm.dylib` |

##### `LinearScan::do_linear_scan` (`libjvm.dylib`)

|      % | Samples | Caller                  | Location       |
| -----: | ------: | ----------------------- | -------------- |
| 100.0% |      70 | `Compilation::emit_lir` | `libjvm.dylib` |

##### `read(byte[])` (`java.io.FilterInputStream`)

|      % | Samples | Caller                                                  | Location                                               |
| -----: | ------: | ------------------------------------------------------- | ------------------------------------------------------ |
| 100.0% |      69 | `loadAllClassesFromJars(Collection, int, ClassHandler)` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils` |

##### `read(byte[], int, int)` (`java.util.zip.ZipInputStream`)

|      % | Samples | Caller         | Location                    |
| -----: | ------: | -------------- | --------------------------- |
| 100.0% |      69 | `read(byte[])` | `java.io.FilterInputStream` |

##### `WorkerThread::run` (`libjvm.dylib`)

|      % | Samples | Caller             | Location       |
| -----: | ------: | ------------------ | -------------- |
| 100.0% |      68 | `Thread::call_run` | `libjvm.dylib` |

##### `Parse::Parse` (`libjvm.dylib`)

|      % | Samples | Caller                     | Location       |
| -----: | ------: | -------------------------- | -------------- |
| 100.0% |      65 | `ParseGenerator::generate` | `libjvm.dylib` |

##### `ParseGenerator::generate` (`libjvm.dylib`)

|      % | Samples | Caller                             | Location       |
| -----: | ------: | ---------------------------------- | -------------- |
| 100.0% |      65 | `Compile::Compile`                 | `libjvm.dylib` |
|  53.8% |      35 | `PredictedCallGenerator::generate` | `libjvm.dylib` |
|  52.3% |      34 | `Parse::do_call`                   | `libjvm.dylib` |

##### `defineClass(String, byte[], int, int)` (`java.lang.ClassLoader`)

|      % | Samples | Caller              | Location                                                 |
| -----: | ------: | ------------------- | -------------------------------------------------------- |
| 100.0% |      65 | `findClass(String)` | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `defineClass(String, byte[], int, int, ProtectionDomain)` (`java.lang.ClassLoader`)

|      % | Samples | Caller                                  | Location                |
| -----: | ------: | --------------------------------------- | ----------------------- |
| 100.0% |      65 | `defineClass(String, byte[], int, int)` | `java.lang.ClassLoader` |

##### `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`)

|      % | Samples | Caller                   | Location                       |
| -----: | ------: | ------------------------ | ------------------------------ |
| 100.0% |      65 | `read(byte[], int, int)` | `java.util.zip.ZipInputStream` |

##### `inflate(byte[], int, int)` (`java.util.zip.Inflater`)

|      % | Samples | Caller                   | Location                            |
| -----: | ------: | ------------------------ | ----------------------------------- |
| 100.0% |      64 | `read(byte[], int, int)` | `java.util.zip.InflaterInputStream` |

##### `GraphBuilder::iterate_all_blocks` (`libjvm.dylib`)

|      % | Samples | Caller                          | Location       |
| -----: | ------: | ------------------------------- | -------------- |
| 100.0% |      63 | `GraphBuilder::GraphBuilder`    | `libjvm.dylib` |
|  55.6% |      35 | `GraphBuilder::try_inline_full` | `libjvm.dylib` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`libjvm.dylib`)

|      % | Samples | Caller                             | Location       |
| -----: | ------: | ---------------------------------- | -------------- |
| 100.0% |      63 | `GraphBuilder::iterate_all_blocks` | `libjvm.dylib` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`libzip.dylib`)

|      % | Samples | Caller                                                        | Location                 |
| -----: | ------: | ------------------------------------------------------------- | ------------------------ |
| 100.0% |      63 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` | `java.util.zip.Inflater` |

##### `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`)

|      % | Samples | Caller                      | Location                 |
| -----: | ------: | --------------------------- | ------------------------ |
| 100.0% |      63 | `inflate(byte[], int, int)` | `java.util.zip.Inflater` |

##### `Java_java_lang_ClassLoader_defineClass1` (`libjava.dylib`)

|      % | Samples | Caller                                                                          | Location                |
| -----: | ------: | ------------------------------------------------------------------------------- | ----------------------- |
| 100.0% |      62 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` | `java.lang.ClassLoader` |

##### `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` (`java.lang.ClassLoader`)

|      % | Samples | Caller                                                    | Location                |
| -----: | ------: | --------------------------------------------------------- | ----------------------- |
| 100.0% |      62 | `defineClass(String, byte[], int, int, ProtectionDomain)` | `java.lang.ClassLoader` |

##### `Parse::do_all_blocks` (`libjvm.dylib`)

|      % | Samples | Caller         | Location       |
| -----: | ------: | -------------- | -------------- |
| 100.0% |      61 | `Parse::Parse` | `libjvm.dylib` |

##### `Parse::do_one_block` (`libjvm.dylib`)

|      % | Samples | Caller                 | Location       |
| -----: | ------: | ---------------------- | -------------- |
| 100.0% |      61 | `Parse::do_all_blocks` | `libjvm.dylib` |

##### `JVM_DefineClassWithSource` (`libjvm.dylib`)

|      % | Samples | Caller                                    | Location        |
| -----: | ------: | ----------------------------------------- | --------------- |
| 100.0% |      60 | `Java_java_lang_ClassLoader_defineClass1` | `libjava.dylib` |

##### `KlassFactory::create_from_stream` (`libjvm.dylib`)

|     % | Samples | Caller                                               | Location       |
| ----: | ------: | ---------------------------------------------------- | -------------- |
| 93.3% |      56 | `SystemDictionary::resolve_class_from_stream`        | `libjvm.dylib` |
|  3.3% |       2 | `ClassLoader::load_class`                            | `libjvm.dylib` |
|  3.3% |       2 | `SystemDictionary::resolve_hidden_class_from_stream` | `libjvm.dylib` |

##### `SystemDictionary::resolve_class_from_stream` (`libjvm.dylib`)

|      % | Samples | Caller                    | Location       |
| -----: | ------: | ------------------------- | -------------- |
| 100.0% |      60 | `jvm_define_class_common` | `libjvm.dylib` |

##### `jvm_define_class_common` (`libjvm.dylib`)

|      % | Samples | Caller                      | Location       |
| -----: | ------: | --------------------------- | -------------- |
| 100.0% |      60 | `JVM_DefineClassWithSource` | `libjvm.dylib` |

##### `ClassFileParser::ClassFileParser` (`libjvm.dylib`)

|      % | Samples | Caller                             | Location       |
| -----: | ------: | ---------------------------------- | -------------- |
| 100.0% |      57 | `KlassFactory::create_from_stream` | `libjvm.dylib` |

##### `GraphBuilder::invoke` (`libjvm.dylib`)

|      % | Samples | Caller                                      | Location       |
| -----: | ------: | ------------------------------------------- | -------------- |
| 100.0% |      54 | `GraphBuilder::iterate_bytecodes_for_block` | `libjvm.dylib` |

##### `resumeWith(Object)` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|     % | Samples | Caller                                                             | Location                                                              |
| ----: | ------: | ------------------------------------------------------------------ | --------------------------------------------------------------------- |
| 95.8% |      46 | `resumeTask(TowerResolveManager$SuspendedResolverTask)`            | `org.jetbrains.kotlin.fir.resolve.calls.tower.TowerResolveManager`    |
| 39.6% |      19 | `processCandidate(Candidate, ResolutionContext, boolean, boolean)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner` |
|  2.1% |       1 | `resumeCancellableWith(Continuation, Object, Function1)`           | `kotlinx.coroutines.internal.DispatchedContinuationKt`                |

##### `G1EvacuateRegionsBaseTask::work` (`libjvm.dylib`)

|      % | Samples | Caller              | Location       |
| -----: | ------: | ------------------- | -------------- |
| 100.0% |      26 | `WorkerThread::run` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`libjvm.dylib`)

|      % | Samples | Caller                           | Location       |
| -----: | ------: | -------------------------------- | -------------- |
| 100.0% |      20 | `HeapRegionManager::par_iterate` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`libjvm.dylib`)

|      % | Samples | Caller                                                                             | Location       |
| -----: | ------: | ---------------------------------------------------------------------------------- | -------------- |
| 100.0% |      20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::work` (`libjvm.dylib`)

|      % | Samples | Caller              | Location       |
| -----: | ------: | ------------------- | -------------- |
| 100.0% |      20 | `WorkerThread::run` | `libjvm.dylib` |

##### `HeapRegionManager::par_iterate` (`libjvm.dylib`)

|      % | Samples | Caller                          | Location       |
| -----: | ------: | ------------------------------- | -------------- |
| 100.0% |      20 | `G1RebuildRSAndScrubTask::work` | `libjvm.dylib` |

##### `getValue()` (`kotlin.SynchronizedLazyImpl`)

|     % | Samples | Caller                           | Location                                                           |
| ----: | ------: | -------------------------------- | ------------------------------------------------------------------ |
| 33.3% |       6 | `getSuperTypeRefs()`             | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass`          |
| 11.1% |       2 | `getAnnotations()`               | `org.jetbrains.kotlin.ir.descriptors.IrBasedDeclarationDescriptor` |
|  5.6% |       1 | `getDefaultPerformanceManager()` | `org.jetbrains.kotlin.cli.common.CLICompiler`                      |
|  5.6% |       1 | `getInstance()`                  | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$Companion`          |
|  5.6% |       1 | `getIntrinsicConstAnnotation()`  | `org.jetbrains.kotlin.fir.backend.IrBuiltInsOverFir`               |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`libjvm.dylib`)

|     % | Samples | Caller                                       | Location       |
| ----: | ------: | -------------------------------------------- | -------------- |
| 55.6% |      10 | `G1ParScanThreadState::steal_and_trim_queue` | `libjvm.dylib` |
| 44.4% |       8 | `G1ScanHRForRegionClosure::scan_memregion`   | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`libjvm.dylib`)

|      % | Samples | Caller                                                                            | Location       |
| -----: | ------: | --------------------------------------------------------------------------------- | -------------- |
| 100.0% |      17 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `libjvm.dylib` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`)

|     % | Samples | Caller                                                                            | Location       |
| ----: | ------: | --------------------------------------------------------------------------------- | -------------- |
| 93.3% |      14 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`          | `libjvm.dylib` |
|  6.7% |       1 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `libjvm.dylib` |

##### `checkNotNullParameter(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|    % | Samples | Caller                                                                                                              | Location                                                                 |
| ---: | ------: | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 7.7% |       1 | `<init>(FqName, FqName, Name)`                                                                                      | `org.jetbrains.kotlin.name.CallableId`                                   |
| 7.7% |       1 | `<init>(FqName, Name)`                                                                                              | `org.jetbrains.kotlin.name.CallableId`                                   |
| 7.7% |       1 | `addSubtypeConstraintIfCompatible(ConstraintSystemBuilder, KotlinTypeMarker, KotlinTypeMarker, ConstraintPosition)` | `org.jetbrains.kotlin.resolve.calls.inference.ConstraintSystemBuilderKt` |
| 7.7% |       1 | `buildLazyValueForMap(JavaAnnotationOwner)`                                                                         | `org.jetbrains.kotlin.load.java.structure.JavaElementsKt`                |
| 7.7% |       1 | `compactIfPossible(List)`                                                                                           | `org.jetbrains.kotlin.utils.CollectionsKt`                               |

##### `G1ParEvacuateFollowersClosure::do_void` (`libjvm.dylib`)

|     % | Samples | Caller                                         | Location       |
| ----: | ------: | ---------------------------------------------- | -------------- |
| 92.3% |      12 | `G1EvacuateRegionsTask::evacuate_live_objects` | `libjvm.dylib` |
|  7.7% |       1 | `RefProcPhantomPhaseTask::rp_work`             | `libjvm.dylib` |

##### `getValue()` (`kotlin.SafePublicationLazyImpl`)

|     % | Samples | Caller                     | Location                                                                        |
| ----: | ------: | -------------------------- | ------------------------------------------------------------------------------- |
| 58.3% |       7 | `getJavaField()`           | `kotlin.reflect.jvm.internal.DescriptorKProperty`                               |
| 16.7% |       2 | `getCallablesIndex()`      | `org.jetbrains.kotlin.fir.scopes.impl.FirClassDeclaredMemberScopeImpl`          |
| 16.7% |       2 | `getImplicitScope()`       | `org.jetbrains.kotlin.fir.resolve.calls.ImplicitReceiverValue`                  |
|  8.3% |       1 | `getAnnotationInfo()`      | `org.jetbrains.kotlin.fir.java.deserialization.JvmBinaryAnnotationDeserializer` |
|  8.3% |       1 | `getCallableNamesCached()` | `org.jetbrains.kotlin.fir.scopes.impl.AbstractFirUseSiteMemberScope`            |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`libjvm.dylib`)

|      % | Samples | Caller                            | Location       |
| -----: | ------: | --------------------------------- | -------------- |
| 100.0% |      12 | `G1EvacuateRegionsBaseTask::work` | `libjvm.dylib` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`libjvm.dylib`)

|      % | Samples | Caller                                   | Location       |
| -----: | ------: | ---------------------------------------- | -------------- |
| 100.0% |      11 | `G1ParEvacuateFollowersClosure::do_void` | `libjvm.dylib` |

##### `buildCallSite()` (`java.lang.invoke.InnerClassLambdaMetafactory`)

|      % | Samples | Caller                                                                                        | Location                             |
| -----: | ------: | --------------------------------------------------------------------------------------------- | ------------------------------------ |
| 100.0% |       9 | `metafactory(MethodHandles$Lookup, String, MethodType, MethodType, MethodHandle, MethodType)` | `java.lang.invoke.LambdaMetafactory` |

##### `G1EvacuateRegionsTask::scan_roots` (`libjvm.dylib`)

|      % | Samples | Caller                            | Location       |
| -----: | ------: | --------------------------------- | -------------- |
| 100.0% |       9 | `G1EvacuateRegionsBaseTask::work` | `libjvm.dylib` |

##### `G1CMConcurrentMarkingTask::work` (`libjvm.dylib`)

|      % | Samples | Caller              | Location       |
| -----: | ------: | ------------------- | -------------- |
| 100.0% |       8 | `WorkerThread::run` | `libjvm.dylib` |

##### `G1CMTask::do_marking_step` (`libjvm.dylib`)

|      % | Samples | Caller                            | Location       |
| -----: | ------: | --------------------------------- | -------------- |
| 100.0% |       8 | `G1CMConcurrentMarkingTask::work` | `libjvm.dylib` |

##### `G1ParallelCleaningTask::work` (`libjvm.dylib`)

|      % | Samples | Caller              | Location       |
| -----: | ------: | ------------------- | -------------- |
| 100.0% |       8 | `WorkerThread::run` | `libjvm.dylib` |

##### `G1RemSet::scan_heap_roots` (`libjvm.dylib`)

|      % | Samples | Caller                              | Location       |
| -----: | ------: | ----------------------------------- | -------------- |
| 100.0% |       8 | `G1EvacuateRegionsTask::scan_roots` | `libjvm.dylib` |

##### `G1ScanHRForRegionClosure::do_heap_region` (`libjvm.dylib`)

|      % | Samples | Caller                      | Location       |
| -----: | ------: | --------------------------- | -------------- |
| 100.0% |       8 | `G1RemSet::scan_heap_roots` | `libjvm.dylib` |

##### `G1ScanHRForRegionClosure::scan_heap_roots` (`libjvm.dylib`)

|      % | Samples | Caller                                     | Location       |
| -----: | ------: | ------------------------------------------ | -------------- |
| 100.0% |       8 | `G1ScanHRForRegionClosure::do_heap_region` | `libjvm.dylib` |

##### `G1ScanHRForRegionClosure::scan_memregion` (`libjvm.dylib`)

|      % | Samples | Caller                                                                                                                                                          | Location       |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 100.0% |       8 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `libjvm.dylib` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`libjvm.dylib`)

|      % | Samples | Caller                                          | Location       |
| -----: | ------: | ----------------------------------------------- | -------------- |
| 100.0% |       7 | `G1ParScanThreadState::trim_queue_to_threshold` | `libjvm.dylib` |

##### `I2C/C2I adapters(0xb)` (`<unknown>`)

|     % | Samples | Caller                                                                                                                              | Location                                                           |
| ----: | ------: | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| 16.7% |       1 | `buildParameters()`                                                                                                                 | `org.jetbrains.kotlin.codegen.inline.ParametersBuilder`            |
| 16.7% |       1 | `equals(Object)`                                                                                                                    | `org.jetbrains.kotlin.load.java.structure.impl.JavaElementImpl`    |
| 16.7% |       1 | `getChild(KtSourceElement, Set, int, int, boolean)`                                                                                 | `org.jetbrains.kotlin.fir.analysis.FirSourceUtilsKt`               |
| 16.7% |       1 | `loadFunction$default(FirMemberDeserializer, ProtoBuf$Function, ProtoBuf$Class, FirClassSymbol, FirDeclarationOrigin, int, Object)` | `org.jetbrains.kotlin.fir.deserialization.FirMemberDeserializer`   |
| 16.7% |       1 | `prepareImplicitArgument(ConeResolutionAtom, ConeKotlinType, FirSession)`                                                           | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStagesKt` |

##### `I2C/C2I adapters(0xba)` (`<unknown>`)

|     % | Samples | Caller                              | Location                                                  |
| ----: | ------: | ----------------------------------- | --------------------------------------------------------- |
| 50.0% |       1 | `computeIfAbsent(Object, Function)` | `java.util.concurrent.ConcurrentHashMap`                  |
| 50.0% |       1 | `get(int)`                          | `org.jetbrains.kotlin.metadata.deserialization.TypeTable` |

##### `I2C/C2I adapters(0xbb)` (`<unknown>`)

|     % | Samples | Caller                                                     | Location                                                          |
| ----: | ------: | ---------------------------------------------------------- | ----------------------------------------------------------------- |
| 50.0% |       1 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.PerformByIrFilePhase` |
| 50.0% |       1 | `serializeAnnotation(ClassId, Map)`                        | `org.jetbrains.kotlin.fir.serialization.FirAnnotationSerializer`  |

##### `I2C/C2I adapters(0xbaaaab)` (`<unknown>`)

|      % | Samples | Caller       | Location                            |
| -----: | ------: | ------------ | ----------------------------------- |
| 100.0% |       1 | `asString()` | `org.jetbrains.kotlin.name.ClassId` |

##### `I2C/C2I adapters(0xbba)` (`<unknown>`)

|      % | Samples | Caller      | Location            |
| -----: | ------: | ----------- | ------------------- |
| 100.0% |       1 | `toArray()` | `java.util.HashSet` |

##### `I2C/C2I adapters(0xbbb)` (`<unknown>`)

|      % | Samples | Caller                        | Location                                         |
| -----: | ------: | ----------------------------- | ------------------------------------------------ |
| 100.0% |       1 | `visitThrow(IrThrow, Object)` | `org.jetbrains.kotlin.ir.visitors.IrTransformer` |

##### `I2C/C2I adapters(0xbbbb)` (`<unknown>`)

|      % | Samples | Caller                                       | Location                                                                                   |
| -----: | ------: | -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |       1 | `<init>(CheckerContext, DiagnosticReporter)` | `org.jetbrains.kotlin.fir.analysis.checkers.extra.FirUnusedExpressionChecker$UsageVisitor` |

##### `vtable stub` (`<unknown>`)

|      % | Samples | Caller                          | Location                                                  |
| -----: | ------: | ------------------------------- | --------------------------------------------------------- |
| 100.0% |       1 | `getHasNoInfer(ConeKotlinType)` | `org.jetbrains.kotlin.fir.types.CompilerConeAttributesKt` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`libsystem_pthread.dylib`)

|     % | Samples | Callee                | Location       |
| ----: | ------: | --------------------- | -------------- |
| 99.9% |     911 | `thread_native_entry` | `libjvm.dylib` |
|  0.1% |       1 | `ThreadJavaMain`      | `libjli.dylib` |

##### `thread_start` (`libsystem_pthread.dylib`)

|      % | Samples | Callee           | Location                  |
| -----: | ------: | ---------------- | ------------------------- |
| 100.0% |     912 | `_pthread_start` | `libsystem_pthread.dylib` |

##### `Thread::call_run` (`libjvm.dylib`)

|     % | Samples | Callee                          | Location       |
| ----: | ------: | ------------------------------- | -------------- |
| 92.0% |     838 | `JavaThread::thread_main_inner` | `libjvm.dylib` |
|  7.5% |      68 | `WorkerThread::run`             | `libjvm.dylib` |
|  0.5% |       5 | `VMThread::run`                 | `libjvm.dylib` |

##### `thread_native_entry` (`libjvm.dylib`)

|      % | Samples | Callee             | Location       |
| -----: | ------: | ------------------ | -------------- |
| 100.0% |     911 | `Thread::call_run` | `libjvm.dylib` |

##### `JavaThread::thread_main_inner` (`libjvm.dylib`)

|     % | Samples | Callee                                | Location       |
| ----: | ------: | ------------------------------------- | -------------- |
| 99.6% |     835 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |
|  0.4% |       3 | `ServiceThread::service_thread_entry` | `libjvm.dylib` |

##### `CompileBroker::compiler_thread_loop` (`libjvm.dylib`)

|     % | Samples | Callee                                     | Location                   |
| ----: | ------: | ------------------------------------------ | -------------------------- |
| 97.2% |     812 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib`             |
|  2.5% |      21 | `CompileQueue::get`                        | `libjvm.dylib`             |
|  0.1% |       1 | `CompileTaskWrapper::~CompileTaskWrapper`  | `libjvm.dylib`             |
|  0.1% |       1 | `_platform_strlen`                         | `libsystem_platform.dylib` |

##### `CompileBroker::invoke_compiler_on_method` (`libjvm.dylib`)

|     % | Samples | Callee                                    | Location       |
| ----: | ------: | ----------------------------------------- | -------------- |
| 67.2% |     546 | `C2Compiler::compile_method`              | `libjvm.dylib` |
| 31.7% |     257 | `Compiler::compile_method`                | `libjvm.dylib` |
|  0.4% |       3 | `ciEnv::ciEnv`                            | `libjvm.dylib` |
|  0.4% |       3 | `ciEnv::get_method_from_handle`           | `libjvm.dylib` |
|  0.2% |       2 | `CompileBroker::update_compile_perf_data` | `libjvm.dylib` |

##### `C2Compiler::compile_method` (`libjvm.dylib`)

|      % | Samples | Callee             | Location       |
| -----: | ------: | ------------------ | -------------- |
| 100.0% |     546 | `Compile::Compile` | `libjvm.dylib` |

##### `Compile::Compile` (`libjvm.dylib`)

|     % | Samples | Callee                                   | Location       |
| ----: | ------: | ---------------------------------------- | -------------- |
| 49.5% |     270 | `Compile::Code_Gen`                      | `libjvm.dylib` |
| 36.6% |     200 | `Compile::Optimize`                      | `libjvm.dylib` |
| 11.9% |      65 | `ParseGenerator::generate`               | `libjvm.dylib` |
|  1.1% |       6 | `PhaseRemoveUseless::PhaseRemoveUseless` | `libjvm.dylib` |
|  0.5% |       3 | `CallGenerator::for_inline`              | `libjvm.dylib` |

##### `main(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

|      % | Samples | Callee          | Location                                    |
| -----: | ------: | --------------- | ------------------------------------------- |
| 100.0% |     445 | `run(String[])` | `org.jetbrains.kotlin.preloading.Preloader` |

##### `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`)

|     % | Samples | Callee                                                                       | Location                                                 |
| ----: | ------: | ---------------------------------------------------------------------------- | -------------------------------------------------------- |
| 82.9% |     369 | `invoke(Object, Object[])`                                                   | `java.lang.reflect.Method`                               |
| 16.9% |      75 | `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` | `org.jetbrains.kotlin.preloading.ClassPreloadingUtils`   |
|  0.2% |       1 | `loadClass(String)`                                                          | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `invoke(Object, Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000008001009800`)

|      % | Samples | Callee                         | Location                                             |
| -----: | ------: | ------------------------------ | ---------------------------------------------------- |
| 100.0% |     369 | `invokeStatic(Object, Object)` | `java.lang.invoke.LambdaForm$DMH.0x0000008001008400` |

##### `invoke(Object, Object[])` (`java.lang.reflect.Method`)

|      % | Samples | Callee                     | Location                                          |
| -----: | ------: | -------------------------- | ------------------------------------------------- |
| 100.0% |     369 | `invoke(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |
|   0.3% |       1 | `acquireMethodAccessor()`  | `java.lang.reflect.Method`                        |
|   0.3% |       1 | `isCallerSensitive()`      | `java.lang.reflect.Method`                        |

##### `invoke(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Callee                         | Location                                          |
| -----: | ------: | ------------------------------ | ------------------------------------------------- |
| 100.0% |     369 | `invokeImpl(Object, Object[])` | `jdk.internal.reflect.DirectMethodHandleAccessor` |

##### `invokeExact_MT(Object, Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`)

|      % | Samples | Callee                           | Location                                            |
| -----: | ------: | -------------------------------- | --------------------------------------------------- |
| 100.0% |     369 | `invoke(Object, Object, Object)` | `java.lang.invoke.LambdaForm$MH.0x0000008001009800` |

##### `invokeImpl(Object, Object[])` (`jdk.internal.reflect.DirectMethodHandleAccessor`)

|      % | Samples | Callee                                           | Location                           |
| -----: | ------: | ------------------------------------------------ | ---------------------------------- |
| 100.0% |     369 | `invokeExact_MT(Object, Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `invokeStatic(Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x0000008001008400`)

|      % | Samples | Callee           | Location                                     |
| -----: | ------: | ---------------- | -------------------------------------------- |
| 100.0% |     369 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Callee           | Location                                               |
| -----: | ------: | ---------------- | ------------------------------------------------------ |
| 100.0% |     369 | `main(String[])` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion` |

##### `main(String[])` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler$Companion`)

|     % | Samples | Callee                          | Location                                                |
| ----: | ------: | ------------------------------- | ------------------------------------------------------- |
| 99.5% |     367 | `doMain(CLICompiler, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
|  0.5% |       2 | `<init>()`                      | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`            |

##### `doMain(CLICompiler, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Callee                                                                                             | Location                                                |
| -----: | ------: | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     367 | `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit$default(CLICompiler$Companion, CLICompiler, String[], MessageRenderer, int, Object)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|     % | Samples | Callee                                                 | Location                                                |
| ----: | ------: | ------------------------------------------------------ | ------------------------------------------------------- |
| 99.7% |     366 | `doMainNoExit(CLICompiler, String[], MessageRenderer)` | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |
|  0.3% |       1 | `defaultMessageRenderer()`                             | `org.jetbrains.kotlin.cli.common.CLICompiler$Companion` |

##### `doMainNoExit(CLICompiler, String[], MessageRenderer)` (`org.jetbrains.kotlin.cli.common.CLICompiler$Companion`)

|      % | Samples | Callee                                         | Location                                      |
| -----: | ------: | ---------------------------------------------- | --------------------------------------------- |
| 100.0% |     366 | `exec(PrintStream, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(PrintStream, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Callee                                                   | Location                                      |
| -----: | ------: | -------------------------------------------------------- | --------------------------------------------- |
| 100.0% |     366 | `exec(PrintStream, Services, MessageRenderer, String[])` | `org.jetbrains.kotlin.cli.common.CLICompiler` |

##### `exec(PrintStream, Services, MessageRenderer, String[])` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|     % | Samples | Callee                                                                               | Location                                                                |
| ----: | ------: | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| 98.6% |     361 | `exec(MessageCollector, Services, CommonCompilerArguments)`                          | `org.jetbrains.kotlin.cli.common.CLICompiler`                           |
|  1.1% |       4 | `parseCommandLineArguments$default(List, CommonToolArguments, boolean, int, Object)` | `org.jetbrains.kotlin.cli.common.arguments.ParseCommandLineArgumentsKt` |
|  0.3% |       1 | `loadClass(String)`                                                                  | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader`                |

##### `exec(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|     % | Samples | Callee                                                          | Location                                      |
| ----: | ------: | --------------------------------------------------------------- | --------------------------------------------- |
| 98.1% |     354 | `execImpl(MessageCollector, Services, CommonCompilerArguments)` | `org.jetbrains.kotlin.cli.common.CLICompiler` |
|  1.9% |       7 | `<clinit>()`                                                    | `org.jetbrains.kotlin.cli.common.ArgumentsKt` |

##### `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|      % | Samples | Callee                                                                | Location                                     |
| -----: | ------: | --------------------------------------------------------------------- | -------------------------------------------- |
| 100.0% |     354 | `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `doExecutePhased(K2JVMCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.jvm.K2JVMCompiler`)

|     % | Samples | Callee                                                         | Location                                                |
| ----: | ------: | -------------------------------------------------------------- | ------------------------------------------------------- |
| 99.7% |     353 | `execute(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |
|  0.3% |       1 | `getDefaultPerformanceManager()`                               | `org.jetbrains.kotlin.cli.common.CLICompiler`           |

##### `execImpl(MessageCollector, Services, CommonCompilerArguments)` (`org.jetbrains.kotlin.cli.common.CLICompiler`)

|      % | Samples | Callee                                                                 | Location                                     |
| -----: | ------: | ---------------------------------------------------------------------- | -------------------------------------------- |
| 100.0% |     354 | `doExecutePhased(CommonCompilerArguments, Services, MessageCollector)` | `org.jetbrains.kotlin.cli.jvm.K2JVMCompiler` |

##### `execute(CommonCompilerArguments, Services, MessageCollector)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee                                                                                                                                        | Location                                                |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     353 | `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact$default(AbstractCliPipeline, CommonCompilerArguments, Services, MessageCollector, Disposable, int, Object)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|      % | Samples | Callee                                                                                              | Location                                                |
| -----: | ------: | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     353 | `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline` |

##### `executeAndReturnPipeLineArtifact(CommonCompilerArguments, Services, MessageCollector, Disposable)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|     % | Samples | Callee                                                                                                | Location                                                      |
| ----: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| 99.4% |     351 | `runPhasedPipeline(ArgumentsPipelineArtifact)`                                                        | `org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`       |
|  0.3% |       1 | `<init>(CommonCompilerArguments, Services, Disposable, GroupingMessageCollector, PerformanceManager)` | `org.jetbrains.kotlin.cli.pipeline.ArgumentsPipelineArtifact` |
|  0.3% |       1 | `disposeRootInWriteAction(Disposable)`                                                                | `org.jetbrains.kotlin.cli.common.UtilsKt`                     |

##### `runPhasedPipeline(ArgumentsPipelineArtifact)` (`org.jetbrains.kotlin.cli.pipeline.AbstractCliPipeline`)

|     % | Samples | Callee                                                               | Location                                                 |
| ----: | ------: | -------------------------------------------------------------------- | -------------------------------------------------------- |
| 99.7% |     350 | `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`     |
|  0.3% |       1 | `loadClass(String)`                                                  | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.backend.common.phaser.CompositePhase`)

|      % | Samples | Callee                                                     | Location                                                |
| -----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------- |
| 100.0% |     350 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.config.phaser.NamedCompilerPhase` |

##### `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.NamedCompilerPhase`)

|      % | Samples | Callee                              | Location                                                         |
| -----: | ------: | ----------------------------------- | ---------------------------------------------------------------- |
| 100.0% |     350 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.cli.pipeline.PipelinePhase`                |
|   5.7% |      20 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.FileLoweringPhase`   |
|   2.0% |       7 | `phaseBody(LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.ModuleLoweringPhase` |

##### `invokeToplevel(CompilerPhase, PhaseConfig, LoggingContext, Object)` (`org.jetbrains.kotlin.config.phaser.CompilerPhaseKt`)

|      % | Samples | Callee                                                     | Location                                                    |
| -----: | ------: | ---------------------------------------------------------- | ----------------------------------------------------------- |
| 100.0% |     350 | `invoke(PhaseConfig, PhaserState, LoggingContext, Object)` | `org.jetbrains.kotlin.backend.common.phaser.CompositePhase` |

##### `Compile::Code_Gen` (`libjvm.dylib`)

|     % | Samples | Callee                            | Location       |
| ----: | ------: | --------------------------------- | -------------- |
| 52.6% |     142 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |
| 19.6% |      53 | `Matcher::match`                  | `libjvm.dylib` |
| 12.2% |      33 | `PhaseOutput::Output`             | `libjvm.dylib` |
| 10.0% |      27 | `PhaseCFG::do_global_code_motion` | `libjvm.dylib` |
|  2.2% |       6 | `PhaseOutput::install_code`       | `libjvm.dylib` |

##### `Compiler::compile_method` (`libjvm.dylib`)

|     % | Samples | Callee                                         | Location       |
| ----: | ------: | ---------------------------------------------- | -------------- |
| 99.6% |     256 | `Compilation::Compilation`                     | `libjvm.dylib` |
|  0.4% |       1 | `ExceptionHandlerTable::ExceptionHandlerTable` | `libjvm.dylib` |

##### `Compilation::Compilation` (`libjvm.dylib`)

|      % | Samples | Callee                        | Location       |
| -----: | ------: | ----------------------------- | -------------- |
| 100.0% |     256 | `Compilation::compile_method` | `libjvm.dylib` |

##### `Compilation::compile_method` (`libjvm.dylib`)

|     % | Samples | Callee                             | Location       |
| ----: | ------: | ---------------------------------- | -------------- |
| 89.8% |     230 | `Compilation::compile_java_method` | `libjvm.dylib` |
| 10.2% |      26 | `ciEnv::register_method`           | `libjvm.dylib` |

##### `Compilation::compile_java_method` (`libjvm.dylib`)

|     % | Samples | Callee                         | Location       |
| ----: | ------: | ------------------------------ | -------------- |
| 38.7% |      89 | `Compilation::build_hir`       | `libjvm.dylib` |
| 38.3% |      88 | `Compilation::emit_lir`        | `libjvm.dylib` |
| 21.7% |      50 | `Compilation::emit_code_body`  | `libjvm.dylib` |
|  0.9% |       2 | `ciMethod::ensure_method_data` | `libjvm.dylib` |
|  0.4% |       1 | `FrameMap::FrameMap`           | `libjvm.dylib` |

##### `Compile::Optimize` (`libjvm.dylib`)

|     % | Samples | Callee                         | Location       |
| ----: | ------: | ------------------------------ | -------------- |
| 34.5% |      69 | `PhaseIdealLoop::optimize`     | `libjvm.dylib` |
| 22.5% |      45 | `Compile::optimize_loops`      | `libjvm.dylib` |
| 13.0% |      26 | `PhaseIterGVN::optimize`       | `libjvm.dylib` |
|  9.5% |      19 | `PhaseCCP::PhaseCCP`           | `libjvm.dylib` |
|  4.0% |       8 | `ConnectionGraph::do_analysis` | `libjvm.dylib` |

##### `PhaseChaitin::Register_Allocate` (`libjvm.dylib`)

|     % | Samples | Callee                                     | Location       |
| ----: | ------: | ------------------------------------------ | -------------- |
| 17.6% |      25 | `PhaseChaitin::build_ifg_physical`         | `libjvm.dylib` |
| 14.8% |      21 | `PhaseChaitin::Split`                      | `libjvm.dylib` |
| 10.6% |      15 | `PhaseChaitin::post_allocate_copy_removal` | `libjvm.dylib` |
|  9.9% |      14 | `PhaseLive::compute`                       | `libjvm.dylib` |
|  8.5% |      12 | `PhaseChaitin::Select`                     | `libjvm.dylib` |

##### `PhaseIdealLoop::optimize` (`libjvm.dylib`)

|     % | Samples | Callee                           | Location       |
| ----: | ------: | -------------------------------- | -------------- |
| 88.6% |     101 | `PhaseIdealLoop::PhaseIdealLoop` | `libjvm.dylib` |
| 11.4% |      13 | `PhaseIterGVN::optimize`         | `libjvm.dylib` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`libjvm.dylib`)

|     % | Samples | Callee                               | Location                   |
| ----: | ------: | ------------------------------------ | -------------------------- |
| 99.0% |     100 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib`             |
|  1.0% |       1 | `_platform_bzero`                    | `libsystem_platform.dylib` |

##### `PhaseIdealLoop::build_and_optimize` (`libjvm.dylib`)

|     % | Samples | Callee                                 | Location       |
| ----: | ------: | -------------------------------------- | -------------- |
| 36.0% |      36 | `PhaseIdealLoop::build_loop_late`      | `libjvm.dylib` |
| 26.0% |      26 | `PhaseIdealLoop::split_if_with_blocks` | `libjvm.dylib` |
|  9.0% |       9 | `PhaseIdealLoop::build_loop_early`     | `libjvm.dylib` |
|  7.0% |       7 | `PhaseIdealLoop::Dominators`           | `libjvm.dylib` |
|  5.0% |       5 | `PhaseIdealLoop::build_loop_tree`      | `libjvm.dylib` |

##### `Compilation::build_hir` (`libjvm.dylib`)

|     % | Samples | Callee                                       | Location                   |
| ----: | ------: | -------------------------------------------- | -------------------------- |
| 79.8% |      71 | `IR::IR`                                     | `libjvm.dylib`             |
|  7.9% |       7 | `IR::compute_use_counts`                     | `libjvm.dylib`             |
|  6.7% |       6 | `GlobalValueNumbering::GlobalValueNumbering` | `libjvm.dylib`             |
|  4.5% |       4 | `IR::eliminate_null_checks`                  | `libjvm.dylib`             |
|  1.1% |       1 | `_platform_memset`                           | `libsystem_platform.dylib` |

##### `Compilation::emit_lir` (`libjvm.dylib`)

|     % | Samples | Callee                       | Location       |
| ----: | ------: | ---------------------------- | -------------- |
| 79.5% |      70 | `LinearScan::do_linear_scan` | `libjvm.dylib` |
| 20.5% |      18 | `BlockList::iterate_forward` | `libjvm.dylib` |

##### `loadClass(String, boolean)` (`java.lang.ClassLoader`)

|     % | Samples | Callee                             | Location                                                 |
| ----: | ------: | ---------------------------------- | -------------------------------------------------------- |
| 90.3% |      65 | `findClass(String)`                | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |
|  6.9% |       5 | `findBootstrapClassOrNull(String)` | `java.lang.ClassLoader`                                  |
|  1.4% |       1 | `findClass(String)`                | `java.net.URLClassLoader`                                |
|  1.4% |       1 | `findLoadedClass(String)`          | `java.lang.ClassLoader`                                  |

##### `GraphBuilder::GraphBuilder` (`libjvm.dylib`)

|     % | Samples | Callee                               | Location       |
| ----: | ------: | ------------------------------------ | -------------- |
| 88.7% |      63 | `GraphBuilder::iterate_all_blocks`   | `libjvm.dylib` |
|  7.0% |       5 | `BlockListBuilder::BlockListBuilder` | `libjvm.dylib` |
|  4.2% |       3 | `BlockBegin::iterate_preorder`       | `libjvm.dylib` |

##### `IR::IR` (`libjvm.dylib`)

|      % | Samples | Callee             | Location       |
| -----: | ------: | ------------------ | -------------- |
| 100.0% |      71 | `IRScope::IRScope` | `libjvm.dylib` |

##### `IRScope::IRScope` (`libjvm.dylib`)

|      % | Samples | Callee                       | Location       |
| -----: | ------: | ---------------------------- | -------------- |
| 100.0% |      71 | `GraphBuilder::GraphBuilder` | `libjvm.dylib` |

##### `LinearScan::do_linear_scan` (`libjvm.dylib`)

|     % | Samples | Callee                           | Location       |
| ----: | ------: | -------------------------------- | -------------- |
| 40.0% |      28 | `LinearScan::allocate_registers` | `libjvm.dylib` |
| 21.4% |      15 | `LinearScan::assign_reg_num`     | `libjvm.dylib` |
| 18.6% |      13 | `LinearScan::build_intervals`    | `libjvm.dylib` |
|  4.3% |       3 | `LinearScan::resolve_data_flow`  | `libjvm.dylib` |
|  2.9% |       2 | `LIR_OpVisitState::visit`        | `libjvm.dylib` |

##### `read(byte[])` (`java.io.FilterInputStream`)

|      % | Samples | Callee                   | Location                       |
| -----: | ------: | ------------------------ | ------------------------------ |
| 100.0% |      69 | `read(byte[], int, int)` | `java.util.zip.ZipInputStream` |

##### `read(byte[], int, int)` (`java.util.zip.ZipInputStream`)

|     % | Samples | Callee                     | Location                            |
| ----: | ------: | -------------------------- | ----------------------------------- |
| 94.2% |      65 | `read(byte[], int, int)`   | `java.util.zip.InflaterInputStream` |
|  5.8% |       4 | `update(byte[], int, int)` | `java.util.zip.CRC32`               |

##### `WorkerThread::run` (`libjvm.dylib`)

|     % | Samples | Callee                            | Location       |
| ----: | ------: | --------------------------------- | -------------- |
| 38.2% |      26 | `G1EvacuateRegionsBaseTask::work` | `libjvm.dylib` |
| 29.4% |      20 | `G1RebuildRSAndScrubTask::work`   | `libjvm.dylib` |
| 11.8% |       8 | `G1CMConcurrentMarkingTask::work` | `libjvm.dylib` |
| 11.8% |       8 | `G1ParallelCleaningTask::work`    | `libjvm.dylib` |
|  2.9% |       2 | `G1CMRootRegionScanTask::work`    | `libjvm.dylib` |

##### `Parse::Parse` (`libjvm.dylib`)

|     % | Samples | Callee                          | Location       |
| ----: | ------: | ------------------------------- | -------------- |
| 93.8% |      61 | `Parse::do_all_blocks`          | `libjvm.dylib` |
|  3.1% |       2 | `Parse::do_exits`               | `libjvm.dylib` |
|  1.5% |       1 | `Dependencies::assert_common_1` | `libjvm.dylib` |
|  1.5% |       1 | `Parse::load_interpreter_state` | `libjvm.dylib` |
|  1.5% |       1 | `ciMethod::has_loops`           | `libjvm.dylib` |

##### `ParseGenerator::generate` (`libjvm.dylib`)

|      % | Samples | Callee         | Location       |
| -----: | ------: | -------------- | -------------- |
| 100.0% |      65 | `Parse::Parse` | `libjvm.dylib` |

##### `defineClass(String, byte[], int, int)` (`java.lang.ClassLoader`)

|      % | Samples | Callee                                                    | Location                |
| -----: | ------: | --------------------------------------------------------- | ----------------------- |
| 100.0% |      65 | `defineClass(String, byte[], int, int, ProtectionDomain)` | `java.lang.ClassLoader` |

##### `defineClass(String, byte[], int, int, ProtectionDomain)` (`java.lang.ClassLoader`)

|     % | Samples | Callee                                                                          | Location                |
| ----: | ------: | ------------------------------------------------------------------------------- | ----------------------- |
| 95.4% |      62 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` | `java.lang.ClassLoader` |
|  4.6% |       3 | `postDefineClass(Class, ProtectionDomain)`                                      | `java.lang.ClassLoader` |

##### `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`)

|     % | Samples | Callee                      | Location                 |
| ----: | ------: | --------------------------- | ------------------------ |
| 98.5% |      64 | `inflate(byte[], int, int)` | `java.util.zip.Inflater` |
|  1.5% |       1 | `finished()`                | `java.util.zip.Inflater` |

##### `inflate(byte[], int, int)` (`java.util.zip.Inflater`)

|     % | Samples | Callee                                                        | Location                 |
| ----: | ------: | ------------------------------------------------------------- | ------------------------ |
| 98.4% |      63 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` | `java.util.zip.Inflater` |

##### `GraphBuilder::iterate_all_blocks` (`libjvm.dylib`)

|      % | Samples | Callee                                      | Location                   |
| -----: | ------: | ------------------------------------------- | -------------------------- |
| 100.0% |      63 | `GraphBuilder::iterate_bytecodes_for_block` | `libjvm.dylib`             |
|   1.6% |       1 | `_platform_memset`                          | `libsystem_platform.dylib` |

##### `GraphBuilder::iterate_bytecodes_for_block` (`libjvm.dylib`)

|     % | Samples | Callee                        | Location       |
| ----: | ------: | ----------------------------- | -------------- |
| 85.7% |      54 | `GraphBuilder::invoke`        | `libjvm.dylib` |
| 17.5% |      11 | `GraphBuilder::access_field`  | `libjvm.dylib` |
|  4.8% |       3 | `GraphBuilder::method_return` | `libjvm.dylib` |
|  3.2% |       2 | `GraphBuilder::check_cast`    | `libjvm.dylib` |
|  1.6% |       1 | `BlockBegin::try_merge`       | `libjvm.dylib` |

##### `Java_java_util_zip_Inflater_inflateBytesBytes` (`libzip.dylib`)

|     % | Samples | Callee                              | Location       |
| ----: | ------: | ----------------------------------- | -------------- |
| 69.8% |      44 | `inflate_fast`                      | `libzip.dylib` |
| 20.6% |      13 | `inflate`                           | `libzip.dylib` |
|  7.9% |       5 | `jni_GetPrimitiveArrayCritical`     | `libjvm.dylib` |
|  1.6% |       1 | `jni_ReleasePrimitiveArrayCritical` | `libjvm.dylib` |

##### `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`)

|      % | Samples | Callee                                          | Location       |
| -----: | ------: | ----------------------------------------------- | -------------- |
| 100.0% |      63 | `Java_java_util_zip_Inflater_inflateBytesBytes` | `libzip.dylib` |

##### `Java_java_lang_ClassLoader_defineClass1` (`libjava.dylib`)

|     % | Samples | Callee                      | Location                   |
| ----: | ------: | --------------------------- | -------------------------- |
| 96.8% |      60 | `JVM_DefineClassWithSource` | `libjvm.dylib`             |
|  1.6% |       1 | `_platform_memmove`         | `libsystem_platform.dylib` |
|  1.6% |       1 | `jni_GetByteArrayRegion`    | `libjvm.dylib`             |

##### `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` (`java.lang.ClassLoader`)

|      % | Samples | Callee                                    | Location                                                 |
| -----: | ------: | ----------------------------------------- | -------------------------------------------------------- |
| 100.0% |      62 | `Java_java_lang_ClassLoader_defineClass1` | `libjava.dylib`                                          |
|  21.0% |      13 | `loadClass(String)`                       | `org.jetbrains.kotlin.preloading.MemoryBasedClassLoader` |

##### `Parse::do_all_blocks` (`libjvm.dylib`)

|      % | Samples | Callee                | Location       |
| -----: | ------: | --------------------- | -------------- |
| 100.0% |      61 | `Parse::do_one_block` | `libjvm.dylib` |

##### `Parse::do_one_block` (`libjvm.dylib`)

|     % | Samples | Callee                   | Location       |
| ----: | ------: | ------------------------ | -------------- |
| 91.8% |      56 | `Parse::do_call`         | `libjvm.dylib` |
| 26.2% |      16 | `Parse::do_field_access` | `libjvm.dylib` |
|  4.9% |       3 | `Parse::do_checkcast`    | `libjvm.dylib` |
|  3.3% |       2 | `Parse::do_if`           | `libjvm.dylib` |
|  3.3% |       2 | `Parse::return_current`  | `libjvm.dylib` |

##### `JVM_DefineClassWithSource` (`libjvm.dylib`)

|      % | Samples | Callee                    | Location       |
| -----: | ------: | ------------------------- | -------------- |
| 100.0% |      60 | `jvm_define_class_common` | `libjvm.dylib` |

##### `KlassFactory::create_from_stream` (`libjvm.dylib`)

|     % | Samples | Callee                                   | Location       |
| ----: | ------: | ---------------------------------------- | -------------- |
| 95.0% |      57 | `ClassFileParser::ClassFileParser`       | `libjvm.dylib` |
|  5.0% |       3 | `ClassFileParser::create_instance_klass` | `libjvm.dylib` |

##### `SystemDictionary::resolve_class_from_stream` (`libjvm.dylib`)

|     % | Samples | Callee                                    | Location       |
| ----: | ------: | ----------------------------------------- | -------------- |
| 93.3% |      56 | `KlassFactory::create_from_stream`        | `libjvm.dylib` |
|  6.7% |       4 | `SystemDictionary::define_instance_class` | `libjvm.dylib` |

##### `jvm_define_class_common` (`libjvm.dylib`)

|      % | Samples | Callee                                        | Location       |
| -----: | ------: | --------------------------------------------- | -------------- |
| 100.0% |      60 | `SystemDictionary::resolve_class_from_stream` | `libjvm.dylib` |

##### `ClassFileParser::ClassFileParser` (`libjvm.dylib`)

|     % | Samples | Callee                                        | Location       |
| ----: | ------: | --------------------------------------------- | -------------- |
| 94.7% |      54 | `ClassFileParser::parse_stream`               | `libjvm.dylib` |
|  5.3% |       3 | `ClassFileParser::post_process_parsed_stream` | `libjvm.dylib` |

##### `GraphBuilder::invoke` (`libjvm.dylib`)

|     % | Samples | Callee                          | Location        |
| ----: | ------: | ------------------------------- | --------------- |
| 74.1% |      40 | `GraphBuilder::try_inline`      | `libjvm.dylib`  |
| 27.8% |      15 | `ciBytecodeStream::get_method`  | `libjvm.dylib`  |
|  3.7% |       2 | `tlv_get_addr`                  | `libdyld.dylib` |
|  1.9% |       1 | `Dependencies::assert_common_1` | `libjvm.dylib`  |
|  1.9% |       1 | `GraphBuilder::append_with_bci` | `libjvm.dylib`  |

##### `resumeWith(Object)` (`kotlin.coroutines.jvm.internal.BaseContinuationImpl`)

|     % | Samples | Callee                  | Location                                                                                                      |
| ----: | ------: | ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| 72.9% |      35 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirBaseTowerResolveTask$processLevel$6`                         |
| 39.6% |      19 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.stages.ResolutionStageRunner$processCandidate$1`                      |
|  8.3% |       4 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolver$enqueueResolutionTasks$2`                      |
|  6.3% |       3 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirInvokeResolveTowerExtension$enqueueResolverTasksForInvoke$3` |
|  6.3% |       3 | `invokeSuspend(Object)` | `org.jetbrains.kotlin.fir.resolve.calls.tower.FirTowerResolveTask$runResolverForNoReceiver$1`                 |

##### `G1EvacuateRegionsBaseTask::work` (`libjvm.dylib`)

|     % | Samples | Callee                                         | Location       |
| ----: | ------: | ---------------------------------------------- | -------------- |
| 46.2% |      12 | `G1EvacuateRegionsTask::evacuate_live_objects` | `libjvm.dylib` |
| 34.6% |       9 | `G1EvacuateRegionsTask::scan_roots`            | `libjvm.dylib` |
| 19.2% |       5 | `G1RemSet::scan_collection_set_code_roots`     | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` (`libjvm.dylib`)

|      % | Samples | Callee                                                                            | Location       |
| -----: | ------: | --------------------------------------------------------------------------------- | -------------- |
| 100.0% |      20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` (`libjvm.dylib`)

|     % | Samples | Callee                                                                                                 | Location       |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | -------------- |
| 85.0% |      17 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object`                               | `libjvm.dylib` |
|  5.0% |       1 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::work` (`libjvm.dylib`)

|      % | Samples | Callee                           | Location       |
| -----: | ------: | -------------------------------- | -------------- |
| 100.0% |      20 | `HeapRegionManager::par_iterate` | `libjvm.dylib` |

##### `HeapRegionManager::par_iterate` (`libjvm.dylib`)

|      % | Samples | Callee                                                                             | Location       |
| -----: | ------: | ---------------------------------------------------------------------------------- | -------------- |
| 100.0% |      20 | `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` | `libjvm.dylib` |

##### `getValue()` (`kotlin.SynchronizedLazyImpl`)

|     % | Samples | Callee             | Location                                                                             |
| ----: | ------: | ------------------ | ------------------------------------------------------------------------------------ |
| 33.3% |       6 | `invoke()`         | `org.jetbrains.kotlin.fir.java.declarations.FirJavaClass$$Lambda.0x0000008001611b48` |
| 11.1% |       2 | `invoke(): Object` | `org.jetbrains.kotlin.ir.descriptors.IrBasedDeclarationDescriptor$annotations$2`     |
|  5.6% |       1 | `invoke()`         | `org.jetbrains.kotlin.backend.jvm.codegen.ClassCodegen$$Lambda.0x0000008001892e98`   |
|  5.6% |       1 | `invoke()`         | `org.jetbrains.kotlin.builtins.DefaultBuiltIns$$Lambda.0x0000008001758638`           |
|  5.6% |       1 | `invoke()`         | `org.jetbrains.kotlin.cli.common.CLICompiler$$Lambda.0x0000008001006f50`             |

##### `G1ParScanThreadState::trim_queue_to_threshold` (`libjvm.dylib`)

|     % | Samples | Callee                                            | Location       |
| ----: | ------: | ------------------------------------------------- | -------------- |
| 44.4% |       8 | `fwd_copy_again`                                  | `libjvm.dylib` |
| 38.9% |       7 | `G1ParScanThreadState::do_copy_to_survivor_space` | `libjvm.dylib` |
| 11.1% |       2 | `fwd_copy_drain`                                  | `libjvm.dylib` |

##### `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` (`libjvm.dylib`)

|     % | Samples | Callee                                                                                                 | Location       |
| ----: | ------: | ------------------------------------------------------------------------------------------------------ | -------------- |
| 82.4% |      14 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` | `libjvm.dylib` |

##### `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`)

|     % | Samples | Callee                | Location       |
| ----: | ------: | --------------------- | -------------- |
| 40.0% |       6 | `G1CardSet::add_card` | `libjvm.dylib` |

##### `checkNotNullParameter(Object, String)` (`kotlin.jvm.internal.Intrinsics`)

|     % | Samples | Callee                            | Location                         |
| ----: | ------: | --------------------------------- | -------------------------------- |
| 30.8% |       4 | `throwParameterIsNullNPE(String)` | `kotlin.jvm.internal.Intrinsics` |

##### `G1ParEvacuateFollowersClosure::do_void` (`libjvm.dylib`)

|     % | Samples | Callee                                             | Location       |
| ----: | ------: | -------------------------------------------------- | -------------- |
| 84.6% |      11 | `G1ParScanThreadState::steal_and_trim_queue`       | `libjvm.dylib` |
| 15.4% |       2 | `G1ParEvacuateFollowersClosure::offer_termination` | `libjvm.dylib` |

##### `getValue()` (`kotlin.SafePublicationLazyImpl`)

|     % | Samples | Callee     | Location                                                                                                   |
| ----: | ------: | ---------- | ---------------------------------------------------------------------------------------------------------- |
| 58.3% |       7 | `invoke()` | `kotlin.reflect.jvm.internal.DescriptorKProperty$$Lambda$0`                                                |
| 16.7% |       2 | `invoke()` | `org.jetbrains.kotlin.fir.scopes.impl.FirClassDeclaredMemberScopeImpl$$Lambda.0x0000008001629ed8`          |
|  8.3% |       1 | `invoke()` | `kotlin.reflect.jvm.internal.KClassImpl$$Lambda$0`                                                         |
|  8.3% |       1 | `invoke()` | `org.jetbrains.kotlin.fir.java.FirLazyJavaDeclarationList$$Lambda.0x00000080016112a0`                      |
|  8.3% |       1 | `invoke()` | `org.jetbrains.kotlin.fir.java.deserialization.JvmBinaryAnnotationDeserializer$$Lambda.0x00000080015d86d8` |

##### `G1EvacuateRegionsTask::evacuate_live_objects` (`libjvm.dylib`)

|      % | Samples | Callee                                   | Location       |
| -----: | ------: | ---------------------------------------- | -------------- |
| 100.0% |      12 | `G1ParEvacuateFollowersClosure::do_void` | `libjvm.dylib` |

##### `G1ParScanThreadState::steal_and_trim_queue` (`libjvm.dylib`)

|     % | Samples | Callee                                                                                                    | Location       |
| ----: | ------: | --------------------------------------------------------------------------------------------------------- | -------------- |
| 90.9% |      10 | `G1ParScanThreadState::trim_queue_to_threshold`                                                           | `libjvm.dylib` |
|  9.1% |       1 | `GenericTaskQueueSet<OverflowTaskQueue<ScannerTask, (MEMFLAGS)5, 131072u>, (MEMFLAGS)5>::steal_best_of_2` | `libjvm.dylib` |

##### `buildCallSite()` (`java.lang.invoke.InnerClassLambdaMetafactory`)

|     % | Samples | Callee                               | Location                                       |
| ----: | ------: | ------------------------------------ | ---------------------------------------------- |
| 33.3% |       3 | `findConstructor(Class, MethodType)` | `java.lang.invoke.MethodHandles$Lookup`        |
| 33.3% |       3 | `spinInnerClass()`                   | `java.lang.invoke.InnerClassLambdaMetafactory` |
| 22.2% |       2 | `asType(MethodType)`                 | `java.lang.invoke.MethodHandle`                |
| 11.1% |       1 | `invokeExact_MT(Object, Object)`     | `java.lang.invoke.Invokers$Holder`             |

##### `G1EvacuateRegionsTask::scan_roots` (`libjvm.dylib`)

|     % | Samples | Callee                            | Location       |
| ----: | ------: | --------------------------------- | -------------- |
| 88.9% |       8 | `G1RemSet::scan_heap_roots`       | `libjvm.dylib` |
| 11.1% |       1 | `G1RootProcessor::evacuate_roots` | `libjvm.dylib` |

##### `G1CMConcurrentMarkingTask::work` (`libjvm.dylib`)

|      % | Samples | Callee                      | Location       |
| -----: | ------: | --------------------------- | -------------- |
| 100.0% |       8 | `G1CMTask::do_marking_step` | `libjvm.dylib` |

##### `G1CMTask::do_marking_step` (`libjvm.dylib`)

|     % | Samples | Callee                        | Location       |
| ----: | ------: | ----------------------------- | -------------- |
| 62.5% |       5 | `G1CMBitMap::iterate`         | `libjvm.dylib` |
| 37.5% |       3 | `G1CMTask::drain_local_queue` | `libjvm.dylib` |

##### `G1ParallelCleaningTask::work` (`libjvm.dylib`)

|      % | Samples | Callee                         | Location       |
| -----: | ------: | ------------------------------ | -------------- |
| 100.0% |       8 | `CodeCacheUnloadingTask::work` | `libjvm.dylib` |

##### `G1RemSet::scan_heap_roots` (`libjvm.dylib`)

|      % | Samples | Callee                                     | Location       |
| -----: | ------: | ------------------------------------------ | -------------- |
| 100.0% |       8 | `G1ScanHRForRegionClosure::do_heap_region` | `libjvm.dylib` |

##### `G1ScanHRForRegionClosure::do_heap_region` (`libjvm.dylib`)

|      % | Samples | Callee                                      | Location       |
| -----: | ------: | ------------------------------------------- | -------------- |
| 100.0% |       8 | `G1ScanHRForRegionClosure::scan_heap_roots` | `libjvm.dylib` |

##### `G1ScanHRForRegionClosure::scan_heap_roots` (`libjvm.dylib`)

|      % | Samples | Callee                                                                                                                                                          | Location       |
| -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 100.0% |       8 | `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` | `libjvm.dylib` |

##### `G1ScanHRForRegionClosure::scan_memregion` (`libjvm.dylib`)

|      % | Samples | Callee                                          | Location       |
| -----: | ------: | ----------------------------------------------- | -------------- |
| 100.0% |       8 | `G1ParScanThreadState::trim_queue_to_threshold` | `libjvm.dylib` |

##### `G1ParScanThreadState::do_copy_to_survivor_space` (`libjvm.dylib`)

|     % | Samples | Callee                                                                                                                       | Location       |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 71.4% |       5 | `void OopOopIterateBackwardsDispatch<G1ScanEvacuatedObjClosure>::Table::oop_oop_iterate_backwards<InstanceKlass, narrowOop>` | `libjvm.dylib` |
| 14.3% |       1 | `G1ParScanThreadState::start_partial_objarray`                                                                               | `libjvm.dylib` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.9% |      39 | `inflate_fast` (`libzip.dylib`) ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`java.util.zip.ZipInputStream`) ← `read(byte[])` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars(Collection, int, ClassHandler)` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])` |
| 1.4% |      19 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                      |
| 1.2% |      17 | `PhaseChaitin::build_ifg_physical` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                       |
| 1.0% |      14 | `PhaseChaitin::Split` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                    |
| 0.8% |      11 | `PhaseChaitin::elide_copy` (`libjvm.dylib`) ← `PhaseChaitin::post_allocate_copy_removal` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                  |
| 0.8% |      11 | `PhaseChaitin::gather_lrg_masks` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                         |
| 0.8% |      11 | `PhaseIdealLoop::build_loop_late_post_work` (`libjvm.dylib`) ← `PhaseIdealLoop::build_loop_late` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                       |
| 0.6% |       8 | `void OopOopIterateDispatch<G1RebuildRemSetClosure>::Table::oop_oop_iterate<InstanceKlass, narrowOop>` (`libjvm.dylib`) ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_object` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_to_pb` ← `G1RebuildRSAndScrubTask::G1RebuildRSAndScrubRegionClosure::scan_and_scrub_region` ← `HeapRegionManager::par_iterate` ← `G1RebuildRSAndScrubTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                         |
| 0.4% |       6 | `Arena::contains` (`libjvm.dylib`) ← `Matcher::xform` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                      |
| 0.4% |       6 | `PhaseLive::add_liveout` (`libjvm.dylib`) ← `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                          |
| 0.4% |       6 | `inflate` (`libzip.dylib`) ← `Java_java_util_zip_Inflater_inflateBytesBytes` ← `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`java.util.zip.ZipInputStream`) ← `read(byte[])` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars(Collection, int, ClassHandler)` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`      |
| 0.4% |       5 | `IntervalWalker::walk_to` (`libjvm.dylib`) ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                       |
| 0.4% |       5 | `LinearScan::assign_reg_num` (`libjvm.dylib`) ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                   |
| 0.4% |       5 | `LinearScan::build_intervals` (`libjvm.dylib`) ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                  |
| 0.4% |       5 | `LinearScanWalker::alloc_free_reg` (`libjvm.dylib`) ← `LinearScanWalker::activate_current` ← `IntervalWalker::walk_to` ← `LinearScan::allocate_registers` ← `LinearScan::do_linear_scan` ← `Compilation::emit_lir` ← `Compilation::compile_java_method` ← `Compilation::compile_method` ← `Compilation::Compilation` ← `Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                       |
| 0.4% |       5 | `Matcher::xform` (`libjvm.dylib`) ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                          |
| 0.4% |       5 | `PhaseChaitin::build_ifg_virtual` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                        |
| 0.4% |       5 | `PhaseIdealLoop::build_loop_early` (`libjvm.dylib`) ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                    |
| 0.4% |       5 | `PhaseIdealLoop::build_loop_late` (`libjvm.dylib`) ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                         |
| 0.4% |       5 | `fwd_copy_again` (`libjvm.dylib`) ← `G1ParScanThreadState::trim_queue_to_threshold` ← `G1ScanHRForRegionClosure::scan_memregion` ← `void G1ScanHRForRegionClosure::ChunkScanner::on_dirty_cards<G1ScanHRForRegionClosure::scan_heap_roots(HeapRegion*)::'lambda'(unsigned char*, unsigned char*)>` ← `G1ScanHRForRegionClosure::scan_heap_roots` ← `G1ScanHRForRegionClosure::do_heap_region` ← `G1RemSet::scan_heap_roots` ← `G1EvacuateRegionsTask::scan_roots` ← `G1EvacuateRegionsBaseTask::work` ← `WorkerThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                    |
