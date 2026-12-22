import type { HeapSnapshotNodeCategory } from '../modalities/heap-snapshot/type.ts'

/**
 * The heap snapshot category of a constructor named {@link name} when
 * SpiderMonkey allocated it: a scope of the program it put on the heap, a script
 * or module it loaded, or an object of its own bookkeeping. A node that is not
 * an object is named for its C++ type.
 *
 * Returns `undefined` for a name SpiderMonkey doesn't define, which is the
 * language's (see `javaScriptConstructorCategory`), the browser's, or the
 * program's own.
 */
export const spiderMonkeyConstructorCategory = (
  name: string,
): HeapSnapshotNodeCategory | undefined => NAME_TO_CATEGORY.get(name)

/** @see https://github.com/mozilla-firefox/firefox/blob/main/js/src/vm/UbiNode.cpp */
const NAME_TO_CATEGORY = new Map<string, HeapSnapshotNodeCategory>(
  Object.entries({
    Call: `internal`,
    LexicalEnvironment: `internal`,
    ModuleEnvironmentObject: `internal`,
    DebuggerDebuggeeLink: `internal`,
    'JIT ShapeList': `internal`,
    Module: `code`,
    ScriptSource: `code`,
    WindowProperties: `native`,
    'JS::BigInt': `big-number`,
    'JS::Symbol': `symbol`,
    'js::BaseShape': `object-shape`,
    'js::GetterSetter': `internal`,
    'js::PropMap': `object-shape`,
    'js::RegExpShared': `regexp`,
    'js::Shape': `object-shape`,
  }),
)
