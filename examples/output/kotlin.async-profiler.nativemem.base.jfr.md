# Allocated native memory profile

Allocated 701 MiB over 4,944 sampled allocations (145 KiB per sampled allocation) in a 12.83s recording.

| Category |      % |    Size | Sampled allocations |
| -------- | -----: | ------: | ------------------: |
| Native   | 100.0% | 701 MiB |               4,944 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── … 626 MiB (89.3%) CompileBroker::invoke_compiler_on_method at libjvm.dylib
│   ├── 623 MiB (88.8%) C2Compiler::compile_method
│   │   └── 623 MiB (88.8%) Compile::Compile
│   │       ├── 332 MiB (47.3%) Compile::Optimize
│   │       │   ├── … 168 MiB (23.9%) PhaseIdealLoop::build_and_optimize at libjvm.dylib
│   │       │   │   ├── … 148 MiB (21.0%) os::malloc at libjvm.dylib
│   │       │   │   ├── … 5.13 MiB (0.7%) os::malloc at libjvm.dylib
│   │       │   │   ├── 4.35 MiB (0.6%) Node_Array::grow
│   │       │   │   │   └── 4.35 MiB (0.6%) Arena::Arealloc …
│   │       │   │   └── 10.8 MiB (1.5%) 8 more callees, led by (0.5%) IdealLoopTree::loop_predication
│   │       │   ├── … 146 MiB (20.8%) PhaseIdealLoop::build_and_optimize at libjvm.dylib
│   │       │   │   ├── … 130 MiB (18.6%) os::malloc at libjvm.dylib
│   │       │   │   ├── … 4.75 MiB (0.7%) os::malloc at libjvm.dylib
│   │       │   │   ├── … 4.56 MiB (0.7%) os::malloc at libjvm.dylib
│   │       │   │   └── 6.37 MiB (0.9%) 9 more callees, led by (0.3%) Arena::grow
│   │       │   └── 15.1 MiB (2.1%) 14 more callees, led by (0.5%) PhaseIterGVN::optimize
│   │       ├── 279 MiB (39.7%) Compile::Code_Gen
│   │       │   ├── 235 MiB (33.5%) PhaseChaitin::Register_Allocate
│   │       │   │   ├── … 187 MiB (26.7%, self 89.4% globally) os::malloc at libjvm.dylib
│   │       │   │   ├── … 43.9 MiB (6.3%) os::malloc at libjvm.dylib
│   │       │   │   └── 1.91 MiB (0.3%) PhaseChaitin::Split
│   │       │   ├── 38.5 MiB (5.5%) Matcher::match
│   │       │   │   ├── 23.9 MiB (3.4%) Matcher::xform
│   │       │   │   │   ├── … 16.7 MiB (2.4%) os::malloc at libjvm.dylib
│   │       │   │   │   └── 7.22 MiB (1.0%) 5 more callees, led by (0.6%) Matcher::match_tree
│   │       │   │   ├── … 10.6 MiB (1.5%) os::malloc at libjvm.dylib
│   │       │   │   └── 3.25 MiB (0.5%) Node_Array::grow
│   │       │   └── 2.15 MiB (0.3%) PhaseCFG::do_global_code_motion
│   │       ├── … 6.91 MiB (1.0%) Parse::do_one_block at libjvm.dylib
│   │       │   └── 6.91 MiB (1.0%) 12 more callees, led by (0.3%) Parse::do_call
│   │       └── 3 MiB (0.4%) PhaseRemoveUseless::PhaseRemoveUseless
│   └── 3.69 MiB (0.5%) Compiler::compile_method …
└── 74.6 MiB (10.6%) main(String[]) at org.jetbrains.kotlin.preloading.Preloader
    └── 74.6 MiB (10.6%) run(String[])
        ├── … 60.5 MiB (8.6%) read(byte[], int, int) at java.util.zip.InflaterInputStream
        │   └── … 60.5 MiB (8.6%) readBytes at libjava.dylib
        └── … 10.4 MiB (1.5%) exec(PrintStream, Services, MessageRenderer, String[]) at org.jetbrains.kotlin.cli.common.CLICompiler
            ├── … 6.36 MiB (0.9%) executePhase(ConfigurationPipelineArtifact) at org.jetbrains.kotlin.cli.pipeline.jvm.JvmFrontendPipelinePhase
            │   └── 3.38 MiB (0.5%) resolveAndCheckFir(FirSession, List, BaseDiagnosticsCollector) at org.jetbrains.kotlin.fir.pipeline.FirUtilsKt
            └── … 844 KiB (0.1%, self 1.2% globally) Java_java_lang_ClassLoader_defineClass1 at libjava.dylib
```

## Hottest functions

### Self size

Functions with the most native bytes allocated within the function body, excluding callees.

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |     Size | Sampled allocations | Function                                  | Location          |
| ----: | -------: | ------------------: | ----------------------------------------- | ----------------- |
| 89.4% |  627 MiB |               4,465 | `os::malloc`                              | `libjvm.dylib`    |
|  9.1% |   64 MiB |                 128 | `readBytes`                               | `libjava.dylib`   |
|  1.2% | 8.62 MiB |                 259 | `Java_java_lang_ClassLoader_defineClass1` | `libjava.dylib`   |
|  0.2% | 1.44 MiB |                  46 | `updatewindow`                            | `libzip.dylib`    |
| <0.1% |   88 KiB |                   9 | `CCalloc`                                 | `libverify.dylib` |
| <0.1% | 76.9 KiB |                  11 | `inflateInit2_`                           | `libzip.dylib`    |
| <0.1% |   24 KiB |                   3 | `make_class_info_from_name`               | `libverify.dylib` |
| <0.1% | 16.9 KiB |                   1 | `writeBytes`                              | `libjava.dylib`   |
| <0.1% | 6.95 KiB |                   4 | `VerifyClassForMajorVersion`              | `libverify.dylib` |
| <0.1% | 3.97 KiB |                   6 | `Java_java_lang_ClassLoader_defineClass0` | `libjava.dylib`   |
| <0.1% | 2.15 KiB |                   9 | `os::realloc`                             | `libjvm.dylib`    |
| <0.1% |    112 B |                   1 | `Java_java_util_zip_Inflater_init`        | `libzip.dylib`    |
| <0.1% |     24 B |                   1 | `check_and_push_common`                   | `libverify.dylib` |
| <0.1% |     24 B |                   1 | `run_dataflow`                            | `libverify.dylib` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `os::malloc` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Caller                 | Location       |
| ----: | -------: | ------------------: | ---------------------- | -------------- |
| 99.9% |  627 MiB |               4,244 | `Chunk::operator new`  | `libjvm.dylib` |
|  0.1% |  424 KiB |                 204 | `AllocateHeap`         | `libjvm.dylib` |
| <0.1% | 8.33 KiB |                   9 | `os::malloc`           | `libjvm.dylib` |
| <0.1% |    480 B |                   6 | `AnyObj::operator new` | `libjvm.dylib` |
| <0.1% |     36 B |                   2 | `os::strdup`           | `libjvm.dylib` |

##### `readBytes` (`libjava.dylib`)

|      % |   Size | Sampled allocations | Caller                        | Location                  |
| -----: | -----: | ------------------: | ----------------------------- | ------------------------- |
| 100.0% | 64 MiB |                 128 | `readBytes(byte[], int, int)` | `java.io.FileInputStream` |

##### `Java_java_lang_ClassLoader_defineClass1` (`libjava.dylib`)

|      % |     Size | Sampled allocations | Caller                                                                          | Location                |
| -----: | -------: | ------------------: | ------------------------------------------------------------------------------- | ----------------------- |
| 100.0% | 8.62 MiB |                 259 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` | `java.lang.ClassLoader` |

##### `updatewindow` (`libzip.dylib`)

|      % |     Size | Sampled allocations | Caller    | Location       |
| -----: | -------: | ------------------: | --------- | -------------- |
| 100.0% | 1.44 MiB |                  46 | `inflate` | `libzip.dylib` |

##### `CCalloc` (`libverify.dylib`)

|      % |   Size | Sampled allocations | Caller                       | Location          |
| -----: | -----: | ------------------: | ---------------------------- | ----------------- |
| 100.0% | 88 KiB |                   9 | `VerifyClassForMajorVersion` | `libverify.dylib` |

##### `inflateInit2_` (`libzip.dylib`)

|      % |     Size | Sampled allocations | Caller                             | Location       |
| -----: | -------: | ------------------: | ---------------------------------- | -------------- |
| 100.0% | 76.9 KiB |                  11 | `Java_java_util_zip_Inflater_init` | `libzip.dylib` |

##### `make_class_info_from_name` (`libverify.dylib`)

|      % |   Size | Sampled allocations | Caller                       | Location          |
| -----: | -----: | ------------------: | ---------------------------- | ----------------- |
| 100.0% | 24 KiB |                   3 | `VerifyClassForMajorVersion` | `libverify.dylib` |

##### `writeBytes` (`libjava.dylib`)

|      % |     Size | Sampled allocations | Caller                                  | Location                   |
| -----: | -------: | ------------------: | --------------------------------------- | -------------------------- |
| 100.0% | 16.9 KiB |                   1 | `writeBytes(byte[], int, int, boolean)` | `java.io.FileOutputStream` |

##### `VerifyClassForMajorVersion` (`libverify.dylib`)

|      % |     Size | Sampled allocations | Caller                       | Location       |
| -----: | -------: | ------------------: | ---------------------------- | -------------- |
| 100.0% | 6.95 KiB |                   4 | `Verifier::inference_verify` | `libjvm.dylib` |

##### `Java_java_lang_ClassLoader_defineClass0` (`libjava.dylib`)

|      % |     Size | Sampled allocations | Caller                                                                                               | Location                |
| -----: | -------: | ------------------: | ---------------------------------------------------------------------------------------------------- | ----------------------- |
| 100.0% | 3.97 KiB |                   6 | `defineClass0(ClassLoader, Class, String, byte[], int, int, ProtectionDomain, boolean, int, Object)` | `java.lang.ClassLoader` |

##### `os::realloc` (`libjvm.dylib`)

|      % |     Size | Sampled allocations | Caller           | Location       |
| -----: | -------: | ------------------: | ---------------- | -------------- |
| 100.0% | 2.15 KiB |                   9 | `ReallocateHeap` | `libjvm.dylib` |

##### `Java_java_util_zip_Inflater_init` (`libzip.dylib`)

|      % |  Size | Sampled allocations | Caller          | Location                 |
| -----: | ----: | ------------------: | --------------- | ------------------------ |
| 100.0% | 112 B |                   1 | `init(boolean)` | `java.util.zip.Inflater` |

##### `check_and_push_common` (`libverify.dylib`)

|      % | Size | Sampled allocations | Caller                       | Location          |
| -----: | ---: | ------------------: | ---------------------------- | ----------------- |
| 100.0% | 24 B |                   1 | `cp_index_to_class_fullinfo` | `libverify.dylib` |

##### `run_dataflow` (`libverify.dylib`)

|      % | Size | Sampled allocations | Caller                       | Location          |
| -----: | ---: | ------------------: | ---------------------------- | ----------------- |
| 100.0% | 24 B |                   1 | `VerifyClassForMajorVersion` | `libverify.dylib` |

### Total size

Functions with the most native bytes allocated within the function and its callees. Every value includes callees.

|     % |    Size | Sampled allocations | Function                                   | Location                  |
| ----: | ------: | ------------------: | ------------------------------------------ | ------------------------- |
| 89.4% | 627 MiB |               4,465 | `os::malloc`                               | `libjvm.dylib`            |
| 89.3% | 627 MiB |               4,244 | `Chunk::operator new`                      | `libjvm.dylib`            |
| 89.3% | 627 MiB |               4,243 | `Arena::grow`                              | `libjvm.dylib`            |
| 89.3% | 626 MiB |               4,270 | `Thread::call_run`                         | `libjvm.dylib`            |
| 89.3% | 626 MiB |               4,270 | `_pthread_start`                           | `libsystem_pthread.dylib` |
| 89.3% | 626 MiB |               4,270 | `thread_native_entry`                      | `libjvm.dylib`            |
| 89.3% | 626 MiB |               4,270 | `thread_start`                             | `libsystem_pthread.dylib` |
| 89.3% | 626 MiB |               4,263 | `CompileBroker::compiler_thread_loop`      | `libjvm.dylib`            |
| 89.3% | 626 MiB |               4,263 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib`            |
| 89.3% | 626 MiB |               4,263 | `JavaThread::thread_main_inner`            | `libjvm.dylib`            |
| 88.8% | 623 MiB |               4,131 | `C2Compiler::compile_method`               | `libjvm.dylib`            |
| 88.8% | 623 MiB |               4,131 | `Compile::Compile`                         | `libjvm.dylib`            |
| 47.3% | 332 MiB |               2,159 | `Compile::Optimize`                        | `libjvm.dylib`            |
| 45.1% | 317 MiB |               1,939 | `PhaseIdealLoop::optimize`                 | `libjvm.dylib`            |
| 44.7% | 314 MiB |               1,907 | `PhaseIdealLoop::PhaseIdealLoop`           | `libjvm.dylib`            |
| 44.7% | 314 MiB |               1,907 | `PhaseIdealLoop::build_and_optimize`       | `libjvm.dylib`            |
| 39.7% | 279 MiB |               1,813 | `Compile::Code_Gen`                        | `libjvm.dylib`            |
| 39.6% | 278 MiB |               1,258 | `PhaseIdealLoop::Dominators`               | `libjvm.dylib`            |
| 33.5% | 235 MiB |               1,355 | `PhaseChaitin::Register_Allocate`          | `libjvm.dylib`            |
| 26.7% | 187 MiB |                 911 | `PhaseIFG::init`                           | `libjvm.dylib`            |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |     Size | Sampled allocations | Function                                                           | Location                  |
| ----: | -------: | ------------------: | ------------------------------------------------------------------ | ------------------------- |
| 89.4% |  627 MiB |               4,465 | `os::malloc`                                                       | `libjvm.dylib`            |
| 89.3% |  627 MiB |               4,244 | `Chunk::operator new`                                              | `libjvm.dylib`            |
| 89.3% |  627 MiB |               4,243 | `Arena::grow`                                                      | `libjvm.dylib`            |
| 89.3% |  626 MiB |               4,270 | `Thread::call_run`                                                 | `libjvm.dylib`            |
| 89.3% |  626 MiB |               4,270 | `_pthread_start`                                                   | `libsystem_pthread.dylib` |
| 89.3% |  626 MiB |               4,270 | `thread_native_entry`                                              | `libjvm.dylib`            |
| 89.3% |  626 MiB |               4,270 | `thread_start`                                                     | `libsystem_pthread.dylib` |
| 89.3% |  626 MiB |               4,263 | `JavaThread::thread_main_inner`                                    | `libjvm.dylib`            |
|  9.1% |   64 MiB |                 128 | `readBytes`                                                        | `libjava.dylib`           |
|  7.3% | 50.9 MiB |                 761 | `Arena::Arealloc`                                                  | `libjvm.dylib`            |
|  1.4% | 9.88 MiB |                 164 | `GrowableArrayWithAllocator<long, GrowableArray<long>>::expand_to` | `libjvm.dylib`            |
|  1.3% | 8.97 MiB |                 421 | `Java_java_lang_ClassLoader_defineClass1`                          | `libjava.dylib`           |
|  1.2% |  8.2 MiB |                 111 | `Parse::Parse`                                                     | `libjvm.dylib`            |
|  1.2% |  8.2 MiB |                 111 | `Parse::do_all_blocks`                                             | `libjvm.dylib`            |
|  1.2% |  8.2 MiB |                 111 | `Parse::do_one_block`                                              | `libjvm.dylib`            |
|  1.2% |  8.2 MiB |                 111 | `ParseGenerator::generate`                                         | `libjvm.dylib`            |
|  0.9% |  6.6 MiB |                  94 | `Parse::do_call`                                                   | `libjvm.dylib`            |
|  0.7% | 4.88 MiB |                  51 | `Type_Array::grow`                                                 | `libjvm.dylib`            |
|  0.7% | 4.88 MiB |                  71 | `PredictedCallGenerator::generate`                                 | `libjvm.dylib`            |
|  0.6% | 4.25 MiB |                  87 | `IdealLoopTree::loop_predication`                                  | `libjvm.dylib`            |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `os::malloc` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Caller                      | Location       |
| ----: | -------: | ------------------: | --------------------------- | -------------- |
| 99.9% |  627 MiB |               4,244 | `Chunk::operator new`       | `libjvm.dylib` |
|  0.1% |  424 KiB |                 204 | `AllocateHeap`              | `libjvm.dylib` |
| <0.1% | 8.33 KiB |                   9 | `JvmtiEnv::GetClassMethods` | `libjvm.dylib` |
| <0.1% | 8.33 KiB |                   9 | `os::malloc`                | `libjvm.dylib` |
| <0.1% |    480 B |                   6 | `AnyObj::operator new`      | `libjvm.dylib` |

##### `Chunk::operator new` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller         | Location       |
| -----: | ------: | ------------------: | -------------- | -------------- |
| 100.0% | 627 MiB |               4,243 | `Arena::grow`  | `libjvm.dylib` |
|  <0.1% | 1,000 B |                   1 | `Arena::Arena` | `libjvm.dylib` |

##### `Arena::grow` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Caller                       | Location       |
| ----: | -------: | ------------------: | ---------------------------- | -------------- |
| 44.3% |  278 MiB |               1,257 | `PhaseIdealLoop::Dominators` | `libjvm.dylib` |
| 29.8% |  187 MiB |                 911 | `PhaseIFG::init`             | `libjvm.dylib` |
|  8.1% | 50.9 MiB |                 761 | `Arena::Arealloc`            | `libjvm.dylib` |
|  7.0% | 43.9 MiB |                 376 | `PhaseLive::compute`         | `libjvm.dylib` |
|  2.7% | 16.7 MiB |                 108 | `Matcher::xform`             | `libjvm.dylib` |

##### `Thread::call_run` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller                | Location       |
| -----: | ------: | ------------------: | --------------------- | -------------- |
| 100.0% | 626 MiB |               4,270 | `thread_native_entry` | `libjvm.dylib` |

##### `_pthread_start` (`libsystem_pthread.dylib`)

|      % |    Size | Sampled allocations | Caller         | Location                  |
| -----: | ------: | ------------------: | -------------- | ------------------------- |
| 100.0% | 626 MiB |               4,270 | `thread_start` | `libsystem_pthread.dylib` |

##### `thread_native_entry` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller           | Location                  |
| -----: | ------: | ------------------: | ---------------- | ------------------------- |
| 100.0% | 626 MiB |               4,270 | `_pthread_start` | `libsystem_pthread.dylib` |

##### `CompileBroker::compiler_thread_loop` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller                          | Location       |
| -----: | ------: | ------------------: | ------------------------------- | -------------- |
| 100.0% | 626 MiB |               4,263 | `JavaThread::thread_main_inner` | `libjvm.dylib` |

##### `CompileBroker::invoke_compiler_on_method` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller                                | Location       |
| -----: | ------: | ------------------: | ------------------------------------- | -------------- |
| 100.0% | 626 MiB |               4,263 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |

##### `JavaThread::thread_main_inner` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller             | Location       |
| -----: | ------: | ------------------: | ------------------ | -------------- |
| 100.0% | 626 MiB |               4,263 | `Thread::call_run` | `libjvm.dylib` |

##### `C2Compiler::compile_method` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller                                     | Location       |
| -----: | ------: | ------------------: | ------------------------------------------ | -------------- |
| 100.0% | 623 MiB |               4,131 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |

##### `Compile::Compile` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller                       | Location       |
| -----: | ------: | ------------------: | ---------------------------- | -------------- |
| 100.0% | 623 MiB |               4,131 | `C2Compiler::compile_method` | `libjvm.dylib` |

##### `Compile::Optimize` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller             | Location       |
| -----: | ------: | ------------------: | ------------------ | -------------- |
| 100.0% | 332 MiB |               2,159 | `Compile::Compile` | `libjvm.dylib` |

##### `PhaseIdealLoop::optimize` (`libjvm.dylib`)

|     % |    Size | Sampled allocations | Caller                    | Location       |
| ----: | ------: | ------------------: | ------------------------- | -------------- |
| 53.5% | 169 MiB |               1,095 | `Compile::Optimize`       | `libjvm.dylib` |
| 46.5% | 147 MiB |                 844 | `Compile::optimize_loops` | `libjvm.dylib` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller                     | Location       |
| -----: | ------: | ------------------: | -------------------------- | -------------- |
| 100.0% | 314 MiB |               1,907 | `PhaseIdealLoop::optimize` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_and_optimize` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller                           | Location       |
| -----: | ------: | ------------------: | -------------------------------- | -------------- |
| 100.0% | 314 MiB |               1,907 | `PhaseIdealLoop::PhaseIdealLoop` | `libjvm.dylib` |

##### `Compile::Code_Gen` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller             | Location       |
| -----: | ------: | ------------------: | ------------------ | -------------- |
| 100.0% | 279 MiB |               1,813 | `Compile::Compile` | `libjvm.dylib` |

##### `PhaseIdealLoop::Dominators` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller                               | Location       |
| -----: | ------: | ------------------: | ------------------------------------ | -------------- |
| 100.0% | 278 MiB |               1,258 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `PhaseChaitin::Register_Allocate` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller              | Location       |
| -----: | ------: | ------------------: | ------------------- | -------------- |
| 100.0% | 235 MiB |               1,355 | `Compile::Code_Gen` | `libjvm.dylib` |

##### `PhaseIFG::init` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller                            | Location       |
| -----: | ------: | ------------------: | --------------------------------- | -------------- |
| 100.0% | 187 MiB |                 911 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |

##### `readBytes` (`libjava.dylib`)

|      % |   Size | Sampled allocations | Caller                        | Location                  |
| -----: | -----: | ------------------: | ----------------------------- | ------------------------- |
| 100.0% | 64 MiB |                 128 | `readBytes(byte[], int, int)` | `java.io.FileInputStream` |

##### `Arena::Arealloc` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Caller                           | Location       |
| ----: | -------: | ------------------: | -------------------------------- | -------------- |
| 59.2% | 30.2 MiB |                 507 | `Node_Array::grow`               | `libjvm.dylib` |
| 10.6% | 5.41 MiB |                  90 | `PhaseIdealLoop::set_idom`       | `libjvm.dylib` |
|  9.6% | 4.88 MiB |                  51 | `Type_Array::grow`               | `libjvm.dylib` |
|  6.0% | 3.03 MiB |                  24 | `Node::out_grow`                 | `libjvm.dylib` |
|  4.9% |  2.5 MiB |                  23 | `PhaseGVN::transform_no_reclaim` | `libjvm.dylib` |

##### `GrowableArrayWithAllocator<long, GrowableArray<long>>::expand_to` (`libjvm.dylib`)

|      % |     Size | Sampled allocations | Caller                               | Location       |
| -----: | -------: | ------------------: | ------------------------------------ | -------------- |
| 100.0% | 9.88 MiB |                 164 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `Java_java_lang_ClassLoader_defineClass1` (`libjava.dylib`)

|      % |     Size | Sampled allocations | Caller                                                                          | Location                |
| -----: | -------: | ------------------: | ------------------------------------------------------------------------------- | ----------------------- |
| 100.0% | 8.97 MiB |                 421 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` | `java.lang.ClassLoader` |

##### `Parse::Parse` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller                     | Location       |
| -----: | ------: | ------------------: | -------------------------- | -------------- |
| 100.0% | 8.2 MiB |                 111 | `ParseGenerator::generate` | `libjvm.dylib` |

##### `Parse::do_all_blocks` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller         | Location       |
| -----: | ------: | ------------------: | -------------- | -------------- |
| 100.0% | 8.2 MiB |                 111 | `Parse::Parse` | `libjvm.dylib` |

##### `Parse::do_one_block` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller                 | Location       |
| -----: | ------: | ------------------: | ---------------------- | -------------- |
| 100.0% | 8.2 MiB |                 111 | `Parse::do_all_blocks` | `libjvm.dylib` |

##### `ParseGenerator::generate` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Caller                             | Location       |
| ----: | -------: | ------------------: | ---------------------------------- | -------------- |
| 99.2% | 8.13 MiB |                 110 | `Compile::Compile`                 | `libjvm.dylib` |
| 56.8% | 4.66 MiB |                  72 | `Parse::do_call`                   | `libjvm.dylib` |
| 54.9% |  4.5 MiB |                  69 | `PredictedCallGenerator::generate` | `libjvm.dylib` |

##### `Parse::do_call` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Caller                | Location       |
| -----: | ------: | ------------------: | --------------------- | -------------- |
| 100.0% | 6.6 MiB |                  94 | `Parse::do_one_block` | `libjvm.dylib` |

##### `Type_Array::grow` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Caller                         | Location       |
| ----: | -------: | ------------------: | ------------------------------ | -------------- |
| 35.3% | 1.72 MiB |                  22 | `PhaseValues::set_type_bottom` | `libjvm.dylib` |
| 27.6% | 1.34 MiB |                  12 | `GraphKit::clone_map`          | `libjvm.dylib` |
| 10.3% |  512 KiB |                   6 | `IdealKit::delay_transform`    | `libjvm.dylib` |
|  8.3% |  416 KiB |                   3 | `Parse::ensure_memory_phi`     | `libjvm.dylib` |
|  7.7% |  384 KiB |                   2 | `GraphKit::set_all_memory`     | `libjvm.dylib` |

##### `PredictedCallGenerator::generate` (`libjvm.dylib`)

|      % |     Size | Sampled allocations | Caller                                 | Location       |
| -----: | -------: | ------------------: | -------------------------------------- | -------------- |
| 100.0% | 4.88 MiB |                  71 | `Parse::do_call`                       | `libjvm.dylib` |
|  52.6% | 2.56 MiB |                  40 | `PredictedCallGenerator::generate`     | `libjvm.dylib` |
|   1.3% |   64 KiB |                   1 | `CallGenerator::do_late_inline_helper` | `libjvm.dylib` |

##### `IdealLoopTree::loop_predication` (`libjvm.dylib`)

|      % |     Size | Sampled allocations | Caller                               | Location       |
| -----: | -------: | ------------------: | ------------------------------------ | -------------- |
| 100.0% | 4.25 MiB |                  87 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |
|  34.6% | 1.47 MiB |                  30 | `IdealLoopTree::loop_predication`    | `libjvm.dylib` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `os::malloc` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Callee       | Location       |
| ----: | -------: | ------------------: | ------------ | -------------- |
| <0.1% | 8.33 KiB |                   9 | `os::malloc` | `libjvm.dylib` |

##### `Chunk::operator new` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Callee       | Location       |
| -----: | ------: | ------------------: | ------------ | -------------- |
| 100.0% | 627 MiB |               4,244 | `os::malloc` | `libjvm.dylib` |

##### `Arena::grow` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Callee                | Location       |
| -----: | ------: | ------------------: | --------------------- | -------------- |
| 100.0% | 627 MiB |               4,243 | `Chunk::operator new` | `libjvm.dylib` |

##### `Thread::call_run` (`libjvm.dylib`)

|      % |     Size | Sampled allocations | Callee                          | Location       |
| -----: | -------: | ------------------: | ------------------------------- | -------------- |
| 100.0% |  626 MiB |               4,263 | `JavaThread::thread_main_inner` | `libjvm.dylib` |
|  <0.1% | 87.1 KiB |                   4 | `WorkerThread::run`             | `libjvm.dylib` |
|  <0.1% | 3.03 KiB |                   3 | `VMThread::run`                 | `libjvm.dylib` |

##### `_pthread_start` (`libsystem_pthread.dylib`)

|      % |    Size | Sampled allocations | Callee                | Location       |
| -----: | ------: | ------------------: | --------------------- | -------------- |
| 100.0% | 626 MiB |               4,270 | `thread_native_entry` | `libjvm.dylib` |

##### `thread_native_entry` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Callee             | Location       |
| -----: | ------: | ------------------: | ------------------ | -------------- |
| 100.0% | 626 MiB |               4,270 | `Thread::call_run` | `libjvm.dylib` |

##### `thread_start` (`libsystem_pthread.dylib`)

|      % |    Size | Sampled allocations | Callee           | Location                  |
| -----: | ------: | ------------------: | ---------------- | ------------------------- |
| 100.0% | 626 MiB |               4,270 | `_pthread_start` | `libsystem_pthread.dylib` |

##### `CompileBroker::compiler_thread_loop` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Callee                                     | Location       |
| -----: | ------: | ------------------: | ------------------------------------------ | -------------- |
| 100.0% | 626 MiB |               4,263 | `CompileBroker::invoke_compiler_on_method` | `libjvm.dylib` |

##### `CompileBroker::invoke_compiler_on_method` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Callee                       | Location       |
| ----: | -------: | ------------------: | ---------------------------- | -------------- |
| 99.4% |  623 MiB |               4,131 | `C2Compiler::compile_method` | `libjvm.dylib` |
|  0.6% | 3.69 MiB |                 132 | `Compiler::compile_method`   | `libjvm.dylib` |

##### `JavaThread::thread_main_inner` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Callee                                | Location       |
| -----: | ------: | ------------------: | ------------------------------------- | -------------- |
| 100.0% | 626 MiB |               4,263 | `CompileBroker::compiler_thread_loop` | `libjvm.dylib` |

##### `C2Compiler::compile_method` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Callee             | Location       |
| -----: | ------: | ------------------: | ------------------ | -------------- |
| 100.0% | 623 MiB |               4,131 | `Compile::Compile` | `libjvm.dylib` |

##### `Compile::Compile` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Callee                                   | Location       |
| ----: | -------: | ------------------: | ---------------------------------------- | -------------- |
| 53.3% |  332 MiB |               2,159 | `Compile::Optimize`                      | `libjvm.dylib` |
| 44.7% |  279 MiB |               1,813 | `Compile::Code_Gen`                      | `libjvm.dylib` |
|  1.3% | 8.13 MiB |                 110 | `ParseGenerator::generate`               | `libjvm.dylib` |
|  0.5% |    3 MiB |                  34 | `PhaseRemoveUseless::PhaseRemoveUseless` | `libjvm.dylib` |
|  0.2% | 1.03 MiB |                  12 | `NodeHash::NodeHash`                     | `libjvm.dylib` |

##### `Compile::Optimize` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Callee                         | Location       |
| ----: | -------: | ------------------: | ------------------------------ | -------------- |
| 51.1% |  169 MiB |               1,095 | `PhaseIdealLoop::optimize`     | `libjvm.dylib` |
| 44.4% |  147 MiB |                 844 | `Compile::optimize_loops`      | `libjvm.dylib` |
|  1.1% | 3.72 MiB |                  36 | `PhaseIterGVN::optimize`       | `libjvm.dylib` |
|  0.8% | 2.57 MiB |                  50 | `PhaseCCP::do_transform`       | `libjvm.dylib` |
|  0.8% | 2.55 MiB |                  41 | `ConnectionGraph::do_analysis` | `libjvm.dylib` |

##### `PhaseIdealLoop::optimize` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Callee                           | Location       |
| ----: | -------: | ------------------: | -------------------------------- | -------------- |
| 99.1% |  314 MiB |               1,907 | `PhaseIdealLoop::PhaseIdealLoop` | `libjvm.dylib` |
|  0.9% | 2.81 MiB |                  32 | `PhaseIterGVN::optimize`         | `libjvm.dylib` |

##### `PhaseIdealLoop::PhaseIdealLoop` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Callee                               | Location       |
| -----: | ------: | ------------------: | ------------------------------------ | -------------- |
| 100.0% | 314 MiB |               1,907 | `PhaseIdealLoop::build_and_optimize` | `libjvm.dylib` |

##### `PhaseIdealLoop::build_and_optimize` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Callee                                                             | Location       |
| ----: | -------: | ------------------: | ------------------------------------------------------------------ | -------------- |
| 88.5% |  278 MiB |               1,258 | `PhaseIdealLoop::Dominators`                                       | `libjvm.dylib` |
|  3.1% | 9.88 MiB |                 164 | `GrowableArrayWithAllocator<long, GrowableArray<long>>::expand_to` | `libjvm.dylib` |
|  2.8% | 8.91 MiB |                 158 | `Node_Array::grow`                                                 | `libjvm.dylib` |
|  1.5% | 4.59 MiB |                  83 | `Arena::grow`                                                      | `libjvm.dylib` |
|  1.4% | 4.25 MiB |                  87 | `IdealLoopTree::loop_predication`                                  | `libjvm.dylib` |

##### `Compile::Code_Gen` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Callee                            | Location       |
| ----: | -------: | ------------------: | --------------------------------- | -------------- |
| 84.3% |  235 MiB |               1,355 | `PhaseChaitin::Register_Allocate` | `libjvm.dylib` |
| 13.8% | 38.5 MiB |                 368 | `Matcher::match`                  | `libjvm.dylib` |
|  0.8% | 2.15 MiB |                  33 | `PhaseCFG::do_global_code_motion` | `libjvm.dylib` |
|  0.6% | 1.61 MiB |                  22 | `PhaseCFG::PhaseCFG`              | `libjvm.dylib` |
|  0.5% |  1.3 MiB |                  26 | `PhaseOutput::Output`             | `libjvm.dylib` |

##### `PhaseIdealLoop::Dominators` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Callee         | Location       |
| -----: | ------: | ------------------: | -------------- | -------------- |
| 100.0% | 278 MiB |               1,257 | `Arena::grow`  | `libjvm.dylib` |
|  <0.1% |  32 KiB |                   1 | `NTarjan::DFS` | `libjvm.dylib` |

##### `PhaseChaitin::Register_Allocate` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Callee                                           | Location       |
| ----: | -------: | ------------------: | ------------------------------------------------ | -------------- |
| 79.6% |  187 MiB |                 911 | `PhaseIFG::init`                                 | `libjvm.dylib` |
| 18.8% | 44.2 MiB |                 383 | `PhaseLive::compute`                             | `libjvm.dylib` |
|  0.8% | 1.91 MiB |                  31 | `PhaseChaitin::Split`                            | `libjvm.dylib` |
|  0.4% |  896 KiB |                  12 | `PhaseAggressiveCoalesce::insert_copies`         | `libjvm.dylib` |
|  0.1% |  359 KiB |                   6 | `PhaseChaitin::stretch_base_pointer_live_ranges` | `libjvm.dylib` |

##### `PhaseIFG::init` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Callee        | Location       |
| -----: | ------: | ------------------: | ------------- | -------------- |
| 100.0% | 187 MiB |                 911 | `Arena::grow` | `libjvm.dylib` |

##### `Arena::Arealloc` (`libjvm.dylib`)

|      % |     Size | Sampled allocations | Callee        | Location       |
| -----: | -------: | ------------------: | ------------- | -------------- |
| 100.0% | 50.9 MiB |                 761 | `Arena::grow` | `libjvm.dylib` |

##### `GrowableArrayWithAllocator<long, GrowableArray<long>>::expand_to` (`libjvm.dylib`)

|      % |     Size | Sampled allocations | Callee        | Location       |
| -----: | -------: | ------------------: | ------------- | -------------- |
| 100.0% | 9.88 MiB |                 164 | `Arena::grow` | `libjvm.dylib` |

##### `Java_java_lang_ClassLoader_defineClass1` (`libjava.dylib`)

|    % |    Size | Sampled allocations | Callee                      | Location       |
| ---: | ------: | ------------------: | --------------------------- | -------------- |
| 3.8% | 352 KiB |                 162 | `JVM_DefineClassWithSource` | `libjvm.dylib` |

##### `Parse::Parse` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Callee                    | Location       |
| -----: | ------: | ------------------: | ------------------------- | -------------- |
| 100.0% | 8.2 MiB |                 111 | `Parse::do_all_blocks`    | `libjvm.dylib` |
|   5.3% | 448 KiB |                   6 | `Parse::build_exits`      | `libjvm.dylib` |
|   3.1% | 256 KiB |                   5 | `GraphKit::set_map_clone` | `libjvm.dylib` |
|   1.1% |  96 KiB |                   2 | `Parse::create_entry_map` | `libjvm.dylib` |

##### `Parse::do_all_blocks` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Callee                | Location       |
| -----: | ------: | ------------------: | --------------------- | -------------- |
| 100.0% | 8.2 MiB |                 111 | `Parse::do_one_block` | `libjvm.dylib` |
|   5.3% | 448 KiB |                   4 | `Parse::merge_common` | `libjvm.dylib` |

##### `Parse::do_one_block` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Callee                   | Location       |
| ----: | -------: | ------------------: | ------------------------ | -------------- |
| 80.6% |  6.6 MiB |                  94 | `Parse::do_call`         | `libjvm.dylib` |
| 19.1% | 1.56 MiB |                  25 | `Parse::do_field_access` | `libjvm.dylib` |
|  8.0% |  672 KiB |                   6 | `Parse::do_checkcast`    | `libjvm.dylib` |
|  7.2% |  608 KiB |                   8 | `Parse::do_if`           | `libjvm.dylib` |
|  6.1% |  512 KiB |                   5 | `Parse::do_instanceof`   | `libjvm.dylib` |

##### `ParseGenerator::generate` (`libjvm.dylib`)

|      % |    Size | Sampled allocations | Callee         | Location       |
| -----: | ------: | ------------------: | -------------- | -------------- |
| 100.0% | 8.2 MiB |                 111 | `Parse::Parse` | `libjvm.dylib` |

##### `Parse::do_call` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Callee                             | Location       |
| ----: | -------: | ------------------: | ---------------------------------- | -------------- |
| 73.8% | 4.88 MiB |                  71 | `PredictedCallGenerator::generate` | `libjvm.dylib` |
| 70.5% | 4.66 MiB |                  72 | `ParseGenerator::generate`         | `libjvm.dylib` |
|  7.6% |  512 KiB |                   5 | `LibraryIntrinsic::generate`       | `libjvm.dylib` |
|  6.2% |  416 KiB |                   3 | `DirectCallGenerator::generate`    | `libjvm.dylib` |
|  2.5% |  168 KiB |                   4 | `Compile::call_generator`          | `libjvm.dylib` |

##### `Type_Array::grow` (`libjvm.dylib`)

|      % |     Size | Sampled allocations | Callee            | Location       |
| -----: | -------: | ------------------: | ----------------- | -------------- |
| 100.0% | 4.88 MiB |                  51 | `Arena::Arealloc` | `libjvm.dylib` |

##### `PredictedCallGenerator::generate` (`libjvm.dylib`)

|     % |     Size | Sampled allocations | Callee                               | Location       |
| ----: | -------: | ------------------: | ------------------------------------ | -------------- |
| 92.3% |  4.5 MiB |                  69 | `ParseGenerator::generate`           | `libjvm.dylib` |
| 52.6% | 2.56 MiB |                  40 | `PredictedCallGenerator::generate`   | `libjvm.dylib` |
|  9.6% |  480 KiB |                   5 | `PreserveJVMState::PreserveJVMState` | `libjvm.dylib` |
|  5.1% |  256 KiB |                   1 | `GraphKit::type_check_receiver`      | `libjvm.dylib` |
|  3.8% |  192 KiB |                   4 | `GraphKit::null_check_common`        | `libjvm.dylib` |

##### `IdealLoopTree::loop_predication` (`libjvm.dylib`)

|      % |     Size | Sampled allocations | Callee                                  | Location       |
| -----: | -------: | ------------------: | --------------------------------------- | -------------- |
| 100.0% | 4.25 MiB |                  87 | `PhaseIdealLoop::loop_predication_impl` | `libjvm.dylib` |
|  34.6% | 1.47 MiB |                  30 | `IdealLoopTree::loop_predication`       | `libjvm.dylib` |

## Hottest call stacks

Call stacks with the most native bytes allocated in their leaf frame.

|     % |     Size | Sampled allocations | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----: | -------: | ------------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 26.7% |  187 MiB |                 911 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `PhaseIFG::init` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 21.0% |  148 MiB |                 699 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `PhaseIdealLoop::Dominators` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                            |
| 18.6% |  130 MiB |                 558 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `PhaseIdealLoop::Dominators` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                |
|  7.8% |   55 MiB |                 110 | `readBytes` (`libjava.dylib`) ← `readBytes(byte[], int, int)` (`java.io.FileInputStream`) ← `read(byte[], int, int)` ← `fill()` (`java.io.BufferedInputStream`) ← `read1(byte[], int, int)` ← `implRead(byte[], int, int)` ← `read(byte[], int, int)` ← `read(byte[], int, int)` (`java.io.FilterInputStream`) ← `read(byte[], int, int)` (`java.io.PushbackInputStream`) ← `fill()` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.ZipInputStream`) ← `read(byte[])` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars(Collection, int, ClassHandler)` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`                                                                                |
|  6.3% | 43.9 MiB |                 376 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `PhaseLive::compute` ← `PhaseChaitin::Register_Allocate` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  2.4% | 16.7 MiB |                 108 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `Matcher::xform` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  1.5% | 10.6 MiB |                  95 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `Matcher::find_shared` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.8% |  5.5 MiB |                  11 | `readBytes` (`libjava.dylib`) ← `readBytes(byte[], int, int)` (`java.io.FileInputStream`) ← `read(byte[], int, int)` ← `fill()` (`java.io.BufferedInputStream`) ← `read1(byte[], int, int)` ← `implRead(byte[], int, int)` ← `read(byte[], int, int)` ← `read(byte[], int, int)` (`java.io.FilterInputStream`) ← `read(byte[], int, int)` (`java.io.PushbackInputStream`) ← `fill()` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.ZipInputStream`) ← `read(byte[])` (`java.io.FilterInputStream`) ← `loadAllClassesFromJars(Collection, int, ClassHandler)` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])` |
|  0.7% | 5.13 MiB |                  86 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `GrowableArrayWithAllocator<long, GrowableArray<long>>::expand_to` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                      |
|  0.7% | 4.75 MiB |                  78 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `GrowableArrayWithAllocator<long, GrowableArray<long>>::expand_to` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                          |
|  0.7% | 4.56 MiB |                  70 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `Arena::Arealloc` ← `Node_Array::grow` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                      |
|  0.6% | 4.35 MiB |                  88 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `Arena::Arealloc` ← `Node_Array::grow` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.5% | 3.25 MiB |                  44 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `Arena::Arealloc` ← `Node_Array::grow` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.4% | 3.13 MiB |                  31 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `NodeHash::hash_find_insert` ← `PhaseIterGVN::transform_old` ← `PhaseIterGVN::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  0.4% | 3.03 MiB |                  24 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `Arena::Arealloc` ← `Node::out_grow` ← `Matcher::xform` ← `Matcher::match` ← `Compile::Code_Gen` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.4% |    3 MiB |                  34 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `Arena::Arealloc` ← `Node_Array::grow` ← `Compile::identify_useful_nodes` ← `PhaseRemoveUseless::PhaseRemoveUseless` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.4% | 2.53 MiB |                  49 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `Arena::Arealloc` ← `Node_Array::grow` ← `PhaseCCP::transform` ← `PhaseCCP::do_transform` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.4% |  2.5 MiB |                   5 | `readBytes` (`libjava.dylib`) ← `readBytes(byte[], int, int)` (`java.io.FileInputStream`) ← `read(byte[], int, int)` ← `fill()` (`java.io.BufferedInputStream`) ← `read1(byte[], int, int)` ← `implRead(byte[], int, int)` ← `read(byte[], int, int)` ← `read(byte[], int, int)` (`java.io.FilterInputStream`) ← `read(byte[], int, int)` (`java.io.PushbackInputStream`) ← `readFully(byte[], int, int)` (`java.util.zip.ZipInputStream`) ← `readLOC()` ← `getNextEntry()` ← `loadAllClassesFromJars(Collection, int, ClassHandler)` (`org.jetbrains.kotlin.preloading.ClassPreloadingUtils`) ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `preloadClasses(Collection, int, ClassLoader, ClassCondition, ClassHandler)` ← `run(String[])` (`org.jetbrains.kotlin.preloading.Preloader`) ← `main(String[])`                                                                                      |
|  0.3% | 2.33 MiB |                  41 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  0.3% | 2.26 MiB |                  42 | `os::malloc` (`libjvm.dylib`) ← `Chunk::operator new` ← `Arena::grow` ← `PhaseIdealLoop::build_and_optimize` ← `PhaseIdealLoop::PhaseIdealLoop` ← `PhaseIdealLoop::optimize` ← `Compile::optimize_loops` ← `Compile::Optimize` ← `Compile::Compile` ← `C2Compiler::compile_method` ← `CompileBroker::invoke_compiler_on_method` ← `CompileBroker::compiler_thread_loop` ← `JavaThread::thread_main_inner` ← `Thread::call_run` ← `thread_native_entry` ← `_pthread_start` (`libsystem_pthread.dylib`) ← `thread_start`                                                                                                                                                                                                                                                                                                                                                                                                               |
