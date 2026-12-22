#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

ZSTD_REPO="https://github.com/facebook/zstd"
# Base and current profile consecutive zstd releases, so a diff compares two
# versions of the same code. zstd 1.5.7 raised the default worker count from one
# to a quarter of the logical cores, so every capture passes -T1 to keep the
# worker count from reading as a change in the code.
declare -A ZSTD_TAG=([base]="v1.5.6" [current]="v1.5.7")
# The two releases allocate almost the same bytes for one input, leaving the
# heap diff with nothing to report, so the current side's heap captures compress
# more of the text.
declare -A HEAP_INPUT_BYTES=([base]=4194304 [current]=8388608)
# systing is not published to crates.io, so cargo installs it from its repository.
SYSTING_TAG="v1.13.14"
# Debian 13 packages clang 19, and DOCKER_IMAGE's Debian 12 packages clang 14.
CLANG_DOCKER_IMAGE="debian:trixie-slim"
SILESIA_DICKENS_URL="https://raw.githubusercontent.com/MiloszKrajewski/SilesiaCorpus/3f3fa2cdbbb3795c903b74e774acb309e1360337/dickens.zip"

# run function for copy_from_run: $1=dir  $2=side
run_gperftools() {
  local dir=$1 side=$2

  stage_container_pprof "$dir" || return 1

  notice "Profiling zstd with gperftools ($side)"

  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        google-perftools libgoogle-perftools-dev llvm \
        build-essential git ca-certificates curl unzip

      git clone --depth 1 --branch "'"${ZSTD_TAG[$side]}"'" "'"$ZSTD_REPO"'" /src/zstd

      # libprofiler and libtcmalloc load through LD_PRELOAD at run time, because
      # the default --as-needed drops them from the link.
      make -C /src/zstd -j"$(nproc)" zstd
      ZSTD=/src/zstd/zstd
      [ -x "$ZSTD" ] || ZSTD=/src/zstd/programs/zstd

      # The `dickens` text of the Silesia corpus, truncated to a few MB so the
      # capture stays small.
      mkdir -p /work
      INPUT=/work/input.bin
      curl -fsSL --retry 5 -o /work/dickens.zip "'"$SILESIA_DICKENS_URL"'"
      # Extract then truncate as two steps. Piping `unzip -p` into `head -c`
      # makes head close the pipe early, killing unzip with SIGPIPE, which trips
      # `set -o pipefail`.
      unzip -p /work/dickens.zip dickens >/work/dickens.full
      head -c 4194304 /work/dickens.full >"$INPUT"
      head -c "'"${HEAP_INPUT_BYTES[$side]}"'" /work/dickens.full >/work/heap-input.bin
      rm -f /work/dickens.full

      # `-print -quit` stops at the first match: no `| head` pipe whose early
      # close would SIGPIPE `find` and trip `set -o pipefail`, and faster too.
      LIBPROFILER=$(find / -name "libprofiler.so*" -print -quit 2>/dev/null)
      LIBTCMALLOC=$(find / -name "libtcmalloc.so" -print -quit 2>/dev/null)

      # 1 kHz sampling, against the 100 Hz default, gives a denser profile.
      CPUPROFILE=/out/cpu.raw CPUPROFILE_FREQUENCY=1000 LD_PRELOAD="$LIBPROFILER" \
        "$ZSTD" -19 -T1 -f -q "$INPUT" -o /dev/null

      # tcmalloc dumps numbered heap.NNNN.heap files.
      # libc lacks frame pointers, so the default frame pointer walk continues
      # past the program'"'"'s entry into invalid frames. The libgcc unwinder reads
      # unwind tables instead, so it walks through libc.
      TCMALLOC_STACKTRACE_METHOD=libgcc HEAPPROFILE=/out/heap LD_PRELOAD="$LIBTCMALLOC" \
        HEAP_PROFILE_ALLOCATION_INTERVAL=1048576 \
        "$ZSTD" -19 -T1 -f -q /work/heap-input.bin -o /dev/null
      cp "$(ls -1 /out/heap.*.heap | sort | tail -n1)" /out/heap.raw

      cp "$ZSTD" /out/binary
    '"$SYMBOLIZE_GPERFTOOLS_PROFILES"
}

# systing records through eBPF against the running kernel. The container must
# be `--privileged`, and the kernel must expose BTF (`/sys/kernel/btf/vmlinux`,
# as Docker Desktop's and modern distributions' kernels do). BPF programs run on
# the real kernel, so the platform cannot be emulated, and the capture uses the
# host's native architecture instead of the pinned DOCKER_PLATFORM. The
# container shares the host's pid namespace because systing filters samples by
# the traced command's pid as the kernel numbers it, and a container's own
# namespace renumbers it, leaving the recording without call stacks.
#
# run function for copy_from_run: $1=dir
run_systing() {
  local dir=$1

  # Building systing takes most of the capture's time, so the binary is cached
  # per tag and image. It links against the image's libraries.
  local cache="$PROFILER_MD_INPUT_GENERATION_CACHE/systing-$SYSTING_TAG-${DOCKER_IMAGE//:/-}"
  mkdir -p "$cache"

  notice "Profiling zstd with systing (base + current; builds systing from source unless cached)"

  docker run --rm --privileged --pid=host \
    -v "$dir:/out" \
    -v "$cache:/systing" \
    -e SYSTING_TAG="$SYSTING_TAG" \
    -e ZSTD_TAG_base="${ZSTD_TAG[base]}" -e ZSTD_TAG_current="${ZSTD_TAG[current]}" \
    "$DOCKER_IMAGE" \
    bash -euo pipefail -c '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        build-essential git ca-certificates curl unzip \
        clang libelf-dev pkg-config bpftool

      if [ ! -x /systing/bin/systing ]; then
        # systing builds its BPF skeletons with rustfmt, which the minimal
        # profile excludes.
        curl -sSf --retry 5 https://sh.rustup.rs | sh -s -- -y --profile minimal -c rustfmt -q
        . "$HOME/.cargo/env"
        # The generated Perfetto protobuf crate and DuckDB compiling side by
        # side exhaust the memory Docker allocates to its VM.
        cargo install -j 2 --locked -q --root /systing \
          --git https://github.com/josefbacik/systing.git --tag "$SYSTING_TAG" systing
      fi
      export PATH="/systing/bin:$PATH"

      # Frame pointers so systing'"'"'s unwinder can walk the stack, and debug
      # info so frames carry source locations. Each side builds in /src/zstd,
      # so both binaries record the same source paths.
      mkdir -p /work
      for side in base current; do
        tag=ZSTD_TAG_$side
        rm -rf /src/zstd
        git clone --depth 1 --branch "${!tag}" "'"$ZSTD_REPO"'" /src/zstd
        make -C /src/zstd -j"$(nproc)" zstd CFLAGS="-O2 -g -fno-omit-frame-pointer"
        ZSTD=/src/zstd/zstd
        [ -x "$ZSTD" ] || ZSTD=/src/zstd/programs/zstd
        cp "$ZSTD" "/work/zstd-$side"
      done

      # systing symbolizes against the live process when the recording window
      # closes, and a command that has exited leaves every frame
      # `unknown ([exited])`. At -19 the input must outlast the window. systing
      # then stops the traced command, hence `|| true`.
      INPUT=/work/input.bin
      curl -fsSL --retry 5 -o /work/dickens.zip "'"$SILESIA_DICKENS_URL"'"
      unzip -p /work/dickens.zip dickens >/work/dickens.full
      for _ in 1 2 3 4; do cat /work/dickens.full >>"$INPUT"; done
      rm -f /work/dickens.full

      mount -t tracefs tracefs /sys/kernel/tracing 2>/dev/null || true

      # Both sides run from one path, so their frames name the same binary.
      #
      # With the input in the page cache, a read rarely enters uninterruptible
      # sleep, so a side can record none and hold one profile fewer than the
      # other. Dropping the cache makes each side read the input from disk.
      for side in base current; do
        cp "/work/zstd-$side" /work/zstd
        sync
        echo 3 >/proc/sys/vm/drop_caches
        systing --duration 12 \
          --output "/out/cpu.$side.systing" \
          --output-dir "/work/traces-$side" \
          -- /work/zstd -19 -T1 -f -q "$INPUT" -o /dev/null || true
        [ -s "/out/cpu.$side.systing" ]
      done
    '
}

# capture_fn for emit: $1=out  $2=side
#   Runs in its own container, so regenerating it skips the gperftools
#   captures.
capture_callgrind() {
  local out=$1 side=$2
  local dir="$WORKDIR/c-callgrind-$side"
  mkdir -p "$dir"

  notice "Profiling zstd with callgrind ($side)"

  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        valgrind build-essential git ca-certificates curl unzip

      git clone --depth 1 --branch "'"${ZSTD_TAG[$side]}"'" "'"$ZSTD_REPO"'" /src/zstd

      # Build with debug info so callgrind resolves function names and source
      # files/lines rather than raw addresses.
      make -C /src/zstd -j"$(nproc)" zstd MOREFLAGS="-g"
      ZSTD=/src/zstd/zstd
      [ -x "$ZSTD" ] || ZSTD=/src/zstd/programs/zstd

      # Extracted in two steps as in run_gperftools, then truncated further and
      # compressed at the default level, because callgrind instruments every
      # instruction, ~50x slower than native.
      mkdir -p /work
      INPUT=/work/input.bin
      curl -fsSL --retry 5 -o /work/dickens.zip "'"$SILESIA_DICKENS_URL"'"
      unzip -p /work/dickens.zip dickens >/work/dickens.full
      head -c 1048576 /work/dickens.full >"$INPUT"
      rm -f /work/dickens.full

      valgrind --tool=callgrind --callgrind-out-file=/out/callgrind.out \
        "$ZSTD" -3 -T1 -f -q "$INPUT" -o /dev/null
    ' || return 1

  cp "$dir/callgrind.out" "$out"
}

# run function for copy_from_run: $1=dir  $2=side
#   Runs every DHAT and Massif configuration over one build.
run_valgrind_memory() {
  local dir=$1 side=$2

  notice "Profiling zstd with DHAT, Massif, and Memcheck ($side)"

  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        valgrind build-essential git ca-certificates curl unzip

      git clone --depth 1 --branch "'"${ZSTD_TAG[$side]}"'" "'"$ZSTD_REPO"'" /src/zstd
      make -C /src/zstd -j"$(nproc)" zstd MOREFLAGS="-g"
      ZSTD=/src/zstd/zstd
      [ -x "$ZSTD" ] || ZSTD=/src/zstd/programs/zstd

      # Extracted in two steps as in run_gperftools, then split, because zstd
      # allocates its buffers per file, not per byte.
      mkdir -p /work
      curl -fsSL --retry 5 -o /work/dickens.zip "'"$SILESIA_DICKENS_URL"'"
      unzip -p /work/dickens.zip dickens >/work/dickens.full
      head -c "'"$((${HEAP_INPUT_BYTES[$side]} / 4))"'" /work/dickens.full >/work/input.bin
      rm -f /work/dickens.full
      split -b 65536 -d /work/input.bin /work/chapter-

      # Valgrind records a source file by its basename unless
      # --fullpath-after is set. An empty prefix keeps the whole path.
      profile() {
        valgrind --fullpath-after= "$@" \
          "$ZSTD" -3 -T1 -f -q /work/chapter-* --output-dir-flat /work/out
      }
      mkdir -p /work/out
      profile --tool=dhat --num-callers=50 --dhat-out-file=/out/heap.dhat.json
      profile --tool=dhat --num-callers=50 --mode=copy \
        --dhat-out-file=/out/copy.dhat.json
      # Valgrind writes the Callgrind format unless the file name contains
      # `.ms`.
      profile --tool=memcheck --num-callers=50 --xtree-memory=full \
        --xtree-memory-file=/out/xtree.callgrind

      # zstd sizes its window by the file, so the peak depends on the size of
      # one file instead of on the number of files.
      profile_peak() {
        valgrind --fullpath-after= --tool=massif "$@" \
          "$ZSTD" -3 -T1 -f -q /work/input.bin -o /work/out/input.zst
      }
      profile_peak --massif-out-file=/out/heap.massif
      profile_peak --stacks=yes --time-unit=ms \
        --massif-out-file=/out/stacks.massif
      profile_peak --pages-as-heap=yes \
        --massif-out-file=/out/pages.massif
    '
}

# capture_fn for emit: $1=out  $2=side
#   Runs in its own container, so regenerating it skips the other captures.
capture_perf() {
  local out=$1 side=$2
  local dir="$WORKDIR/c-perf-$side"
  mkdir -p "$dir"

  notice "Profiling zstd with perf ($side)"

  # perf_event_open goes to the real kernel, so the container must be
  # `--privileged` (Docker's default seccomp profile blocks the syscall) and
  # the platform cannot be emulated. DOCKER_PLATFORM is the host's, so
  # docker_capture's default already runs natively.
  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        linux-perf build-essential git ca-certificates curl unzip

      # Kernel stacks need a paranoia level that permits them. Without it
      # the capture is user-space only rather than failing.
      sysctl -w kernel.perf_event_paranoid=-1 >/dev/null 2>&1 || true

      git clone --depth 1 --branch "'"${ZSTD_TAG[$side]}"'" "'"$ZSTD_REPO"'" /src/zstd

      # Frame pointers so perf can walk the stack without the debug info its
      # dwarf unwinder would copy whole stacks to reach.
      make -C /src/zstd -j"$(nproc)" zstd CFLAGS="-O2 -g -fno-omit-frame-pointer"
      ZSTD=/src/zstd/zstd
      [ -x "$ZSTD" ] || ZSTD=/src/zstd/programs/zstd

      # Extracted in two steps as in run_gperftools.
      mkdir -p /work
      INPUT=/work/input.bin
      curl -fsSL --retry 5 -o /work/dickens.zip "'"$SILESIA_DICKENS_URL"'"
      unzip -p /work/dickens.zip dickens >/work/dickens.full
      head -c 4194304 /work/dickens.full >"$INPUT"
      rm -f /work/dickens.full

      # cpu-clock rather than the default cycles: the VM the container runs in
      # exposes no PMU, so the hardware counter would fall back anyway.
      perf record -F 999 -e cpu-clock --call-graph fp -o /out/cpu.perf.data \
        -- "$ZSTD" -19 -T1 -f -q "$INPUT" -o /dev/null
    ' --privileged || return 1

  cp "$dir/cpu.perf.data" "$out"
}

# capture_fn for emit: $1=out  $2=side
#   Debian 12's perf has no gecko.py, so this records in Debian 13.
capture_perf_gecko() {
  local out=$1 side=$2
  local dir="$WORKDIR/c-perf-gecko-$side"
  mkdir -p "$dir" || return 1

  notice "Profiling zstd with perf and converting to a Gecko profile ($side)"

  # --privileged and the paranoia level are for what capture_perf describes.
  DOCKER_IMAGE="$CLANG_DOCKER_IMAGE" docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        linux-perf build-essential git ca-certificates curl unzip

      sysctl -w kernel.perf_event_paranoid=-1 >/dev/null 2>&1 || true

      git clone --depth 1 --branch "'"${ZSTD_TAG[$side]}"'" "'"$ZSTD_REPO"'" /src/zstd
      make -C /src/zstd -j"$(nproc)" zstd CFLAGS="-O2 -g -fno-omit-frame-pointer"
      ZSTD=/src/zstd/zstd
      [ -x "$ZSTD" ] || ZSTD=/src/zstd/programs/zstd

      # Extracted in two steps as in run_gperftools.
      mkdir -p /work
      curl -fsSL --retry 5 -o /work/dickens.zip "'"$SILESIA_DICKENS_URL"'"
      unzip -p /work/dickens.zip dickens >/work/dickens.full
      head -c 4194304 /work/dickens.full >/work/input.bin

      cd /work
      perf record -F 999 -e cpu-clock --call-graph fp -o perf.data \
        -- "$ZSTD" -19 -T1 -f -q input.bin -o /dev/null
      # The script reads perf.data from the working directory.
      perf script report gecko --save-only=/out/cpu.gecko-profile.json
    ' --privileged || return 1

  cp "$dir/cpu.gecko-profile.json" "$out"
}

# simpleperf is Android's perf, built as a static executable that runs on any
# aarch64 Linux kernel, so the Android prebuilt runs unchanged in the Debian
# container. Because gitiles serves a file's bytes base64-encoded, the asset is
# the encoded text.
SIMPLEPERF_TAG="android-16.0.0_r2"
SIMPLEPERF_B64="$REPO/scripts/inputs/assets/c/simpleperf-android-arm64-$SIMPLEPERF_TAG.b64"
SIMPLEPERF_URL="https://android.googlesource.com/platform/system/extras/+/refs/tags/$SIMPLEPERF_TAG/simpleperf/scripts/bin/android/arm64/simpleperf?format=TEXT"
SIMPLEPERF_B64_SHA256="283755306cc16085252a3ab9006a93b7977acfdca10cc0423145228386e4f862"

fetch_simpleperf() {
  fetch_asset "simpleperf $SIMPLEPERF_TAG (Android arm64 prebuilt)" \
    "$SIMPLEPERF_URL" "$SIMPLEPERF_B64_SHA256" "$SIMPLEPERF_B64"
}

# run function for copy_from_run: $1=dir  $2=side
#   simpleperf writes perf.data with the feature sections the parser detects
#   its origin by.
run_simpleperf() {
  local dir=$1 side=$2
  fetch_simpleperf || return 1
  base64 -d "$SIMPLEPERF_B64" >"$dir/simpleperf" || return 1
  chmod +x "$dir/simpleperf" || return 1

  notice "Profiling zstd with simpleperf ($side)"

  # perf_event_open reaches the host kernel, as for the `perf` capture, so the
  # container is `--privileged` and runs natively.
  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        build-essential git ca-certificates curl unzip procps

      sysctl -w kernel.perf_event_paranoid=-1 >/dev/null 2>&1 || true

      git clone --depth 1 --branch "'"${ZSTD_TAG[$side]}"'" "'"$ZSTD_REPO"'" /src/zstd

      # Frame pointers so simpleperf can walk the stack without its dwarf
      # unwinder, whose stack copies the parser ignores.
      make -C /src/zstd -j"$(nproc)" zstd CFLAGS="-O2 -g -fno-omit-frame-pointer"
      ZSTD=/src/zstd/zstd
      [ -x "$ZSTD" ] || ZSTD=/src/zstd/programs/zstd

      # Extracted in two steps as in run_gperftools.
      mkdir -p /work
      INPUT=/work/input.bin
      curl -fsSL --retry 5 -o /work/dickens.zip "'"$SILESIA_DICKENS_URL"'"
      unzip -p /work/dickens.zip dickens >/work/dickens.full
      head -c 4194304 /work/dickens.full >"$INPUT"
      rm -f /work/dickens.full

      # cpu-clock rather than the default cpu-cycles: the VM the container runs
      # in exposes no PMU.
      /out/simpleperf record -f 999 -e cpu-clock --call-graph fp \
        -o /out/cpu.perf.data -- "$ZSTD" -19 -T1 -f -q "$INPUT" -o /dev/null
      rm /out/simpleperf
    ' --privileged
}

# simpleperf's Gecko profile script, and the files it loads. Android builds the
# library for x86-64 hosts alone.
declare -A SIMPLEPERF_SCRIPT_B64_SHA256=(
  [gecko_profile_generator.py]="16f52f5cb8869a3a61bf52a6dd617fb22cd4e49296396244aeda2077359ec037"
  [simpleperf_report_lib.py]="7a7a057b9da28aadf3a84d87a4018a8529c956bf142fbc4c25cb95e01acd9337"
  [simpleperf_utils.py]="7282c11a9a123be5ee0341620019e3e46fa12327f766085b02120ab24f95463e"
  [etm_types.py]="8202c9404fadc78d4bebdb8fa6f2ad5bd42f61163d8a6c5bc95e524c2f2e08f1"
  [bin/linux/x86_64/libsimpleperf_report.so]="5b3e81bfdd8bab53f4e7872f01b2f67b9fa9518bd6a276e46a7fc0ae8f3dbcd0"
)

# capture_fn for emit: $1=out  $2=side
capture_simpleperf_gecko() {
  local out=$1 side=$2
  local dir="$WORKDIR/c-simpleperf-gecko-$side"
  local file
  for file in "${!SIMPLEPERF_SCRIPT_B64_SHA256[@]}"; do
    fetch_asset "simpleperf's $file" \
      "https://android.googlesource.com/platform/system/extras/+/refs/tags/$SIMPLEPERF_TAG/simpleperf/scripts/$file?format=TEXT" \
      "${SIMPLEPERF_SCRIPT_B64_SHA256[$file]}" "$WORKDIR/simpleperf-scripts/$file.b64" || return 1
    mkdir -p "$dir/scripts/$(dirname "$file")" || return 1
    base64 -d "$WORKDIR/simpleperf-scripts/$file.b64" >"$dir/scripts/$file" || return 1
  done
  copy_from_run "$dir/cpu.perf.data" cpu.perf.data run_simpleperf "$side" || return 1

  notice "Converting the simpleperf recording to a Gecko profile ($side)"
  DOCKER_IMAGE="python:3.13-slim" DOCKER_PLATFORM="linux/amd64" docker_capture "$dir" '
      # simpleperf records the version of Android as an empty string outside
      # Android, and its own reader rejects a property with no value, so this
      # removes those properties from the section of them (feature 129).
      python - /out/cpu.perf.data <<"EOF"
import struct, sys

with open(sys.argv[1], "r+b") as file:
    data = bytearray(file.read())
    data_offset, data_size = struct.unpack_from("<QQ", data, 40)
    features = int.from_bytes(data[72:104], "little")
    index = (features & ((1 << 129) - 1)).bit_count()
    descriptor = data_offset + data_size + 16 * index
    offset, size = struct.unpack_from("<QQ", data, descriptor)
    strings = data[offset : offset + size].split(b"\0")[:-1]
    properties = b"".join(
        key + b"\0" + value + b"\0"
        for key, value in zip(strings[::2], strings[1::2])
        if value
    )
    data[offset : offset + len(properties)] = properties
    struct.pack_into("<Q", data, descriptor + 8, len(properties))
    file.seek(0)
    file.write(data)
EOF
      python /out/scripts/gecko_profile_generator.py -i /out/cpu.perf.data \
        >/out/cpu.gecko-profile.json
    ' --network none || return 1

  cp "$dir/cpu.gecko-profile.json" "$out"
}

# capture_fn for emit: $1=out  $2=side
#   Writes what `samply record --save-only` writes, which leaves every address
#   unsymbolized.
capture_samply() {
  local out=$1 side=$2
  local dir="$WORKDIR/c-samply-$side"
  mkdir -p "$dir" || return 1
  stage_container_samply "$dir" || return 1

  notice "Profiling zstd with samply ($side)"

  # perf_event_open reaches the host kernel, as for the `perf` capture, so the
  # container is `--privileged` and runs natively.
  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        build-essential git ca-certificates curl unzip procps

      sysctl -w kernel.perf_event_paranoid=-1 >/dev/null 2>&1 || true

      git clone --depth 1 --branch "$ZSTD_TAG" "$ZSTD_REPO" /src/zstd
      make -C /src/zstd -j"$(nproc)" zstd CFLAGS="-O2 -g -fno-omit-frame-pointer"
      ZSTD=/src/zstd/zstd
      [ -x "$ZSTD" ] || ZSTD=/src/zstd/programs/zstd

      # Extracted in two steps as in run_gperftools.
      mkdir -p /work
      INPUT=/work/input.bin
      curl -fsSL --retry 5 -o /work/dickens.zip "$SILESIA_DICKENS_URL"
      unzip -p /work/dickens.zip dickens >/work/dickens.full
      head -c 4194304 /work/dickens.full >"$INPUT"
      rm -f /work/dickens.full

      /out/samply record --save-only --rate 1000 -o /out/profile.json \
        -- "$ZSTD" -19 -T1 -f -q "$INPUT" -o /dev/null
    ' --privileged \
    -e ZSTD_REPO="$ZSTD_REPO" \
    -e ZSTD_TAG="${ZSTD_TAG[$side]}" \
    -e SILESIA_DICKENS_URL="$SILESIA_DICKENS_URL" || return 1

  cp "$dir/profile.json" "$out" || return 1
}

# capture_fn for emit: $1=out  $2=side
capture_clang_time_trace() {
  local out=$1 side=$2
  local dir="$WORKDIR/c-clang-$side"
  mkdir -p "$dir" || return 1

  notice "Tracing the clang compilation of zstd's zstd_compress.c ($side)"

  DOCKER_IMAGE="$CLANG_DOCKER_IMAGE" docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        clang libc6-dev git ca-certificates

      git clone --depth 1 --branch "'"${ZSTD_TAG[$side]}"'" "'"$ZSTD_REPO"'" /src/zstd

      # -O3 as in the zstd Makefile. clang writes the trace beside the object
      # file, as zstd_compress.json.
      clang -O3 -ftime-trace \
        -c /src/zstd/lib/compress/zstd_compress.c -o /out/zstd_compress.o
    ' || return 1

  cp "$dir/zstd_compress.json" "$out" || return 1
}

# capture_fn for emit: $1=out  $2=side
capture_sample() {
  local out=$1 side=$2
  local dir="$WORKDIR/c-sample"
  rm -rf "$dir" && mkdir -p "$dir" || return 1

  notice "Profiling zstd with sample ($side)"

  git clone -q --depth 1 --branch "${ZSTD_TAG[$side]}" "$ZSTD_REPO" "$dir/zstd" || return 1

  # The prefix map records the source paths of the container captures instead of
  # this machine's.
  with_apple_toolchain make -C "$dir/zstd" -j8 zstd-release \
    MOREFLAGS="-g -ffile-prefix-map=$(realpath "$dir")=/src" || return 1
  with_apple_toolchain dsymutil "$dir/zstd/programs/zstd" || return 1

  # The whole `dickens` text, which zstd takes longer than the sampling to
  # compress.
  curl -fsSL --retry 5 -o "$dir/dickens.zip" "$SILESIA_DICKENS_URL" || return 1
  unzip -p "$dir/dickens.zip" dickens >"$dir/dickens" || return 1

  sample_capture "$out" 3 \
    "$dir/zstd/programs/zstd" -19 -T1 -f -q "$dir/dickens" -o /dev/null
}

ensure_docker

for side in base current; do
  try emit "$GENERATED_INPUTS/c.gperftools.cpu.$side.pprof"  copy_from_run cpu.pprof run_gperftools "$side"
  try emit "$GENERATED_INPUTS/c.gperftools.heap.$side.pprof" copy_from_run heap.pprof run_gperftools "$side"
  try emit "$GENERATED_INPUTS/c.systing.cpu.$side.systing"   copy_from_run "cpu.$side.systing" run_systing
  try emit "$GENERATED_INPUTS/c.valgrind.$side.callgrind"    capture_callgrind "$side"
  try emit "$GENERATED_INPUTS/c.valgrind.$side.dhat.json"    copy_from_run heap.dhat.json run_valgrind_memory "$side"
  try emit "$GENERATED_INPUTS/c.valgrind.copy.$side.dhat.json" copy_from_run copy.dhat.json run_valgrind_memory "$side"
  try emit "$GENERATED_INPUTS/c.valgrind.xtree.$side.callgrind" copy_from_run xtree.callgrind run_valgrind_memory "$side"
  try emit "$GENERATED_INPUTS/c.valgrind.$side.massif"       copy_from_run heap.massif run_valgrind_memory "$side"
  try emit "$GENERATED_INPUTS/c.valgrind.stacks.$side.massif" copy_from_run stacks.massif run_valgrind_memory "$side"
  try emit "$GENERATED_INPUTS/c.valgrind.pages.$side.massif" copy_from_run pages.massif run_valgrind_memory "$side"
  try emit "$GENERATED_INPUTS/c.perf.cpu.$side.perf.data"    capture_perf "$side"
  try emit "$GENERATED_INPUTS/c.perf.cpu.$side.gecko-profile.json" capture_perf_gecko "$side"
  try emit "$GENERATED_INPUTS/c.simpleperf.cpu.$side.perf.data" \
    copy_from_run cpu.perf.data run_simpleperf "$side"
  try emit "$GENERATED_INPUTS/c.simpleperf.cpu.$side.gecko-profile.json" capture_simpleperf_gecko "$side"
  try emit "$GENERATED_INPUTS/c.samply.$side.firefox-profile.json" capture_samply "$side"
  try emit "$GENERATED_INPUTS/c.clang.$side.trace-event.json" capture_clang_time_trace "$side"
  try emit "$GENERATED_INPUTS/c.sample.$side.sample.txt"     capture_sample "$side"
done

verify_pairs

exit "$status"
