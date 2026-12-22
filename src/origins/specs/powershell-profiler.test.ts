import { describe, expect, test } from 'vitest'
import { determineOrigin, relativeEntry } from '../testing.ts'
import { powershellProfilerOriginSpec } from './powershell-profiler.ts'

describe(`detection`, () => {
  test(`detects powershell-profiler by the exporter origin hint`, () => {
    expect(
      determineOrigin({
        format: `speedscope`,
        hint: `Profiler@4.3.0`,
        entries: [relativeEntry(`Invoke-Deploy`)],
      }),
    ).toBe(`powershell-profiler`)
  })

  test.each([`{|/srv/app/deploy.ps1`, `}|/srv/app/deploy.ps1`])(
    `detects powershell-profiler by its brace frame %s`,
    name => {
      expect(
        determineOrigin({
          format: `speedscope`,
          entries: [relativeEntry(name)],
        }),
      ).toBe(`powershell-profiler`)
    },
  )

  test(`an unmarked input falls back past powershell-profiler`, () => {
    expect(
      determineOrigin({
        format: `speedscope`,
        entries: [relativeEntry(`{ Get-Date } | Should -Not -Throw`)],
      }),
    ).toBe(`unknown`)
  })
})

describe(`normalizeStackFrame`, () => {
  const { normalizeStackFrame } = powershellProfilerOriginSpec

  test.each([
    {
      name: `{|/srv/app/deploy.ps1`,
      expected: {
        name: `{`,
        definition: { type: `file`, urlOrPath: `/srv/app/deploy.ps1` },
      },
    },
    {
      name: String.raw`}|C:\app\deploy.ps1`,
      expected: {
        name: `}`,
        definition: { type: `file`, urlOrPath: String.raw`C:\app\deploy.ps1` },
      },
    },
  ])(
    `the brace frame $name becomes its brace and file`,
    ({ name, expected }) => {
      expect(normalizeStackFrame({ name })).toStrictEqual(expected)
    },
  )

  test(`a brace frame without a file becomes its brace`, () => {
    expect(normalizeStackFrame({ name: `{|` })).toStrictEqual({ name: `{` })
  })

  test.each([`\n`, `\r\n`])(
    `a statement's text joins its lines without their indentation (%j)`,
    lineBreak => {
      expect(
        normalizeStackFrame({
          name: `Add-ShouldOperator -Name Be \`${lineBreak}    -Alias 'EQ'`,
        }),
      ).toStrictEqual({ name: `Add-ShouldOperator -Name Be \` -Alias 'EQ'` })
    },
  )

  test.each([`Invoke-Deploy<End>`, `{ Get-Date } | Should -Not -Throw`])(
    `the frame %s stays unchanged`,
    name => {
      expect(normalizeStackFrame({ name })).toStrictEqual({ name })
    },
  )
})

describe(`categorizeFunction`, () => {
  test.each([
    {
      scenario: `a brace in a module installed for every user`,
      entry: relativeEntry(
        `{`,
        `/usr/local/share/powershell/Modules/Pester/Pester.psm1`,
      ),
      expected: `third-party`,
    },
    {
      scenario: `a brace in a module installed for one user`,
      entry: relativeEntry(
        `{`,
        `/home/dev/.local/share/powershell/Modules/Pester/Pester.psm1`,
      ),
      expected: `third-party`,
    },
    {
      scenario: `a brace in a module installed for every user on Windows`,
      entry: relativeEntry(
        `{`,
        `C:/Program Files/WindowsPowerShell/Modules/Pester/5.7.1/Pester.psm1`,
      ),
      expected: `third-party`,
    },
    {
      scenario: `a brace in a module installed for one user on Windows`,
      entry: relativeEntry(
        `{`,
        `C:/Users/dev/Documents/PowerShell/Modules/Pester/5.7.1/Pester.psm1`,
      ),
      expected: `third-party`,
    },
    {
      scenario: `a brace in a module PowerShell ships with`,
      entry: relativeEntry(
        `{`,
        `/opt/microsoft/powershell/7/Modules/PSReadLine/PSReadLine.psm1`,
      ),
      expected: `stdlib`,
    },
    {
      scenario: `a brace in a module Windows PowerShell ships with`,
      entry: relativeEntry(
        `{`,
        `C:/Windows/System32/WindowsPowerShell/v1.0/Modules/Storage/Storage.psm1`,
      ),
      expected: `stdlib`,
    },
    {
      scenario: `a brace in the program's own modules directory`,
      entry: relativeEntry(`{`, `/srv/app/powershell/Modules/Deploy.psm1`),
      expected: `ours`,
    },
    {
      scenario: `a brace in the program's script`,
      entry: relativeEntry(`{`, `/srv/app/deploy.ps1`),
      expected: `ours`,
    },
    {
      scenario: `a function, whose file is not recorded`,
      entry: relativeEntry(`Invoke-Deploy`),
      expected: `unknown`,
    },
  ])(`categorizes $scenario as $expected`, ({ entry, expected }) => {
    expect(powershellProfilerOriginSpec.categorizeFunction(entry)).toBe(
      expected,
    )
  })
})
