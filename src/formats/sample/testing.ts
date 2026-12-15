/**
 * Builds a report from its call graph's lines and the paths of its binary
 * images. The images start at `0x1000`, `0x2000`, and so on.
 */
export const makeSampleReport = (
  callGraph: readonly string[],
  imagePaths: readonly string[] = [],
): Uint8Array =>
  encodeLines([
    `Analysis of sampling program (pid 42) every 1 millisecond`,
    `Process:         program [42]`,
    `Date/Time:       2026-12-15 01:11:49.891 -0500`,
    `Report Version:  7`,
    `----`,
    ``,
    `Call graph:`,
    ...callGraph,
    ``,
    `Total number in stack (recursive counted multiple, when >=5):`,
    ``,
    `Sort by top of stack, same collapsed (when >= 5):`,
    ``,
    `Binary Images:`,
    ...imagePaths.map((path, index) => {
      const digit = (index + 1).toString(16)
      return `       0x${digit}000 -        0x${digit}fff +image (0) <699392FF-CC71-37BD-8415-9D81679B1E24> ${path}`
    }),
  ])

export const encodeLines = (lines: readonly string[]): Uint8Array =>
  new TextEncoder().encode(lines.map(line => `${line}\n`).join(``))
