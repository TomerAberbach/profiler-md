---
input: python.tachyon.gil.base.collapsed
---

# Change

A function that the program already calls from one place is now also called from
a new place, a function that never called it before. Those new calls add about
8% of the whole profile to the called function's own cost. The calls from the
old place cost the same as before.

# Question

A program got slower. profile.md compares profiles from before and after. One
function's own cost rose. Did its existing calls get slower, or is something new
calling it? Name the function and the direct caller responsible.
