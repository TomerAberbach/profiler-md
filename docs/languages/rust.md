# Rust

## CPU profiling

Periodically samples the call stack. Useful for finding CPU hot spots.

### pprof-rs

[pprof-rs](https://github.com/tikv/pprof-rs) profiles a section of code from
inside the program. Add it to `Cargo.toml`:

```toml
[dependencies]
pprof = { version = "...", features = ["prost-codec", "frame-pointer"] }
```

The `frame-pointer` feature is required on macOS, because the default stack
unwinder crashes with SIGBUS.

```rust
use pprof::protos::Message;

let guard = pprof::ProfilerGuardBuilder::default()
    .frequency(1000)
    .build()?;

// Code to profile...

let mut buf = Vec::new();
guard.report().build()?.pprof()?.encode(&mut buf)?;
std::fs::write("cpu.pprof", &buf)?;
```

#### `ProfilerGuardBuilder` options

| Method               | Default | Description                              |
| -------------------- | ------- | ---------------------------------------- |
| `.frequency(hz)`     | `99`    | Samples per second                       |
| `.blocklist(frames)` | `[]`    | Stack frames to exclude from the profile |

### samply

[samply](https://github.com/mstange/samply) samples a command on Linux, macOS,
or Windows.

```sh
# Record a command, then open the profile in the Firefox Profiler
samply record ./target/release/program

# Or sample a running process for 30 seconds
samply record --duration 30 --pid <pid>
```

Save the profile from the Firefox Profiler, which names the functions before it
saves. `samply record --save-only -o cpu.json.gz` skips the web app and writes
addresses in place of names.

### Wasmtime

[Wasmtime](https://wasmtime.dev) samples the WebAssembly functions of a program
compiled for it, and names them by the module's `name` section, so build without
`strip`.

```sh
wasmtime run --profile=guest,cpu.json,1ms program.wasm
```

## Memory profiling

Records every heap allocation by call stack: all of them, those live at the
peak, and those never freed. Useful for finding allocation hot spots and what
holds memory.

Add [dhat-rs](https://github.com/nnethercote/dhat-rs) to `Cargo.toml`:

```toml
[dependencies]
dhat = "0.3"
```

### Programmatic API

```rust
#[global_allocator]
static ALLOC: dhat::Alloc = dhat::Alloc;

fn main() {
    // Writes dhat-heap.json when dropped, so the program must return from
    // `main` instead of calling `std::process::exit`.
    let _profiler = dhat::Profiler::builder()
        .trim_backtraces(Some(64))
        .build();

    // Code to profile...
}
```

Raise `trim_backtraces`, because dhat-rs records only the innermost 10 frames of
each call stack by default, which rarely reach `main`.

To count something other than allocations, build the profiler with `.ad_hoc()`
and call `dhat::ad_hoc_event(weight)` where it happens. The profile totals the
events and their weights by call stack, in `dhat-ad-hoc.json`.

## samply CLI flags

| Flag                 | Default        | Description                                         |
| -------------------- | -------------- | --------------------------------------------------- |
| `-r` / `--rate`      | `1000`         | Samples per second                                  |
| `-d` / `--duration`  | —              | Seconds to record (default: until the program ends) |
| `-p` / `--pid`       | —              | PID of a running process to attach to               |
| `-o` / `--output`    | `profile.json` | Output file path                                    |
| `-s` / `--save-only` | off            | Save the profile without opening it                 |

## System profiling

Samples on-CPU stacks and records a stack each time a thread sleeps, across user
and kernel code. Useful for costs outside the process: off-CPU waits, syscall
time, and contention across the whole node.

[systing](https://github.com/josefbacik/systing) is a Linux eBPF profiler. It
needs root (BPF) and a kernel with BTF (`/sys/kernel/btf/vmlinux`).

```sh
# Record a command (and its children) for 30 seconds
sudo systing --duration 30 --output profile.systing -- ./target/release/program
```

## Tips

### Frame pointers

A frame-pointer unwinder needs frame pointers, which Cargo release builds omit
by default. Force them on:

```sh
RUSTFLAGS="-C force-frame-pointers=yes" cargo build ...
```

### Symbols

Keep debug info for release builds so frames resolve to readable names:

```toml
# Cargo.toml
[profile.release]
debug = true
```
