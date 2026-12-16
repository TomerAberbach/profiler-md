# DHAT

DHAT is the JSON format that [Valgrind](https://valgrind.org)'s
[DHAT](https://valgrind.org/docs/manual/dh-manual.html) tool writes for its
viewer, `dh_view.html`. The [dhat-rs](https://github.com/nnethercote/dhat-rs)
crate writes it too.

A file is a table of program points, each a call stack with the totals of the
blocks allocated there, and a table of the frames the call stacks index into.

A heap profile converts to a profile each for allocated heap, peak memory, and
leaked memory. Allocated heap is every block allocated over the run, and
resizing a block with `realloc` counts as allocating another. Peak memory is the
blocks live at the moment the most bytes were live, which DHAT's viewer calls
`t-gmax`. Leaked memory is the blocks still live when the program ended,
including those it could still reach, which the viewer calls `t-end`.

Both profilers can also record other things by call stack. Valgrind's
`--mode=copy` records each call to a function such as `memcpy` with the bytes it
copied. An ad hoc profile records events the program marks, with a number of
units per event that only the program knows the meaning of. Each converts to one
profile.

DHAT records every block, copy, or event, so the output states a rate per block,
copy, or event rather than per sample.

It supports a single metric per profile and multiple profiles per file.

Files have no standard extension. `dhat.out.<pid>`, `dhat-heap.json`, and
`dhat-ad-hoc.json` are common.
