# Dart

## Runtime tracing

Records what the [Dart VM](https://dart.dev/overview#platform) did and when:
each garbage collection with the heap's size before and after it, each function
it compiled, and each message an isolate received. Useful for finding how much
of a run was spent compiling and paused in garbage collection.

### CLI

```sh
dart --timeline-recorder=file --timeline-streams=Compiler,Dart,GC,Isolate run bin/main.dart
```

For a program compiled with `dart compile exe`, pass the flags in an environment
variable:

```sh
DART_VM_OPTIONS=--timeline-recorder=file,--timeline-streams=all ./main.exe
```

Commas separate the flags in the variable, so name one stream or `all`.

#### Flags

| Flag                                | Default | Description                                                         |
| ----------------------------------- | ------- | ------------------------------------------------------------------- |
| `--timeline-recorder=file[:<path>]` | —       | Write the trace to a file, which is `dart-timeline.json` by default |
| `--timeline-streams=<list>`         | —       | Comma-separated streams to record, or `all`                         |

Name the streams, because the VM records almost nothing without them. The `API`
and `CompilerVerbose` streams, which `all` includes, record every call into the
VM and every step of each compilation, so they make up most of a trace.

### Programmatic API

Add spans of your own to the `Dart` stream, recorded with the flags above:

```dart
import 'dart:developer';

Timeline.startSync('load config');
// Code to trace...
Timeline.finishSync();
```
