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
NODE_IMAGE=node:22-bookworm-slim
FULL_NODE_IMAGE=node:22.18.0
# A nightly build, because Mozilla publishes the symbol files of nightlies beside
# them and no release's. Both sides profile with one build, so only the profiled
# page differs.
FIREFOX_BUILD="https://archive.mozilla.org/pub/firefox/nightly/2026/12/2026-12-14-09-57-40-mozilla-central/firefox-164.0a1.en-US.linux-aarch64"
FIREFOX_SHA256="7ec011de24335b80cbea69e7cf245dea66c9ead1754ffe61178450231e17d9b6"
FIREFOX_SYMBOLS_SHA256="71c0c812390b15d4732b0aa3d1772f27b9c86708b4fbe56a7b9faf9312fae52b"
FIREFOX_NODE_IMAGE=node:24-bookworm
# Base and current build TodoMVC's React app with consecutive webpack releases.
declare -A WEBPACK_VERSION=([base]=5.112.2 [current]=5.113.0)
# The app's webpack configuration requires the plugin, which webpack stopped
# depending on.
TERSER_WEBPACK_PLUGIN_VERSION=5.6.1
TODOMVC_REV=ff43b02e59dfa604386bb382034b2cd07c2bcd8a
TODOMVC_SHA256=22fd7c5251b636773561cc0ab606896f48c8dbcad80e79b427989bfc0e134718
# The date npm resolves the packages that no version pins as of.
WEBPACK_PACKAGES_BEFORE=2026-12-16
# Base and current run the last build the archive has of consecutive V8
# milestones. V8 14.9 moved most trace events to macros that only a build with
# Perfetto records.
D8_BUILDS=https://storage.googleapis.com/chromium-v8/official/canary
declare -A D8_VERSION=([base]=14.7.173 [current]=14.8.180)
declare -A D8_SHA256=(
  [base]=1558e173ca9041e26fb3d199b8e1e2b95b3ac4e62cd6504bc6ab77760d23cc1d
  [current]=5ce6f5571cab02bda594acc687d19408926d18a7a8fc33126a6de70270b966b7
)
# The nightly builds in TYPESCRIPT_VERSION export nothing to a script, only to a
# CommonJS module, which d8 cannot load.
D8_TYPESCRIPT_VERSION=5.5.4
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

# V8 12.4 records the wrong addresses for libraries on macOS, so the V8 logs come
# from Linux.
#
# $1=out $2=side $3=passes, then the flags
capture_node_log() {
  local out=$1 side=$2 passes=$3
  local dir="$WORKDIR/node-log"
  shift 3
  setup_node "$side" || return 1
  mkdir -p "$dir" || return 1
  # V8 writes the log while the program runs, so writing it to the mounted
  # directory would fill a profile with waits for the host's file system.
  # `--log-deopt` also prints each deoptimization to stdout.
  DOCKER_IMAGE="$NODE_IMAGE" docker_capture "$dir" \
    "node $* --logfile=/tmp/v8.log --no-logfile-per-isolate \
      /zod/tsc-run.mjs /zod $passes >/dev/null && cp /tmp/v8.log /out/v8.log" \
    -v "$node_proj:/zod:ro" || return 1
  mv "$dir/v8.log" "$out"
}

capture_node_log_events() {
  local out=$1 side=$2
  notice "Logging deoptimization, inline cache, map, and function events of zod type-check using node ($side)"
  # Map details and source positions are most of a log's size.
  capture_node_log "$out" "$side" 1 --log-deopt --log-ic \
    --log-maps --no-log-maps-details --log-function-events \
    --no-log-source-position
}

capture_node_log_ticks() {
  local out=$1 side=$2
  notice "Logging ticks and timer events of zod type-check using node ($side)"
  # Sources are most of a log's size, and state nothing about a tick.
  capture_node_log "$out" "$side" 3 --prof --prof-sampling-interval=4000 \
    --log-timer-events --log-internal-timer-events \
    --no-log-source-code --no-log-source-position
}

capture_node_trace_output() {
  local out=$1 side=$2
  local dir="$WORKDIR/node-trace-output"
  shift 2
  setup_node "$side" || return 1
  mkdir -p "$dir" || return 1
  notice "Printing $* of zod type-check using node ($side)"
  DOCKER_IMAGE="$NODE_IMAGE" docker_capture "$dir" \
    "node $* /zod/tsc-run.mjs /zod 1 >/tmp/trace.txt && cp /tmp/trace.txt /out" \
    -v "$node_proj:/zod:ro" || return 1
  mv "$dir/trace.txt" "$out"
}

capture_d8_trace_events() {
  local out=$1 side=$2
  local dir="$WORKDIR/javascript-d8-$side"
  mkdir -p "$dir" || return 1
  fetch_asset "d8 ${D8_VERSION[$side]}" \
    "$D8_BUILDS/v8-linux-arm64-rel-${D8_VERSION[$side]}.zip" \
    "${D8_SHA256[$side]}" "$dir/d8.zip" || return 1
  cp "$assets/d8-tsc.js" "$assets/d8-trace-config.json" "$dir/" || return 1

  notice "Tracing TypeScript transpiling zod using d8 ($side)"
  DOCKER_IMAGE="$FULL_NODE_IMAGE" docker_capture "$dir" '
      apt-get update -qq
      apt-get install -y -qq --no-install-recommends unzip >/dev/null
      mkdir -p /opt/d8 /src /typescript /work
      unzip -q /out/d8.zip -d /opt/d8
      git clone --depth 1 --branch "$ZOD_TAG" "$ZOD_REPO" /src/zod
      npm install --prefix /typescript --silent --no-audit --no-fund \
        "typescript@$D8_TYPESCRIPT_VERSION"
      find /src/zod/src -name "*.ts" | sort >/work/paths.txt
      /opt/d8/d8 --enable-tracing --trace-config=/out/d8-trace-config.json \
        --trace-path=/out/v8_trace.json /out/d8-tsc.js -- \
        /typescript/node_modules/typescript/lib/typescript.js /work/paths.txt
    ' -e ZOD_TAG="$ZOD_TAG" -e ZOD_REPO="$ZOD_REPO" \
    -e D8_TYPESCRIPT_VERSION="$D8_TYPESCRIPT_VERSION" || return 1

  cp "$dir/v8_trace.json" "$out"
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
  DOCKER_IMAGE="$NODE_IMAGE" docker_capture "$dir" '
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

# webpack records absolute paths, so it runs in a container, where the app is at
# /src/todomvc on every machine.
capture_webpack() {
  local out=$1 side=$2
  local dir="$WORKDIR/javascript-webpack-$side"
  mkdir -p "$dir" || return 1
  fetch_asset "TodoMVC" \
    "https://github.com/tastejs/todomvc/archive/$TODOMVC_REV.tar.gz" \
    "$TODOMVC_SHA256" "$WORKDIR/todomvc.tar.gz" || return 1
  cp "$WORKDIR/todomvc.tar.gz" "$assets/webpack-profile.config.mjs" "$dir/" \
    || return 1

  notice "Tracing TodoMVC's React build using webpack ($side)"
  DOCKER_IMAGE="$FULL_NODE_IMAGE" docker_capture "$dir" '
      mkdir -p /src/todomvc
      tar -xzf /out/todomvc.tar.gz -C /src/todomvc --strip-components 1
      cd /src/todomvc/examples/react
      # The repository contains a build, which webpack would compare its own to.
      rm -r dist
      npm install --no-save --no-audit --no-fund --ignore-scripts \
        --before "$WEBPACK_PACKAGES_BEFORE" "webpack@$WEBPACK_VERSION" \
        "terser-webpack-plugin@$TERSER_WEBPACK_PLUGIN_VERSION"
      cp /out/webpack-profile.config.mjs ./
      node node_modules/webpack/bin/webpack.js --config webpack-profile.config.mjs
    ' -e WEBPACK_VERSION="${WEBPACK_VERSION[$side]}" \
    -e TERSER_WEBPACK_PLUGIN_VERSION="$TERSER_WEBPACK_PLUGIN_VERSION" \
    -e WEBPACK_PACKAGES_BEFORE="$WEBPACK_PACKAGES_BEFORE" || return 1

  cp "$dir/events.json" "$out"
}

ensure_docker

# stage_firefox <dir>
#   Copies Firefox, the script that installs it in a container, and the module
#   that launches it.
stage_firefox() {
  fetch_asset "Firefox nightly" "$FIREFOX_BUILD.tar.xz" "$FIREFOX_SHA256" \
    "$WORKDIR/firefox.tar.xz" || return 1
  cp "$WORKDIR/firefox.tar.xz" "$assets/install-firefox.sh" \
    "$assets/firefox-page.mjs" "$1/"
}

# Firefox writes a raw Gecko profile of addresses. The Firefox Profiler web app
# turns it into a processed profile and symbolicates it with a server, so this
# runs the app's code against a local server.
#
# run function for copy_from_run: $1=dir  $2=side
run_firefox() {
  local dir=$1 side=$2
  fetch_twitter_json || return 1
  stage_container_samply "$dir" || return 1
  stage_profiler_edit "$dir" || return 1
  stage_firefox "$dir" || return 1
  fetch_asset "Firefox nightly symbols" "$FIREFOX_BUILD.crashreporter-symbols.zip" \
    "$FIREFOX_SYMBOLS_SHA256" "$WORKDIR/firefox-symbols.zip" || return 1
  cp "$TWITTER_JSON" "$WORKDIR/firefox-symbols.zip" \
    "$assets/firefox.mjs" "$assets/firefox-heap-snapshot.mjs" \
    "$assets/chrome-workload.mjs" "$dir/" || return 1

  notice "Profiling d3 charting twitter.json using Firefox ($side)"
  DOCKER_IMAGE="$FIREFOX_NODE_IMAGE" docker_capture "$dir" '
      bash /out/install-firefox.sh
      apt-get install -y -qq --no-install-recommends unzip >/dev/null
      mkdir -p /symbols /work
      unzip -q /out/firefox-symbols.zip -d /symbols
      cd /work
      npm install --silent --no-audit --no-fund "d3@$D3_VERSION"
      cp /out/*.mjs ./

      capture() {
        local name=$1 features=$2 passes=$3 server token
        node firefox.mjs /out/twitter.json /opt/firefox/firefox "$features" \
          "$passes" /tmp/raw.json
        node /out/profiler-edit.js -i /tmp/raw.json -o /tmp/processed.json

        # The URL samply prints for the web app contains its symbol server,
        # whose path is a random token.
        /out/samply load --no-open --port 3111 --breakpad-symbol-dir /symbols \
          /tmp/processed.json >/tmp/samply.log 2>&1 &
        server=$!
        for _ in $(seq 1 60); do
          grep -q symbolServer= /tmp/samply.log && break
          sleep 1
        done
        token=$(sed -nE "s|.*symbolServer=http%3A%2F%2F127.0.0.1%3A3111%2F([a-z0-9]+).*|\1|p" /tmp/samply.log)
        [ -n "$token" ]
        # Firefox runs each site in a process of its own named Isolated Web
        # Content. The other processes are of the browser itself.
        node /out/profiler-edit.js -i /tmp/processed.json -o "/out/$name.json" \
          --symbolicate-with-server "http://127.0.0.1:3111/$token" \
          --only-keep-processes-with-name-prefix "Isolated Web Content"
        kill "$server"
        wait "$server" || true
      }
      capture cpu js,stackwalk 100
      cp /tmp/raw.json /out/raw.json
      capture allocations js,stackwalk,jsallocations,nativeallocations 5
      node firefox-heap-snapshot.mjs /out/twitter.json /opt/firefox/firefox \
        /out/heap.fxsnapshot
    ' --shm-size 2g \
    -e D3_VERSION="${D3_VERSION[$side]}" || return 1
}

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
  try emit "$GENERATED_INPUTS/javascript.node.events.$side.v8.log" \
    capture_node_log_events "$side"
  try emit "$GENERATED_INPUTS/javascript.node.prof.$side.v8.log" \
    capture_node_log_ticks "$side"
  try emit "$GENERATED_INPUTS/javascript.node.$side.v8-trace.txt" \
    capture_node_trace_output "$side" --trace-gc --trace-opt --trace-deopt \
    --trace-osr --trace-file-names
  # Only a compilation's file name (`node:internal/url`) identifies Node.
  try emit "$GENERATED_INPUTS/javascript.node.gc.$side.v8-trace.txt" \
    capture_node_trace_output "$side" --trace-gc-nvp --trace-opt \
    --trace-file-names
  try emit "$GENERATED_INPUTS/javascript.webpack.$side.trace-event.json" \
    capture_webpack "$side"
  try emit "$GENERATED_INPUTS/javascript.d8.$side.trace-event.json" \
    capture_d8_trace_events "$side"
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
  try emit "$GENERATED_INPUTS/javascript.firefox.$side.firefox-profile.json" \
    copy_from_run cpu.json run_firefox "$side"
  try emit "$GENERATED_INPUTS/javascript.firefox.allocations.$side.firefox-profile.json" \
    copy_from_run allocations.json run_firefox "$side"
  try emit "$GENERATED_INPUTS/javascript.firefox.$side.gecko-profile.json" \
    copy_from_run raw.json run_firefox "$side"
  try emit "$GENERATED_INPUTS/javascript.firefox.$side.fxsnapshot" \
    copy_from_run heap.fxsnapshot run_firefox "$side"
done

verify_pairs

exit "$status"
