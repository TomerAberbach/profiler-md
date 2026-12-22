# systing profile export

The systing profile export is a line-oriented format written by
[systing](https://github.com/josefbacik/systing), a Linux eBPF system profiler,
specified by its
[`docs/PROFILE_EXPORT_FORMAT.md`](https://github.com/josefbacik/systing/blob/main/docs/PROFILE_EXPORT_FORMAT.md).

## Contents

An export describes the recording, such as its sampling event and period, and
then lists call stacks with sample counts per thread. A recording samples on-CPU
execution and takes a stack each time a thread sleeps. Frames mix kernel, native
user, and Python code, marked by systing's own labels (`[kernel]`, `[gvisor:*]`,
`[jit:*]`).

## Conversion

A file converts to up to three profiles, each with a single metric:

- CPU, measured in time for `cpu-clock` sampling and cycles for `cpu-cycles`
- Uninterruptible sleep, measured in sleep occurrences
- Interruptible sleep, measured in sleep occurrences

## Reading the output

Sleep stacks are taken at the context switch, so they always end in the kernel's
scheduler internals. Self costs fall on scheduler frames, and the total costs
show which callers slept.

## Files

Files use the `.systing` extension, optionally gzipped as `.systing.gz`.
