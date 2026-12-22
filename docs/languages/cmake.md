# CMake

## Configure tracing

Records each command and function call in the CMake scripts of a project, and
CMake evaluating generator expressions. Useful for finding the checks and
modules that slow down configuring a project. Requires CMake 3.18 or later.

### CLI

```sh
cmake -S . -B build --profiling-format=google-trace --profiling-output=configure.json
```

Trace into a new build directory. CMake caches the results of its checks, so
configuring the same directory again skips them. To trace a second run instead,
keep the directory.

#### Flags

| Flag                 | Default | Description                                  |
| -------------------- | ------- | -------------------------------------------- |
| `--profiling-format` | —       | Format of the trace: `google-trace`          |
| `--profiling-output` | —       | Output path, required with the format's flag |

## Tips

### Arguments

A call's `functionArgs` are the arguments as the script writes them, before
CMake expands variables. Its `location` is where the script makes the call.

### Compiler checks

Each `try_compile` runs the compiler. Its parents are the checks that ran it,
such as `check_symbol_exists`.
