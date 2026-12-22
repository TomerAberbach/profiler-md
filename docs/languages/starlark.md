# Starlark

Starlark is the language of Bazel's `BUILD` and `.bzl` files.

## CPU profiling

Samples the CPU time of the Starlark code a Bazel build evaluates. Useful for
finding the rules and macros that slow down a build's loading and analysis.
Requires Linux or macOS.

### CLI

```sh
bazel build --nobuild --starlark_cpu_profile=starlark.pprof //path/to:target
```

`--nobuild` stops before running the build's actions. Run `bazel shutdown`
first, because a running Bazel server keeps the results of earlier evaluation
and evaluates less code.

## Build tracing

Records the actions, downloads, and Starlark evaluation of a Bazel build, with
the thread each ran on. Useful for finding what a build spends its time on.

### CLI

```sh
bazel build --profile=build.json //path/to:target
```

#### Flags

| Flag               | Default                   | Description                                      |
| ------------------ | ------------------------- | ------------------------------------------------ |
| `--profile`        | a file in the output base | Output path, gzipped when it ends in `.gz`       |
| `--noslim_profile` | off                       | Record every event instead of merging short ones |

## Tips

### Merged events

Past 10,000 events, Bazel merges short events that follow one another into one
event, such as `16x various events`. Pass `--noslim_profile` to record each one.

### Critical path

The async spans on the `Critical Path` thread are the chain of actions that
determined how long the build took.
