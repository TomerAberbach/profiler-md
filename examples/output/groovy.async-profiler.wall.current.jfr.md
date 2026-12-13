# Wall clock sample profile

Collected 2,910 samples in a 4.81s recording.

| Category          |     % | Wall clock samples |
| ----------------- | ----: | -----------------: |
| Native            | 92.0% |              2,677 |
| Compiler          |  6.0% |                174 |
| Standard library  |  1.8% |                 53 |
| Garbage collector |  0.1% |                  4 |
| JIT               |  0.1% |                  2 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 2,432 samples (83.6%) thread_start at libsystem_pthread.dylib
│   └── 2,432 samples (83.6%) _pthread_start
│       ├── 2,335 samples (80.2%) thread_native_entry at libjvm.dylib
│       │   └── 2,335 samples (80.2%) Thread::call_run
│       │       ├── 995 samples (34.2%) WorkerThread::run
│       │       │   └── 992 samples (34.1%, self 37.5% globally) semaphore_wait_trap at libsystem_kernel.dylib
│       │       ├── 860 samples (29.6%) JavaThread::thread_main_inner
│       │       │   ├── 382 samples (13.1%) CompileBroker::compiler_thread_loop
│       │       │   │   ├── 216 samples (7.4%) CompileBroker::invoke_compiler_on_method
│       │       │   │   │   ├── 182 samples (6.3%) C2Compiler::compile_method
│       │       │   │   │   │   └── 180 samples (6.2%) Compile::Compile
│       │       │   │   │   │       ├── 84 samples (2.9%) Compile::Code_Gen
│       │       │   │   │   │       │   ├── 46 samples (1.6%) PhaseChaitin::Register_Allocate
│       │       │   │   │   │       │   │   ├── 9 samples (0.3%) PhaseChaitin::Split
│       │       │   │   │   │       │   │   ├── 6 samples (0.2%) PhaseLive::compute
│       │       │   │   │   │       │   │   ├── 4 samples (0.1%) PhaseAggressiveCoalesce::insert_copies
│       │       │   │   │   │       │   │   └── 27 samples (0.9%) 11 more callees, led by (0.2%) PhaseChaitin::gather_lrg_masks
│       │       │   │   │   │       │   ├── … 3 samples (0.1%) Arena::contains at libjvm.dylib
│       │       │   │   │   │       │   └── … 2 samples (0.1%) DebugInformationRecorder::describe_scope at libjvm.dylib
│       │       │   │   │   │       ├── 79 samples (2.7%) Compile::Optimize
│       │       │   │   │   │       │   ├── … 21 samples (0.7%) PhaseIdealLoop::build_and_optimize at libjvm.dylib
│       │       │   │   │   │       │   │   └── 7 samples (0.2%) PhaseIdealLoop::Dominators
│       │       │   │   │   │       │   ├── … 4 samples (0.1%) PhaseIdealLoop::build_loop_early at libjvm.dylib
│       │       │   │   │   │       │   └── 40 samples (1.4%) 8 more callees, led by (0.6%) PhaseIterGVN::optimize
│       │       │   │   │   │       └── 17 samples (0.6%) 2 more callees, led by (0.5%) ParseGenerator::generate
│       │       │   │   │   └── 34 samples (1.2%) 2 more callees, led by (1.1%) Compiler::compile_method
│       │       │   │   └── … 165 samples (5.7%) PlatformMonitor::wait at libjvm.dylib
│       │       │   │       ├── 160 samples (5.5%, self 44.9% globally) __psynch_cvwait at libsystem_kernel.dylib
│       │       │   │       └── … 4 samples (0.1%) __psynch_mutexwait at libsystem_kernel.dylib
│       │       │   └── 478 samples (16.4%) 5 more callees, led by (3.3%) MonitorDeflationThread::monitor_deflation_thread_entry
│       │       ├── 288 samples (9.9%) ConcurrentGCThread::run
│       │       │   └── 288 samples (9.9%) 3 more callees, led by (3.3%) G1ConcurrentMarkThread::run_service
│       │       └── 192 samples (6.6%) 2 more callees, led by (3.3%) VMThread::run
│       └── … 96 samples (3.3%) __ulock_wait at libsystem_kernel.dylib
├── … 96 samples (3.3%) mach_msg2_trap at libsystem_kernel.dylib
├── … 91 samples (3.1%) invokeStatic(Object, Object, Object, Object, int, Object, Object, Object, Object, Object) at java.lang.invoke.LambdaForm$DMH.0x0000007001088800
│   ├── … 21 samples (0.7%) setCallSiteTarget() at org.codehaus.groovy.vmplugin.v8.Selector$MethodSelector
│   │   └── … 10 samples (0.3%) java_lang_Throwable::fill_in_stack_trace at libjvm.dylib
│   └── 60 samples (2.1%) 2 more callees, led by (2.0%) fromCache(MutableCallSite, Class, String, int, Boolean, Boolean, Boolean, Object, Object[]) at org.codehaus.groovy.vmplugin.v8.IndyInterface
└── 290 samples (10.0%) 5 more root frames, led by (3.3%) run() at java.lang.ref.Finalizer$FinalizerThread
```

## Hottest functions

### Self wall clock samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Wall clock samples | Function                                    | Location                 |
| ----: | -----------------: | ------------------------------------------- | ------------------------ |
| 44.9% |              1,307 | `__psynch_cvwait`                           | `libsystem_kernel.dylib` |
| 37.5% |              1,090 | `semaphore_wait_trap`                       | `libsystem_kernel.dylib` |
|  3.3% |                 96 | `__ulock_wait`                              | `libsystem_kernel.dylib` |
|  3.3% |                 96 | `mach_msg2_trap`                            | `libsystem_kernel.dylib` |
|  0.4% |                 12 | `__psynch_mutexwait`                        | `libsystem_kernel.dylib` |
|  0.2% |                  7 | `PhaseChaitin::Split`                       | `libjvm.dylib`           |
|  0.2% |                  6 | `PhaseIdealLoop::Dominators`                | `libjvm.dylib`           |
|  0.2% |                  5 | `IndexSetIterator::advance_and_next`        | `libjvm.dylib`           |
|  0.2% |                  5 | `PhaseLive::compute`                        | `libjvm.dylib`           |
|  0.2% |                  5 | `java_lang_Throwable::fill_in_stack_trace`  | `libjvm.dylib`           |
|  0.1% |                  4 | `Arena::contains`                           | `libjvm.dylib`           |
|  0.1% |                  4 | `PhaseAggressiveCoalesce::insert_copies`    | `libjvm.dylib`           |
|  0.1% |                  4 | `PhaseIdealLoop::build_loop_early`          | `libjvm.dylib`           |
|  0.1% |                  4 | `PhaseIdealLoop::build_loop_late`           | `libjvm.dylib`           |
|  0.1% |                  4 | `PhaseIdealLoop::build_loop_late_post_work` | `libjvm.dylib`           |
|  0.1% |                  4 | `PhaseIterGVN::transform_old`               | `libjvm.dylib`           |
|  0.1% |                  4 | `PhaseOutput::BuildOopMaps`                 | `libjvm.dylib`           |
|  0.1% |                  4 | `tlv_get_addr`                              | `libdyld.dylib`          |
|  0.1% |                  3 | `Compile::identify_useful_nodes`            | `libjvm.dylib`           |
|  0.1% |                  3 | `Node::dominates`                           | `libjvm.dylib`           |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Wall clock samples | Function                                     | Location                   |
| ----: | -----------------: | -------------------------------------------- | -------------------------- |
| 44.9% |              1,307 | `__psynch_cvwait`                            | `libsystem_kernel.dylib`   |
| 37.5% |              1,090 | `semaphore_wait_trap`                        | `libsystem_kernel.dylib`   |
|  3.3% |                 96 | `__ulock_wait`                               | `libsystem_kernel.dylib`   |
|  3.3% |                 96 | `mach_msg2_trap`                             | `libsystem_kernel.dylib`   |
|  0.4% |                 12 | `__psynch_mutexwait`                         | `libsystem_kernel.dylib`   |
|  0.2% |                  5 | `java_lang_Throwable::fill_in_stack_trace`   | `libjvm.dylib`             |
|  0.1% |                  4 | `Arena::contains`                            | `libjvm.dylib`             |
|  0.1% |                  4 | `tlv_get_addr`                               | `libdyld.dylib`            |
|  0.1% |                  2 | `BacktraceBuilder::push`                     | `libjvm.dylib`             |
|  0.1% |                  2 | `Dict::Insert`                               | `libjvm.dylib`             |
|  0.1% |                  2 | `InstanceKlass::find_method_index`           | `libjvm.dylib`             |
|  0.1% |                  2 | `ValueRecorder<Metadata*>::maybe_find_index` | `libjvm.dylib`             |
|  0.1% |                  2 | `__vfprintf`                                 | `libsystem_c.dylib`        |
|  0.1% |                  2 | `_platform_memset`                           | `libsystem_platform.dylib` |
|  0.1% |                  2 | `frame::sender_for_compiled_frame`           | `libjvm.dylib`             |
|  0.1% |                  2 | `posix_madvise`                              | `libsystem_kernel.dylib`   |
|  0.1% |                  2 | `pthread_jit_write_protect_np`               | `libsystem_pthread.dylib`  |
|  0.1% |                  2 | `vmSymbols::find_sid`                        | `libjvm.dylib`             |
| <0.1% |                  1 | `Address::encode`                            | `libjvm.dylib`             |
| <0.1% |                  1 | `ClassFileParser::fill_instance_klass`       | `libjvm.dylib`             |

##### Compiler

|    % | Wall clock samples | Function                                    | Location       |
| ---: | -----------------: | ------------------------------------------- | -------------- |
| 0.2% |                  7 | `PhaseChaitin::Split`                       | `libjvm.dylib` |
| 0.2% |                  6 | `PhaseIdealLoop::Dominators`                | `libjvm.dylib` |
| 0.2% |                  5 | `IndexSetIterator::advance_and_next`        | `libjvm.dylib` |
| 0.2% |                  5 | `PhaseLive::compute`                        | `libjvm.dylib` |
| 0.1% |                  4 | `PhaseAggressiveCoalesce::insert_copies`    | `libjvm.dylib` |
| 0.1% |                  4 | `PhaseIdealLoop::build_loop_early`          | `libjvm.dylib` |
| 0.1% |                  4 | `PhaseIdealLoop::build_loop_late`           | `libjvm.dylib` |
| 0.1% |                  4 | `PhaseIdealLoop::build_loop_late_post_work` | `libjvm.dylib` |
| 0.1% |                  4 | `PhaseIterGVN::transform_old`               | `libjvm.dylib` |
| 0.1% |                  4 | `PhaseOutput::BuildOopMaps`                 | `libjvm.dylib` |
| 0.1% |                  3 | `Compile::identify_useful_nodes`            | `libjvm.dylib` |
| 0.1% |                  3 | `Node::dominates`                           | `libjvm.dylib` |
| 0.1% |                  3 | `NodeHash::hash_find_insert`                | `libjvm.dylib` |
| 0.1% |                  3 | `PhaseChaitin::build_ifg_physical`          | `libjvm.dylib` |
| 0.1% |                  3 | `PhaseChaitin::gather_lrg_masks`            | `libjvm.dylib` |
| 0.1% |                  3 | `Type::cmp`                                 | `libjvm.dylib` |
| 0.1% |                  2 | `DebugInformationRecorder::describe_scope`  | `libjvm.dylib` |
| 0.1% |                  2 | `IfTrueNode::Opcode`                        | `libjvm.dylib` |
| 0.1% |                  2 | `LinearScan::resolve_data_flow`             | `libjvm.dylib` |
| 0.1% |                  2 | `LinearScanWalker::alloc_free_reg`          | `libjvm.dylib` |

##### Standard library

|     % | Wall clock samples | Function                                                                  | Location                                                  |
| ----: | -----------------: | ------------------------------------------------------------------------- | --------------------------------------------------------- |
|  0.1% |                  2 | `<init>(MethodType, LambdaForm)`                                          | `java.lang.invoke.MethodHandle`                           |
|  0.1% |                  2 | `cast(Object)`                                                            | `java.lang.Class`                                         |
|  0.1% |                  2 | `checkCanSetAccessible(Class, Class, boolean)`                            | `java.lang.reflect.AccessibleObject`                      |
|  0.1% |                  2 | `collector(Object, Object)`                                               | `java.lang.invoke.LambdaForm$MH.0x0000007001031800`       |
|  0.1% |                  2 | `invokeBasic(Object[])`                                                   | `java.lang.invoke.MethodHandle`                           |
|  0.1% |                  2 | `makePairwiseConvertByEditor(MethodHandle, MethodType, boolean, boolean)` | `java.lang.invoke.MethodHandleImpl`                       |
| <0.1% |                  1 | `<clinit>()`                                                              | `org.codehaus.groovy.ast.ClassHelper`                     |
| <0.1% |                  1 | `add(int)`                                                                | `java.util.regex.IntHashSet`                              |
| <0.1% |                  1 | `addConstantUtf8(String)`                                                 | `jdk.internal.org.objectweb.asm.SymbolTable`              |
| <0.1% |                  1 | `bitCount(int)`                                                           | `java.lang.Integer`                                       |
| <0.1% |                  1 | `boxLong(long)`                                                           | `sun.invoke.util.ValueConversions`                        |
| <0.1% |                  1 | `charAt(byte[], int)`                                                     | `java.lang.StringLatin1`                                  |
| <0.1% |                  1 | `compareTo(String)`                                                       | `java.lang.String`                                        |
| <0.1% |                  1 | `computeStartState(DFA, ParserRuleContext, boolean)`                      | `groovyjarjarantlr4.v4.runtime.atn.ParserATNSimulator`    |
| <0.1% |                  1 | `convertToTypeArray(Object[])`                                            | `org.codehaus.groovy.runtime.MetaClassHelper`             |
| <0.1% |                  1 | `correctParameterLength()`                                                | `org.codehaus.groovy.vmplugin.v8.Selector$MethodSelector` |
| <0.1% |                  1 | `declaredAnnotations()`                                                   | `java.lang.reflect.Executable`                            |
| <0.1% |                  1 | `divideSmallFastPath(long, int, long, int, long, MathContext)`            | `java.math.BigDecimal`                                    |
| <0.1% |                  1 | `equals(Object[], Object[])`                                              | `java.util.Arrays`                                        |
| <0.1% |                  1 | `explicitCastEquivalentToAsType(Class, Class)`                            | `java.lang.invoke.MethodType`                             |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `<init>(MethodType, LambdaForm)` (`java.lang.invoke.MethodHandle`)

|     % | Wall clock samples | Location                            |
| ----: | -----------------: | ----------------------------------- |
| 50.0% |                  1 | `java.lang.invoke.MethodHandle:479` |
| 50.0% |                  1 | `java.lang.invoke.MethodHandle:480` |

##### `cast(Object)` (`java.lang.Class`)

|      % | Wall clock samples | Location               |
| -----: | -----------------: | ---------------------- |
| 100.0% |                  2 | `java.lang.Class:4068` |

##### `checkCanSetAccessible(Class, Class, boolean)` (`java.lang.reflect.AccessibleObject`)

|      % | Wall clock samples | Location                                 |
| -----: | -----------------: | ---------------------------------------- |
| 100.0% |                  2 | `java.lang.reflect.AccessibleObject:343` |

##### `makePairwiseConvertByEditor(MethodHandle, MethodType, boolean, boolean)` (`java.lang.invoke.MethodHandleImpl`)

|     % | Wall clock samples | Location                                |
| ----: | -----------------: | --------------------------------------- |
| 50.0% |                  1 | `java.lang.invoke.MethodHandleImpl:289` |
| 50.0% |                  1 | `java.lang.invoke.MethodHandleImpl:294` |

##### `<clinit>()` (`org.codehaus.groovy.ast.ClassHelper`)

|      % | Wall clock samples | Location                                  |
| -----: | -----------------: | ----------------------------------------- |
| 100.0% |                  1 | `org.codehaus.groovy.ast.ClassHelper:146` |

##### `add(int)` (`java.util.regex.IntHashSet`)

|      % | Wall clock samples | Location                        |
| -----: | -----------------: | ------------------------------- |
| 100.0% |                  1 | `java.util.regex.IntHashSet:57` |

##### `addConstantUtf8(String)` (`jdk.internal.org.objectweb.asm.SymbolTable`)

|      % | Wall clock samples | Location                                         |
| -----: | -----------------: | ------------------------------------------------ |
| 100.0% |                  1 | `jdk.internal.org.objectweb.asm.SymbolTable:807` |

##### `bitCount(int)` (`java.lang.Integer`)

|      % | Wall clock samples | Location                 |
| -----: | -----------------: | ------------------------ |
| 100.0% |                  1 | `java.lang.Integer:1708` |

##### `boxLong(long)` (`sun.invoke.util.ValueConversions`)

|      % | Wall clock samples | Location                               |
| -----: | -----------------: | -------------------------------------- |
| 100.0% |                  1 | `sun.invoke.util.ValueConversions:300` |

##### `charAt(byte[], int)` (`java.lang.StringLatin1`)

|      % | Wall clock samples | Location                    |
| -----: | -----------------: | --------------------------- |
| 100.0% |                  1 | `java.lang.StringLatin1:46` |

##### `compareTo(String)` (`java.lang.String`)

|      % | Wall clock samples | Location                |
| -----: | -----------------: | ----------------------- |
| 100.0% |                  1 | `java.lang.String:2034` |

##### `computeStartState(DFA, ParserRuleContext, boolean)` (`groovyjarjarantlr4.v4.runtime.atn.ParserATNSimulator`)

|      % | Wall clock samples | Location                                                    |
| -----: | -----------------: | ----------------------------------------------------------- |
| 100.0% |                  1 | `groovyjarjarantlr4.v4.runtime.atn.ParserATNSimulator:1302` |

##### `convertToTypeArray(Object[])` (`org.codehaus.groovy.runtime.MetaClassHelper`)

|      % | Wall clock samples | Location                                          |
| -----: | -----------------: | ------------------------------------------------- |
| 100.0% |                  1 | `org.codehaus.groovy.runtime.MetaClassHelper:638` |

##### `correctParameterLength()` (`org.codehaus.groovy.vmplugin.v8.Selector$MethodSelector`)

|      % | Wall clock samples | Location                                                      |
| -----: | -----------------: | ------------------------------------------------------------- |
| 100.0% |                  1 | `org.codehaus.groovy.vmplugin.v8.Selector$MethodSelector:767` |

##### `declaredAnnotations()` (`java.lang.reflect.Executable`)

|      % | Wall clock samples | Location                           |
| -----: | -----------------: | ---------------------------------- |
| 100.0% |                  1 | `java.lang.reflect.Executable:639` |

##### `divideSmallFastPath(long, int, long, int, long, MathContext)` (`java.math.BigDecimal`)

|      % | Wall clock samples | Location                    |
| -----: | -----------------: | --------------------------- |
| 100.0% |                  1 | `java.math.BigDecimal:5448` |

##### `equals(Object[], Object[])` (`java.util.Arrays`)

|      % | Wall clock samples | Location                |
| -----: | -----------------: | ----------------------- |
| 100.0% |                  1 | `java.util.Arrays:2976` |

##### `explicitCastEquivalentToAsType(Class, Class)` (`java.lang.invoke.MethodType`)

|      % | Wall clock samples | Location                           |
| -----: | -----------------: | ---------------------------------- |
| 100.0% |                  1 | `java.lang.invoke.MethodType:1060` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__psynch_cvwait` (`libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                  | Location                 |
| ----: | -----------------: | ----------------------- | ------------------------ |
| 78.1% |              1,021 | `PlatformMonitor::wait` | `libjvm.dylib`           |
|  7.3% |                 96 | `PlatformEvent::park`   | `libjvm.dylib`           |
|  7.3% |                 95 | `Parker::park`          | `libjvm.dylib`           |
|  7.3% |                 95 | `Profiler::timerLoop`   | `libasyncProfiler.dylib` |

##### `semaphore_wait_trap` (`libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                    | Location       |
| ----: | -----------------: | ------------------------- | -------------- |
| 91.0% |                992 | `WorkerThread::run`       | `libjvm.dylib` |
|  8.8% |                 96 | `os::signal_wait`         | `libjvm.dylib` |
|  0.2% |                  2 | `WorkerThreads::run_task` | `libjvm.dylib` |

##### `__ulock_wait` (`libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller                    | Location       |
| -----: | -----------------: | ------------------------- | -------------- |
| 100.0% |                 96 | `CallJavaMainInNewThread` | `libjli.dylib` |

##### `mach_msg2_trap` (`libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller               | Location                 |
| -----: | -----------------: | -------------------- | ------------------------ |
| 100.0% |                 96 | `mach_msg_overwrite` | `libsystem_kernel.dylib` |

##### `__psynch_mutexwait` (`libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller                              | Location                  |
| -----: | -----------------: | ----------------------------------- | ------------------------- |
| 100.0% |                 12 | `_pthread_mutex_firstfit_lock_slow` | `libsystem_pthread.dylib` |

##### `PhaseChaitin::Split` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                  7 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseIdealLoop::Dominators` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                               | Location       |
| -----: | -----------------: | ------------------------------------ | -------------- |
| 100.0% |                  6 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `IndexSetIterator::advance_and_next` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                       | Location       |
| ----: | -----------------: | ---------------------------- | -------------- |
| 20.0% |                  1 | `PhaseChaitin::Simplify`     | `libjvm.dylib` |
| 20.0% |                  1 | `PhaseIFG::SquareUp`         | `libjvm.dylib` |
| 20.0% |                  1 | `PhaseIFG::effective_degree` | `libjvm.dylib` |
| 20.0% |                  1 | `PhaseIFG::remove_node`      | `libjvm.dylib` |
| 20.0% |                  1 | `PhaseLive::add_liveout`     | `libjvm.dylib` |

##### `PhaseLive::compute` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                  5 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `java_lang_Throwable::fill_in_stack_trace` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                     | Location       |
| -----: | -----------------: | ------------------------------------------ | -------------- |
| 100.0% |                  5 | `java_lang_Throwable::fill_in_stack_trace` | `libjvm.dylib` |

##### `Arena::contains` (`libjvm.dylib`)

|     % | Wall clock samples | Caller           | Location       |
| ----: | -----------------: | ---------------- | -------------- |
| 75.0% |                  3 | `Matcher::xform` | `libjvm.dylib` |
| 25.0% |                  1 | `Matcher::match` | `libjvm.dylib` |

##### `PhaseAggressiveCoalesce::insert_copies` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                  4 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_early` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                               | Location       |
| -----: | -----------------: | ------------------------------------ | -------------- |
| 100.0% |                  4 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_late` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                               | Location       |
| -----: | -----------------: | ------------------------------------ | -------------- |
| 100.0% |                  4 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_loop_late_post_work` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                  4 | `PhaseIdealLoop::build_loop_late` | `libjvm.dylib` |

##### `PhaseIterGVN::transform_old` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                   | Location       |
| -----: | -----------------: | ------------------------ | -------------- |
| 100.0% |                  4 | `PhaseIterGVN::optimize` | `libjvm.dylib` |

##### `PhaseOutput::BuildOopMaps` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                | Location       |
| -----: | -----------------: | --------------------- | -------------- |
| 100.0% |                  4 | `PhaseOutput::Output` | `libjvm.dylib` |

##### `tlv_get_addr` (`libdyld.dylib`)

|     % | Wall clock samples | Caller                                         | Location       |
| ----: | -----------------: | ---------------------------------------------- | -------------- |
| 25.0% |                  1 | `ClassFileParser::parse_constant_pool_entries` | `libjvm.dylib` |
| 25.0% |                  1 | `GraphKit::gen_checkcast`                      | `libjvm.dylib` |
| 25.0% |                  1 | `State::MachNodeGenerator`                     | `libjvm.dylib` |
| 25.0% |                  1 | `ciMethod::get_method_at_bci`                  | `libjvm.dylib` |

##### `Compile::identify_useful_nodes` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                        | Location       |
| ----: | -----------------: | --------------------------------------------- | -------------- |
| 66.7% |                  2 | `Matcher::specialize_generic_vector_operands` | `libjvm.dylib` |
| 33.3% |                  1 | `PhaseRemoveUseless::PhaseRemoveUseless`      | `libjvm.dylib` |

##### `Node::dominates` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                           | Location       |
| -----: | -----------------: | -------------------------------- | -------------- |
| 100.0% |                  3 | `MemNode::all_controls_dominate` | `libjvm.dylib` |

##### `NodeHash::hash_find_insert` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                           | Location       |
| ----: | -----------------: | -------------------------------- | -------------- |
| 66.7% |                  2 | `PhaseIterGVN::transform_old`    | `libjvm.dylib` |
| 33.3% |                  1 | `PhaseGVN::transform_no_reclaim` | `libjvm.dylib` |

##### `PhaseChaitin::build_ifg_physical` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                  3 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `PhaseChaitin::gather_lrg_masks` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                  3 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `Type::cmp` (`libjvm.dylib`)

|      % | Wall clock samples | Caller         | Location       |
| -----: | -----------------: | -------------- | -------------- |
| 100.0% |                  3 | `Dict::Insert` | `libjvm.dylib` |

##### `BacktraceBuilder::push` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                     | Location       |
| -----: | -----------------: | ------------------------------------------ | -------------- |
| 100.0% |                  2 | `java_lang_Throwable::fill_in_stack_trace` | `libjvm.dylib` |

##### `Dict::Insert` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                        | Location       |
| ----: | -----------------: | ----------------------------- | -------------- |
| 50.0% |                  1 | `Compile::flatten_alias_type` | `libjvm.dylib` |
| 50.0% |                  1 | `Type::hashcons`              | `libjvm.dylib` |

##### `InstanceKlass::find_method_index` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                  | Location       |
| -----: | -----------------: | --------------------------------------- | -------------- |
| 100.0% |                  2 | `InstanceKlass::uncached_lookup_method` | `libjvm.dylib` |

##### `ValueRecorder<Metadata*>::maybe_find_index` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                         | Location       |
| ----: | -----------------: | ------------------------------ | -------------- |
| 50.0% |                  1 | `MacroAssembler::mov_metadata` | `libjvm.dylib` |
| 50.0% |                  1 | `OopRecorder::find_index`      | `libjvm.dylib` |

##### `__vfprintf` (`libsystem_c.dylib`)

|      % | Wall clock samples | Caller       | Location            |
| -----: | -----------------: | ------------ | ------------------- |
| 100.0% |                  2 | `_vsnprintf` | `libsystem_c.dylib` |

##### `_platform_memset` (`libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                          | Location       |
| ----: | -----------------: | ------------------------------- | -------------- |
| 50.0% |                  1 | `Matcher::Label_Root`           | `libjvm.dylib` |
| 50.0% |                  1 | `ThreadsSMRSupport::add_thread` | `libjvm.dylib` |

##### `frame::sender_for_compiled_frame` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                     | Location       |
| -----: | -----------------: | ------------------------------------------ | -------------- |
| 100.0% |                  2 | `java_lang_Throwable::fill_in_stack_trace` | `libjvm.dylib` |

##### `posix_madvise` (`libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller        | Location                 |
| -----: | -----------------: | ------------- | ------------------------ |
| 100.0% |                  2 | `free_medium` | `libsystem_malloc.dylib` |

##### `pthread_jit_write_protect_np` (`libsystem_pthread.dylib`)

|     % | Wall clock samples | Caller                    | Location       |
| ----: | -----------------: | ------------------------- | -------------- |
| 50.0% |                  1 | `JVM_GetClassAccessFlags` | `libjvm.dylib` |
| 50.0% |                  1 | `JVM_NewArray`            | `libjvm.dylib` |

##### `vmSymbols::find_sid` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                         | Location       |
| ----: | -----------------: | ---------------------------------------------- | -------------- |
| 50.0% |                  1 | `MethodHandles::signature_polymorphic_name_id` | `libjvm.dylib` |
| 50.0% |                  1 | `ciObjectFactory::get_symbol`                  | `libjvm.dylib` |

##### `DebugInformationRecorder::describe_scope` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                    | Location       |
| ----: | -----------------: | ----------------------------------------- | -------------- |
| 50.0% |                  1 | `NonSafepointEmitter::emit_non_safepoint` | `libjvm.dylib` |
| 50.0% |                  1 | `PhaseOutput::Process_OopMap_Node`        | `libjvm.dylib` |

##### `IfTrueNode::Opcode` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                        | Location       |
| ----: | -----------------: | ----------------------------- | -------------- |
| 50.0% |                  1 | `PhaseIterGVN::subsume_node`  | `libjvm.dylib` |
| 50.0% |                  1 | `PhaseIterGVN::transform_old` | `libjvm.dylib` |

##### `LinearScan::resolve_data_flow` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                       | Location       |
| -----: | -----------------: | ---------------------------- | -------------- |
| 100.0% |                  2 | `LinearScan::do_linear_scan` | `libjvm.dylib` |

##### `LinearScanWalker::alloc_free_reg` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                               | Location       |
| -----: | -----------------: | ------------------------------------ | -------------- |
| 100.0% |                  2 | `LinearScanWalker::activate_current` | `libjvm.dylib` |

##### `<init>(MethodType, LambdaForm)` (`java.lang.invoke.MethodHandle`)

|      % | Wall clock samples | Caller                           | Location                             |
| -----: | -----------------: | -------------------------------- | ------------------------------------ |
| 100.0% |                  2 | `<init>(MethodType, LambdaForm)` | `java.lang.invoke.BoundMethodHandle` |

##### `cast(Object)` (`java.lang.Class`)

|      % | Wall clock samples | Caller                                  | Location                                     |
| -----: | -----------------: | --------------------------------------- | -------------------------------------------- |
| 100.0% |                  2 | `invokeSpecial(Object, Object, Object)` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `checkCanSetAccessible(Class, Class, boolean)` (`java.lang.reflect.AccessibleObject`)

|      % | Wall clock samples | Caller               | Location                             |
| -----: | -----------------: | -------------------- | ------------------------------------ |
| 100.0% |                  2 | `trySetAccessible()` | `java.lang.reflect.AccessibleObject` |

##### `collector(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x0000007001031800`)

|      % | Wall clock samples | Caller                   | Location                                            |
| -----: | -----------------: | ------------------------ | --------------------------------------------------- |
| 100.0% |                  2 | `invoke(Object, Object)` | `java.lang.invoke.LambdaForm$MH.0x000000700109b800` |

##### `invokeBasic(Object[])` (`java.lang.invoke.MethodHandle`)

|     % | Wall clock samples | Caller                                  | Location                                     |
| ----: | -----------------: | --------------------------------------- | -------------------------------------------- |
| 50.0% |                  1 | `invokeSpecial(Object, Object, Object)` | `java.lang.invoke.DirectMethodHandle$Holder` |
| 50.0% |                  1 | `invokeVirtual(Object, Object)`         | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `makePairwiseConvertByEditor(MethodHandle, MethodType, boolean, boolean)` (`java.lang.invoke.MethodHandleImpl`)

|      % | Wall clock samples | Caller                                                            | Location                            |
| -----: | -----------------: | ----------------------------------------------------------------- | ----------------------------------- |
| 100.0% |                  2 | `makePairwiseConvert(MethodHandle, MethodType, boolean, boolean)` | `java.lang.invoke.MethodHandleImpl` |

##### `Address::encode` (`libjvm.dylib`)

|      % | Wall clock samples | Caller              | Location       |
| -----: | -----------------: | ------------------- | -------------- |
| 100.0% |                  1 | `Assembler::ld_st2` | `libjvm.dylib` |

##### `ClassFileParser::fill_instance_klass` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                   | Location       |
| -----: | -----------------: | ---------------------------------------- | -------------- |
| 100.0% |                  1 | `ClassFileParser::create_instance_klass` | `libjvm.dylib` |

##### `<clinit>()` (`org.codehaus.groovy.ast.ClassHelper`)

|      % | Wall clock samples | Caller       | Location                                             |
| -----: | -----------------: | ------------ | ---------------------------------------------------- |
| 100.0% |                  1 | `<clinit>()` | `org.apache.groovy.ast.tools.ImmutablePropertyUtils` |

##### `add(int)` (`java.util.regex.IntHashSet`)

|      % | Wall clock samples | Caller                              | Location                       |
| -----: | -----------------: | ----------------------------------- | ------------------------------ |
| 100.0% |                  1 | `match(Matcher, int, CharSequence)` | `java.util.regex.Pattern$Loop` |

##### `addConstantUtf8(String)` (`jdk.internal.org.objectweb.asm.SymbolTable`)

|      % | Wall clock samples | Caller                    | Location                                      |
| -----: | -----------------: | ------------------------- | --------------------------------------------- |
| 100.0% |                  1 | `computeMethodInfoSize()` | `jdk.internal.org.objectweb.asm.MethodWriter` |

##### `bitCount(int)` (`java.lang.Integer`)

|      % | Wall clock samples | Caller                           | Location               |
| -----: | -----------------: | -------------------------------- | ---------------------- |
| 100.0% |                  1 | `multiplyByInt(int[], int, int)` | `java.math.BigInteger` |

##### `boxLong(long)` (`sun.invoke.util.ValueConversions`)

|      % | Wall clock samples | Caller                       | Location                                     |
| -----: | -----------------: | ---------------------------- | -------------------------------------------- |
| 100.0% |                  1 | `invokeStatic(Object, long)` | `java.lang.invoke.DirectMethodHandle$Holder` |

##### `charAt(byte[], int)` (`java.lang.StringLatin1`)

|      % | Wall clock samples | Caller        | Location           |
| -----: | -----------------: | ------------- | ------------------ |
| 100.0% |                  1 | `charAt(int)` | `java.lang.String` |

##### `compareTo(String)` (`java.lang.String`)

|      % | Wall clock samples | Caller                    | Location                                                                      |
| -----: | -----------------: | ------------------------- | ----------------------------------------------------------------------------- |
| 100.0% |                  1 | `compare(Object, Object)` | `org.codehaus.groovy.reflection.CachedClass$CachedMethodComparatorWithString` |

##### `computeStartState(DFA, ParserRuleContext, boolean)` (`groovyjarjarantlr4.v4.runtime.atn.ParserATNSimulator`)

|      % | Wall clock samples | Caller                                                          | Location                                               |
| -----: | -----------------: | --------------------------------------------------------------- | ------------------------------------------------------ |
| 100.0% |                  1 | `adaptivePredict(TokenStream, int, ParserRuleContext, boolean)` | `groovyjarjarantlr4.v4.runtime.atn.ParserATNSimulator` |

##### `convertToTypeArray(Object[])` (`org.codehaus.groovy.runtime.MetaClassHelper`)

|      % | Wall clock samples | Caller                                                        | Location                    |
| -----: | -----------------: | ------------------------------------------------------------- | --------------------------- |
| 100.0% |                  1 | `getNormalMethodWithCaching(Object[], MetaMethodIndex$Entry)` | `groovy.lang.MetaClassImpl` |

##### `correctParameterLength()` (`org.codehaus.groovy.vmplugin.v8.Selector$MethodSelector`)

|      % | Wall clock samples | Caller                | Location                                                  |
| -----: | -----------------: | --------------------- | --------------------------------------------------------- |
| 100.0% |                  1 | `setCallSiteTarget()` | `org.codehaus.groovy.vmplugin.v8.Selector$MethodSelector` |

##### `declaredAnnotations()` (`java.lang.reflect.Executable`)

|      % | Wall clock samples | Caller                 | Location                       |
| -----: | -----------------: | ---------------------- | ------------------------------ |
| 100.0% |                  1 | `getAnnotation(Class)` | `java.lang.reflect.Executable` |

##### `divideSmallFastPath(long, int, long, int, long, MathContext)` (`java.math.BigDecimal`)

|      % | Wall clock samples | Caller                                            | Location               |
| -----: | -----------------: | ------------------------------------------------- | ---------------------- |
| 100.0% |                  1 | `divide(long, int, long, int, long, MathContext)` | `java.math.BigDecimal` |

##### `equals(Object[], Object[])` (`java.util.Arrays`)

|      % | Wall clock samples | Caller               | Location                      |
| -----: | -----------------: | -------------------- | ----------------------------- |
| 100.0% |                  1 | `equals(MethodType)` | `java.lang.invoke.MethodType` |

##### `explicitCastEquivalentToAsType(Class, Class)` (`java.lang.invoke.MethodType`)

|      % | Wall clock samples | Caller                                       | Location                      |
| -----: | -----------------: | -------------------------------------------- | ----------------------------- |
| 100.0% |                  1 | `explicitCastEquivalentToAsType(MethodType)` | `java.lang.invoke.MethodType` |

### Total wall clock samples

Functions with the most samples collected within the function and its callees.

|     % | Wall clock samples | Function                                   | Location                  |
| ----: | -----------------: | ------------------------------------------ | ------------------------- |
| 83.6% |              2,432 | `_pthread_start`                           | `libsystem_pthread.dylib` |
| 83.6% |              2,432 | `thread_start`                             | `libsystem_pthread.dylib` |
| 80.2% |              2,335 | `Thread::call_run`                         | `libjvm.dylib`            |
| 80.2% |              2,335 | `thread_native_entry`                      | `libjvm.dylib`            |
| 44.9% |              1,307 | `__psynch_cvwait`                          | `libsystem_kernel.dylib`  |
| 37.5% |              1,090 | `semaphore_wait_trap`                      | `libsystem_kernel.dylib`  |
| 35.3% |              1,026 | `PlatformMonitor::wait`                    | `libjvm.dylib`            |
| 34.2% |                995 | `WorkerThread::run`                        | `libjvm.dylib`            |
| 29.6% |                860 | `JavaThread::thread_main_inner`            | `libjvm.dylib`            |
| 26.3% |                765 | `Monitor::wait_without_safepoint_check`    | `libjvm.dylib`            |
| 13.1% |                382 | `CompileBroker::compiler_thread_loop`      | `libjvm.dylib`            |
|  9.9% |                288 | `ConcurrentGCThread::run`                  | `libjvm.dylib`            |
|  9.0% |                261 | `Monitor::wait`                            | `libjvm.dylib`            |
|  7.4% |                216 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib`            |
|  6.6% |                192 | `JLI_Launch`                               | `libjli.dylib`            |
|  6.6% |                192 | `main`                                     | `java`                    |
|  6.3% |                182 | `C2Compiler::compile_method`               | `libjvm.dylib`            |
|  6.2% |                180 | `Compile::Compile`                         | `libjvm.dylib`            |
|  5.7% |                166 | `CompileQueue::get`                        | `libjvm.dylib`            |
|  3.3% |                 96 | `CFRunLoopRunSpecific`                     | `CoreFoundation`          |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Wall clock samples | Function                                | Location                  |
| ----: | -----------------: | --------------------------------------- | ------------------------- |
| 83.6% |              2,432 | `_pthread_start`                        | `libsystem_pthread.dylib` |
| 83.6% |              2,432 | `thread_start`                          | `libsystem_pthread.dylib` |
| 80.2% |              2,335 | `Thread::call_run`                      | `libjvm.dylib`            |
| 80.2% |              2,335 | `thread_native_entry`                   | `libjvm.dylib`            |
| 44.9% |              1,307 | `__psynch_cvwait`                       | `libsystem_kernel.dylib`  |
| 37.5% |              1,090 | `semaphore_wait_trap`                   | `libsystem_kernel.dylib`  |
| 35.3% |              1,026 | `PlatformMonitor::wait`                 | `libjvm.dylib`            |
| 34.2% |                995 | `WorkerThread::run`                     | `libjvm.dylib`            |
| 29.6% |                860 | `JavaThread::thread_main_inner`         | `libjvm.dylib`            |
| 26.3% |                765 | `Monitor::wait_without_safepoint_check` | `libjvm.dylib`            |
|  9.9% |                288 | `ConcurrentGCThread::run`               | `libjvm.dylib`            |
|  9.0% |                261 | `Monitor::wait`                         | `libjvm.dylib`            |
|  6.6% |                192 | `JLI_Launch`                            | `libjli.dylib`            |
|  6.6% |                192 | `main`                                  | `java`                    |
|  3.3% |                 96 | `CFRunLoopRunSpecific`                  | `CoreFoundation`          |
|  3.3% |                 96 | `CallJavaMainInNewThread`               | `libjli.dylib`            |
|  3.3% |                 96 | `ContinueInNewThread`                   | `libjli.dylib`            |
|  3.3% |                 96 | `CreateExecutionEnvironment`            | `libjli.dylib`            |
|  3.3% |                 96 | `JVM_MonitorWait`                       | `libjvm.dylib`            |
|  3.3% |                 96 | `JVM_WaitForReferencePendingList`       | `libjvm.dylib`            |

##### Compiler

|     % | Wall clock samples | Function                                   | Location       |
| ----: | -----------------: | ------------------------------------------ | -------------- |
| 13.1% |                382 | `CompileBroker::compiler_thread_loop`      | `libjvm.dylib` |
|  7.4% |                216 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |
|  6.3% |                182 | `C2Compiler::compile_method`               | `libjvm.dylib` |
|  6.2% |                180 | `Compile::Compile`                         | `libjvm.dylib` |
|  5.7% |                166 | `CompileQueue::get`                        | `libjvm.dylib` |
|  2.9% |                 84 | `Compile::Code_Gen`                        | `libjvm.dylib` |
|  2.7% |                 79 | `Compile::Optimize`                        | `libjvm.dylib` |
|  1.6% |                 46 | `PhaseChaitin::Register_Allocate`          | `libjvm.dylib` |
|  1.3% |                 39 | `PhaseIdealLoop::optimize`                 | `libjvm.dylib` |
|  1.2% |                 36 | `PhaseIdealLoop::PhaseIdealLoop`           | `libjvm.dylib` |
|  1.2% |                 36 | `PhaseIdealLoop::build_and_optimize`       | `libjvm.dylib` |
|  1.1% |                 33 | `Compilation::Compilation`                 | `libjvm.dylib` |
|  1.1% |                 33 | `Compilation::compile_method`              | `libjvm.dylib` |
|  1.1% |                 32 | `Compilation::compile_java_method`         | `libjvm.dylib` |
|  0.9% |                 26 | `PhaseIterGVN::optimize`                   | `libjvm.dylib` |
|  0.9% |                 25 | `PhaseIterGVN::transform_old`              | `libjvm.dylib` |
|  0.5% |                 16 | `Compile::optimize_loops`                  | `libjvm.dylib` |
|  0.5% |                 16 | `Matcher::match`                           | `libjvm.dylib` |
|  0.5% |                 14 | `PhaseOutput::Output`                      | `libjvm.dylib` |
|  0.4% |                 13 | `Compilation::emit_lir`                    | `libjvm.dylib` |

##### Standard library

|    % | Wall clock samples | Function                        | Location                                                                |
| ---: | -----------------: | ------------------------------- | ----------------------------------------------------------------------- |
| 3.3% |                 96 | `await()`                       | `java.lang.ref.NativeReferenceQueue`                                    |
| 3.3% |                 96 | `processPendingReferences()`    | `java.lang.ref.Reference`                                               |
| 3.3% |                 96 | `remove()`                      | `java.lang.ref.NativeReferenceQueue`                                    |
| 3.3% |                 96 | `remove0()`                     | `java.lang.ref.ReferenceQueue`                                          |
| 3.3% |                 96 | `run()`                         | `java.lang.ref.Finalizer$FinalizerThread`                               |
| 3.3% |                 96 | `run()`                         | `java.lang.ref.Reference$ReferenceHandler`                              |
| 3.3% |                 96 | `wait()`                        | `java.lang.Object`                                                      |
| 3.3% |                 96 | `wait(long)`                    | `java.lang.Object`                                                      |
| 3.3% |                 96 | `wait0(long)`                   | `java.lang.Object`                                                      |
| 3.3% |                 96 | `waitForReferencePendingList()` | `java.lang.ref.Reference`                                               |
| 3.3% |                 95 | `await(long)`                   | `java.lang.ref.ReferenceQueue`                                          |
| 3.3% |                 95 | `await(long, TimeUnit)`         | `java.util.concurrent.locks.AbstractQueuedSynchronizer$ConditionObject` |
| 3.3% |                 95 | `park(boolean, long)`           | `jdk.internal.misc.Unsafe`                                              |
| 3.3% |                 95 | `parkNanos(Object, long)`       | `java.util.concurrent.locks.LockSupport`                                |
| 3.3% |                 95 | `remove(long)`                  | `java.lang.ref.ReferenceQueue`                                          |
| 3.3% |                 95 | `remove0(long)`                 | `java.lang.ref.ReferenceQueue`                                          |
| 3.3% |                 95 | `run()`                         | `java.lang.Thread`                                                      |
| 3.3% |                 95 | `run()`                         | `jdk.internal.misc.InnocuousThread`                                     |
| 3.3% |                 95 | `run()`                         | `jdk.internal.ref.CleanerImpl`                                          |
| 3.3% |                 95 | `runWith(Object, Runnable)`     | `java.lang.Thread`                                                      |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`libsystem_pthread.dylib`)

|      % | Wall clock samples | Caller         | Location                  |
| -----: | -----------------: | -------------- | ------------------------- |
| 100.0% |              2,432 | `thread_start` | `libsystem_pthread.dylib` |

##### `Thread::call_run` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                | Location       |
| -----: | -----------------: | --------------------- | -------------- |
| 100.0% |              2,335 | `thread_native_entry` | `libjvm.dylib` |

##### `thread_native_entry` (`libjvm.dylib`)

|      % | Wall clock samples | Caller           | Location                  |
| -----: | -----------------: | ---------------- | ------------------------- |
| 100.0% |              2,335 | `_pthread_start` | `libsystem_pthread.dylib` |

##### `__psynch_cvwait` (`libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                  | Location                 |
| ----: | -----------------: | ----------------------- | ------------------------ |
| 78.1% |              1,021 | `PlatformMonitor::wait` | `libjvm.dylib`           |
|  7.3% |                 96 | `PlatformEvent::park`   | `libjvm.dylib`           |
|  7.3% |                 95 | `Parker::park`          | `libjvm.dylib`           |
|  7.3% |                 95 | `Profiler::timerLoop`   | `libasyncProfiler.dylib` |

##### `semaphore_wait_trap` (`libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                    | Location       |
| ----: | -----------------: | ------------------------- | -------------- |
| 91.0% |                992 | `WorkerThread::run`       | `libjvm.dylib` |
|  8.8% |                 96 | `os::signal_wait`         | `libjvm.dylib` |
|  0.2% |                  2 | `WorkerThreads::run_task` | `libjvm.dylib` |

##### `PlatformMonitor::wait` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                  | Location       |
| ----: | -----------------: | --------------------------------------- | -------------- |
| 74.6% |                765 | `Monitor::wait_without_safepoint_check` | `libjvm.dylib` |
| 25.4% |                261 | `Monitor::wait`                         | `libjvm.dylib` |

##### `WorkerThread::run` (`libjvm.dylib`)

|      % | Wall clock samples | Caller             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |                995 | `Thread::call_run` | `libjvm.dylib` |

##### `JavaThread::thread_main_inner` (`libjvm.dylib`)

|      % | Wall clock samples | Caller             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |                860 | `Thread::call_run` | `libjvm.dylib` |

##### `Monitor::wait_without_safepoint_check` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                                        | Location       |
| ----: | -----------------: | ------------------------------------------------------------- | -------------- |
| 12.5% |                 96 | `G1PrimaryConcurrentRefineThread::wait_for_completed_buffers` | `libjvm.dylib` |
| 12.5% |                 96 | `G1ServiceThread::wait_for_task`                              | `libjvm.dylib` |
| 12.5% |                 96 | `MonitorDeflationThread::monitor_deflation_thread_entry`      | `libjvm.dylib` |
| 12.5% |                 96 | `ServiceThread::service_thread_entry`                         | `libjvm.dylib` |
| 12.5% |                 96 | `VMThread::wait_for_operation`                                | `libjvm.dylib` |

##### `CompileBroker::compiler_thread_loop` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                          | Location       |
| -----: | -----------------: | ------------------------------- | -------------- |
| 100.0% |                382 | `JavaThread::thread_main_inner` | `libjvm.dylib` |

##### `ConcurrentGCThread::run` (`libjvm.dylib`)

|      % | Wall clock samples | Caller             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |                288 | `Thread::call_run` | `libjvm.dylib` |

##### `Monitor::wait` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                            | Location       |
| ----: | -----------------: | --------------------------------- | -------------- |
| 63.2% |                165 | `CompileQueue::get`               | `libjvm.dylib` |
| 36.8% |                 96 | `JVM_WaitForReferencePendingList` | `libjvm.dylib` |

##### `CompileBroker::invoke_compiler_on_method` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                | Location       |
| -----: | -----------------: | ------------------------------------- | -------------- |
| 100.0% |                216 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |

##### `JLI_Launch` (`libjli.dylib`)

|      % | Wall clock samples | Caller | Location |
| -----: | -----------------: | ------ | -------- |
| 100.0% |                192 | `main` | `java`   |

##### `main` (`java`)

|     % | Wall clock samples | Caller       | Location       |
| ----: | -----------------: | ------------ | -------------- |
| 50.0% |                 96 | `apple_main` | `libjli.dylib` |
| 50.0% |                 96 | `unknown`    | `<unknown>`    |

##### `C2Compiler::compile_method` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                     | Location       |
| -----: | -----------------: | ------------------------------------------ | -------------- |
| 100.0% |                182 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |

##### `Compile::Compile` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                       | Location       |
| -----: | -----------------: | ---------------------------- | -------------- |
| 100.0% |                180 | `C2Compiler::compile_method` | `libjvm.dylib` |

##### `CompileQueue::get` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                                | Location       |
| -----: | -----------------: | ------------------------------------- | -------------- |
| 100.0% |                166 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |

##### `CFRunLoopRunSpecific` (`CoreFoundation`)

|      % | Wall clock samples | Caller                       | Location       |
| -----: | -----------------: | ---------------------------- | -------------- |
| 100.0% |                 96 | `CreateExecutionEnvironment` | `libjli.dylib` |

##### `CallJavaMainInNewThread` (`libjli.dylib`)

|      % | Wall clock samples | Caller                | Location       |
| -----: | -----------------: | --------------------- | -------------- |
| 100.0% |                 96 | `ContinueInNewThread` | `libjli.dylib` |

##### `ContinueInNewThread` (`libjli.dylib`)

|      % | Wall clock samples | Caller       | Location       |
| -----: | -----------------: | ------------ | -------------- |
| 100.0% |                 96 | `JLI_Launch` | `libjli.dylib` |

##### `CreateExecutionEnvironment` (`libjli.dylib`)

|      % | Wall clock samples | Caller       | Location       |
| -----: | -----------------: | ------------ | -------------- |
| 100.0% |                 96 | `JLI_Launch` | `libjli.dylib` |

##### `JVM_MonitorWait` (`libjvm.dylib`)

|      % | Wall clock samples | Caller        | Location           |
| -----: | -----------------: | ------------- | ------------------ |
| 100.0% |                 96 | `wait0(long)` | `java.lang.Object` |

##### `JVM_WaitForReferencePendingList` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                          | Location                  |
| -----: | -----------------: | ------------------------------- | ------------------------- |
| 100.0% |                 96 | `waitForReferencePendingList()` | `java.lang.ref.Reference` |

##### `await()` (`java.lang.ref.NativeReferenceQueue`)

|      % | Wall clock samples | Caller      | Location                       |
| -----: | -----------------: | ----------- | ------------------------------ |
| 100.0% |                 96 | `remove0()` | `java.lang.ref.ReferenceQueue` |

##### `processPendingReferences()` (`java.lang.ref.Reference`)

|      % | Wall clock samples | Caller  | Location                                   |
| -----: | -----------------: | ------- | ------------------------------------------ |
| 100.0% |                 96 | `run()` | `java.lang.ref.Reference$ReferenceHandler` |

##### `remove()` (`java.lang.ref.NativeReferenceQueue`)

|      % | Wall clock samples | Caller  | Location                                  |
| -----: | -----------------: | ------- | ----------------------------------------- |
| 100.0% |                 96 | `run()` | `java.lang.ref.Finalizer$FinalizerThread` |

##### `remove0()` (`java.lang.ref.ReferenceQueue`)

|      % | Wall clock samples | Caller     | Location                             |
| -----: | -----------------: | ---------- | ------------------------------------ |
| 100.0% |                 96 | `remove()` | `java.lang.ref.NativeReferenceQueue` |

##### `wait()` (`java.lang.Object`)

|      % | Wall clock samples | Caller    | Location                             |
| -----: | -----------------: | --------- | ------------------------------------ |
| 100.0% |                 96 | `await()` | `java.lang.ref.NativeReferenceQueue` |

##### `wait(long)` (`java.lang.Object`)

|      % | Wall clock samples | Caller   | Location           |
| -----: | -----------------: | -------- | ------------------ |
| 100.0% |                 96 | `wait()` | `java.lang.Object` |

##### `wait0(long)` (`java.lang.Object`)

|      % | Wall clock samples | Caller       | Location           |
| -----: | -----------------: | ------------ | ------------------ |
| 100.0% |                 96 | `wait(long)` | `java.lang.Object` |

##### `waitForReferencePendingList()` (`java.lang.ref.Reference`)

|      % | Wall clock samples | Caller                       | Location                  |
| -----: | -----------------: | ---------------------------- | ------------------------- |
| 100.0% |                 96 | `processPendingReferences()` | `java.lang.ref.Reference` |

##### `await(long)` (`java.lang.ref.ReferenceQueue`)

|      % | Wall clock samples | Caller          | Location                       |
| -----: | -----------------: | --------------- | ------------------------------ |
| 100.0% |                 95 | `remove0(long)` | `java.lang.ref.ReferenceQueue` |

##### `await(long, TimeUnit)` (`java.util.concurrent.locks.AbstractQueuedSynchronizer$ConditionObject`)

|      % | Wall clock samples | Caller        | Location                       |
| -----: | -----------------: | ------------- | ------------------------------ |
| 100.0% |                 95 | `await(long)` | `java.lang.ref.ReferenceQueue` |

##### `park(boolean, long)` (`jdk.internal.misc.Unsafe`)

|      % | Wall clock samples | Caller                    | Location                                 |
| -----: | -----------------: | ------------------------- | ---------------------------------------- |
| 100.0% |                 95 | `parkNanos(Object, long)` | `java.util.concurrent.locks.LockSupport` |

##### `parkNanos(Object, long)` (`java.util.concurrent.locks.LockSupport`)

|      % | Wall clock samples | Caller                  | Location                                                                |
| -----: | -----------------: | ----------------------- | ----------------------------------------------------------------------- |
| 100.0% |                 95 | `await(long, TimeUnit)` | `java.util.concurrent.locks.AbstractQueuedSynchronizer$ConditionObject` |

##### `remove(long)` (`java.lang.ref.ReferenceQueue`)

|      % | Wall clock samples | Caller  | Location                       |
| -----: | -----------------: | ------- | ------------------------------ |
| 100.0% |                 95 | `run()` | `jdk.internal.ref.CleanerImpl` |

##### `remove0(long)` (`java.lang.ref.ReferenceQueue`)

|      % | Wall clock samples | Caller         | Location                       |
| -----: | -----------------: | -------------- | ------------------------------ |
| 100.0% |                 95 | `remove(long)` | `java.lang.ref.ReferenceQueue` |

##### `run()` (`java.lang.Thread`)

|      % | Wall clock samples | Caller  | Location                            |
| -----: | -----------------: | ------- | ----------------------------------- |
| 100.0% |                 95 | `run()` | `jdk.internal.misc.InnocuousThread` |

##### `run()` (`jdk.internal.ref.CleanerImpl`)

|      % | Wall clock samples | Caller                      | Location           |
| -----: | -----------------: | --------------------------- | ------------------ |
| 100.0% |                 95 | `runWith(Object, Runnable)` | `java.lang.Thread` |

##### `runWith(Object, Runnable)` (`java.lang.Thread`)

|      % | Wall clock samples | Caller  | Location           |
| -----: | -----------------: | ------- | ------------------ |
| 100.0% |                 95 | `run()` | `java.lang.Thread` |

##### `Compile::Code_Gen` (`libjvm.dylib`)

|      % | Wall clock samples | Caller             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |                 84 | `Compile::Compile` | `libjvm.dylib` |

##### `Compile::Optimize` (`libjvm.dylib`)

|      % | Wall clock samples | Caller             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |                 79 | `Compile::Compile` | `libjvm.dylib` |

##### `PhaseChaitin::Register_Allocate` (`libjvm.dylib`)

|      % | Wall clock samples | Caller              | Location       |
| -----: | -----------------: | ------------------- | -------------- |
| 100.0% |                 46 | `Compile::Code_Gen` | `libjvm.dylib` |

##### `PhaseIdealLoop::optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                    | Location       |
| ----: | -----------------: | ------------------------- | -------------- |
| 59.0% |                 23 | `Compile::Optimize`       | `libjvm.dylib` |
| 41.0% |                 16 | `Compile::optimize_loops` | `libjvm.dylib` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                     | Location       |
| -----: | -----------------: | -------------------------- | -------------- |
| 100.0% |                 36 | `PhaseIdealLoop::optimize` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_and_optimize` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                           | Location       |
| -----: | -----------------: | -------------------------------- | -------------- |
| 100.0% |                 36 | `PhaseIdealLoop::PhaseIdealLoop` | `libjvm.dylib` |

##### `Compilation::Compilation` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                     | Location       |
| -----: | -----------------: | -------------------------- | -------------- |
| 100.0% |                 33 | `Compiler::compile_method` | `libjvm.dylib` |

##### `Compilation::compile_method` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                     | Location       |
| -----: | -----------------: | -------------------------- | -------------- |
| 100.0% |                 33 | `Compilation::Compilation` | `libjvm.dylib` |

##### `Compilation::compile_java_method` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                        | Location       |
| -----: | -----------------: | ----------------------------- | -------------- |
| 100.0% |                 32 | `Compilation::compile_method` | `libjvm.dylib` |

##### `PhaseIterGVN::optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Caller                                 | Location       |
| ----: | -----------------: | -------------------------------------- | -------------- |
| 69.2% |                 18 | `Compile::Optimize`                    | `libjvm.dylib` |
| 19.2% |                  5 | `PhaseMacroExpand::expand_macro_nodes` | `libjvm.dylib` |
| 11.5% |                  3 | `PhaseIdealLoop::optimize`             | `libjvm.dylib` |

##### `PhaseIterGVN::transform_old` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                   | Location       |
| -----: | -----------------: | ------------------------ | -------------- |
| 100.0% |                 25 | `PhaseIterGVN::optimize` | `libjvm.dylib` |
|   4.0% |                  1 | `BoolNode::Ideal`        | `libjvm.dylib` |

##### `Compile::optimize_loops` (`libjvm.dylib`)

|      % | Wall clock samples | Caller              | Location       |
| -----: | -----------------: | ------------------- | -------------- |
| 100.0% |                 16 | `Compile::Optimize` | `libjvm.dylib` |

##### `Matcher::match` (`libjvm.dylib`)

|      % | Wall clock samples | Caller              | Location       |
| -----: | -----------------: | ------------------- | -------------- |
| 100.0% |                 16 | `Compile::Code_Gen` | `libjvm.dylib` |

##### `PhaseOutput::Output` (`libjvm.dylib`)

|      % | Wall clock samples | Caller              | Location       |
| -----: | -----------------: | ------------------- | -------------- |
| 100.0% |                 14 | `Compile::Code_Gen` | `libjvm.dylib` |

##### `Compilation::emit_lir` (`libjvm.dylib`)

|      % | Wall clock samples | Caller                             | Location       |
| -----: | -----------------: | ---------------------------------- | -------------- |
| 100.0% |                 13 | `Compilation::compile_java_method` | `libjvm.dylib` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_start` (`libsystem_pthread.dylib`)

|     % | Wall clock samples | Callee                | Location       |
| ----: | -----------------: | --------------------- | -------------- |
| 96.0% |              2,335 | `thread_native_entry` | `libjvm.dylib` |
|  3.9% |                 96 | `apple_main`          | `libjli.dylib` |
| <0.1% |                  1 | `ThreadJavaMain`      | `libjli.dylib` |

##### `thread_start` (`libsystem_pthread.dylib`)

|      % | Wall clock samples | Callee           | Location                  |
| -----: | -----------------: | ---------------- | ------------------------- |
| 100.0% |              2,432 | `_pthread_start` | `libsystem_pthread.dylib` |

##### `Thread::call_run` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                          | Location       |
| ----: | -----------------: | ------------------------------- | -------------- |
| 42.6% |                995 | `WorkerThread::run`             | `libjvm.dylib` |
| 36.8% |                860 | `JavaThread::thread_main_inner` | `libjvm.dylib` |
| 12.3% |                288 | `ConcurrentGCThread::run`       | `libjvm.dylib` |
|  4.1% |                 96 | `VMThread::run`                 | `libjvm.dylib` |
|  4.1% |                 96 | `WatcherThread::run`            | `libjvm.dylib` |

##### `thread_native_entry` (`libjvm.dylib`)

|      % | Wall clock samples | Callee             | Location       |
| -----: | -----------------: | ------------------ | -------------- |
| 100.0% |              2,335 | `Thread::call_run` | `libjvm.dylib` |

##### `PlatformMonitor::wait` (`libjvm.dylib`)

|     % | Wall clock samples | Callee               | Location                  |
| ----: | -----------------: | -------------------- | ------------------------- |
| 99.5% |              1,021 | `__psynch_cvwait`    | `libsystem_kernel.dylib`  |
|  0.4% |                  4 | `_pthread_cond_wait` | `libsystem_pthread.dylib` |
|  0.1% |                  1 | `__gettimeofday`     | `libsystem_kernel.dylib`  |

##### `WorkerThread::run` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                            | Location                 |
| ----: | -----------------: | --------------------------------- | ------------------------ |
| 99.7% |                992 | `semaphore_wait_trap`             | `libsystem_kernel.dylib` |
|  0.2% |                  2 | `G1RebuildRSAndScrubTask::work`   | `libjvm.dylib`           |
|  0.1% |                  1 | `G1CMConcurrentMarkingTask::work` | `libjvm.dylib`           |

##### `JavaThread::thread_main_inner` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                                   | Location       |
| ----: | -----------------: | -------------------------------------------------------- | -------------- |
| 44.4% |                382 | `CompileBroker::compiler_thread_loop`                    | `libjvm.dylib` |
| 11.2% |                 96 | `MonitorDeflationThread::monitor_deflation_thread_entry` | `libjvm.dylib` |
| 11.2% |                 96 | `ServiceThread::service_thread_entry`                    | `libjvm.dylib` |
| 11.2% |                 96 | `signal_thread_entry`                                    | `libjvm.dylib` |
| 11.0% |                 95 | `JvmtiAgentThread::start_function_wrapper`               | `libjvm.dylib` |

##### `Monitor::wait_without_safepoint_check` (`libjvm.dylib`)

|      % | Wall clock samples | Callee                  | Location       |
| -----: | -----------------: | ----------------------- | -------------- |
| 100.0% |                765 | `PlatformMonitor::wait` | `libjvm.dylib` |

##### `CompileBroker::compiler_thread_loop` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                     | Location       |
| ----: | -----------------: | ------------------------------------------ | -------------- |
| 56.5% |                216 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |
| 43.5% |                166 | `CompileQueue::get`                        | `libjvm.dylib` |

##### `ConcurrentGCThread::run` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                  | Location       |
| ----: | -----------------: | --------------------------------------- | -------------- |
| 33.3% |                 96 | `G1ConcurrentMarkThread::run_service`   | `libjvm.dylib` |
| 33.3% |                 96 | `G1ConcurrentRefineThread::run_service` | `libjvm.dylib` |
| 33.3% |                 96 | `G1ServiceThread::run_service`          | `libjvm.dylib` |

##### `Monitor::wait` (`libjvm.dylib`)

|      % | Wall clock samples | Callee                  | Location       |
| -----: | -----------------: | ----------------------- | -------------- |
| 100.0% |                261 | `PlatformMonitor::wait` | `libjvm.dylib` |

##### `CompileBroker::invoke_compiler_on_method` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                       | Location       |
| ----: | -----------------: | ---------------------------- | -------------- |
| 84.3% |                182 | `C2Compiler::compile_method` | `libjvm.dylib` |
| 15.3% |                 33 | `Compiler::compile_method`   | `libjvm.dylib` |
|  0.5% |                  1 | `ciEnv::ciEnv`               | `libjvm.dylib` |

##### `JLI_Launch` (`libjli.dylib`)

|     % | Wall clock samples | Callee                       | Location       |
| ----: | -----------------: | ---------------------------- | -------------- |
| 50.0% |                 96 | `ContinueInNewThread`        | `libjli.dylib` |
| 50.0% |                 96 | `CreateExecutionEnvironment` | `libjli.dylib` |

##### `main` (`java`)

|      % | Wall clock samples | Callee       | Location       |
| -----: | -----------------: | ------------ | -------------- |
| 100.0% |                192 | `JLI_Launch` | `libjli.dylib` |

##### `C2Compiler::compile_method` (`libjvm.dylib`)

|     % | Wall clock samples | Callee              | Location       |
| ----: | -----------------: | ------------------- | -------------- |
| 98.9% |                180 | `Compile::Compile`  | `libjvm.dylib` |
|  0.5% |                  1 | `Chunk::next_chop`  | `libjvm.dylib` |
|  0.5% |                  1 | `Compile::~Compile` | `libjvm.dylib` |

##### `Compile::Compile` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                   | Location       |
| ----: | -----------------: | ---------------------------------------- | -------------- |
| 46.7% |                 84 | `Compile::Code_Gen`                      | `libjvm.dylib` |
| 43.9% |                 79 | `Compile::Optimize`                      | `libjvm.dylib` |
|  8.3% |                 15 | `ParseGenerator::generate`               | `libjvm.dylib` |
|  1.1% |                  2 | `PhaseRemoveUseless::PhaseRemoveUseless` | `libjvm.dylib` |

##### `CompileQueue::get` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                           | Location       |
| ----: | -----------------: | -------------------------------- | -------------- |
| 99.4% |                165 | `Monitor::wait`                  | `libjvm.dylib` |
|  0.6% |                  1 | `CompilationPolicy::select_task` | `libjvm.dylib` |

##### `CFRunLoopRunSpecific` (`CoreFoundation`)

|      % | Wall clock samples | Callee           | Location         |
| -----: | -----------------: | ---------------- | ---------------- |
| 100.0% |                 96 | `__CFRunLoopRun` | `CoreFoundation` |

##### `CallJavaMainInNewThread` (`libjli.dylib`)

|      % | Wall clock samples | Callee         | Location                 |
| -----: | -----------------: | -------------- | ------------------------ |
| 100.0% |                 96 | `__ulock_wait` | `libsystem_kernel.dylib` |

##### `ContinueInNewThread` (`libjli.dylib`)

|      % | Wall clock samples | Callee                    | Location       |
| -----: | -----------------: | ------------------------- | -------------- |
| 100.0% |                 96 | `CallJavaMainInNewThread` | `libjli.dylib` |

##### `CreateExecutionEnvironment` (`libjli.dylib`)

|      % | Wall clock samples | Callee                 | Location         |
| -----: | -----------------: | ---------------------- | ---------------- |
| 100.0% |                 96 | `CFRunLoopRunSpecific` | `CoreFoundation` |

##### `JVM_MonitorWait` (`libjvm.dylib`)

|      % | Wall clock samples | Callee                     | Location       |
| -----: | -----------------: | -------------------------- | -------------- |
| 100.0% |                 96 | `ObjectSynchronizer::wait` | `libjvm.dylib` |

##### `JVM_WaitForReferencePendingList` (`libjvm.dylib`)

|      % | Wall clock samples | Callee          | Location       |
| -----: | -----------------: | --------------- | -------------- |
| 100.0% |                 96 | `Monitor::wait` | `libjvm.dylib` |

##### `await()` (`java.lang.ref.NativeReferenceQueue`)

|      % | Wall clock samples | Callee   | Location           |
| -----: | -----------------: | -------- | ------------------ |
| 100.0% |                 96 | `wait()` | `java.lang.Object` |

##### `processPendingReferences()` (`java.lang.ref.Reference`)

|      % | Wall clock samples | Callee                          | Location                  |
| -----: | -----------------: | ------------------------------- | ------------------------- |
| 100.0% |                 96 | `waitForReferencePendingList()` | `java.lang.ref.Reference` |

##### `remove()` (`java.lang.ref.NativeReferenceQueue`)

|      % | Wall clock samples | Callee      | Location                       |
| -----: | -----------------: | ----------- | ------------------------------ |
| 100.0% |                 96 | `remove0()` | `java.lang.ref.ReferenceQueue` |

##### `remove0()` (`java.lang.ref.ReferenceQueue`)

|      % | Wall clock samples | Callee    | Location                             |
| -----: | -----------------: | --------- | ------------------------------------ |
| 100.0% |                 96 | `await()` | `java.lang.ref.NativeReferenceQueue` |

##### `run()` (`java.lang.ref.Finalizer$FinalizerThread`)

|      % | Wall clock samples | Callee     | Location                             |
| -----: | -----------------: | ---------- | ------------------------------------ |
| 100.0% |                 96 | `remove()` | `java.lang.ref.NativeReferenceQueue` |

##### `run()` (`java.lang.ref.Reference$ReferenceHandler`)

|      % | Wall clock samples | Callee                       | Location                  |
| -----: | -----------------: | ---------------------------- | ------------------------- |
| 100.0% |                 96 | `processPendingReferences()` | `java.lang.ref.Reference` |

##### `wait()` (`java.lang.Object`)

|      % | Wall clock samples | Callee       | Location           |
| -----: | -----------------: | ------------ | ------------------ |
| 100.0% |                 96 | `wait(long)` | `java.lang.Object` |

##### `wait(long)` (`java.lang.Object`)

|      % | Wall clock samples | Callee        | Location           |
| -----: | -----------------: | ------------- | ------------------ |
| 100.0% |                 96 | `wait0(long)` | `java.lang.Object` |

##### `wait0(long)` (`java.lang.Object`)

|      % | Wall clock samples | Callee            | Location       |
| -----: | -----------------: | ----------------- | -------------- |
| 100.0% |                 96 | `JVM_MonitorWait` | `libjvm.dylib` |

##### `waitForReferencePendingList()` (`java.lang.ref.Reference`)

|      % | Wall clock samples | Callee                            | Location       |
| -----: | -----------------: | --------------------------------- | -------------- |
| 100.0% |                 96 | `JVM_WaitForReferencePendingList` | `libjvm.dylib` |

##### `await(long)` (`java.lang.ref.ReferenceQueue`)

|      % | Wall clock samples | Callee                  | Location                                                                |
| -----: | -----------------: | ----------------------- | ----------------------------------------------------------------------- |
| 100.0% |                 95 | `await(long, TimeUnit)` | `java.util.concurrent.locks.AbstractQueuedSynchronizer$ConditionObject` |

##### `await(long, TimeUnit)` (`java.util.concurrent.locks.AbstractQueuedSynchronizer$ConditionObject`)

|      % | Wall clock samples | Callee                    | Location                                 |
| -----: | -----------------: | ------------------------- | ---------------------------------------- |
| 100.0% |                 95 | `parkNanos(Object, long)` | `java.util.concurrent.locks.LockSupport` |

##### `park(boolean, long)` (`jdk.internal.misc.Unsafe`)

|      % | Wall clock samples | Callee        | Location       |
| -----: | -----------------: | ------------- | -------------- |
| 100.0% |                 95 | `Unsafe_Park` | `libjvm.dylib` |

##### `parkNanos(Object, long)` (`java.util.concurrent.locks.LockSupport`)

|      % | Wall clock samples | Callee                | Location                   |
| -----: | -----------------: | --------------------- | -------------------------- |
| 100.0% |                 95 | `park(boolean, long)` | `jdk.internal.misc.Unsafe` |

##### `remove(long)` (`java.lang.ref.ReferenceQueue`)

|      % | Wall clock samples | Callee          | Location                       |
| -----: | -----------------: | --------------- | ------------------------------ |
| 100.0% |                 95 | `remove0(long)` | `java.lang.ref.ReferenceQueue` |

##### `remove0(long)` (`java.lang.ref.ReferenceQueue`)

|      % | Wall clock samples | Callee        | Location                       |
| -----: | -----------------: | ------------- | ------------------------------ |
| 100.0% |                 95 | `await(long)` | `java.lang.ref.ReferenceQueue` |

##### `run()` (`java.lang.Thread`)

|      % | Wall clock samples | Callee                      | Location           |
| -----: | -----------------: | --------------------------- | ------------------ |
| 100.0% |                 95 | `runWith(Object, Runnable)` | `java.lang.Thread` |

##### `run()` (`jdk.internal.misc.InnocuousThread`)

|      % | Wall clock samples | Callee  | Location           |
| -----: | -----------------: | ------- | ------------------ |
| 100.0% |                 95 | `run()` | `java.lang.Thread` |

##### `run()` (`jdk.internal.ref.CleanerImpl`)

|      % | Wall clock samples | Callee         | Location                       |
| -----: | -----------------: | -------------- | ------------------------------ |
| 100.0% |                 95 | `remove(long)` | `java.lang.ref.ReferenceQueue` |

##### `runWith(Object, Runnable)` (`java.lang.Thread`)

|      % | Wall clock samples | Callee  | Location                       |
| -----: | -----------------: | ------- | ------------------------------ |
| 100.0% |                 95 | `run()` | `jdk.internal.ref.CleanerImpl` |

##### `Compile::Code_Gen` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                               | Location       |
| ----: | -----------------: | ------------------------------------ | -------------- |
| 54.8% |                 46 | `PhaseChaitin::Register_Allocate`    | `libjvm.dylib` |
| 19.0% |                 16 | `Matcher::match`                     | `libjvm.dylib` |
| 16.7% |                 14 | `PhaseOutput::Output`                | `libjvm.dylib` |
|  6.0% |                  5 | `PhaseCFG::do_global_code_motion`    | `libjvm.dylib` |
|  1.2% |                  1 | `PhaseBlockLayout::PhaseBlockLayout` | `libjvm.dylib` |

##### `Compile::Optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                 | Location       |
| ----: | -----------------: | -------------------------------------- | -------------- |
| 29.1% |                 23 | `PhaseIdealLoop::optimize`             | `libjvm.dylib` |
| 22.8% |                 18 | `PhaseIterGVN::optimize`               | `libjvm.dylib` |
| 20.3% |                 16 | `Compile::optimize_loops`              | `libjvm.dylib` |
|  8.9% |                  7 | `PhaseMacroExpand::expand_macro_nodes` | `libjvm.dylib` |
|  6.3% |                  5 | `PhaseCCP::do_transform`               | `libjvm.dylib` |

##### `PhaseChaitin::Register_Allocate` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                   | Location       |
| ----: | -----------------: | ---------------------------------------- | -------------- |
| 19.6% |                  9 | `PhaseChaitin::Split`                    | `libjvm.dylib` |
| 13.0% |                  6 | `PhaseChaitin::gather_lrg_masks`         | `libjvm.dylib` |
| 13.0% |                  6 | `PhaseLive::compute`                     | `libjvm.dylib` |
| 10.9% |                  5 | `PhaseChaitin::build_ifg_physical`       | `libjvm.dylib` |
|  8.7% |                  4 | `PhaseAggressiveCoalesce::insert_copies` | `libjvm.dylib` |

##### `PhaseIdealLoop::optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                           | Location       |
| ----: | -----------------: | -------------------------------- | -------------- |
| 92.3% |                 36 | `PhaseIdealLoop::PhaseIdealLoop` | `libjvm.dylib` |
|  7.7% |                  3 | `PhaseIterGVN::optimize`         | `libjvm.dylib` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`libjvm.dylib`)

|      % | Wall clock samples | Callee                               | Location       |
| -----: | -----------------: | ------------------------------------ | -------------- |
| 100.0% |                 36 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_and_optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                                             | Location       |
| ----: | -----------------: | ------------------------------------------------------------------ | -------------- |
| 33.3% |                 12 | `PhaseIdealLoop::build_loop_late`                                  | `libjvm.dylib` |
| 19.4% |                  7 | `PhaseIdealLoop::Dominators`                                       | `libjvm.dylib` |
| 19.4% |                  7 | `PhaseIdealLoop::build_loop_early`                                 | `libjvm.dylib` |
| 19.4% |                  7 | `PhaseIdealLoop::split_if_with_blocks`                             | `libjvm.dylib` |
|  2.8% |                  1 | `GrowableArrayWithAllocator<long, GrowableArray<long>>::expand_to` | `libjvm.dylib` |

##### `Compilation::Compilation` (`libjvm.dylib`)

|      % | Wall clock samples | Callee                        | Location       |
| -----: | -----------------: | ----------------------------- | -------------- |
| 100.0% |                 33 | `Compilation::compile_method` | `libjvm.dylib` |

##### `Compilation::compile_method` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                             | Location       |
| ----: | -----------------: | ---------------------------------- | -------------- |
| 97.0% |                 32 | `Compilation::compile_java_method` | `libjvm.dylib` |
|  3.0% |                  1 | `ciEnv::register_method`           | `libjvm.dylib` |

##### `Compilation::compile_java_method` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                        | Location       |
| ----: | -----------------: | ----------------------------- | -------------- |
| 40.6% |                 13 | `Compilation::emit_lir`       | `libjvm.dylib` |
| 31.3% |                 10 | `Compilation::emit_code_body` | `libjvm.dylib` |
| 28.1% |                  9 | `Compilation::build_hir`      | `libjvm.dylib` |

##### `PhaseIterGVN::optimize` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                        | Location       |
| ----: | -----------------: | ----------------------------- | -------------- |
| 96.2% |                 25 | `PhaseIterGVN::transform_old` | `libjvm.dylib` |
|  3.8% |                  1 | `StoreNode::hash`             | `libjvm.dylib` |

##### `PhaseIterGVN::transform_old` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                       | Location       |
| ----: | -----------------: | ---------------------------- | -------------- |
| 16.0% |                  4 | `NodeHash::hash_find_insert` | `libjvm.dylib` |
| 12.0% |                  3 | `LoadNode::Ideal`            | `libjvm.dylib` |
|  8.0% |                  2 | `PhaseIterGVN::subsume_node` | `libjvm.dylib` |
|  8.0% |                  2 | `RegionNode::Ideal`          | `libjvm.dylib` |
|  8.0% |                  2 | `StoreNode::Ideal`           | `libjvm.dylib` |

##### `Compile::optimize_loops` (`libjvm.dylib`)

|      % | Wall clock samples | Callee                     | Location       |
| -----: | -----------------: | -------------------------- | -------------- |
| 100.0% |                 16 | `PhaseIdealLoop::optimize` | `libjvm.dylib` |

##### `Matcher::match` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                        | Location       |
| ----: | -----------------: | --------------------------------------------- | -------------- |
| 62.5% |                 10 | `Matcher::xform`                              | `libjvm.dylib` |
| 18.8% |                  3 | `Matcher::find_shared`                        | `libjvm.dylib` |
| 12.5% |                  2 | `Matcher::specialize_generic_vector_operands` | `libjvm.dylib` |
|  6.3% |                  1 | `Arena::contains`                             | `libjvm.dylib` |

##### `PhaseOutput::Output` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                                          | Location       |
| ----: | -----------------: | ----------------------------------------------- | -------------- |
| 42.9% |                  6 | `PhaseOutput::fill_buffer`                      | `libjvm.dylib` |
| 28.6% |                  4 | `PhaseOutput::BuildOopMaps`                     | `libjvm.dylib` |
| 14.3% |                  2 | `Scheduling::DoScheduling`                      | `libjvm.dylib` |
|  7.1% |                  1 | `PhaseOutput::shorten_branches`                 | `libjvm.dylib` |
|  7.1% |                  1 | `far_cmpI_branch_bitNode::short_branch_version` | `libjvm.dylib` |

##### `Compilation::emit_lir` (`libjvm.dylib`)

|     % | Wall clock samples | Callee                       | Location       |
| ----: | -----------------: | ---------------------------- | -------------- |
| 69.2% |                  9 | `LinearScan::do_linear_scan` | `libjvm.dylib` |
| 30.8% |                  4 | `BlockList::iterate_forward` | `libjvm.dylib` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Wall clock samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ----: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 34.1% |                992 | `semaphore_wait_trap` (`libsystem_kernel.dylib`) ← `WorkerThread::run` (`libjvm.dylib`) ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                       |
|  5.5% |                160 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait` ← `CompileQueue::get` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                     |
|  3.3% |                 96 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformEvent::park` (`libjvm.dylib`) ← `ObjectMonitor::wait` ← `ObjectSynchronizer::wait` ← `JVM_MonitorWait` ← `wait0(long)` (`java.lang.Object`) ← `wait(long)` ← `wait()` ← `await()` (`java.lang.ref.NativeReferenceQueue`) ← `remove0()` (`java.lang.ref.ReferenceQueue`) ← `remove()` (`java.lang.ref.NativeReferenceQueue`) ← `run()` (`java.lang.ref.Finalizer$FinalizerThread`)                                                                                                                                  |
|  3.3% |                 96 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait` ← `JVM_WaitForReferencePendingList` ← `waitForReferencePendingList()` (`java.lang.ref.Reference`) ← `processPendingReferences()` ← `run()` (`java.lang.ref.Reference$ReferenceHandler`)                                                                                                                                                                                                                                                                          |
|  3.3% |                 96 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `G1PrimaryConcurrentRefineThread::wait_for_completed_buffers` ← `G1ConcurrentRefineThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                       |
|  3.3% |                 96 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `G1ServiceThread::wait_for_task` ← `G1ServiceThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                             |
|  3.3% |                 96 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `MonitorDeflationThread::monitor_deflation_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                |
|  3.3% |                 96 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `ServiceThread::service_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                   |
|  3.3% |                 96 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `VMThread::wait_for_operation` ← `VMThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                          |
|  3.3% |                 96 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `WatcherThread::sleep` ← `WatcherThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                             |
|  3.3% |                 96 | `__ulock_wait` (`libsystem_kernel.dylib`) ← `CallJavaMainInNewThread` (`libjli.dylib`) ← `ContinueInNewThread` ← `JLI_Launch` ← `main` (`java`) ← `apple_main` (`libjli.dylib`) ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                            |
|  3.3% |                 96 | `mach_msg2_trap` (`libsystem_kernel.dylib`) ← `mach_msg_overwrite` ← `mach_msg` ← `__CFRunLoopServiceMachPort` (`CoreFoundation`) ← `__CFRunLoopRun` ← `CFRunLoopRunSpecific` ← `CreateExecutionEnvironment` (`libjli.dylib`) ← `JLI_Launch` ← `main` (`java`) ← `unknown`                                                                                                                                                                                                                                                                                                 |
|  3.3% |                 96 | `semaphore_wait_trap` (`libsystem_kernel.dylib`) ← `os::signal_wait` (`libjvm.dylib`) ← `signal_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                               |
|  3.3% |                 95 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `Parker::park` (`libjvm.dylib`) ← `Unsafe_Park` ← `park(boolean, long)` (`jdk.internal.misc.Unsafe`) ← `parkNanos(Object, long)` (`java.util.concurrent.locks.LockSupport`) ← `await(long, TimeUnit)` (`java.util.concurrent.locks.AbstractQueuedSynchronizer$ConditionObject`) ← `await(long)` (`java.lang.ref.ReferenceQueue`) ← `remove0(long)` ← `remove(long)` ← `run()` (`jdk.internal.ref.CleanerImpl`) ← `runWith(Object, Runnable)` (`java.lang.Thread`) ← `run()` ← `run()` (`jdk.internal.misc.InnocuousThread`) |
|  3.3% |                 95 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `NotificationThread::notification_thread_entry` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                         |
|  3.3% |                 95 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `Profiler::timerLoop` (`libasyncProfiler.dylib`) ← `JvmtiAgentThread::start_function_wrapper` (`libjvm.dylib`) ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                               |
|  3.2% |                 94 | `__psynch_cvwait` (`libsystem_kernel.dylib`) ← `PlatformMonitor::wait` (`libjvm.dylib`) ← `Monitor::wait_without_safepoint_check` ← `G1ConcurrentMarkThread::run_service` ← `ConcurrentGCThread::run` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                         |
|  0.2% |                  7 | `PhaseChaitin::Split` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                   |
|  0.2% |                  6 | `PhaseIdealLoop::Dominators` (`libjvm.dylib`) ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                         |
|  0.2% |                  5 | `PhaseLive::compute` (`libjvm.dylib`) ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                    |
