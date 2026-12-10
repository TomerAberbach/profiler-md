---
input: javascript.node.base.heapsnapshot
---

# Change

A cache that never evicts gains a few thousand objects of one new class. All of
them are reachable only through that cache, which a module-level variable holds.

# Question

profile.md compares heap snapshots from before and after the program handled
more requests. What accounts for the growth, and which variable or property
keeps it alive?
