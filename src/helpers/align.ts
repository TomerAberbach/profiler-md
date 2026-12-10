/**
 * Pairs the positions of two strictly increasing lists, such as the lines of
 * one file's functions before and after an edit, by reconstructing the simplest
 * edit history that turns one list's positions into the other's.
 *
 * A pair's offset is its current position minus its base position. The
 * alignment is monotone, and minimizes a fixed cost per unpaired position plus
 * a fixed cost per pair whose offset differs from the previous pair's, starting
 * from offset `0`. Positions that moved together by one offset cost nothing,
 * however far apart they are or how many unpaired positions are between them.
 * A position whose offset differs from both adjacent positions' stays unpaired,
 * because pairing it would take two edits. Among alignments with equal cost,
 * the one returned has the least sum of its pairs' absolute offsets, so a
 * position with several candidates at one cost pairs with the nearest.
 *
 * `offsetChangeCost` is the cost of a pair whose offset differs from the
 * previous pair's. A higher cost requires longer runs at a new offset. It must
 * be a multiple of half a unit, like {@link UNPAIRED_COST}, so that ties are
 * broken by offsets alone.
 *
 * It compares only the positions, so the pairing is a guess whenever several
 * edit histories produce the same positions.
 *
 * The search is fast when the cheapest alignment leaves few positions unpaired,
 * and then returns that alignment. Otherwise it returns the cheapest alignment
 * among pairs near the diagonal of equal indices. Once its passes would
 * consider more than {@link BAND_PAIRS_LIMIT} pairs, it returns the last such
 * alignment it found, or pairs only equal positions when it found none.
 *
 * Returns the index of the current position paired with each base position, or
 * `-1` for a base position left unpaired.
 */
export const alignPositions = (
  base: readonly number[],
  current: readonly number[],
  { offsetChangeCost }: { offsetChangeCost: number },
): Int32Array => {
  assertStrictlyIncreasing(base)
  assertStrictlyIncreasing(current)
  if ((2 * offsetChangeCost) % 1 !== 0) {
    throw new Error(
      `offsetChangeCost must be a multiple of 0.5, got: ${offsetChangeCost}`,
    )
  }

  const costs: Costs = {
    offsetChange: offsetChangeCost,
    offset: tieBreakingOffsetCost(base, current),
  }
  const lengthDifference = current.length - base.length

  // The problem resembles transposition-invariant matching, the longest common
  // subsequence of two sequences under one shift of either's values
  // ([Mäkinen, Navarro & Ukkonen 2003](https://www.cs.helsinki.fi/u/ukkonen/stacs03.ps)),
  // with the shift allowed to change along the alignment at a cost. The best
  // known algorithms for both take about quadratic time in the worst case. For
  // the longest common subsequence itself, a polynomially faster one would
  // refute the strong exponential time hypothesis
  // ([Abboud, Backurs & Vassilevska Williams 2015](https://arxiv.org/abs/1501.07053)).
  //
  // Pairing the `i`th base position with the `j`th current one leaves at least
  // `|i - j|` positions unpaired before the pair, so an alignment that leaves
  // few positions unpaired pairs only near the diagonal of equal indices. The
  // search considers pairs in a band around that diagonal, and doubles the band
  // until the cheapest alignment in it costs no more than any alignment with a
  // pair outside it could. That proves it the cheapest of all. This is Ukkonen's
  // banding for edit distance
  // ([Ukkonen 1985](https://doi.org/10.1016/S0019-9958(85)80046-2)), as
  // [edlib](https://github.com/Martinsos/edlib) applies it.
  //
  // Positions left unpaired on both sides widen the band that proof needs. The
  // cheapest alignment still stays near the diagonal when the two sides leave
  // positions unpaired at similar rates, so the band stops widening at
  // `slackLimit`. git's Myers diff
  // ([Myers 1986](https://publications.mpi-cbg.de/Myers_1986_6330.pdf)) bounds
  // its search the same way, returning the best split it reached once the edit
  // cost passes the square root of its diagonals
  // ([`xdiff/xdiffi.c`](https://github.com/git/git/blob/34f06850c16c7f7ac822b1adc71354f11b0f2ca3/xdiff/xdiffi.c#L208-L214),
  // [the limit](https://github.com/git/git/blob/34f06850c16c7f7ac822b1adc71354f11b0f2ca3/xdiff/xdiffi.c#L351-L353)),
  // and offers `--minimal` to search without the bound.
  const slackLimit = Math.max(
    MINIMUM_SLACK_LIMIT,
    Math.ceil(Math.sqrt(base.length + current.length)),
  )
  let consideredPairs = 0
  let alignment: Alignment | undefined
  for (let slack = 1; ; slack = Math.min(2 * slack, slackLimit)) {
    // The band always spans the diagonals between `0` and the lists' length
    // difference, because every pair on them leaves only the positions the
    // difference forces unpaired. Time and memory grow with the lists' lengths
    // times the band's width. Lists of very different lengths make every pass
    // wide, so the search stops widening at BAND_PAIRS_LIMIT.
    const band: Band = {
      lowestDiagonal: Math.min(0, lengthDifference) - slack,
      highestDiagonal: Math.max(0, lengthDifference) + slack,
    }
    const width = band.highestDiagonal - band.lowestDiagonal + 1
    consideredPairs += base.length * Math.min(width, current.length)
    if (consideredPairs > BAND_PAIRS_LIMIT) {
      return alignment?.pairs ?? pairEqualPositions(base, current)
    }
    alignment = alignInBand(base, current, band, costs)
    if (
      slack >= slackLimit ||
      // An alignment with a pair outside the band leaves more positions
      // unpaired than the band's width, each costing at least UNPAIRED_COST.
      alignment.cost <= UNPAIRED_COST * width
    ) {
      return alignment.pairs
    }
  }
}

export const UNPAIRED_COST = 2

const assertStrictlyIncreasing = (positions: ArrayLike<number>) => {
  for (let index = 1; index < positions.length; index++) {
    if (!(positions[index - 1]! < positions[index]!)) {
      throw new Error(
        `positions must be strictly increasing, got: ${positions[index - 1]} before ${positions[index]}`,
      )
    }
  }
}

/**
 * The costs {@link alignPositions} minimizes: {@link offsetChange} per pair
 * whose offset differs from the previous pair's, and {@link offset} per unit of
 * each pair's absolute offset, beside {@link UNPAIRED_COST} per unpaired
 * position.
 */
type Costs = { offsetChange: number; offset: number }

/**
 * Returns the cost per unit of a pair's absolute offset, which breaks ties
 * between alignments of equal cost.
 *
 * Every cost is a sum of {@link UNPAIRED_COST}s and offset change costs,
 * each a multiple of half a unit, so two unequal costs differ by at least half
 * a unit. No pair's absolute offset exceeds the span of both lists' positions,
 * and no alignment has more pairs than the shorter list's length, so the
 * offsets' costs sum to less than half a unit and decide only between
 * alignments that would otherwise cost the same.
 */
const tieBreakingOffsetCost = (
  base: readonly number[],
  current: readonly number[],
): number => {
  const pairs = Math.min(base.length, current.length)
  if (pairs === 0) {
    return 0
  }
  const span =
    Math.max(base.at(-1)!, current.at(-1)!) - Math.min(base[0]!, current[0]!)
  return 0.25 / (pairs * span + 1)
}

/** Git's Myers diff floors its own search limit the same way, at 256. */
const MINIMUM_SLACK_LIMIT = 32

/**
 * The pairs {@link alignPositions}'s passes consider in total, past which it
 * stops widening its band. A pass takes about 50 nanoseconds per pair.
 *
 * It is about 20 times the most any group of same-named functions in the
 * committed examples considers. Aligning every executing line of a large file
 * can exceed it: the 3,397 and 3,443 lines of TypeScript's `typescript.js` in
 * `javascript.node-pprof.cpu-lines` align in 44 milliseconds, pairing 1,830
 * lines where a limit of 2^22 pairs 1,842 in 115.
 */
export const BAND_PAIRS_LIMIT = 2 ** 20

/**
 * The pairs {@link alignPositions} considers: those whose current index minus
 * base index, their diagonal, is in the range.
 */
type Band = { lowestDiagonal: number; highestDiagonal: number }

const pairEqualPositions = (
  base: readonly number[],
  current: readonly number[],
): Int32Array => {
  const pairs = new Int32Array(base.length).fill(-1)
  let currentIndex = 0
  for (let baseIndex = 0; baseIndex < base.length; baseIndex++) {
    while (
      currentIndex < current.length &&
      current[currentIndex]! < base[baseIndex]!
    ) {
      currentIndex++
    }
    if (current[currentIndex] === base[baseIndex]) {
      pairs[baseIndex] = currentIndex
    }
  }
  return pairs
}

type Alignment = { pairs: Int32Array; cost: number }

/**
 * Returns the cheapest alignment of the lists among those pairing only in the
 * band, and its cost.
 *
 * An alignment ending in a pair costs its sum so far, excluding the unpaired
 * positions after the pair. A pair saves its two positions' unpaired costs, and
 * extends any alignment before it for its offset's cost, plus `offsetChange`
 * when the offsets differ. Offsets are equal only for pairs at increasing
 * indices, because both lists are strictly increasing.
 */
const alignInBand = (
  base: readonly number[],
  current: readonly number[],
  { lowestDiagonal, highestDiagonal }: Band,
  costs: Costs,
): Alignment => {
  const width = current.length
  // A cell is a pair in the band, numbered row by row. `-1` is the start.
  const stride = Math.min(highestDiagonal - lowestDiagonal + 1, width)
  const firstColumnOf = (row: number) => Math.max(0, row + lowestDiagonal)
  const previousCells = new Int32Array(base.length * stride)

  // At index `k`, the cheapest alignment whose last pair's column is before `k`.
  const prefixCosts = new Float64Array(width + 1).fill(
    UNPAIRED_COST * (base.length + width),
  )
  const prefixCells = new Int32Array(width + 1).fill(-1)
  const propagate = (column: number) => {
    if (prefixCosts[column]! < prefixCosts[column + 1]!) {
      prefixCosts[column + 1] = prefixCosts[column]!
      prefixCells[column + 1] = prefixCells[column]!
    }
  }
  const lastByOffset = new Map([[0, { cost: prefixCosts[0]!, cell: -1 }]])
  const rowCosts = new Float64Array(width)

  for (let row = 0; row < base.length; row++) {
    const firstColumn = firstColumnOf(row)
    const lastColumn = Math.min(width - 1, row + highestDiagonal)
    const firstCell = row * stride - firstColumn
    for (let column = firstColumn; column <= lastColumn; column++) {
      const cell = firstCell + column
      const offset = current[column]! - base[row]!
      const last = lastByOffset.get(offset)
      const changedCost = prefixCosts[column]! + costs.offsetChange
      const keepsOffset = last !== undefined && last.cost <= changedCost
      const cost =
        (keepsOffset ? last.cost : changedCost) +
        costs.offset * Math.abs(offset) -
        2 * UNPAIRED_COST
      rowCosts[column] = cost
      previousCells[cell] = keepsOffset ? last.cell : prefixCells[column]!

      // No other pair in the row has this offset. Extending an alignment always
      // lowers its cost, because an offset's cost is less than
      // 2 * UNPAIRED_COST. The latest pair with an offset is therefore the
      // cheapest.
      if (last) {
        last.cost = cost
        last.cell = cell
      } else {
        lastByOffset.set(offset, { cost, cell })
      }
    }

    // The next row's columns start at most one past this row's, so propagating
    // the prefix minimums through this row's columns keeps them current for it.
    for (let column = firstColumn; column <= lastColumn; column++) {
      propagate(column)
      if (rowCosts[column]! < prefixCosts[column + 1]!) {
        prefixCosts[column + 1] = rowCosts[column]!
        prefixCells[column + 1] = firstCell + column
      }
    }
  }
  for (let column = 0; column < width; column++) {
    propagate(column)
  }

  const pairs = new Int32Array(base.length).fill(-1)
  for (
    let cell = prefixCells[width]!;
    cell !== -1;
    cell = previousCells[cell]!
  ) {
    const row = Math.floor(cell / stride)
    pairs[row] = firstColumnOf(row) + (cell % stride)
  }
  return { pairs, cost: prefixCosts[width]! }
}
