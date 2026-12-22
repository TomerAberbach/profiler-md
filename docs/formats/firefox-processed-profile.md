# Firefox processed profile

A Firefox processed profile is the JSON format the
[Firefox Profiler](https://profiler.firefox.com) web app saves and loads. The
web app turns a Gecko profile (`profiler-md --help gecko-profile`), which
Firefox itself writes, into this format.

## Contents

A profile lists threads, each with a table of samples that reference call
stacks. It can also contain sampled allocations, and the CPU time a thread spent
between two samples.

## Conversion

The samples of a file convert to one profile, which adds up every thread of
every process. Sampled allocations convert to a profile each for JavaScript
objects and for native memory. A profile can have multiple metrics.

## Reading the output

The profiler also samples a thread that is waiting. Where the file contains CPU
times, the output reports them beside the samples.

Retained native memory is what the program allocated and did not free while
recording.

A profile contains function names for native code only once the web app has
resolved them. It stores the names in the profile it saves.

## Files

Files have no standard extension. `.json` and `.json.gz` are common.
