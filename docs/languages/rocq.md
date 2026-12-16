# Rocq

## Compilation tracing

Traces [Rocq](https://rocq-prover.org) (formerly Coq) checking one file: each
command it parses and runs, and the parts of Rocq each command runs, such as
type inference and the kernel. Useful for finding the commands and proofs that
make a file slow to build.

### CLI

```sh
rocq compile -profile trace.json MyFile.v

# In a project with a makefile from `rocq makefile`
make PROFILING=1 MyFile.vo
```

The makefile writes `MyFile.vo.prof.json.gz` beside each file it compiles.

#### Flags

| Flag              | Default | Description                               |
| ----------------- | ------- | ----------------------------------------- |
| `-profile <path>` | —       | Output path that enables tracing when set |

#### Environment variables

| Variable                  | Default                   | Description                                                                                                        |
| ------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `ROCQ_PROFILE_COMPONENTS` | `-unification,Conversion` | Comma-separated components that write events. With a leading `-`, the listed components write none and the rest do |

Set `ROCQ_PROFILE_COMPONENTS=-` to see the time unification and conversion take,
which otherwise counts toward the component that ran them. Set it to
`command,parse_command` when the trace is too large.

## Tips

### Finding a slow command

Read the `command` span's attribute values and longest instances. `cmd` is the
start of the command's source text, with each space written as `~`, and `line`
is the line the command starts on.

### Proofs

Rocq's kernel checks the proof term that the tactics built when it reaches the
proof's `Qed`, so a proof with fast tactics can still have a slow `Qed.`
command.

### Allocation

`major_words` and `minor_words` are the words the OCaml runtime allocated on its
major and minor heaps during a span, including the spans nested in it. An object
that outlives a minor collection moves to the major heap and counts in both. On
a 64-bit machine, a word is 8 bytes.
