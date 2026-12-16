import type { HeapSnapshotNodeCategory } from '../../modalities/heap-snapshot/type.ts'
import { categorizeGenericEntry } from '../categorize.ts'
import { matchEntryFromRules } from '../spec.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * The address of the COM object that a COM callable wrapper exposes, as in
 * `[CCW 0x7ff6ab30 for type Contoso.Document]`. The wrappers of one type share
 * a match key.
 *
 * @see https://github.com/dotnet/diagnostics/blob/8de487645ad94aef4c835c1fc939507325152d9f/src/Tools/dotnet-gcdump/DotNetHeapDump/DotNetHeapDumpGraphReader.cs
 */
const CALLABLE_WRAPPER_ADDRESS = /(?<=^\[CCW) 0x[0-9a-f]+/u

/**
 * `dotnet-gcdump`, the .NET CLI heap dumper.
 *
 * Markerless: a dump names .NET types alone, which PerfView, the only other
 * writer of the format, records alike.
 */
export const dotnetGcdumpOriginSpec = {
  id: `dotnet-gcdump`,
  formats: [`gcdump`],
  isMarkerEntry: () => false,
  // A dump contains no functions to categorize by .NET's conventions.
  categorizeEntry: categorizeGenericEntry,
  categorizeHeapSnapshotConstructor: name => TYPE_NAME_TO_CATEGORY.get(name),
  matchEntry: matchEntryFromRules({ name: [[CALLABLE_WRAPPER_ADDRESS, ``]] }),
} as const satisfies OriginSpec

/**
 * Covers the types .NET defines whose objects a dump records like any other. A
 * value type is an object only where the program boxes it.
 */
const TYPE_NAME_TO_CATEGORY = new Map<string, HeapSnapshotNodeCategory>(
  Object.entries({
    'System.String': `string`,
    // A runtime type describes the layout its instances share.
    'System.RuntimeType': `object-shape`,
    'System.Text.RegularExpressions.Regex': `regexp`,
    'System.SByte': `number`,
    'System.Byte': `number`,
    'System.Int16': `number`,
    'System.UInt16': `number`,
    'System.Int32': `number`,
    'System.UInt32': `number`,
    'System.Int64': `number`,
    'System.UInt64': `number`,
    'System.Single': `number`,
    'System.Double': `number`,
    'System.Decimal': `number`,
    'System.Numerics.BigInteger': `big-number`,
  } satisfies Record<string, HeapSnapshotNodeCategory>),
)
