# Lean

## Elaboration profiling

Times the steps Lean takes to elaborate, check, and compile one file: each
command and tactic, each type class search, each comparison of two terms, and
each declaration the kernel checks. Useful for finding what makes a file slow to
build. It requires Lean 4.

The profile covers Lean itself at work. It excludes the time a compiled Lean
program takes to run.

### CLI

```sh
lean -Dtrace.profiler=true -Dtrace.profiler.output=profile.json MyFile.lean

# In a Lake project
lake build MyProject.MyFile
lake env lean -Dtrace.profiler=true -Dtrace.profiler.output=profile.json MyProject/MyFile.lean
```

Build the file first, because `lean` imports compiled modules.

#### Flags

| Flag                                | Default | Description                                                        |
| ----------------------------------- | ------- | ------------------------------------------------------------------ |
| `-Dtrace.profiler=true`             | `false` | Time each step                                                     |
| `-Dtrace.profiler.output=<path>`    | —       | Output path that enables writing the profile when set              |
| `-Dtrace.profiler.threshold=<ms>`   | `10`    | Shortest step to record, in milliseconds                           |
| `-Dtrace.profiler.output.pp=<bool>` | `false` | Add what a step ran on, such as the terms it compared, to its name |

Leave `trace.profiler.output.pp` off to rank the kinds of steps, because turning
it on makes each step a function of its own. Leave
`trace.profiler.useHeartbeats` off, because it writes allocation counts where
the profile states milliseconds.

## Tips

### Function names

A function is a trace class, the name Lean gives a kind of step. Common ones:

| Trace class          | Step                                                           |
| -------------------- | -------------------------------------------------------------- |
| `Elab.command`       | Elaborating a command, such as a `theorem`                     |
| `Elab.step`          | Elaborating a term or running a tactic                         |
| `Meta.synthInstance` | Searching for a type class instance                            |
| `Meta.isDefEq`       | Unifying two terms                                             |
| `Meta.whnf`          | Reducing a term                                                |
| `Kernel`             | Checking a declaration in the kernel                           |
| `Compiler`           | Compiling a definition                                         |
| `Elab.async`         | Work that runs on another thread, such as checking a proof     |
| `Elab.block`         | Waiting for work on another thread                             |
| `runFrontend`        | The main thread from start to end, including the time it waits |

The name after a colon is the syntax or the linter the step was for, so
`Elab.step: Lean.Parser.Tactic.omega` is a run of the `omega` tactic.

### Threads

Lean elaborates proofs on several threads at once. The profile adds up every
thread's time, so it can exceed the recording's duration. A step's time is
elapsed time and includes the time its thread waited for a processor.

### Short steps

Lean drops a step shorter than the threshold and counts its time toward the step
that ran it. Lower the threshold when a step with no callees takes much of the
time.
