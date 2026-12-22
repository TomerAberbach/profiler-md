# Docs

- Leave out anything that changes neither what the reader does nor how they read
  the output, such as how the package implements a behavior
- Where a profiler setting affects how well a profile converts, name the setting
  to use or avoid and say why, in one sentence
- NEVER state what the tool doesn't support (e.g. a rejected flag, an unread
  record type, a skipped frame). File an issue for it instead. The error or
  warning reports it at runtime, and a doc statement goes stale once the tool
  supports it

## Format docs

- Open with what the format is, who defines it, and a link to its specification,
  then write these sections in order:
  - `## Contents`: what a file records. Leave out how the file encodes it
  - `## Conversion`: what a file converts to, how many of each, and their
    metrics
  - `## Reading the output`: what a count or a value means, and what could
    mislead a reader. Omit the section when there is nothing to state
  - `## Files`: the extensions or names files use
- Leave out everything else (e.g. how the parser reads a record). Compare the
  doc's length with the other format docs
- Name no origin but the format's canonical origin. Describe how another
  origin's output differs in the docs of the languages it profiles, beside its
  instructions. When adding an origin, change a format doc only where the format
  now converts to something its doc omits, and state that without naming the
  origin

## Language docs

- Put text above the first section only when it applies to several sections
  (e.g. a requirement they share). NEVER list the page's tools there. Link a
  tool where the page first uses it
- A top-level section is what the profile measures (e.g. `## CPU profiling`,
  `## Memory profiling`), opening with what it records and what it is useful
  for. A tool is never a top-level section: `## perf profiling` states what
  wrote the profile, and `## CPU profiling` what it measured. The test: two
  tools that sample the same thing by different mechanisms (e.g. a kernel
  counter and an interval timer) share a section
- Where a section covers one tool, nest its `### CLI` and `### Programmatic API`
  directly. Where it covers several, give each a `### <tool>` subsection and
  nest `#### CLI` and `#### Programmatic API` under it
- Put a `#### Flags` or `#### Environment variables` table under the `### CLI`
  that uses it. Where the tool has a `### <tool>` subsection instead, move its
  table to a `## <tool> CLI flags` section after the last section that uses the
  tool
