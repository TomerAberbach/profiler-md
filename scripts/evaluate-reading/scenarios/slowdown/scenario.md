---
input: '*.collapsed'
change: ./change.ts
---

# Question

profile.md is a diff of two profiles of a program, from before and after a code
change that raised its cost. One function's cost rose when called from one
particular caller. Every other difference is sampling noise. Which function's
own (self) cost rose, and what is the direct caller it rose under?
