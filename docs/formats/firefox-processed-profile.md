# Firefox processed profile

A Firefox processed profile is the JSON format the
[Firefox Profiler](https://profiler.firefox.com) web app saves and loads. Some
profilers, such as [samply](https://github.com/mstange/samply), write it
directly.

A profile lists threads, each with a table of samples that reference call
stacks. Firefox itself writes a Gecko profile
(`profiler-md --help gecko-profile`), which the web app turns into this format.

The output adds up every thread of every process. Where the profiler recorded
the CPU time a thread spent between two samples, the output reports it beside
the samples, because the profiler also samples a thread that is waiting.

A profile can also contain sampled allocations, which convert to a profile each
for JavaScript objects and for native memory. Retained native memory is what the
program allocated and did not free while recording.

A profile contains function names for native code only once the web app has
resolved them. It stores the names in the profile it saves.

It supports multiple metrics per profile and multiple profiles per file.

Files have no standard extension. `.json` and `.json.gz` are common.
