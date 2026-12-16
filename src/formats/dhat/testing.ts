/**
 * A heap profile as Valgrind writes it, where `pps` states the program points
 * and `ftbl` the frames after the root.
 */
export const makeDhatProfile = ({
  pps = [],
  ftbl = [],
  ...header
}: Record<string, unknown> & {
  pps?: unknown[]
  ftbl?: unknown[]
} = {}): Record<string, unknown> => ({
  dhatFileVersion: 2,
  mode: `heap`,
  verb: `Allocated`,
  bklt: true,
  bkacc: true,
  tu: `instrs`,
  Mtu: `Minstr`,
  cmd: `./app`,
  pid: 1,
  te: 1000,
  tg: 500,
  pps,
  ftbl: [`[root]`, ...ftbl],
  ...header,
})

/** A program point whose blocks were all freed before the peak. */
export const makeProgramPoint = (
  point: Record<string, unknown>,
): Record<string, unknown> => ({
  tb: 0,
  tbk: 0,
  gb: 0,
  gbk: 0,
  eb: 0,
  ebk: 0,
  fs: [],
  ...point,
})
