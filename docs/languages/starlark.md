# Starlark

Starlark is the language of Bazel's `BUILD` and `.bzl` files.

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
