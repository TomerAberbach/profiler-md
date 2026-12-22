# .NET GC dump

A .NET GC dump is the heap dump that
[`dotnet-gcdump`](https://learn.microsoft.com/dotnet/core/diagnostics/dotnet-gcdump)
writes. PerfView's
[`GCHeapDump.cs`](https://github.com/microsoft/perfview/blob/main/src/HeapDump/GCHeapDump.cs)
defines the format.

## Contents

A dump records the live objects of the managed heap at a single point in time,
each with its type and size, and the references between them. It records no
field names and no string values.

## Conversion

A file converts to one heap snapshot, which shows what the heap holds rather
than where allocation happens.

## Reading the output

A retainer path ends at the root that keeps the object alive.
`[static var T.Field]` is a static field, where `T` is the type of the field's
value rather than of the class that declares the field. `[local vars]` is a
local variable or parameter of a running method. `[finalizer Handles]` is the
queue of objects waiting for their finalizer. `[strong Handles]`,
`[pinning Handles]`, and the other handles are references that the runtime or
native code holds.

A dump of a large heap can contain only a sample of its objects, so it shows
smaller sizes than the heap has.

## Files

Files use the `.gcdump` extension.
