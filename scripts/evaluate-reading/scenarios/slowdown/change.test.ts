import { expect, test } from 'vitest'
import { drawPoisson, seededRandom } from '../../../helpers/random.ts'
import type { ChangedInput } from '../../change.ts'
import change from './change.ts'

const FILENAME = `elixir.eflambe.wall.base.collapsed`

const changeLines = (lines: string[], filename = FILENAME): ChangedInput[] => {
  const random = seededRandom(1, `test`)
  return change(
    lines.join(`\n`),
    random,
    mean => drawPoisson(mean, random),
    filename,
  )
}

const answersOf = (lines: string[]): string[] =>
  changeLines(lines).map(({ answer }) => answer.split(`.`)[0]!)

test(`slows a small function under a minority caller`, () => {
  const answers = answersOf([
    `main;hot 980`,
    `main;first;small 4`,
    `main;second;small 6`,
    `main;second;large 100`,
    `main;third;large 100`,
  ])

  expect(answers).toStrictEqual([
    `small got slower, only where its direct caller is first`,
  ])
})

test(`skips a function that only calls itself`, () => {
  const answers = answersOf([`main;hot 980`, `main;small;small 4`])

  expect(answers).toStrictEqual([])
})

test(`adds about 5% of the profile under the caller alone`, () => {
  const [changed] = changeLines([
    `main;hot 99000`,
    `main;first;small 400`,
    `main;second;small 600`,
  ])

  const counts = changed!.output
    .trim()
    .split(`\n`)
    .map(line => Number(line.split(` `).at(-1)))
  expect(Math.abs(counts[0]! - 99_000)).toBeLessThan(2000)
  expect(Math.abs(counts[1]! - 5400)).toBeLessThan(400)
  expect(Math.abs(counts[2]! - 600)).toBeLessThan(150)
})

test(`tells apart functions that share a name and a file`, () => {
  const changed = changeLines(
    [
      `/a.nix:1:1:main;/a.nix:2:1:hot 980`,
      `/a.nix:1:1:main;/a.nix:3:1:first;/a.nix:10:1:lambda 4`,
      `/a.nix:1:1:main;/a.nix:4:1:second;/a.nix:10:1:lambda 6`,
      `/a.nix:1:1:main;/a.nix:3:1:first;/a.nix:20:1:lambda 100`,
    ],
    `nix.nix.base.collapsed`,
  )

  expect(changed.map(({ answer }) => answer)).toStrictEqual([
    expect.stringContaining(`lambda (/a.nix:10:1) got slower`),
  ])
})
