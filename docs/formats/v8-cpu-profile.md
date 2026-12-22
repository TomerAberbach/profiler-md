# V8 CPU profile

The V8 CPU profile is a JSON format written by the
[V8 JavaScript engine's sampling profiler](https://v8.dev/docs/profile), which
Chrome DevTools runs.

## Contents

A profile records a call tree and the sequence of samples taken from it, each
with the microseconds elapsed since the one before it.

## Conversion

A file converts to one profile with a single microsecond metric.

## Reading the output

The times are the ones V8 measured between samples, rather than a sample count
multiplied by a nominal sampling rate.

## Files

Files use the `.cpuprofile` extension.
