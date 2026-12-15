# Ruby

## CPU profiling

Periodically samples the call stack. Useful for finding CPU hot spots.

### rbspy

Install [rbspy](https://rbspy.github.io), then record:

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

## Wall-clock profiling

Samples every thread on a schedule, including time threads spend waiting. Useful
for I/O-bound or latency-sensitive code.

[Vernier](https://github.com/jhawthorn/vernier) samples from inside the process,
on Ruby 3.3 or later.

### CLI

```sh
vernier run --output wall.vernier.json.gz -- ruby script.rb
```

#### Flags

| Flag                    | Default   | Description                                               |
| ----------------------- | --------- | --------------------------------------------------------- |
| `--output`              | see below | Output file path                                          |
| `--interval`            | `500`     | Sampling interval in microseconds                         |
| `--allocation-interval` | —         | Also sample the call stack once per this many allocations |

Vernier names the profile `profile-<timestamp>-<pid>.vernier.json.gz`.

### Programmatic API

```ruby
require "vernier"

Vernier.profile(out: "wall.vernier.json.gz", allocation_interval: 1000) do
  # Code to profile...
end
```

## Memory profiling

Records every object a block of code allocates that is still alive once the
block ends. Useful for finding what a program loads and never frees.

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
