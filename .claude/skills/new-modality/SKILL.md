---
name: new-modality
description: |
  Implement a new modality end-to-end: aggregated form, modality module,
  registration, tests, and docs. Use when asked to add a modality, or
  when a format's output would be much worse in every supported modality.
argument-hint: '[modality name, motivating format, issue link, or guidance]'
---

Implement a new modality end-to-end.

# Modality

$ARGUMENTS

# Principles

- A modality is a data structure a format captures, defined by its aggregated
  form and Markdown output, not by any single format. Decide whether a format
  needs one as `src/modalities/CLAUDE.md` describes under "Choosing a modality"

- Mirror the existing modalities' pipelines: per-format code only parses to the
  modality's uniform parsed type; aggregation, categorization, diffing, and
  formatting run in the modality module

# Workflow

## Design

1. Define the modality: what its inputs contain, its aggregated form, and what
   its Markdown tables show. Compare that output with the closest existing
   modality's. If that modality's output is about as good, or would be once
   improved, STOP and explain why no new modality is needed, with the
   improvements it needs

2. Decide:
   - The uniform parsed type: what a format's `parse` produces so aggregation,
     origin detection, and categorization run in the shared pipeline
   - The diff semantics for base/current pairs
   - How categorization works: what an entry is for this modality, so origin
     detection and `showEntry` filtering apply uniformly. Use an existing
     variant of `ProfileEntry` in `src/options.ts` where the entities are what
     it describes. Otherwise add a variant with its own `type`, containing only
     what identifies the entity and its category, and export it from
     `src/index.ts`
   - What `detectOrigin` feeds the raw input's shared `OriginDetector`

## Implement the modality module

3. Create `src/modalities/<name>/`:
   - `type.ts`: the uniform parsed type, with a `type` discriminant naming the
     modality
   - `aggregate.ts`:
     - The aggregated form, with the same `type` and a `context` field
     - A `<Name>Aggregator` class implementing `InputAggregator<Aggregated>`
       from `src/modalities/aggregator.ts`
   - `diff.ts`: aggregated diffing over `src/modalities/diff.ts` primitives, and
     `current<Name>`, which builds the diff of a single input against an empty
     base side. The diff's `type` states which of the two it is
   - `format.ts`: one function formatting either diff as a `View` (see
     `src/modalities/trace/format.ts`), building tables with
     `src/modalities/table.ts` in a colocated `table.ts` like the other
     modalities, following the formatting principles in
     `src/modalities/CLAUDE.md`. If the modality's tables or headings diverge,
     update `src/cli/highlight-markdown.ts`
     - When the entities are functions, format the `Hottest functions` section
       with `formatHottestFunctions` from `src/modalities/function/`, declaring
       the self and total directions
   - `modality.ts`: the `<name>ModalitySpec` satisfying `ModalitySpec` from
     `src/modalities/spec.ts`, modeled on
     `src/modalities/call-graph/modality.ts`:
     - `aggregator(parsed, reader)` passes every lazily consumed iterable of the
       parsed input through `reader`, so the pipeline counts its records
     - When the entities are functions, spread `functionEntities<Func>()` from
       `src/modalities/function/`
     - Annotate `entries` to return the entry type when the entries it returns
       are a narrower type
   - `index.ts` barrel, `testing.ts` for modality-specific test utilities
   - Colocated tests asserting on Markdown output per the CLAUDE.md testing
     rules

## Connect the modality

4. Add the modality's spec to `modalitySpecs` in `src/modalities/registry.ts`

5. If the modality's entries draw from a new closed set of categories:
   - Define it as a `CategorySet` (title, noun, categories) in `type.ts`, like
     `HEAP_SNAPSHOT_NODE_CATEGORY_SET`. `CATEGORY_SETS` derives the set from the
     registry, and `--help` lists it under its title
   - Add a category to `CATEGORY_NAMES` in `src/modalities/category.ts` only
     when its ID in words is the wrong display name (e.g. `io`)
   - `src/categories.test.ts` assigns each `examples/output/` file to a category
     set by its H1 heading, so add the modality's heading there. List each
     category no example reaches in `UNEMITTED_CATEGORIES`, with the reason

## Test, document, and finish

6. Document:
   - `glossary.md`: a term entry for the modality's name plus entries for its
     core nouns
   - The `src/modalities/CLAUDE.md` project structure tree and any principle
     that enumerates modalities

7. Implement the motivating format via `/new-format`; a modality with no format
   exercising it is dead code and must not be committed alone

8. `pnpm check`
