# .NET GC dump

A .NET GC dump is the heap dump that
[`dotnet-gcdump`](https://learn.microsoft.com/dotnet/core/diagnostics/dotnet-gcdump)
and [PerfView](https://github.com/microsoft/perfview) write. PerfView's
[`GCHeapDump.cs`](https://github.com/microsoft/perfview/blob/main/src/HeapDump/GCHeapDump.cs)
defines the format.

It captures the live objects of the managed heap and the references between them
at a single point in time, so it shows what the heap holds rather than where
allocation happens. A dump names an object's type, but records no field names
and no string values.

A retainer path ends at the root that keeps the object alive.
`[static var T.Field]` is a static field, where `T` is the type of the field's
value rather than of the class that declares the field. `[local vars]` is a
local variable or parameter of a running method. `[finalizer Handles]` is the
queue of objects waiting for their finalizer. `[strong Handles]`,
`[pinning Handles]`, and the other handles are references that the runtime or
native code holds.

PerfView keeps a sample of a large heap's objects, so a dump of one shows
smaller sizes than the heap has.

It supports a single heap snapshot per file.

Files use the `.gcdump` extension.
