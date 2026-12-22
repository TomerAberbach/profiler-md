import { expect, test } from 'vitest'
import { formatSpecOfFilename } from './detect.ts'
import { formatSpecs } from './registry.ts'

test.each(formatSpecs)(
  `formatSpecOfFilename resolves the $extension extension to $id`,
  formatSpec => {
    expect(formatSpecOfFilename(`example.${formatSpec.extension}`)).toBe(
      formatSpec,
    )
  },
)

test.each([
  [`perf.data`, `perf`],
  [`callgrind.out.1234`, `callgrind`],
  [`callgrind.out.1234.2-01`, `callgrind`],
  [`cachegrind.out.1234.gz`, `callgrind`],
  [`memprof.callgrind.1718050272`, `callgrind`],
  [`out.folded`, `collapsed`],
  [`out.kern_folded`, `collapsed`],
  [`/tmp/run.1/cpu.pprof`, `pprof`],
  [String.raw`C:\runs\cpu.pprof`, `pprof`],
  [`CPU.CPUPROFILE`, `v8-cpu-profile`],
  [`OUT.FOLDED.GZ`, `collapsed`],
  [`profile.systing.gz`, `systing`],
  [`heap.hprof.lz4`, `hprof`],
  [`cpu.jfr.br`, `jfr`],
  [`gc.log`, `hotspot-gc-log`],
  [`gc-1234.log.2`, `hotspot-gc-log`],
  [`v8.log`, `v8-log`],
  [`isolate-0x7b53c00000-6910-v8.log`, `v8-log`],
  [`isolate-000001F2A1B2C3D0-6910-v8.log`, `v8-log`],
])(`formatSpecOfFilename resolves %s to %s`, (filename, expected) => {
  expect(formatSpecOfFilename(filename)?.id).toBe(expected)
})

test.each([
  ``,
  `stdin`,
  `base`,
  `example.json`,
  `unfolded`,
  `cpu.pprof/notes.txt`,
  `mycpuprofile`,
])(`formatSpecOfFilename resolves %j to no format`, filename => {
  expect(formatSpecOfFilename(filename)).toBeUndefined()
})
