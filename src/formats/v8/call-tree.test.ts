import { expect, test } from 'vitest'
import { CallTree } from './call-tree.ts'

test.each([
  {
    scenario: `a root and its descendants`,
    parents: [-1, 0, 1],
    callStacks: [[0], [1, 0], [2, 1, 0]],
    cycleCount: 0,
  },
  {
    scenario: `a node that is its own parent`,
    parents: [-1, 1],
    callStacks: [[0], [1]],
    cycleCount: 1,
  },
  {
    scenario: `a cycle and a node below it`,
    parents: [1, 2, 0, 1],
    callStacks: [[0], [1, 2, 0], [2, 0], [3, 1, 2, 0]],
    cycleCount: 1,
  },
  {
    scenario: `two cycles`,
    parents: [1, 0, 3, 2],
    callStacks: [[0], [1, 0], [2], [3, 2]],
    cycleCount: 2,
  },
  {
    scenario: `parents that are no node's index`,
    parents: [7, -5, NaN],
    callStacks: [[0], [1], [2]],
    cycleCount: 0,
  },
])(
  `a call tree of $scenario ends every call stack at a root`,
  ({ parents, callStacks, cycleCount }) => {
    const callTree = new CallTree(parents)

    expect(
      parents.map((_, index) => callTree.callStackOf(index)),
    ).toStrictEqual(callStacks)
    expect(callTree.cycleCount).toBe(cycleCount)
  },
)
