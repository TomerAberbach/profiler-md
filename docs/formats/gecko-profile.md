# Gecko profile

A Gecko profile is the JSON format
[Firefox's built-in profiler](https://firefox-source-docs.mozilla.org/tools/profiler/)
writes. The [Firefox Profiler](https://profiler.firefox.com) web app opens one
and saves it as a processed profile
(`profiler-md --help firefox-processed-profile`).

## Contents

A profile lists the threads of Firefox's parent process, and nests each child
process, such as the one that runs a page, with threads of its own. Each thread
has a table of samples that reference call stacks, and can record the CPU time
it spent between two samples.

## Conversion

A file converts to one profile, which adds up every thread of every process. It
can have multiple metrics.

## Reading the output

The profiler also samples a thread that is waiting. Where the file contains CPU
times, the output reports them beside the samples.

Firefox writes a native function as an address, shown as its offset in the
library that contains it. To see function names, open the profile in the web
app, wait for it to resolve them, and save it from there. An address with no
location is code that the JavaScript engine generated.

## Files

Files have no standard extension. `.json` and `.json.gz` are common.
