#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

FMT_REPO="https://github.com/fmtlib/fmt"
# Base and current profile consecutive fmt releases, so a diff compares two
# versions of the same code.
declare -A FMT_TAG=([base]="11.2.0" [current]="12.0.0")

# Debian 13 packages clang 19, and DOCKER_IMAGE's Debian 12 packages clang 14.
CLANG_DOCKER_IMAGE="debian:trixie-slim"

profile="$REPO/scripts/inputs/assets/cpp/profile.cpp"

# run function for copy_from_run: $1=dir  $2=side
run_gperftools() {
  local dir=$1 side=$2
  # Stage the harness where the container can see it.
  cp "$profile" "$dir/profile.cpp" || return 1

  stage_container_pprof "$dir" || return 1

  notice "Profiling fmt with gperftools ($side)"

  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        google-perftools libgoogle-perftools-dev llvm \
        build-essential git ca-certificates

      git clone --depth 1 --branch "'"${FMT_TAG[$side]}"'" "'"$FMT_REPO"'" /src/fmt

      # -g records the line and inline info pprof needs to symbolize fmt frames.
      g++ -O2 -g -std=c++17 -DFMT_HEADER_ONLY -I /src/fmt/include \
        /out/profile.cpp -o /out/binary

      # `-print -quit` stops at the first match: no `| head` pipe whose early
      # close would SIGPIPE `find` and trip `set -o pipefail`, and faster too.
      LIBPROFILER=$(find / -name "libprofiler.so*" -print -quit 2>/dev/null)
      LIBTCMALLOC=$(find / -name "libtcmalloc.so" -print -quit 2>/dev/null)

      # 1 kHz sampling, against the 100 Hz default, gives a denser profile. The
      # harness is a single process, so no children inherit the preload.
      CPUPROFILE=/out/cpu.raw CPUPROFILE_FREQUENCY=1000 LD_PRELOAD="$LIBPROFILER" \
        /out/binary

      # tcmalloc dumps numbered heap.NNNN.heap files.
      # libc lacks frame pointers, so the default frame pointer walk continues
      # past the program'"'"'s entry into invalid frames. The libgcc unwinder reads
      # unwind tables instead, so it walks through libc.
      TCMALLOC_STACKTRACE_METHOD=libgcc HEAPPROFILE=/out/heap LD_PRELOAD="$LIBTCMALLOC" \
        HEAP_PROFILE_ALLOCATION_INTERVAL=1048576 \
        /out/binary
      cp "$(ls -1 /out/heap.*.heap | sort | tail -n1)" /out/heap.raw
    '"$SYMBOLIZE_GPERFTOOLS_PROFILES"
}

# run function for copy_from_run: $1=dir  $2=side
run_valgrind_memory() {
  local dir=$1 side=$2

  notice "Profiling fmt with DHAT and Massif ($side)"

  cp "$profile" "$dir/profile.cpp" || return 1

  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        valgrind build-essential git ca-certificates

      git clone --depth 1 --branch "'"${FMT_TAG[$side]}"'" "'"$FMT_REPO"'" /src/fmt

      g++ -O2 -g -std=c++17 -DFMT_HEADER_ONLY -I /src/fmt/include \
        /out/profile.cpp -o /tmp/binary

      # Valgrind records a source file by its basename unless
      # --fullpath-after is set. An empty prefix keeps the whole path.
      valgrind --fullpath-after= --tool=dhat --num-callers=50 \
        --dhat-out-file=/out/heap.dhat.json /tmp/binary
      valgrind --fullpath-after= --tool=massif \
        --massif-out-file=/out/heap.massif /tmp/binary
    '
}

# capture_fn for emit: $1=out  $2=side
#   Runs in its own container, so regenerating it skips the gperftools
#   captures.
capture_perf() {
  local out=$1 side=$2
  local dir="$WORKDIR/cpp-perf-$side"
  mkdir -p "$dir"
  cp "$profile" "$dir/profile.cpp"

  notice "Profiling fmt with perf ($side)"

  # perf_event_open goes to the real kernel, so the container must be
  # `--privileged` (Docker's default seccomp profile blocks the syscall) and
  # the platform cannot be emulated. DOCKER_PLATFORM is the host's, so
  # docker_capture's default already runs natively.
  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        linux-perf build-essential git ca-certificates

      # Kernel stacks need a paranoia level that permits them. Without it
      # the capture is user-space only rather than failing.
      sysctl -w kernel.perf_event_paranoid=-1 >/dev/null 2>&1 || true

      git clone --depth 1 --branch "'"${FMT_TAG[$side]}"'" "'"$FMT_REPO"'" /src/fmt

      # Frame pointers so perf can walk the stack without the debug info its
      # dwarf unwinder would copy whole stacks to reach.
      g++ -O2 -g -fno-omit-frame-pointer -std=c++17 -DFMT_HEADER_ONLY \
        -I /src/fmt/include /out/profile.cpp -o /tmp/binary

      # cpu-clock rather than the default cycles: the VM the container runs in
      # exposes no PMU, so the hardware counter would fall back anyway.
      perf record -F 999 -e cpu-clock --call-graph fp -o /out/cpu.perf.data \
        -- /tmp/binary
    ' --privileged || return 1

  cp "$dir/cpu.perf.data" "$out"
}

# capture_fn for emit: $1=out  $2=side
capture_clang_time_trace() {
  local out=$1 side=$2
  local dir="$WORKDIR/cpp-clang-$side"
  mkdir -p "$dir"

  notice "Tracing the clang compilation of fmt's format-test.cc ($side)"

  DOCKER_IMAGE="$CLANG_DOCKER_IMAGE" docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        clang libstdc++-14-dev git ca-certificates

      git clone --depth 1 --branch "'"${FMT_TAG[$side]}"'" "'"$FMT_REPO"'" /src/fmt

      # fmt bundles the googletest its tests include. clang writes the trace
      # beside the object file, as format-test.json.
      clang++ -std=c++17 -O2 -ftime-trace \
        -I /src/fmt/include -I /src/fmt/test -I /src/fmt/test/gtest \
        -c /src/fmt/test/format-test.cc -o /out/format-test.o
    ' || return 1

  cp "$dir/format-test.json" "$out"
}

# capture_fn for emit: $1=out  $2=side
capture_sample() {
  local out=$1 side=$2
  local dir="$WORKDIR/cpp-sample"
  rm -rf "$dir" && mkdir -p "$dir" || return 1

  notice "Profiling fmt with sample ($side)"

  git clone -q --depth 1 --branch "${FMT_TAG[$side]}" "$FMT_REPO" "$dir/fmt" || return 1

  # The harness finishes before the sampling does, so it repeats its loop more.
  sed "s/1'500'000/15'000'000/" "$profile" >"$dir/profile.cpp" || return 1

  # The prefix map records the source paths of the container captures instead of
  # this machine's.
  with_apple_toolchain clang++ -O2 -g -std=c++17 -DFMT_HEADER_ONLY \
    -ffile-prefix-map="$dir=/src" -I "$dir/fmt/include" \
    "$dir/profile.cpp" -o "$dir/binary" || return 1

  sample_capture "$out" 3 "$dir/binary"
}

ensure_docker

for side in base current; do
  try emit "$GENERATED_INPUTS/cpp.gperftools.cpu.$side.pprof"  copy_from_run cpu.pprof run_gperftools "$side"
  try emit "$GENERATED_INPUTS/cpp.gperftools.heap.$side.pprof" copy_from_run heap.pprof run_gperftools "$side"
  try emit "$GENERATED_INPUTS/cpp.perf.cpu.$side.perf.data"    capture_perf "$side"
  try emit "$GENERATED_INPUTS/cpp.valgrind.$side.dhat.json"    copy_from_run heap.dhat.json run_valgrind_memory "$side"
  try emit "$GENERATED_INPUTS/cpp.valgrind.$side.massif"       copy_from_run heap.massif run_valgrind_memory "$side"
  try emit "$GENERATED_INPUTS/cpp.clang.$side.trace-event.json" capture_clang_time_trace "$side"
  try emit "$GENERATED_INPUTS/cpp.sample.$side.sample.txt"     capture_sample "$side"
done

verify_pairs

exit "$status"
