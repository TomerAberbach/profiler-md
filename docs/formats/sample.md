# macOS sample report

A sample report is the text file that macOS's `sample` command writes. The
command's man page (`man sample`) describes it.

## Contents

The report's call graph lists each thread, with the functions on its call stacks
indented below it. Each line contains the number of samples that caught its
function, the function's binary image, and the source file and line where the
image has debug info.

## Conversion

A file converts to one profile, which shows sample counts and no metrics.

## Reading the output

One count is one sample of one thread, whether the thread was running or
blocked. Every waiting thread counts in every sample, so read the `Ours`
category for the code that ran. A count isn't a time, because the time between
samples varies.

The report names functions the linker merged `<deduplicated_symbol>`. Where a
binary image has several such groups, the output adds each one's offset in the
image, such as `<deduplicated_symbol> at 0x15cc`.

## Files

Files use the `.sample.txt` extension.
