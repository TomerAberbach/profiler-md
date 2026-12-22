# macOS sample report

A sample report is the text file that macOS's `sample` command writes. The
command's man page (`man sample`) describes it.

## Contents

`sample` suspends a process many times a second and records the call stack of
every thread. The report's call graph lists each thread, with the functions on
its call stacks indented below it. Each line contains the number of samples that
caught its function, the function's binary image, and the source file and line
where the image has debug info.

## Conversion

A file converts to one profile, which shows sample counts and no metrics.

## Reading the output

One count is one sample of one thread, whether the thread was running or
blocked. A program with three threads that wait for work counts each of them in
every sample, so read the `Ours` category for the code that ran. A count isn't a
time, because the time between samples varies.

The linker merges functions that compile to the same code, and the report names
each such group `<deduplicated_symbol>`. Where a binary image has several
groups, the output adds each one's offset in the image, such as
`<deduplicated_symbol> at 0x15cc`.

## Files

Files use the `.sample.txt` extension.
