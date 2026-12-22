import { oursIfLocatedCategory, pathCategory } from '../categorize.ts'
import type { OriginSpec } from '../spec.ts'

/**
 * The `Profiler` module for PowerShell, which times every statement a script
 * runs.
 *
 * It names the frame of a statement in a function by the function, and of any
 * other statement by the statement's source text. It records no file beside
 * either, except in {@link BRACE_FRAME}.
 *
 * It nests a statement inside the previous one when that one called a function,
 * so total times can be wrong, see https://github.com/nohwnd/Profiler/issues/83.
 *
 * @see https://github.com/nohwnd/Profiler/blob/4.3.0/csharp/Profiler/SpeedScope/SpeedScope.cs
 */
export const powershellProfilerOriginSpec = {
  id: `powershell-profiler`,
  title: `Profiler`,
  formats: [`speedscope`],
  isMarkerEntry: ({ name }) => name !== undefined && BRACE_FRAME.test(name),
  // The `exporter` is the module's name and version, such as `Profiler@4.3.0`.
  isOriginHint: hint => hint.startsWith(`Profiler@`),
  // PowerShell traces the statements of scripts alone, so a frame with no
  // location is a statement whose file the module dropped rather than compiled
  // code.
  categorizeFunction: entry =>
    pathCategory(entry, `stdlib`, BUNDLED_MODULE) ??
    pathCategory(entry, `third-party`, INSTALLED_MODULE) ??
    oursIfLocatedCategory(entry),
  normalizeStackFrame: input => {
    const { name, definition } = input
    if (name === undefined || definition) {
      return input
    }

    const brace = BRACE_FRAME.exec(name)
    if (brace) {
      const { brace: braceName, file } = brace.groups!
      return {
        ...input,
        name: braceName!,
        // A script block typed at the prompt has no file.
        ...(file && { definition: { type: `file`, urlOrPath: file } }),
      }
    }

    return name.includes(`\n`)
      ? { ...input, name: name.replaceAll(INDENTED_LINE_BREAK, ` `) }
      : input
  },
} as const satisfies OriginSpec

/**
 * The brace that opens or closes a script or script block, which PowerShell
 * traces as a statement: `{|/srv/app/deploy.ps1`. The module adds the file so
 * the braces of different files are different frames.
 *
 * No PowerShell statement starts with either brace followed by a pipe.
 */
const BRACE_FRAME = /^(?<brace>[{}])\|(?<file>.*)$/su

/**
 * A line break in a statement's text, with the indentation of the line after it.
 *
 * Statements that differ only in their line breaks and indentation, including
 * those inside a string literal, share a name once each is a space.
 */
const INDENTED_LINE_BREAK = /\r?\n\s*/gu

/**
 * The directories of the modules PowerShell ships with, named for its version:
 * `/opt/microsoft/powershell/7/Modules`, or
 * `C:\Windows\System32\WindowsPowerShell\v1.0\Modules`.
 *
 * Misses an installation in a directory with no version, such as a package
 * manager's.
 *
 * @see https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_psmodulepath
 */
const BUNDLED_MODULE = /\/(?:Windows)?PowerShell\/v?\d[^/]*\/Modules\//iu

/**
 * The directories `Install-Module` installs to: in `/usr/local/share` and
 * `~/.local/share` on Linux and macOS, and in the `Program Files` and user's
 * `Documents` directories on Windows.
 *
 * Their parent directory tells them apart from a program's own
 * `powershell/Modules`. Misses a `Documents` directory with a translated name.
 *
 * @see https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_psmodulepath
 */
const INSTALLED_MODULE =
  /\/(?:share|Program Files(?: \(x86\))?|Documents)\/(?:Windows)?PowerShell\/Modules\//iu
