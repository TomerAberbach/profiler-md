# perf.data

`perf.data` is the binary file [Linux `perf`](https://perfwiki.github.io/main/)
writes. It is the on-disk form of the kernel's `perf_event` records, specified
by the kernel's
[`perf.data` file format documentation](https://github.com/torvalds/linux/blob/master/tools/perf/Documentation/perf.data-file-format.txt)
and
[`perf_event.h`](https://github.com/torvalds/linux/blob/master/include/uapi/linux/perf_event.h).

## Contents

A recording lists the recorded events and how they were sampled, the samples,
and the memory mappings each process made. A sample has an instruction pointer,
a call chain, a thread, and how many event units it stands for.

## Conversion

A file converts to one profile per recorded event, each with a single metric in
the units the event's period counts: nanoseconds for the `cpu-clock` and
`task-clock` software events, and the counted event otherwise (cycles,
instructions, page faults).

## Reading the output

### Addresses instead of function names

`perf` records no symbol tables. Every frame is an address, named by its offset
into the mapped file that contains it and located at the file's path. An address
in memory a program obtained without a file (an `//anon` mapping) is located at
that name and categorized as JIT code.

Resolve an offset against the same build with `addr2line`:

```sh
addr2line -fCe ./program 0x5f800
```

A caller's offset is its return address, so subtract 1 from it to resolve the
line of the call.

An offset is the same across runs of the same build, so a diff pairs the
addresses.

A kernel frame's offset is from the symbol that follows `[kernel.kallsyms]` in
the name of the kernel mapping, `_text` or `_stext`.
`perf script --show-mmap-events` prints that mapping. Resolve the offset against
the matching `vmlinux` by adding the symbol's address from its `System.map`, or
from `/proc/kallsyms` on the recording machine.

To see function names in the output, convert the recording to collapsed stacks
with FlameGraph's `stackcollapse-perf.pl`. Pass `-F -period`, so each count is a
number of samples instead of a sum of the samples' periods:

```sh
perf script -i perf.data -F -period | stackcollapse-perf.pl > profile.collapsed
```

`perf` 6.6 or later, built with Python support, can instead convert the
`perf.data` file in the working directory to a Gecko profile:

```sh
perf script report gecko --save-only=profile.gecko-profile.json
```

## Files

Files use the `perf.data` name and extension, optionally gzipped as
`perf.data.gz`.
