# Gecko profile

A Gecko profile is the JSON format
[Firefox's built-in profiler](https://firefox-source-docs.mozilla.org/tools/profiler/)
writes. The [Firefox Profiler](https://profiler.firefox.com) web app opens one
and saves it as a processed profile
(`profiler-md --help firefox-processed-profile`).
[Linux `perf`](https://github.com/torvalds/linux/blob/v6.12/tools/perf/scripts/python/gecko.py)
and
[simpleperf](https://android.googlesource.com/platform/system/extras/+/refs/heads/main/simpleperf/scripts/gecko_profile_generator.py)
each include a script that converts a `perf.data` file to one.

A profile lists the threads of Firefox's parent process, and nests each child
process, such as the one that runs a page, with threads of its own. Each thread
has a table of samples that reference call stacks.

The output adds up every thread of every process. Where the profiler recorded
the CPU time a thread spent between two samples, the output reports it beside
the samples, because the profiler also samples a thread that is waiting.

In a profile from Firefox, a native function is an address, shown as its offset
in the library that contains it. To see function names, open the profile in the
web app, wait for it to resolve them, and save it from there. An address with no
location is code that the JavaScript engine generated.

It supports multiple metrics per profile and a single profile per file.

Files have no standard extension. `.json` and `.json.gz` are common.
