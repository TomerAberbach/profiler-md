import type {
  AggregationProfileToMdOptions,
  ProfileToMdContext,
} from '../options.ts'
import type { OriginDetector } from '../origins/index.ts'

export type InputAggregator<Aggregated> = {
  /**
   * Passes this input's origin-detection entries to the raw input's shared
   * detector.
   *
   * May be skipped when the detector decides early.
   */
  detectOrigin: (detector: OriginDetector) => void

  /**
   * Aggregates the input under the raw input's resolved context. On a side of
   * a diff, {@link otherSideKeys} is the {@link linelessFunctionKeys} of the
   * input that the diff pairs with this one.
   */
  aggregate: (
    options: AggregationProfileToMdOptions,
    context: ProfileToMdContext,
    otherSideKeys?: ReadonlySet<string>,
  ) => Aggregated

  /**
   * The identity keys of the input's functions with no line, which a diff's
   * other side merges its own such functions against. Absent where the
   * modality merges none.
   */
  linelessFunctionKeys?: (context: ProfileToMdContext) => ReadonlySet<string>
}
