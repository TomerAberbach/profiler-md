import { describe, expect, test } from 'vitest'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { leanOriginSpec } from './lean.ts'

describe(`detection`, () => {
  test(`detects Lean by the product origin hint`, () => {
    expect(
      determineOrigin({
        format: `firefox-processed-profile`,
        entries: [],
        hint: `lean`,
      }),
    ).toBe(`lean`)
  })

  test(`markerless: an unhinted profile of trace classes falls back past Lean`, () => {
    expect(
      determineOrigin({
        format: `firefox-processed-profile`,
        entries: [relativeEntry(`Meta.synthInstance`)],
      }),
    ).toBe(`unknown`)
  })
})

describe(`categorizeFunction`, () => {
  const { categorizeFunction } = leanOriginSpec

  test.each([
    [`runFrontend`, `stdlib`],
    [`Elab.async`, `stdlib`],
    [`Elab.definition.value`, `stdlib`],
    [`Meta.isDefEq.assign.checkTypes`, `stdlib`],
    [`Debug.Meta.Tactic.simp`, `stdlib`],
    [`addDecl`, `stdlib`],
    [`omega`, `stdlib`],
    [`grind.ematch.diagnostics.compact`, `stdlib`],
    [`pp.analyze`, `stdlib`],
    [`Tactic.norm_cast`, `stdlib`],
    [`Tactic.librarySearch`, `stdlib`],
    [`Compiler`, `compiler`],
    [`Compiler.elimDeadBranches`, `compiler`],
    [`Kernel`, `native`],
  ])(`the trace class %s is %s`, (name, category) => {
    expect(categorizeFunction(relativeEntry(name))).toBe(category)
  })

  test.each([
    `Elab.step: Lean.Parser.Tactic.omega`,
    `Elab.step: List.tacticSizeOf_list_dec`,
    `Elab.command: Lean.Parser.Command.theorem`,
    `Elab.lint: Lean.Linter.UnusedVariables.unusedVariables`,
    `Elab.lint: _private.Lean.Linter.GlobalAttributeIn.0.Lean.Linter.globalAttributeIn`,
  ])(`a step for Lean's own syntax or linter is stdlib: %s`, name => {
    expect(categorizeFunction(relativeEntry(name))).toBe(`stdlib`)
  })

  test.each([
    `Elab.step: ident`,
    `Elab.step: termIfThenElse`,
    `Elab.step: «term_=_»`,
    `Elab.step: «term_..._»`,
  ])(`a step for syntax in no namespace is stdlib: %s`, name => {
    expect(categorizeFunction(relativeEntry(name))).toBe(`stdlib`)
  })

  test.each([
    `Elab.step: Batteries.Tactic.seq_focus`,
    `Elab.step: Batteries.Tactic.«tacticMap_tacs[_;]»`,
    `Elab.lint: Batteries.Linter.UnreachableTactic.unreachableTacticLinter`,
    `Elab.step: Stream'.tacticUnfold`,
    `Elab.step: «My-Lib».tacticSolve`,
    `Elab.step: Ω.tacticSolve`,
  ])(`a step for a library's syntax or linter is ours: %s`, name => {
    expect(categorizeFunction(relativeEntry(name))).toBe(`ours`)
  })

  // `trace.profiler.output.pp` appends what each step was run on.
  test(`a name that contains a step's message is categorized by its trace class`, () => {
    expect(
      categorizeFunction(
        relativeEntry(`Meta.isDefEq: Foo.bar x =?= Foo.baz y`),
      ),
    ).toBe(`stdlib`)
  })

  test.each([`Elaborate.step`, `aesop`, `linarith`, `Tactic.ring`])(
    `a trace class that Lean does not register is unknown: %s`,
    name => {
      expect(categorizeFunction(relativeEntry(name))).toBe(`unknown`)
    },
  )
})
