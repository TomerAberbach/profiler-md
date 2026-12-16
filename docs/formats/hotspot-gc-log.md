# HotSpot GC log

A HotSpot GC log is the log of the HotSpot JVM's garbage collector, in the
[unified logging](https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html#enable-logging-with-the-jvm-unified-logging-framework)
layout that `-Xlog` writes since JDK 9.

Each line has decorators in brackets, such as the JVM's uptime, the level, and
the line's tags, and then a message. The decorators are configurable, and a log
without a time still states how long each pause took.

A file converts to a trace. A pause becomes a span in the
`garbage-collection-pause` category, with its phases nested in it. Its
attributes are the collection's cause, the heap it reclaimed, and the CPU time
of the collector's threads. A phase that ran beside the program becomes a span
in the `garbage-collection` category. A concurrent cycle or a ZGC collection
becomes an async span, because the program and the collection's pauses ran
meanwhile. The heap and the metaspace in use become gauges.

A safepoint becomes a span that the pauses which ran in it are nested in. The
time it took every thread to stop is its `Reaching safepoint` child. A thread of
the program that stalled until ZGC freed memory becomes an `Allocation Stall`
span on that thread, in the `garbage-collection-pause` category. Several threads
can stall at once, so the category's time can exceed the log's duration.

Shenandoah logs no line for a whole collection, so its pauses and phases are
nested in no collection.

A
[GraalVM Native Image](https://www.graalvm.org/latest/reference-manual/native-image/optimizations-and-performance/MemoryManagement/)
executable run with `-XX:+PrintGC` or `-XX:+VerboseGC` logs each collection in
the same layout, with the uptime as its only decorator. The program stops for
the whole of a collection, so each is one pause without phases.

It supports a single trace per file.

Files use the `.log` extension.
