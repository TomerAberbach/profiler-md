# Trace Event Format

The
[Trace Event Format](https://docs.google.com/document/d/1CvAClvFfyA5R-PhYUmn5OOQtYMH4h6I0nSsKchNAySU/preview)
is the JSON trace format of Chromium's trace viewer. Chrome, Node.js, d8, and
the Dart VM write it, as do tools that trace their own work, such as Bazel,
Clang, CMake, the TypeScript compiler, and webpack, and libraries that trace a
program, such as VizTracer and the PyTorch profiler.

A file is an array of events, or an object whose `traceEvents` property is that
array. Each event has a name, a phase, a timestamp in microseconds, and the
process and thread it was recorded on.

A file converts to a trace. Duration and complete events become spans nested per
thread, async events become async spans, instant events become instants, and
each series of a counter event becomes a gauge. An event's string arguments
become its attributes.

The function calls VizTracer records convert to a profile instead, which shows
each function's time and calls, its callers and callees, and the call stacks it
ran in. Any other events in the file convert to a trace beside it.

A `CpuProfile` event, such as the one webpack writes, contains a V8 CPU profile.
It converts to a call stack profile beside the trace.

It supports a single trace per file.

Files use the `.json` extension, except that Node.js writes `node_trace.1.log`.
