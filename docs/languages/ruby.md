# Ruby

## CPU profiling

Periodically samples the call stack. Useful for finding CPU hot spots.

### rbspy

[rbspy](https://rbspy.github.io) samples a process from outside it, so the
program needs no change.

```sh
# Profile a command (speedscope format)
rbspy record --format speedscope --file cpu.speedscope.json -- ruby script.rb

# Collapsed stacks
rbspy record --format collapsed --file cpu.collapsed -- ruby script.rb

# pprof
rbspy record --format pprof --file cpu.pprof -- ruby script.rb

# Callgrind
rbspy record --format callgrind --file cpu.callgrind -- ruby script.rb

# Attach to a running process
rbspy record --format speedscope --file cpu.speedscope.json --pid <pid>

# Profile for a fixed duration
rbspy record --format speedscope --file cpu.speedscope.json --duration 30 --pid <pid>

# Profile including child processes
rbspy record --format speedscope --file cpu.speedscope.json --subprocesses --pid <pid>
```

### StackProf

[StackProf](https://github.com/tmm1/stackprof) samples a block of the program,
such as a single request, from inside its process. Install it with
`gem install stackprof`.

#### Programmatic API

```ruby
require "stackprof"

StackProf.run(mode: :cpu, raw: true, out: "cpu.stackprof") do
  # Code to profile...
end
```

Set `raw: true` to record whole call stacks, which the call tree requires.

#### Rack middleware

```ruby
# config.ru
require "stackprof"
use StackProf::Middleware,
  enabled: true, mode: :cpu, raw: true, path: "tmp/", save_every: 5
```

The middleware writes a file under `path` once per `save_every` requests.

## Wall-clock profiling

Samples wall-clock time rather than CPU time, including time threads spend
waiting. Useful for I/O-bound or latency-sensitive code.

### StackProf

```ruby
require "stackprof"

StackProf.run(mode: :wall, raw: true, out: "wall.stackprof") do
  # Code to profile...
end
```

Set `raw: true` to also record the time between samples, which the output then
shows instead of sample counts alone.

### Vernier

[Vernier](https://github.com/jhawthorn/vernier) samples every thread from inside
the process, on Ruby 3.3 or later. Install it with `gem install vernier`.

#### CLI

```sh
vernier run --output wall.vernier.json.gz -- ruby script.rb
```

#### Programmatic API

```ruby
require "vernier"

Vernier.profile(out: "wall.vernier.json.gz", allocation_interval: 1000) do
  # Code to profile...
end
```

## Memory profiling

Samples heap allocations by call stack, or records the objects that a block of
code allocates and never frees. Useful for reducing GC pressure and for finding
what a program loads and keeps.

### StackProf

```ruby
require "stackprof"

StackProf.run(mode: :object, interval: 1, out: "object.stackprof") do
  # Code to profile...
end
```

An `interval` of 1 records every allocated object. Raise it for a program that
allocates enough for the recording to slow it down.

### Vernier

Vernier's `:retained` mode records every object the block allocates that is
still alive once the block ends.

```ruby
require "vernier"

Vernier.profile(mode: :retained, out: "retained.vernier.json.gz") do
  require "my_app"
end
```

## Call stack dump

Captures a single stack trace from a running process. Useful for quickly
checking what a process is executing without a full recording.

```sh
rbspy snapshot --pid <pid>

# Read the stack without pausing the process
rbspy snapshot --nonblocking --pid <pid>
```

## rbspy CLI flags

| Flag                | Default      | Description                                                                                                |
| ------------------- | ------------ | ---------------------------------------------------------------------------------------------------------- |
| `-p` / `--pid`      | —            | PID of a running process to attach to                                                                      |
| `-d` / `--duration` | —            | Duration in seconds, recording until Ctrl-C if omitted                                                     |
| `-r` / `--rate`     | `99`         | Samples per second                                                                                         |
| `-o` / `--format`   | `flamegraph` | Output format: `flamegraph`, `collapsed`, `pprof`, `speedscope`, `callgrind`, `summary`, `summary-by-line` |
| `-f` / `--file`     | —            | Output file path                                                                                           |
| `--subprocesses`    | —            | Also profile child processes                                                                               |
| `--nonblocking`     | —            | Read the stack without pausing the process (lower overhead, may miss frames)                               |

## Vernier CLI flags

| Flag                    | Default   | Description                                               |
| ----------------------- | --------- | --------------------------------------------------------- |
| `--output`              | see below | Output file path                                          |
| `--interval`            | `500`     | Sampling interval in microseconds                         |
| `--allocation-interval` | —         | Also sample the call stack once per this many allocations |

Without `--output`, Vernier writes the profile to
`profile-<timestamp>-<pid>.vernier.json.gz`.

## StackProf options

| Option      | Default                      | Description                                                                 |
| ----------- | ---------------------------- | --------------------------------------------------------------------------- |
| `mode`      | `:wall`                      | What to sample by: `:wall`, `:cpu`, `:object`, or `:custom`                 |
| `interval`  | `1000`, or `1` for `:object` | Microseconds between samples, or allocated objects per sample for `:object` |
| `raw`       | `false`                      | Record each sample's call stack                                             |
| `aggregate` | `true`                       | Record each method's lines, callers, and callees                            |
| `ignore_gc` | `false`                      | Leave out the samples taken during garbage collection                       |
| `out`       | —                            | Output file path, or the profile is returned as a hash if omitted           |
