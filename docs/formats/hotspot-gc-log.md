# HotSpot GC log

A HotSpot GC log is the log of the HotSpot JVM's garbage collector, in the
[unified logging](https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html#enable-logging-with-the-jvm-unified-logging-framework)
layout that `-Xlog` writes since JDK 9.

## Contents

Each line has decorators in brackets, such as the JVM's uptime, the level, and
the line's tags, and then a message. The decorators are configurable.

## Conversion

A file converts to one trace:

- A pause is a span in the `garbage-collection-pause` category, with its phases
  nested in it. Its attributes are the collection's cause, the heap it
  reclaimed, and the CPU time of the collector's threads
- A phase that ran beside the program is a span in the `garbage-collection`
  category
- A concurrent cycle or a ZGC collection is an async span, because the program
  and the collection's pauses ran meanwhile
- A safepoint is a span that the pauses which ran in it are nested in. The time
  it took every thread to stop is its `Reaching safepoint` child
- A thread of the program that stalled until ZGC freed memory is an
  `Allocation Stall` span on that thread, in the `garbage-collection-pause`
  category
- The heap and the metaspace in use are gauges

## Reading the output

A log without a time still states how long each pause took.

Several threads can stall at once, so the time of the `garbage-collection-pause`
category can exceed the log's duration.

Shenandoah logs no line for a whole collection, so its pauses and phases are
nested in no collection.

## Files

Files use the `.log` extension.
