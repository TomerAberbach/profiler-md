# Trace Event Format

The
[Trace Event Format](https://docs.google.com/document/d/1CvAClvFfyA5R-PhYUmn5OOQtYMH4h6I0nSsKchNAySU/preview)
is the JSON trace format of Chromium's trace viewer.

## Contents

A file is a list of events. Each event has a name, a phase, a timestamp in
microseconds, and the process and thread it was recorded on.

## Conversion

A file converts to one trace:

- Duration and complete events are spans nested per thread
- Async events are async spans
- Instant events are instants
- Each series of a counter event is a gauge
- An event's string arguments are its attributes

The function calls a call tracer records convert to a call stack profile
instead, which shows each function's time and calls, its callers and callees,
and the call stacks it ran in. A `CpuProfile` event contains a V8 CPU profile,
which converts to a call stack profile beside the trace.

## Files

Files use the `.json` extension.
