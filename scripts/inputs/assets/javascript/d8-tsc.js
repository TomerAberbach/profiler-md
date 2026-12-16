/* global arguments, load, read, ts */

// D8 runs scripts and has no filesystem API beyond reading a file, so
// TypeScript loads as a script, and the files to transpile come from a list.
const [typeScriptPath, sourcePathsFile] = arguments

load(typeScriptPath)

const sourcePaths = read(sourcePathsFile).trim().split(`\n`)
let outputLength = 0
for (const path of sourcePaths) {
  const { outputText } = ts.transpileModule(read(path), {
    fileName: path,
    compilerOptions: {
      target: ts.ScriptTarget.ES2018,
      module: ts.ModuleKind.CommonJS,
    },
  })
  outputLength += outputText.length
}
console.log(
  `Transpiled ${sourcePaths.length} files to ${outputLength} characters`,
)
