import { categorizeGenericEntry } from '../categorize.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * GraalVM Native Image's Serial GC, which logs its collections with
 * `-XX:+PrintGC` or `-XX:+VerboseGC`.
 *
 * See https://github.com/oracle/graal/blob/jdk-25.0.2/substratevm/src/com.oracle.svm.core.genscavenge/src/com/oracle/svm/core/genscavenge/GCImpl.java.
 */
export const nativeImageOriginSpec = {
  id: `native-image`,
  title: `GraalVM Native Image`,
  formats: [`hotspot-gc-log`],
  isMarkerEntry: () => false,
  isMarkerTraceEvent: ({ name }) => COLLECTION.test(name),
  categorizeEntry: categorizeGenericEntry,
} as const satisfies OriginSpec

/** The title of every collection. HotSpot writes neither title. */
const COLLECTION = /^Pause (?:Full|Incremental) GC$/u
