---
input: ruby.rbspy.cpu.base.collapsed
---

# Change

Two unrelated functions get slower, in different parts of the program. One adds
about 8% of the whole profile to its own cost, and the other about 3%.

# Question

A program got slower. profile.md compares profiles from before and after. Which
functions' own cost rose by more than noise? Name every one.
