---
name: port-to-diff
description: |
  Implement the diff version of a Markdown feature that only non-diff output
  has: a section, breakdown, column, note, or summary line. Use when asked to
  support a feature in diffs, port a feature to diff output, or make a diff
  show what a single input shows.
argument-hint: '[feature, modality, issue link, or guidance]'
allowed-tools:
  Bash(pnpm check), Bash(pnpm check-examples *), Bash(pnpm update-examples)
---

Implement the diff version of a feature that only non-diff output has.

# Feature

$ARGUMENTS

# Principles

- One function formats a section of a single input and of a diff. A single input
  is the current side of a diff whose base side has no entities
  (`current<Modality>` in `<modality>/diff.ts`), and the `View` each section
  takes (`src/modalities/view.ts`) states which of the two it shows. NEVER write
  a `formatDiffX` beside a `formatX`

- Format through `formatRanking`, `formatBreakdown`, and `formatRows`, which
  already contain what a diff adds: `Change` and `Delta` columns, partitions by
  direction of change, and the sentences. Porting a feature is then pairing its
  rows and deleting the check that limits it to a single input

- Check `view.type` in a section only where the two outputs differ in what they
  show (e.g. a trace ranks gauges by readings, and a diff by relative change),
  and state why in a comment where the reason isn't evident

- Pair anything derived from an entity through the entity's diff, never by
  re-keying it per side. Entities pair once, in `<modality>/diff.ts`. A
  breakdown row keyed by a function ID pairs by the function diff that ID
  belongs to (`functionIdMatcher` in `src/modalities/diff.ts`), so it pairs as
  its functions did. Only a row with no identity of its own pairs by position
  (`lineMatcher`)

- Key a row by what stays the same across runs. Where a non-diff row has no such
  identity, as a heap snapshot node's ordinal changes per snapshot, group the
  rows by what does, and drop a row with nothing to group by (a string with no
  value). Key and show a group by the part its members share. A retained node
  group's path ends at the function, because past the function each node's path
  depends on which instance retains it and on how the function is retained, and
  a change there must not unpair the group

- Pair a single input's rows without a key where two of its rows can share one
  (e.g. two threads' name), because pairing by key would merge them

- Take a paired row's text from the current side, falling back to the base side

- Decide a direction of change only through the metric's improvement direction,
  by passing the metric's `improvement` to `formatRanking`. NEVER write
  `Regressions`, `Improvements`, `Increases`, or `Decreases` by hand

- Let a row or category through a filter or threshold when either side passes it
  (`showsEntity`, `subsectionCategories`, and `sortDiffCategories`). A missing
  side counts as `0`

- Show a column, measure, or metric only when both sides record it, as
  `measuresOf` in `src/modalities/trace/format.ts` does for CPU time. A side
  that records none would read as `0`, a value nothing measured. Rows and
  categories, which both sides can record, follow the either-side rule above

# Workflow

1. Find the section function in `src/modalities/<modality>/format.ts`, its
   columns in `table.ts`, its tests, and its Markdown in
   `examples/output/*.base.*.md` and `*.diff.*.md`. If the diff output already
   shows the feature, tell the user and stop

2. Decide, and state to the user before writing code:
   - What each row pairs by: the entity diff, the function diff its function ID
     belongs to (`functionIdMatcher`), a map key (`matchDiffedMaps`), or
     position (`lineMatcher`)
   - Where the pairing runs: in `<modality>/diff.ts` when the pairing is
     independent of which entities the filter shows, or in `format.ts` over the
     shown entities when it depends on them
   - Whether `pnpm evaluate-diff-matching` must score the pairing (see "Scoring
     the pairing")

3. Implement the pairing. Represent each paired row as `Diff<Row>`,
   `{ base?, current? }`, with an absent side meaning the row is new or removed.
   Build each side's row with `mapDiff` from one row builder, so it holds its
   side's entity. Render a location as a `locationCell` rather than a text cell,
   so the diff table shows `base → current`

4. Format the rows for both types of view, and delete the check that limited the
   feature to a single input. Mark the column that measures the change `primary`
   and the column `Change` and `Delta` precede `changeDeltaBefore`

5. If the feature adds a column header or a ranking heading that
   `src/cli/highlight-markdown.ts` does not recognize, or changes what a tint
   measures, update `highlight-markdown.ts` and its test

6. Test the diff through its Markdown, alongside the modality's existing diff
   tests: `src/modalities/<modality>/diff.test.ts`, or
   `src/formats/callgrind/index.test.ts` for the call graph. Assert whole tables
   with `toStrictEqual` using `rankingTables`, `diffRankingTable`, and
   `categoryRankingTables` from `src/testing.ts`. Add a test helper for a new
   heading to the modality's `testing.ts`, and use it in diff and non-diff
   tests. Cover:
   - A row paired across the sides
   - A row only on the base side (`removed`) and one only on the current side
     (`new`)
   - An unchanged row, which a breakdown drops
   - `showEntry` hiding the entry on one side only

7. Run `pnpm update-examples`. Read the regenerated `*.diff.*.md` sections the
   feature adds, and confirm no `*.base.*.md` or `*.current.*.md` file changed.
   Remove the feature's exception from `src/example-outputs/parity.test.ts`

8. If step 2 decided the pairing needs scoring, add it to
   `scripts/evaluate-diff-matching/`. Add a `glossary.md` entry for any term the
   feature introduces

9. Run `pnpm check`. If `check-demo` fails, run `pnpm update-demo`, which
   requires `vhs` and `gifsicle`. If `check-diff-matching` fails, the change
   altered which entities pair, though no step of this skill requires that. Find
   the edit responsible and revert it instead of updating the scores

# Scoring the pairing

`pnpm evaluate-diff-matching` scores each pairing decision a diff makes from
evidence of its own: functions by match key and position, executing lines by
position, and a heap snapshot's retainer groups by retainer path. It leaves out
a pairing that follows from another scored pairing, because its errors are that
pairing's errors, weighted differently.

- Score the pairing when a row pairs by evidence beyond its entity's diff: a
  position (`lineMatcher`), a path, or a key built from the rows' own fields. A
  row of this kind can pair wrong while every entity pairs right
- Skip it when a row pairs through the entity diff or `functionIdMatcher`, as
  `Callers`, `Callees`, `Hottest call stacks`, and the call tree do. Such a row
  pairs wrong only when one of its functions did, which the `functions` tables
  already count

To score a pairing:

- Export the pairing from `src/modalities/<modality>/diff.ts` or
  `src/modalities/diff.ts`, and call it from the script, so the script scores
  the code the diff runs (e.g. `matchRetainerGroups` in
  `scripts/evaluate-diff-matching/retainer-groups.ts`)
- Find each base row's counterpart by mapping its positions through the ground
  truth's `PositionMap` and `SourceReferenceMap` in `position.ts`, and add a
  table per kind of ground truth: same code, version change, and synthetic edits
  (`TableName` in `scores.ts`, `groupTables` in `index.ts`, and `evaluatePair`
  in `pair.ts`). Leave a row unscored when a position it is keyed by has no
  known counterpart
- Apply the synthetic edits to the rows' positions too, and score only the rows
  with a position in the edited source reference
- Weight each row by its share of its input's total, so a mistake on a large row
  counts for more
- Describe the new tables in the module comment of `index.ts`, and commit their
  scores with `pnpm update-diff-matching`. The diff of `scores.txt` must only
  add rows. Treat a changed or removed row as a failure of step 9

# Fixing mistakes

- A row shows as both `removed` and `new` where the sides have the same row: the
  rows paired by a key built per side. Pair them through the entity diff instead
- A single input's output changed: a row of it was merged by key, dropped for a
  value of 0, or reordered among ties. Keep the order the input recorded, and
  see `selectLargest` in `src/modalities/ranking.ts` for rows of 0
