# Modalities

## Project structure

```
modalities
├── spec.ts               # The ModalitySpec contract every modality registers, and the record reader its aggregator reads through
├── registry.ts           # Modality registry, and the parsed input, aggregated input, entry, and category unions derived from it
├── function/             # What modalities whose entities are functions share: ModalitySpec fields, measures, category totals, diffing, tables, and the Hottest functions section
├── stack-frame.ts        # Stack frame type, distinct-frame origin detection, normalization, and registration of an input's functions shared across modalities
├── metric.ts             # Recorded metric types, constructors, and equality
├── metrics.ts            # The named metric constants, and parsing of an input's unit/name strings to them
├── measure.ts            # Metric phrasing and cell formatting shared across modalities
├── view.ts               # The View a section takes: a single input or a diff, its sides, and its entry filter
├── ranking.ts            # Formats a ranking and a breakdown for either type of view
├── change.ts             # Diff notation: a change's sign, its percentage, and `new` and `removed`
├── <modality>/           # One per modality (e.g. heap-snapshot): aggregate.ts, diff.ts, table.ts, format.ts, and modality.ts, its registered ModalitySpec
└── trace/gc.ts           # A shared trace event constructor: one per event several formats record, so each names its category, attributes, and gauges alike
```

## Choosing a modality

- Choose a format's modality by the output its data could have. List the
  rankings, breakdowns, summaries, and visualizations the format would show if
  it had a modality of its own, and ask of each whether it would make sense in
  the closest existing modality. Use the existing modality when its output is
  about as good, or would be once improved with what makes sense there. Add a
  modality when the output would still be much worse
- NEVER choose a modality because the data fits its parsed type. Any timed data
  fits a trace, and a trace of nothing but function calls hides the callers,
  callees, and locations that a call graph shows
- Choose per origin where a format's origins record different things. The Trace
  Event Format's function calls from VizTracer convert to a call stack profile,
  and the events of its other origins to a trace

## Aggregating

- NEVER sort, filter by `topN`, or apply any other formatting logic
- Use sequential IDs, `TypedArray`s, and compressed sparse row format when they
  improve performance
- Use sparse arrays over `Map<number, T>` for dense or moderately sparse data,
  common with sequential IDs
- NEVER assume parsed profile data contains sequential IDs unless the format's
  specification mandates them

## Formatting

- Build a section with `section()` in `src/helpers/section.ts` and nest the
  sections it contains in its `children`. The nesting sets each heading's level,
  and a section whose children format as nothing is omitted, so NEVER pass a
  heading level or check for an empty section
- Select a ranking's top N with a heap instead of fully sorting its rows
- Break a tie between rows by what identifies them (e.g. `compareNamed`), never
  by the order the input recorded them. Sort values with `compareLargestFirst`
  and compute a delta with `subtractSums`, because sums of the same numbers
  added in different orders differ in their last bits
- Rank a call stack profile's or call graph's rows by the magnitude of their
  values, and drop only a row whose value is 0, because a profile made by
  subtracting another contains negative values
- `src/cli/highlight-markdown.ts` heat-tints stdout by re-parsing the emitted
  Markdown (column headers like `%`, `Delta`, and `Location`, `name (location)`
  heading keys, and the ranking headings a diff sorts its rows under). Update it
  when you change any of these
- Place a note explaining the Markdown's notation by the sections that can show
  the notation. End a section's opening paragraph with a note only that section
  can show. Put a note several sections can show below the summary, after the
  base URL note
- Word a note like the existing note for the same kind of condition (e.g. the
  notes on recursion), as prose that names no column. Merge notes that apply to
  the same sections into one sentence
- Read a summary or ranking sentence with every noun and verb its metrics can
  fill in, and reword one that repeats a word ("Sampled 5 MiB over 78 samples")
- Omit a note when no shown text uses its notation, which the entry filter can
  hide. Record the notation where the text is formatted (e.g.
  `ShownRetainerPaths` in `src/modalities/heap-snapshot/format.ts`), so a
  section that shows the text cannot skip its note. Print a note unconditionally
  only when detecting its notation costs more than the note: the base URL note
  prints whenever `baseURL` is set, because finding a relative path would mean
  tracking every location the Markdown shows
- NEVER add a heading level to a diff. A diff of a profile with several metrics
  already uses H1 to H6: profile, metric, entity section, measure, direction of
  change, and category
- Name a heading by its role. Below the title and a metric's heading, every
  heading is one of these. NEVER name a heading after what its rows are grouped
  by

  | Role               | Names                                                | Examples                                                           |
  | ------------------ | ---------------------------------------------------- | ------------------------------------------------------------------ |
  | Entity section     | The rows, with the ranking's direction               | `Hottest functions`, `Largest constructors`, `Longest async spans` |
  | Measure            | What ranks the rows                                  | `Self time`, `Retained size`, `Elapsed time`                       |
  | Partition          | A subset of the same rows                            | `Categories` › `Ours`, `Regressions`                               |
  | Breakdown          | The breakdown's rows, then the entity it breaks down | `Lines`, `Callers`, `Retainer paths`, `Attribute values`           |
  | Whole-profile form | The form the section shows the whole profile in      | `Call tree`                                                        |

- Open an entity section with a definition of its rows only where its heading
  uses a term the reader has not met (`Longest async spans`). State what the
  rows are and what a reader needs to read their values
- Bound every table's rows by a number derived from `topN`, or by a closed set
  such as the categories. NEVER show a row per key, thread, or gauge an input
  records, because an input can record any number of them. To bound a table,
  rank its rows and keep the top ones, so every table but one over a closed set
  is a ranking and opens with a ranking sentence
- Rank rows whose values differ in unit by a quantity they share: the time or
  count of the events recording them, a number of readings, or in a diff the
  change relative to the base value
- In a table with a `%` column, put the measure that ranks the rows directly
  after the `%`, which is that measure's share, and the other measures after it.
  NEVER add columns between a `%` column and its measure column only for
  consistency with another table
- Open the heading directly above a ranking's tables with one sentence naming
  the rows and what ranks them: `<Rows> with the most <amount>` or
  `<Rows> with the largest <contribution>`, and
  `<Rows> with the largest <increase|decrease|change> in <amount>` in a diff

## Diffing

- One function formats a section of a single input and of a diff, because a
  single input is the current side of a diff whose base side has no entities.
  NEVER write a `formatDiffX` beside a `formatX`. Check `view.type` only where
  the two outputs differ in what they show
- A diff shows every section, column, filter, and label that a single input
  shows. File an issue for one left out. `/port-to-diff` describes what a diff
  adds. `src/example-outputs/parity.test.ts` fails when an example's sections or
  columns differ. Add an exception there as `accepted` or `todo`, with a comment
  above it explaining why the two should differ, or linking the issue that
  removes the difference
- `pnpm check` fails when a change alters the committed scores of how diffs pair
  entities. Run `pnpm update-diff-matching` only for an intended change, and
  explain each lower score in the commit description. NEVER pair rows by their
  rank, because a changed value changes the rank, or by the order the input
  recorded them. Pass `matchDiffedEntries` a comparison of what identifies them
  (e.g. `compareOwnKeys`) for those that share a match key and a position

## Traces

- The trace modality treats no kind of event specially. Where several formats
  record the same event (a garbage collection), add a constructor beside
  `src/modalities/trace/gc.ts` that builds its span, attributes, and readings,
  and call it from every parser and origin that recognizes the event
- State a category whose spans stop every other activity of their thread in
  `EXCLUSIVE_TRACE_EVENT_CATEGORIES`, so the aggregator counts a span nested in
  one toward that category. NEVER name a category in the aggregator
- Set a reading's `thread` where each thread has a gauge of that name (a heap),
  so two threads' readings are two gauges
- An amount sums across events, so it is an attribute. A level does not, so it
  is a gauge reading. NEVER make a level an attribute
- Make a span's amount include the amounts of the spans nested in it, as its
  duration does, because an entity's total leaves out the amount of a span
  nested in another of the same name
- Set a span's parent only from nesting the input states, or from containment
  within one thread where the format's spans nest by construction
- Mark a span async when its duration is elapsed time that no thread spent on it
  alone. An async span has no self time and adds to no category's time, because
  it overlaps the spans its threads ran meanwhile. The exception is a span an
  origin's `isThreadWork` marks as its thread's own work, which counts toward
  its category where no span that started since does
