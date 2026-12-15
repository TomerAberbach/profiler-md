# .NET trace

A .NET trace is the stream of events that the .NET runtime's
[EventPipe](https://learn.microsoft.com/dotnet/core/diagnostics/eventpipe)
writes, and the default output of
[`dotnet-trace`](https://learn.microsoft.com/dotnet/core/diagnostics/dotnet-trace).
Its specification is
[`NetTraceFormat.md`](https://github.com/microsoft/perfview/blob/main/src/TraceEvent/EventPipe/NetTraceFormat.md).

A trace can mix event types, so it converts to one profile per type that records
call stacks: samples of every managed thread measured by wall clock time, CPU
samples from `dotnet-trace collect-linux` measured by sample count, context
switches from `dotnet-trace collect-linux` measured by time off CPU, and
allocation ticks measured by allocated bytes.

A thread sample counts the time until its thread's next sample, so a waiting
thread adds time too. The runtime records an allocation tick per 100 KB or so of
allocations and attributes all of them to the call stack that reached the
threshold, so small differences between functions are noise.

A thread sample taken while its thread was outside managed code, such as in the
runtime or a system call, ends in an `UNMANAGED_CODE_TIME` frame.

It supports a single metric per profile and multiple profiles per file.

Files use the `.nettrace` extension.
