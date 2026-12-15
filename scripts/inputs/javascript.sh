#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

# Base and current profile TypeScript nightly builds a week apart, so a diff of
# the zod type-check compares two versions of the same code. Between releases the
# build emits most of typescript.js differently, while a week of nightly commits
# edits it in a few hundred places, so most functions keep their code and move.
declare -A TYPESCRIPT_VERSION=([base]=5.5.0-dev.20240415 [current]=5.5.0-dev.20240422)
DATADOG_PPROF_VERSION=5.3.0
# Puppeteer bundles a pinned Chromium build, so pinning the package pins the
# browser. nixpkgs `chromium` is unavailable on aarch64-darwin (the flake's only
# system), so the Chrome captures source the browser this way instead of via the
# flake.
PUPPETEER_VERSION=24.15.0
# Base and current chart the tweets in headless Chrome with consecutive d3
# releases, whose minified bundle moves its closures along one line.
declare -A D3_VERSION=([base]=7.8.5 [current]=7.9.0)
# A heap snapshot holds what the workload retains, so retaining the same document
# on both sides leaves the diff with nothing to report. The sides retain a
# different number of parsed copies.
declare -A HEAP_SNAPSHOT_COPIES=([base]=1 [current]=2)
# Base and current resize an image with consecutive sharp releases. sharp runs
# libvips, a native library, on threads that a JavaScript profiler doesn't sample.
declare -A SHARP_VERSION=([base]=0.35.4 [current]=0.35.5)
PERF_NODE_IMAGE=node:22-bookworm-slim
ZOD_REPO=https://github.com/colinhacks/zod
ZOD_TAG=v3.23.8

# `node.fs.sync` events record no arguments. `node.fs.async` records each path
# and `node.environment` the command line, so both stay off.
NODE_TRACE_EVENT_CATEGORIES=v8,v8.execute,node.async_hooks,node.fs.sync,devtools.timeline,disabled-by-default-v8.gc

assets="$REPO/scripts/inputs/assets/javascript"

# Keep the Chromium download inside WORKDIR so the EXIT trap cleans it up.
export PUPPETEER_CACHE_DIR="$WORKDIR/.puppeteer"

# Each side installs into one directory, so both record the same paths.
node_proj="$WORKDIR/zod"
node_side=""
setup_node() {
  local side=$1
  [[ "$node_side" == "$side" ]] && return 0
  local dir="$node_proj"

  if [[ -z "$node_side" ]]; then
    notice "Cloning zod ($ZOD_TAG)"
    git clone --depth 1 --branch "$ZOD_TAG" "$ZOD_REPO" "$dir" >&2 || return 1
  fi

  # One install names every package, because an install with `--no-save`
  # removes the packages an earlier one added. A nightly TypeScript is a
  # prerelease, which satisfies no range of zod's devDependencies that peer
  # depend on it (`typescript@>=3.7.0`), so the install skips peer resolution.
  notice "Installing tsc ${TYPESCRIPT_VERSION[$side]}, d3 ${D3_VERSION[$side]}, tooling, and puppeteer (downloads pinned Chromium)"
  npm install --prefix "$dir" --no-save --no-audit --no-fund --legacy-peer-deps \
    "typescript@${TYPESCRIPT_VERSION[$side]}" \
    "@datadog/pprof@$DATADOG_PPROF_VERSION" \
    "puppeteer@$PUPPETEER_VERSION" \
    "d3@${D3_VERSION[$side]}" >&2 || return 1

  cp "$assets/cpuprofile-run.mjs" "$assets/tsc-run.mjs" \
    "$assets/tsc-killed-run.mjs" "$assets/tsc-workload.mjs" \
    "$assets/heapprofile-run.mjs" \
    "$assets/datadog-pprof.mjs" \
    "$assets/datadog-pprof-heap.mjs" \
    "$assets/chrome-workload.mjs" "$assets/chrome-cpu.mjs" \
    "$assets/chrome-heap.mjs" "$assets/chrome-heap-snapshot.mjs" "$dir/" \
    || return 1
  node_side=$side
}

capture_node_cpu() {
  local out=$1 side=$2
  setup_node "$side" || return 1
  notice "CPU profiling zod type-check using node ($side)"
  node "$node_proj/cpuprofile-run.mjs" "$node_proj" "$out" >&2
}

capture_node_heap() {
  local out=$1 side=$2
  local profdir
  setup_node "$side" || return 1
  profdir="$WORKDIR/node-heap-$side"
  mkdir -p "$profdir"
  notice "Heap profiling zod type-check using node ($side)"
  node --heap-prof --heap-prof-dir="$profdir" \
    "$node_proj/tsc-run.mjs" "$node_proj" >&2
  mv "$(find "$profdir" -name '*.heapprofile' | head -1)" "$out"
}

capture_node_heap_snapshot() {
  local out=$1 side=$2
  fetch_twitter_json || return 1
  notice "Heap snapshotting parsed twitter.json using node ($side)"
  # A snapshot holds the script's path, the arguments, and the working directory,
  # so the capture runs from a directory outside the checkout. The directory is
  # fixed, so a side regenerated alone records the same paths as the other.
  local run=/tmp/profiler-md-node-heap-snapshot
  fresh_run_dir "$run" "$assets/heap-snapshot.mjs" "$TWITTER_JSON" || return 1
  ( cd "$run" && node heap-snapshot.mjs twitter.json snapshot.heapsnapshot \
    "${HEAP_SNAPSHOT_COPIES[$side]}" >&2 ) || return 1
  mv "$run/snapshot.heapsnapshot" "$out"
}

capture_node_heap_all_allocations() {
  local out=$1 side=$2
  setup_node "$side" || return 1
  notice "Heap profiling zod type-check including collected objects using node ($side)"
  node "$node_proj/heapprofile-run.mjs" "$node_proj" "$out" >&2
}

capture_node_trace_events() {
  local out=$1 side=$2
  setup_node "$side" || return 1
  notice "Tracing zod type-check events using node ($side)"
  # The pattern replaces the default `node_trace.${rotation}.log` in the cwd.
  node --trace-event-categories "$NODE_TRACE_EVENT_CATEGORIES" \
    --trace-event-file-pattern "$out" \
    "$node_proj/tsc-run.mjs" "$node_proj" >&2
}

# A process that is killed leaves the trace without its closing `]}`.
capture_node_trace_events_killed() {
  local out=$1 side=$2
  setup_node "$side" || return 1
  notice "Tracing zod type-check events using node, then killing it ($side)"
  node --trace-event-categories "$NODE_TRACE_EVENT_CATEGORIES" \
    --trace-event-file-pattern "$out" \
    "$node_proj/tsc-killed-run.mjs" "$node_proj" >&2
  local exit_code=$?
  # 128 + SIGKILL's number
  [[ $exit_code -eq 137 ]]
}

capture_pprof_cpu() {
  local out=$1 side=$2
  setup_node "$side" || return 1
  notice "CPU profiling zod type-check using @datadog/pprof ($side)"
  node "$node_proj/datadog-pprof.mjs" "$node_proj" "$out" >&2
}

capture_pprof_cpu_lines() {
  local out=$1 side=$2
  setup_node "$side" || return 1
  notice "CPU profiling zod type-check using @datadog/pprof with line numbers ($side)"
  node "$node_proj/datadog-pprof.mjs" "$node_proj" "$out" --line-numbers >&2
}

capture_pprof_heap() {
  local out=$1 side=$2
  setup_node "$side" || return 1
  notice "Heap profiling zod type-check using @datadog/pprof ($side)"
  node "$node_proj/datadog-pprof-heap.mjs" "$node_proj" "$out" >&2
}

capture_deno_cpu() {
  local out=$1 side=$2
  setup_node "$side" || return 1
  notice "CPU profiling zod type-check using deno ($side)"
  # `manual` reads the node_modules setup_node installed. `auto` installs zod's
  # own devDependencies over it, replacing the pinned TypeScript with zod's.
  deno run -A --node-modules-dir=manual \
    "$node_proj/cpuprofile-run.mjs" "$node_proj" "$out" >&2
}

capture_bun_cpu() {
  local out=$1 side=$2
  local profdir prof
  setup_node "$side" || return 1
  profdir="$WORKDIR/bun-cpu-$side"
  mkdir -p "$profdir"
  notice "CPU profiling zod type-check using bun ($side)"
  bun --cpu-prof --cpu-prof-dir="$profdir" \
    "$node_proj/tsc-run.mjs" "$node_proj" >&2
  prof="$(find "$profdir" -name '*.cpuprofile' | head -1)"
  [[ -n "$prof" ]] || { echo "  bun produced no .cpuprofile" >&2; return 1; }
  mv "$prof" "$out"
}

capture_bun_v8_heap_snapshot() {
  local out=$1 side=$2
  local profdir prof
  # A snapshot holds the script's path and the arguments, so the capture runs from
  # a fixed directory outside the checkout.
  profdir=/tmp/profiler-md-bun-heap-snapshot
  fetch_twitter_json || return 1
  fresh_run_dir "$profdir" "$assets/bun-heap-snapshot.mjs" "$TWITTER_JSON" || return 1
  notice "V8 heap snapshotting parsed twitter.json using bun ($side)"
  # `bun --heap-prof` writes a V8 heap snapshot on exit. Its `--heap-prof-dir`
  # mishandles absolute paths, stripping the leading slash and resolving the
  # rest against the cwd, so run from inside profdir and let it default to the
  # cwd.
  ( cd "$profdir" && bun --heap-prof bun-heap-snapshot.mjs twitter.json \
    "${HEAP_SNAPSHOT_COPIES[$side]}" >&2 )
  prof="$(find "$profdir" -name '*.heapsnapshot' | head -1)"
  [[ -n "$prof" ]] || { echo "  bun produced no .heapsnapshot" >&2; return 1; }
  mv "$prof" "$out"
}

capture_bun_jsc_heap_snapshot() {
  local out=$1 side=$2
  fetch_twitter_json || return 1
  notice "JSC heap snapshotting parsed twitter.json using bun ($side)"
  # Bun's `generateHeapSnapshot("jsc")` returns the JSC Inspector heap snapshot
  # Safari exports.
  bun "$assets/bun-jsc-heap-snapshot.mjs" "$TWITTER_JSON" "$out" \
    "${HEAP_SNAPSHOT_COPIES[$side]}" >&2
}

capture_chrome_cpu() {
  local out=$1 side=$2
  setup_node "$side" || return 1
  fetch_twitter_json || return 1
  notice "CPU profiling d3 chart using headless Chrome ($side)"
  node "$node_proj/chrome-cpu.mjs" "$TWITTER_JSON" "$out" >&2
}

capture_chrome_heap() {
  local out=$1 side=$2
  setup_node "$side" || return 1
  fetch_twitter_json || return 1
  notice "Heap allocation profiling d3 chart using headless Chrome ($side)"
  node "$node_proj/chrome-heap.mjs" "$TWITTER_JSON" "$out" >&2
}

capture_chrome_heap_snapshot() {
  local out=$1 side=$2
  setup_node "$side" || return 1
  fetch_twitter_json || return 1
  notice "Heap snapshotting d3 chart using headless Chrome ($side)"
  node "$node_proj/chrome-heap-snapshot.mjs" "$TWITTER_JSON" "$out" >&2
}

capture_perf() {
  local out=$1 side=$2
  local dir="$WORKDIR/javascript-perf-$side"
  mkdir -p "$dir" || return 1
  cp "$assets/sharp-workload.mjs" "$dir/" || return 1

  notice "Profiling sharp with perf ($side)"

  # perf_event_open goes to the real kernel, so the container must be
  # `--privileged` (Docker's default seccomp profile blocks the syscall) and
  # the platform cannot be emulated. DOCKER_PLATFORM is the host's, so
  # docker_capture's default already runs natively.
  DOCKER_IMAGE="$PERF_NODE_IMAGE" docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends linux-perf

      # Kernel stacks need a paranoia level that permits them. Without it
      # the capture is user-space only rather than failing.
      sysctl -w kernel.perf_event_paranoid=-1 >/dev/null 2>&1 || true

      mkdir -p /src/resize
      cd /src/resize
      cp /out/sharp-workload.mjs ./
      npm install --no-save --no-audit --no-fund "sharp@$SHARP_VERSION"

      # cpu-clock rather than the default cycles: the VM the container runs in
      # exposes no PMU, so the hardware counter would fall back anyway.
      perf record -F 999 -e cpu-clock --call-graph fp -o /out/cpu.perf.data \
        -- node sharp-workload.mjs
    ' --privileged -e SHARP_VERSION="${SHARP_VERSION[$side]}" || return 1

  cp "$dir/cpu.perf.data" "$out"
}

ensure_docker

for side in base current; do
  try emit "$GENERATED_INPUTS/javascript.perf.cpu.$side.perf.data" \
    capture_perf "$side"
  try emit "$GENERATED_INPUTS/javascript.node.$side.cpuprofile" \
    capture_node_cpu "$side"
  try emit "$GENERATED_INPUTS/javascript.node.$side.heapprofile" \
    capture_node_heap "$side"
  try emit "$GENERATED_INPUTS/javascript.node.$side.heapsnapshot" \
    capture_node_heap_snapshot "$side"
  try emit "$GENERATED_INPUTS/javascript.node.all-allocations.$side.heapprofile" \
    capture_node_heap_all_allocations "$side"
  try emit "$GENERATED_INPUTS/javascript.node.$side.trace-event.json" \
    capture_node_trace_events "$side"
  try emit "$GENERATED_INPUTS/javascript.node.killed.$side.trace-event.json" \
    capture_node_trace_events_killed "$side"
  try emit "$GENERATED_INPUTS/javascript.node-pprof.cpu.$side.pprof" \
    capture_pprof_cpu "$side"
  try emit "$GENERATED_INPUTS/javascript.node-pprof.cpu-lines.$side.pprof" \
    capture_pprof_cpu_lines "$side"
  try emit "$GENERATED_INPUTS/javascript.node-pprof.heap.$side.pprof" \
    capture_pprof_heap "$side"
  try emit "$GENERATED_INPUTS/javascript.deno.$side.cpuprofile" \
    capture_deno_cpu "$side"
  try emit "$GENERATED_INPUTS/javascript.bun.$side.cpuprofile" \
    capture_bun_cpu "$side"
  try emit "$GENERATED_INPUTS/javascript.bun.$side.heapsnapshot" \
    capture_bun_v8_heap_snapshot "$side"
  try emit "$GENERATED_INPUTS/javascript.bun.$side.jsc-heap-snapshot.json" \
    capture_bun_jsc_heap_snapshot "$side"
  try emit "$GENERATED_INPUTS/javascript.chrome.$side.cpuprofile" \
    capture_chrome_cpu "$side"
  try emit "$GENERATED_INPUTS/javascript.chrome.$side.heapprofile" \
    capture_chrome_heap "$side"
  try emit "$GENERATED_INPUTS/javascript.chrome.$side.heapsnapshot" \
    capture_chrome_heap_snapshot "$side"
done

verify_pairs

exit "$status"
