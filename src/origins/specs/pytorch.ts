import type { TraceEvent } from '../../modalities/trace/type.ts'
import { categorizeCPythonEntry } from '../cpython.ts'
import type { NormalizedTraceEvent, OriginSpec } from '../spec.ts'

/**
 * The PyTorch profiler, which records the operators a Python program runs and
 * writes them through Kineto.
 *
 * Its events have no marker. The Trace Event Format parser identifies it by the
 * `schemaVersion` and `deviceProperties` keys of the document, and passes that
 * on as an origin hint.
 */
export const pytorchOriginSpec = {
  id: `pytorch`,
  title: `PyTorch profiler`,
  formats: [`trace-event`],
  isMarkerEntry: () => false,
  categorizeEntry: categorizeCPythonEntry,
  // `user_annotation` is a range of the program's code, and `cpu_op` an
  // operator that code called.
  categorizeTraceEvent: ({ declaredCategories }) =>
    declaredCategories?.some(category => PROGRAM_CATEGORIES.has(category))
      ? `script`
      : undefined,
  normalizeTraceEvent: event =>
    isRecordedDuration(event) ? null : normalizeStep(event),
} as const satisfies OriginSpec

// https://github.com/pytorch/pytorch/blob/v2.15.0/third_party/kineto/libkineto/include/ActivityType.h#L82
const USER_ANNOTATION = `user_annotation`
const PROGRAM_CATEGORIES: ReadonlySet<string> = new Set([
  `cpu_op`,
  USER_ANNOTATION,
])

/**
 * Whether the event is the span Kineto writes over the whole recorded duration.
 * It is on a thread of its own, so it would count every thread's time again.
 *
 * @see https://github.com/pytorch/pytorch/blob/v2.15.0/third_party/kineto/libkineto/src/output_json.cpp#L639
 */
const isRecordedDuration = ({
  type,
  declaredCategories,
}: TraceEvent): boolean =>
  type === `span` && declaredCategories?.includes(`Trace`) === true

/**
 * Moves the number out of the name of a step of the profiler's schedule, so the
 * steps are one event and its time per step is a mean.
 *
 * Kineto writes a step again for each GPU stream that ran its work, under the
 * category `gpu_user_annotation`. That span keeps its name, so its time stays
 * out of the step's.
 *
 * @see https://github.com/pytorch/pytorch/blob/v2.15.0/torch/profiler/profiler.py#L1424
 */
const normalizeStep = (event: TraceEvent): NormalizedTraceEvent => {
  const step = event.declaredCategories?.includes(USER_ANNOTATION)
    ? STEP_NAME.exec(event.name)?.groups?.step
    : undefined
  return step === undefined
    ? event
    : {
        ...event,
        name: `ProfilerStep`,
        attributes: [...(event.attributes ?? []), { key: `step`, value: step }],
      }
}

const STEP_NAME = /^ProfilerStep#(?<step>\d+)$/u
