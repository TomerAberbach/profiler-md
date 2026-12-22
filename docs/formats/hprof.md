# HPROF

[HPROF](https://github.com/openjdk/jdk/blob/master/src/hotspot/share/services/heapDumper.cpp)
is the JVM's binary heap dump format, written by HotSpot's own heap dumper
behind `jmap -dump`, `jcmd GC.heap_dump`, `HotSpotDiagnosticMXBean.dumpHeap`,
and `-XX:+HeapDumpOnOutOfMemoryError`.

## Contents

A dump records the object graph at a single point in time: the classes the
runtime loaded, each instance and array, and the GC roots the live objects are
reachable from.

## Conversion

A file converts to one heap snapshot, which shows what the heap holds rather
than where allocation happens.

## Reading the output

Sizes are the bytes the dump records for each object. The dump omits object
headers, so a class's instances measure smaller here than the memory they
occupy.

## Files

Files use the `.hprof` extension.
