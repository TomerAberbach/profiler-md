# Speedscope

Speedscope is the JSON profiling format of
[speedscope.app](https://www.speedscope.app), a flame graph visualizer.

## Contents

A file lists profiles, each `sampled` (call stacks at points in time) or
`evented` (frame open/close timestamps).

## Conversion

Each profile in a file converts to its own profile, with a single metric in one
of six units (nanoseconds, microseconds, milliseconds, seconds, bytes, or none).

## Reading the output

An `evented` profile records no samples, so its output shows no sample counts.

## Files

Files use the `.speedscope.json` extension.
