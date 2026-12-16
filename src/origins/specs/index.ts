import { asyncProfilerOriginSpec } from './async-profiler.ts'
import { bazelOriginSpec } from './bazel.ts'
import { bunOriginSpec } from './bun.ts'
import { chromeOriginSpec } from './chrome.ts'
import { clangOriginSpec } from './clang.ts'
import { cmakeOriginSpec } from './cmake.ts'
import { cprofileOriginSpec } from './cprofile.ts'
import { d8OriginSpec } from './d8.ts'
import { dartOriginSpec } from './dart.ts'
import { denoOriginSpec } from './deno.ts'
import { dhatRsOriginSpec } from './dhat-rs.ts'
import { dotnetGcdumpOriginSpec } from './dotnet-gcdump.ts'
import { dotnetTraceOriginSpec } from './dotnet-trace.ts'
import { eflambeOriginSpec } from './eflambe.ts'
import { excimerOriginSpec } from './excimer.ts'
import { firefoxOriginSpec } from './firefox.ts'
import { ghcOriginSpec } from './ghc.ts'
import { goOriginSpec } from './go.ts'
import { gperftoolsOriginSpec } from './gperftools.ts'
import { jdkOriginSpec } from './jdk.ts'
import { leanOriginSpec } from './lean.ts'
import { memprofOriginSpec } from './memprof.ts'
import { memrayOriginSpec } from './memray.ts'
import { nativeImageOriginSpec } from './native-image.ts'
import { nixOriginSpec } from './nix.ts'
import { nodePprofOriginSpec } from './node-pprof.ts'
import { nodeOriginSpec } from './node.ts'
import { perfOriginSpec } from './perf.ts'
import { powershellProfilerOriginSpec } from './powershell-profiler.ts'
import { pprofJlOriginSpec } from './pprof-jl.ts'
import { pprofRsOriginSpec } from './pprof-rs.ts'
import { profileJlOriginSpec } from './profile-jl.ts'
import { profileOriginSpec } from './profile.ts'
import { pySpyOriginSpec } from './py-spy.ts'
import { pyinstrumentOriginSpec } from './pyinstrument.ts'
import { pytorchOriginSpec } from './pytorch.ts'
import { rbspyOriginSpec } from './rbspy.ts'
import { rocqOriginSpec } from './rocq.ts'
import { safariOriginSpec } from './safari.ts'
import { sampleOriginSpec } from './sample.ts'
import { samplyOriginSpec } from './samply.ts'
import { simpleperfOriginSpec } from './simpleperf.ts'
import { stackprofOriginSpec } from './stackprof.ts'
import { systingOriginSpec } from './systing.ts'
import { tachyonOriginSpec } from './tachyon.ts'
import { tidewaysOriginSpec } from './tideways.ts'
import { tscOriginSpec } from './tsc.ts'
import { unknownOriginSpec } from './unknown.ts'
import { valgrindOriginSpec } from './valgrind.ts'
import { vernierOriginSpec } from './vernier.ts'
import { viztracerOriginSpec } from './viztracer.ts'
import { wasmtimeOriginSpec } from './wasmtime.ts'
import { webpackOriginSpec } from './webpack.ts'
import { xdebugOriginSpec } from './xdebug.ts'
import { xhprofOriginSpec } from './xhprof.ts'
import { yappiOriginSpec } from './yappi.ts'

/**
 * All origin specs in global detection-priority order.
 *
 * Within a format, the detector tries candidates in this order, so origins that
 * share a format and whose marker entries overlap must be ordered carefully
 * (e.g. Deno before Node, since Deno supports `node:` specifiers). A parser
 * origin hint outranks every marker entry, so the order ranks only markers.
 */
export const originSpecs = [
  denoOriginSpec,
  bunOriginSpec,
  // Before node: the CPU profile webpack writes beside its trace is of a Node.js
  // process, so its entries mark node.
  webpackOriginSpec,
  nodeOriginSpec,
  // After the V8 runtimes: their runtime-specific markers must outrank
  // chrome's web-page URL markers.
  chromeOriginSpec,
  nodePprofOriginSpec,
  pprofRsOriginSpec,
  goOriginSpec,
  pprofJlOriginSpec,
  profileJlOriginSpec,
  pyinstrumentOriginSpec,
  pySpyOriginSpec,
  tachyonOriginSpec,
  cprofileOriginSpec,
  asyncProfilerOriginSpec,
  nativeImageOriginSpec,
  jdkOriginSpec,
  dotnetTraceOriginSpec,
  eflambeOriginSpec,
  nixOriginSpec,
  rbspyOriginSpec,
  rocqOriginSpec,
  safariOriginSpec,
  systingOriginSpec,
  excimerOriginSpec,
  powershellProfilerOriginSpec,
  tidewaysOriginSpec,
  xhprofOriginSpec,
  xdebugOriginSpec,
  dartOriginSpec,
  cmakeOriginSpec,
  bazelOriginSpec,
  // Markerless origins, reachable only by format fallback, a parser origin
  // hint, or an explicit origin, so their position has no effect.
  gperftoolsOriginSpec,
  clangOriginSpec,
  d8OriginSpec,
  dotnetGcdumpOriginSpec,
  tscOriginSpec,
  valgrindOriginSpec,
  dhatRsOriginSpec,
  memrayOriginSpec,
  memprofOriginSpec,
  profileOriginSpec,
  yappiOriginSpec,
  ghcOriginSpec,
  leanOriginSpec,
  firefoxOriginSpec,
  vernierOriginSpec,
  samplyOriginSpec,
  viztracerOriginSpec,
  pytorchOriginSpec,
  wasmtimeOriginSpec,
  sampleOriginSpec,
  simpleperfOriginSpec,
  perfOriginSpec,
  stackprofOriginSpec,
  unknownOriginSpec,
]
