# C#/F#

## CPU profiling

Periodically samples the call stack. Useful for finding CPU hot spots.

Install
[`dotnet-trace`](https://learn.microsoft.com/dotnet/core/diagnostics/dotnet-trace)
as a global tool:

```sh
dotnet tool install --global dotnet-trace
```

The latest `dotnet-trace` needs a matching .NET runtime. If yours is older,
install a compatible version with `--version`.

With no `--profile` or `--providers`, `dotnet-trace collect` enables the
`dotnet-common` and `dotnet-sampled-thread-time` profiles, sampling thread
stacks at roughly 100 Hz. It samples waiting threads too, so the output measures
wall clock time.

### CLI

```sh
# Attach to a running process
dotnet-trace collect --process-id <pid>

# Launch and trace a command from startup (`dotnet exec` traces your app rather
# than the dotnet CLI's own child processes)
dotnet-trace collect -- dotnet exec app.dll

# Attach for a fixed duration (dd:hh:mm:ss)
dotnet-trace collect --process-id <pid> --duration 00:00:00:30

# Write speedscope too
dotnet-trace collect --process-id <pid> --format speedscope

# Sample only the threads on a CPU, with native and kernel frames. Requires
# Linux, root, and .NET 10
sudo dotnet-trace collect-linux --process-id <pid> --profile cpu-sampling
```

Set `DOTNET_ReadyToRun=0` in a program that `collect-linux` traces, because it
records precompiled methods, such as the framework's, without their names.

#### Flags

| Flag                  | Default    | Description                                         |
| --------------------- | ---------- | --------------------------------------------------- |
| `-p` / `--process-id` | —          | PID of the process to trace                         |
| `-n` / `--name`       | —          | Name of the process to trace                        |
| `--duration`          | —          | Duration to run, in `dd:hh:mm:ss` format            |
| `-o` / `--output`     | see below  | Output file path                                    |
| `--format`            | `nettrace` | Output format: `nettrace`, `speedscope`, `chromium` |
| `--profile`           | —          | Preset provider configuration (e.g. `gc-verbose`)   |
| `--providers`         | —          | Comma-separated EventPipe providers to enable       |

Without `-o`, the trace is written to `<appname>_<yyyyMMdd>_<HHmmss>.nettrace`.

## Memory profiling

Samples heap allocations by call stack. Useful for finding allocation hot spots
and reducing GC pressure.

Install `dotnet-trace` as for [CPU profiling](#cpu-profiling).

### CLI

```sh
# Attach to a running process
dotnet-trace collect --process-id <pid> --profile gc-verbose

# Launch and trace a command from startup
dotnet-trace collect --profile gc-verbose -- dotnet exec app.dll
```
