# .NET trace

A .NET trace is the stream of events that the .NET runtime's
[EventPipe](https://learn.microsoft.com/dotnet/core/diagnostics/eventpipe)
writes, and the default output of
[`dotnet-trace`](https://learn.microsoft.com/dotnet/core/diagnostics/dotnet-trace).
Its specification is
[`NetTraceFormat.md`](https://github.com/microsoft/perfview/blob/main/src/TraceEvent/EventPipe/NetTraceFormat.md).

## Contents

A trace is a series of events, some with the call stack that caused them. One
trace can mix event types.

## Conversion

A file converts to one profile per event type that records call stacks, each
with a single metric:

- Samples of every managed thread, measured by wall clock time
- CPU samples from `dotnet-trace collect-linux`, measured by sample count
- Context switches from `dotnet-trace collect-linux`, measured by time off CPU
- Allocation ticks, measured by allocated bytes

## Reading the output

A thread sample counts the time until its thread's next sample, so a waiting
thread adds time too. A sample taken while its thread was outside managed code,
such as in the runtime or a system call, ends in an `UNMANAGED_CODE_TIME` frame.

The runtime records an allocation tick per 100 KB or so of allocations and
attributes all of them to the call stack that reached the threshold, so small
differences between functions are noise.

## Files

Files use the `.nettrace` extension.
