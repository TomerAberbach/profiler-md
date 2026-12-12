---
input: java.async-profiler.cpu.base.collapsed
---

# Change

One hot function's own cost drops by about 10% of the whole profile. Another
function, elsewhere in the program and small before, gets slower by about 3% of
the whole profile. The total still drops.

# Question

A developer made a change meant to speed this program up. profile.md compares
profiles from before and after it. Did it make anything slower? If so, name the
function whose own cost rose, and its direct caller.
