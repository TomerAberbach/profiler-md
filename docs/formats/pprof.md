# pprof

[pprof](https://github.com/google/pprof) is a binary sample-based profiling
format originally from Google, specified by
[`profile.proto`](https://github.com/google/pprof/blob/main/proto/profile.proto).
It is the de facto standard cross-language profiling format.

## Contents

A profile lists its sample types and its samples. A sample type is a metric's
name and unit, and a sample is a call stack with one value per sample type.

## Conversion

A file converts to one profile, with a metric in any unit per sample type. A
file containing several counts (a heap profile's `alloc_objects` and
`inuse_objects`) converts to one profile per count, each reporting the metrics
measured over it.

## Reading the output

One address stands for several frames where the compiler inlined code.

## Files

Files are commonly gzip-compressed, with the `.pb.gz` extension.
