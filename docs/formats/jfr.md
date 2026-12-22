# JFR

[JFR](https://openjdk.org/jeps/328) (Java Flight Recorder) is the JVM's native
binary profiling format, written by the JDK's built-in
[Flight Recorder](https://docs.oracle.com/en/java/javase/21/jfapi/).

## Contents

A recording is a series of events. One recording can mix event types, such as
execution samples, allocations, and lock contention.

## Conversion

A file converts to one profile per event type, each with a single metric:

- CPU, native method, and wall clock sampling, measured by sample count
- Heap and native memory allocation sampling, measured by allocated bytes
- Live-object sampling, measured by retained bytes
- Lock contention, measured by blocked time
- Thread parks, measured by parked time

## Files

Files use the `.jfr` extension.
