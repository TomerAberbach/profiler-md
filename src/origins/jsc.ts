import type { HeapSnapshotNodeCategory } from '../modalities/heap-snapshot/type.ts'
import type { CategoryRule } from './categorize.ts'

/**
 * Categorizes a regular expression JavaScriptCore names by its literal,
 * `/source/flags`, with no location, as `regexp`. A function the program defines
 * has a location.
 */
export const jscRegExpCategory: CategoryRule = ({ name, location }) =>
  !location && name && REGEXP_LITERAL.test(name) ? `regexp` : undefined

const REGEXP_LITERAL = /^\/.+\/[dgimsuvy]*$/su

/**
 * The heap snapshot category of a constructor named {@link name} when
 * JavaScriptCore allocated it: an executable or code block the engine compiled
 * to, a scope it allocated on the heap, or one of the objects it implements
 * natively.
 *
 * Returns `undefined` for a class the snapshot's flags already categorize, and
 * for a name JavaScriptCore doesn't define, which is the language's (see
 * `javaScriptConstructorCategory`) or the program's own.
 */
export const jscConstructorCategory = (
  name: string,
): HeapSnapshotNodeCategory | undefined => CLASS_NAME_TO_CATEGORY.get(name)

const CLASS_NAME_TO_CATEGORY = new Map<string, HeapSnapshotNodeCategory>(
  Object.entries({
    Structure: `object-shape`,
    'Immutable Butterfly': `array`,
    SparseArrayValueMap: `array`,
    Callee: `function`,
    CallbackObject: `function`,
    FunctionExecutable: `code`,
    UnlinkedFunctionExecutable: `code`,
    NativeExecutable: `code`,
    ProgramExecutable: `code`,
    ModuleProgramExecutable: `code`,
    ModuleProgramCodeBlock: `code`,
    UnlinkedModuleProgramCodeBlock: `code`,
    FunctionCodeBlock: `code`,
    UnlinkedFunctionCodeBlock: `code`,
    ModuleRecord: `code`,
    JSSourceCode: `code`,
    symbol: `symbol`,
    JSLexicalEnvironment: `internal`,
    JSModuleEnvironment: `internal`,
    JSGlobalLexicalEnvironment: `internal`,
    JSWindowProxy: `internal`,
    InjectedScriptHost: `internal`,
    CommandLineAPIHost: `internal`,
    '<root>': `internal`,
    WindowProperties: `native`,
    TextEncoderStreamEncoder: `native`,
    ModuleLoader: `native`,
  }),
)
