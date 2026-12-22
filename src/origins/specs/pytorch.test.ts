import { describe, expect, test } from 'vitest'
import type { TraceInstant, TraceSpan } from '../../modalities/trace/type.ts'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { pytorchOriginSpec } from './pytorch.ts'

describe(`detection`, () => {
  test(`detects the PyTorch profiler by the document's origin hint`, () => {
    expect(
      determineOrigin({ format: `trace-event`, entries: [], hint: `pytorch` }),
    ).toBe(`pytorch`)
  })

  test(`markerless: an unhinted trace falls back past the PyTorch profiler`, () => {
    expect(
      determineOrigin({
        format: `trace-event`,
        entries: [relativeEntry(`aten::mm`)],
      }),
    ).toBe(`chrome`)
  })
})

describe(`categorizeTraceEvent`, () => {
  const { categorizeTraceEvent } = pytorchOriginSpec

  test.each([
    [`aten::mm`, `cpu_op`],
    [`Optimizer.step#AdamW.step`, `user_annotation`],
  ])(`%s of the category %s is script`, (name, category) => {
    expect(
      categorizeTraceEvent({
        type: `span`,
        name,
        declaredCategories: [category],
      }),
    ).toBe(`script`)
  })

  test(`leaves an event of another category uncategorized`, () => {
    expect(
      categorizeTraceEvent({
        type: `span`,
        name: `Memcpy HtoD`,
        declaredCategories: [`gpu_memcpy`],
      }),
    ).toBeUndefined()
  })
})

describe(`normalizeTraceEvent`, () => {
  const { normalizeTraceEvent } = pytorchOriginSpec

  const span = (name: string, category: string): TraceSpan => ({
    type: `span`,
    name,
    declaredCategories: [category],
    start: 0,
    duration: 1000,
  })

  test(`drops the span over the recorded duration`, () => {
    expect(
      normalizeTraceEvent(span(`PyTorch Profiler (0)`, `Trace`)),
    ).toBeNull()
  })

  test(`moves a step's number into an attribute`, () => {
    const step = span(`ProfilerStep#12`, `user_annotation`)

    expect(normalizeTraceEvent(step)).toStrictEqual({
      ...step,
      name: `ProfilerStep`,
      attributes: [{ key: `step`, value: `12` }],
    })
  })

  test.each([
    span(`aten::mm`, `cpu_op`),
    span(`Optimizer.step#AdamW.step`, `user_annotation`),
    // A GPU stream's copy of a step
    span(`ProfilerStep#12`, `gpu_user_annotation`),
  ])(`keeps the span $name of the categories $declaredCategories`, event => {
    expect(normalizeTraceEvent(event)).toBe(event)
  })

  test(`keeps the instants that state when the recorded duration began and ended`, () => {
    const start: TraceInstant = {
      type: `instant`,
      name: `Iteration Start: PyTorch Profiler`,
      time: 0,
    }
    const end: TraceInstant = {
      type: `instant`,
      name: `Record Window End`,
      time: 10_000_000,
    }

    expect([start, end].map(normalizeTraceEvent)).toStrictEqual([start, end])
  })
})
