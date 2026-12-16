/** The types of event this parser reads, whatever their provider and version. */
export type EventType =
  | `thread sample`
  | `CPU sample`
  | `context switch`
  | `allocation tick`
  | `method`
  | `module`
  | `mapping`
  | `symbol`

/**
 * Returns the type of an event, or `undefined` for one this parser ignores.
 *
 * An event of the `Universal.Events` provider has no fixed ID, so its name
 * identifies it.
 *
 * @see https://github.com/microsoft/perfview/blob/60db56b23ebf8995fcd202012c5ff070f1fb52ef/src/TraceEvent/EventPipe/UniversalProviders.md
 */
export const eventTypeOf = (
  provider: string,
  eventId: number,
  name: string,
): EventType | undefined =>
  provider === `Universal.Events`
    ? UNIVERSAL_EVENT_TYPES.get(name)
    : EVENT_TYPES.get(provider)?.get(eventId)

const UNIVERSAL_EVENT_TYPES: ReadonlyMap<string, EventType> = new Map([
  [`cpu`, `CPU sample`],
  [`cswitch`, `context switch`],
])

/**
 * Event types by provider and event ID.
 *
 * The runtime records a method or a module when it loads and unloads one, and
 * the rundown at a trace's end records each one still loaded. Every one of
 * those events has the same fields, so each states which code was at its
 * addresses.
 *
 * @see https://github.com/dotnet/runtime/blob/v8.0.0/src/coreclr/vm/ClrEtwAll.man
 */
const EVENT_TYPES: ReadonlyMap<
  string,
  ReadonlyMap<number, EventType>
> = new Map<string, ReadonlyMap<number, EventType>>([
  [`Microsoft-DotNETCore-SampleProfiler`, new Map([[0, `thread sample`]])],
  [
    `Microsoft-Windows-DotNETRuntime`,
    new Map([
      [10, `allocation tick`],
      [143, `method`],
      [144, `method`],
      [152, `module`],
      [153, `module`],
    ]),
  ],
  [
    `Microsoft-Windows-DotNETRuntimeRundown`,
    new Map([
      [143, `method`],
      [144, `method`],
      [153, `module`],
      [154, `module`],
    ]),
  ],
  [
    `Universal.System`,
    new Map([
      [3, `mapping`],
      [4, `symbol`],
    ]),
  ],
])
