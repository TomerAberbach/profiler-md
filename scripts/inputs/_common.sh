#!/usr/bin/env bash

set -euo pipefail

rel() { echo "${1#"$REPO"/}"; }

# Writes to the controlling terminal, so a notice stays visible when
# generate-inputs redirects a workload script's output to a log file.
notice() {
  if { : >/dev/tty; } 2>/dev/null; then
    printf '  >> %s\n' "$*" >/dev/tty
  else
    printf '  >> %s\n' "$*" >&2
  fi
}

_docker_probe() {
  command -v docker >/dev/null 2>&1 || return 1
  if command -v timeout >/dev/null 2>&1; then
    timeout 15 docker info >/dev/null 2>&1
  else
    docker info >/dev/null 2>&1
  fi
}

# Blocks until the Docker daemon is reachable, prompting the user to start it.
ensure_docker() {
  _docker_probe && return 0

  if ! { : </dev/tty; } 2>/dev/null; then
    notice "Docker daemon not reachable and no terminal to prompt. Start Docker and re-run."
    exit 1
  fi

  while true; do
    notice "Docker daemon not reachable. Start Docker, then press Enter to retry."
    read -r _ </dev/tty || { notice "No input received. Start Docker and re-run."; exit 1; }
    if _docker_probe; then
      notice "Docker is up. Continuing."
      return 0
    fi
    notice "Still can't reach the Docker daemon. Give it a moment to finish starting, then retry."
  done
}

# fetch_asset <label> <url> <sha256> <dest>
#   Downloads a checksum-verified file unless <dest> already exists, retrying a
#   transient failure (a timeout, or an HTTP 408, 429, or 5xx response).
fetch_asset() {
  local label=$1 url=$2 sha256=$3 dest=$4 tmp
  [[ -f "$dest" ]] && return 0
  notice "Fetching $label"
  mkdir -p "$(dirname "$dest")" || return 1
  # Renaming into place only after the checksum passes keeps an interrupted
  # download from leaving a partial file the existence check would trust.
  tmp="$(mktemp "$dest.XXXXXX")" || return 1
  curl -fsSL --retry 5 "$url" -o "$tmp" \
    || { rm -f "$tmp"; echo "  FAILED to fetch: $url" >&2; return 1; }
  echo "$sha256  $tmp" | shasum -a 256 -c - >/dev/null \
    || { rm -f "$tmp"; echo "  CHECKSUM mismatch: $url" >&2; return 1; }
  mv "$tmp" "$dest" || return 1
}

# simdjson's twitter.json sample, a real Twitter API search response. The
# committed copy is reformatted, so its bytes differ from the fetched file's,
# though both parse to the same document.
TWITTER_JSON="$REPO/scripts/inputs/assets/shared/twitter.json"
TWITTER_JSON_URL="https://raw.githubusercontent.com/simdjson/simdjson/v3.10.1/jsonexamples/twitter.json"
TWITTER_JSON_SHA256="30721e496a8d73cfc50658923c34eb2c0fbe15ee6835005e43ee624d8dedf200"

fetch_twitter_json() {
  fetch_asset "simdjson twitter.json" \
    "$TWITTER_JSON_URL" "$TWITTER_JSON_SHA256" "$TWITTER_JSON"
}

DOCKER_IMAGE="debian:bookworm-slim"
DOCKER_PLATFORM="linux/arm64"

PPROF_MODULE_VERSION="v0.0.0-20261008003335-7bae8d8c4c9e"

# stage_container_pprof <dir>
#   Copies a pprof built for DOCKER_PLATFORM to <dir>/pprof.
stage_container_pprof() {
  local dir=$1 arch=${DOCKER_PLATFORM#linux/}
  local bin="$WORKDIR/pprof-linux-$arch"
  if [[ ! -x "$bin" ]]; then
    GOOS=linux GOARCH="$arch" CGO_ENABLED=0 GOPATH="$WORKDIR/gopath" \
      GOFLAGS=-modcacherw go install "github.com/google/pprof@$PPROF_MODULE_VERSION" \
      || return 1
    cp "$WORKDIR/gopath/bin/linux_$arch/pprof" "$bin" || return 1
  fi
  cp "$bin" "$dir/pprof"
}

# The end of a container script that profiles /out/binary with gperftools:
# converts /out/{cpu,heap}.raw to pprof.
#
# pprof symbolizes against the files the profiles map, and the runtime libraries
# among them exist only in the container. pprof cannot symbolize the kernel's
# pseudo-mappings, such as [vdso], so the grep drops its warnings about them.
# pprof prefers llvm-symbolizer, which reports an unknown file as empty.
# addr2line reports `??:?`, which pprof keeps as a file name
# (https://github.com/google/pprof/issues/1044).
SYMBOLIZE_GPERFTOOLS_PROFILES='
      for name in cpu heap; do
        /out/pprof -proto /out/binary "/out/$name.raw" >"/out/$name.pprof" \
          2> >(grep -v "Local symbolization failed for \[" >&2 || true)
      done
'

# docker_capture <out_dir> <container_script> [extra `docker run` args...]
#   Runs <container_script> under `bash -euo pipefail` in DOCKER_IMAGE with
#   <out_dir> bind-mounted at /out.
docker_capture() {
  local outdir=$1 script=$2
  shift 2
  docker run --rm --platform "$DOCKER_PLATFORM" \
    -v "$outdir:/out" \
    "$@" \
    "$DOCKER_IMAGE" \
    bash -euo pipefail -c "$script"
}

SAMPLY_VERSION="0.13.1"
SAMPLY_URL="https://github.com/mstange/samply/releases/download/samply-v$SAMPLY_VERSION/samply-aarch64-unknown-linux-gnu.tar.xz"
SAMPLY_SHA256="aa465162b62830168775b7ff4804bc35049436dcbc29bb3d1ea9f580380ea06a"

# stage_container_samply <dir>
#   Copies a samply built for DOCKER_PLATFORM to <dir>/samply.
stage_container_samply() {
  local dir=$1
  local archive="$WORKDIR/samply.tar.xz"
  fetch_asset "samply $SAMPLY_VERSION" "$SAMPLY_URL" "$SAMPLY_SHA256" "$archive" \
    || return 1
  tar -xJf "$archive" -C "$dir" --strip-components 1 \
    samply-aarch64-unknown-linux-gnu/samply
}

FIREFOX_PROFILER_REV="f57639ea6c2ac15d43ac8b69f166d4bbeecbf61c"

# stage_profiler_edit <dir>
#   Copies the Firefox Profiler's profiler-edit.js to <dir>. It runs the web
#   app's own code to load a profile in any format the app opens, symbolicate
#   it, and save it as the app's download button does. It is unpublished, so
#   this builds it from source.
stage_profiler_edit() {
  local dir=$1
  local build="$WORKDIR/firefox-profiler"
  if [[ ! -f "$build/profiler-edit.js" ]]; then
    notice "Building the Firefox Profiler's profiler-edit"
    mkdir -p "$build" || return 1
    DOCKER_IMAGE="node:24-bookworm" docker_capture "$build" '
        mkdir /src
        curl -fsSL --retry 5 \
          "https://github.com/firefox-devtools/profiler/archive/$FIREFOX_PROFILER_REV.tar.gz" \
          | tar -xz -C /src --strip-components 1
        cd /src
        HUSKY=0 yarn install --silent --frozen-lockfile --network-timeout 600000
        yarn --silent build-node-tools
        cp node-tools-dist/profiler-edit.js /out/
      ' -e FIREFOX_PROFILER_REV="$FIREFOX_PROFILER_REV" || return 1
  fi
  cp "$build/profiler-edit.js" "$dir/"
}

# with_apple_toolchain <command> [args...]
#   Runs <command> with Apple's compilers and tools, whose binaries `sample`
#   symbolizes, instead of the dev shell's.
with_apple_toolchain() {
  env -i HOME="$HOME" PATH=/usr/bin:/bin:/usr/sbin:/sbin LANG=en_US.UTF-8 "$@"
}

# sample_capture <out> <seconds> <command> [args...]
#   Starts <command> and writes <seconds> of its call stacks to <out> with
#   macOS's `sample`, from half a second after the start. <command> must run for
#   longer, because it is then killed.
sample_capture() {
  local out=$1 seconds=$2 pid
  shift 2
  # Not through a function, whose background job is a shell that waits for
  # the command.
  env -i "$@" >/dev/null &
  pid=$!
  sleep 0.5
  # -mayDie reads the symbols first. -fullPaths writes a source file's path
  # instead of its name.
  with_apple_toolchain sample "$pid" "$seconds" -mayDie -fullPaths -file "$out"
  local sampled=$?
  kill "$pid" \
    || { echo "  EXITED before sampling ended: $1" >&2; return 1; }
  wait "$pid" || true
  return "$sampled"
}

# Debian publishes the image's SHA-512 `3622c990…`. fetch_asset takes a
# SHA-256, so the one here is of the same bytes.
X86_64_VM_IMAGE_RELEASE="20260806-2562"
X86_64_VM_IMAGE="$REPO/scripts/inputs/assets/shared/debian-12-genericcloud-amd64-$X86_64_VM_IMAGE_RELEASE.qcow2"
X86_64_VM_IMAGE_URL="https://cloud.debian.org/images/cloud/bookworm/$X86_64_VM_IMAGE_RELEASE/debian-12-genericcloud-amd64-$X86_64_VM_IMAGE_RELEASE.qcow2"
X86_64_VM_IMAGE_SHA256="c80ccbf6989915e8b6b1aee15d5b019090b562cc4bc7d2bf96b06e2e1b6badb4"

# An ephemeral host with a throwaway key, so its host key is neither checked
# nor recorded.
_vm_ssh_options=(-q -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null)
_vm_pid=""
_vm_port=""
_vm_key=""

_vm_stop() {
  [[ -n "$_vm_pid" ]] || return 0
  kill "$_vm_pid" 2>/dev/null || true
  wait "$_vm_pid" 2>/dev/null || true
  _vm_pid=""
}

_vm_ssh() {
  ssh "${_vm_ssh_options[@]}" -i "$_vm_key" -p "$_vm_port" "prof@127.0.0.1" "$@"
}

_vm_start() {
  local dir="$WORKDIR/x86_64-vm" seed
  fetch_asset "Debian 12 x86_64 cloud image" \
    "$X86_64_VM_IMAGE_URL" "$X86_64_VM_IMAGE_SHA256" "$X86_64_VM_IMAGE" || return 1
  mkdir -p "$dir/seed" || return 1

  _vm_key="$dir/id_ed25519"
  ssh-keygen -q -t ed25519 -N "" -f "$_vm_key" || return 1
  printf 'instance-id: profiler-md\nlocal-hostname: profiler-md\n' >"$dir/seed/meta-data" || return 1
  printf '#cloud-config\nusers:\n  - name: prof\n    sudo: ALL=(ALL) NOPASSWD:ALL\n    shell: /bin/bash\n    ssh_authorized_keys:\n      - %s\n' \
    "$(cat "$_vm_key.pub")" >"$dir/seed/user-data" || return 1
  # The seed is a virtio disk labeled `cidata`, since the cloud kernel lacks a
  # driver for the emulated SATA CD-ROM.
  seed="$dir/seed.iso"
  mkisofs -quiet -output "$seed" -volid cidata -joliet -rock \
    "$dir/seed/user-data" "$dir/seed/meta-data" || return 1
  # The overlay disk keeps the cached image unchanged.
  qemu-img create -q -f qcow2 -b "$X86_64_VM_IMAGE" -F qcow2 "$dir/disk.qcow2" 8G || return 1

  _vm_port="$(python3 -c 'import socket; s = socket.socket(); s.bind(("127.0.0.1", 0)); print(s.getsockname()[1])')" || return 1
  notice "Booting the x86_64 VM (emulated, so slow)"
  # macOS lacks KVM, so TCG.
  qemu-system-x86_64 -machine q35 -accel tcg,thread=multi -cpu max -smp 4 -m 2048 \
    -drive "file=$dir/disk.qcow2,if=virtio" \
    -drive "file=$seed,if=virtio,format=raw,readonly=on" \
    -netdev "user,id=net,hostfwd=tcp:127.0.0.1:$_vm_port-:22" -device virtio-net-pci,netdev=net \
    -display none -monitor none -serial "file:$dir/console.log" >"$dir/qemu.log" 2>&1 &
  _vm_pid=$!

  local attempt
  for attempt in $(seq 1 60); do
    if _vm_ssh -o ConnectTimeout=3 true 2>/dev/null; then
      return 0
    fi
    if ! kill -0 "$_vm_pid" 2>/dev/null; then
      echo "  QEMU exited before SSH came up; see $(rel "$dir/qemu.log")" >&2
      _vm_pid=""
      return 1
    fi
    sleep 5
  done
  echo "  TIMED OUT waiting for SSH to the VM; see $(rel "$dir/console.log")" >&2
  _vm_stop
  return 1
}

# x86_64_vm_capture <out_dir> <guest_script> [VAR=value...]
#   Runs <guest_script> as root under `bash -euo pipefail` in an x86_64 Debian
#   VM. Copies <out_dir> to /out in the guest before the script and back after
#   it, and exports each VAR=value to the script.
#   A profiler that drops privileges runs the program it profiles as the SSH
#   user, so give that program world-readable inputs.
#   Full-system emulation is slow: budget minutes per capture, and sample at a
#   lower rate to keep the sample count comparable.
#
#   Boots one VM per generate-inputs run and reuses it across calls.
x86_64_vm_capture() {
  local outdir=$1 script=$2
  shift 2
  if [[ -z "$_vm_pid" ]]; then
    _vm_start || return 1
  fi

  local exports="" assignment
  for assignment in "$@"; do
    exports+="export $(printf '%q' "$assignment")"$'\n'
  done

  # The script is sent as a file, since a script read from stdin shares the
  # stream with every command it runs.
  printf '%s%s' "$exports" "$script" >"$WORKDIR/x86_64-vm/capture.sh" || return 1
  _vm_ssh "sudo rm -rf /out && sudo mkdir -p /out && sudo chown prof /out" || return 1
  scp "${_vm_ssh_options[@]}" -i "$_vm_key" -P "$_vm_port" -r \
    "$WORKDIR/x86_64-vm/capture.sh" "$outdir/." "prof@127.0.0.1:/out/" || return 1
  _vm_ssh "sudo bash -euo pipefail /out/capture.sh && sudo rm /out/capture.sh" || return 1
  scp "${_vm_ssh_options[@]}" -i "$_vm_key" -P "$_vm_port" -r "prof@127.0.0.1:/out/." "$outdir/" || return 1
}

# Returns 1 to skip an output that already exists.
should_generate() {
  local out=$1
  if [[ -f "$out" ]]; then
    echo "Skipping $(rel "$out")"
    return 1
  fi
  echo "Generating $(rel "$out")"
  return 0
}

cli() { node "$REPO/src/cli/index.ts" "$@"; }

# GitHub rejects files of 100 MB or more, so an oversized capture must fail at
# generation time, while the workload can still be shrunk.
MAX_INPUT_BYTES=$((100 * 1024 * 1024))

# Verifies a generated input converts to Markdown and contains nothing about
# the generating machine.
verify_generated_input() {
  local out=$1 bytes
  [[ -f "$out" ]] || { echo "  MISSING after capture: $(basename "$out")" >&2; return 1; }
  bytes="$(wc -c <"$out")" || return 1
  ((bytes < MAX_INPUT_BYTES)) \
    || { echo "  TOO LARGE ($((bytes)) bytes; GitHub's limit is 100 MB — shrink the workload): $(basename "$out")" >&2; return 1; }
  local markdown
  markdown="$(cli "$out")" || { echo "  FAILED to convert: $(basename "$out")" >&2; return 1; }
  [[ "$markdown" == '# '* ]] \
    || { echo "  RECORDED nothing (make the workload exercise this configuration): $(basename "$out")" >&2; return 1; }
  node "$REPO/scripts/check-input-privacy.ts" "$out" >/dev/null \
    || { echo "  CONTAINS sensitive data about this machine (see above; disable it in the profiler, or redact it): $(basename "$out")" >&2; return 1; }
  echo "Verified $(basename "$out")"
}

# Verifies an example pair diffs, skipping one with a missing side.
verify_pair() {
  local base=$1 current=$2
  [[ -f "$base" && -f "$current" ]] || return 0
  cli "$base" "$current" >/dev/null \
    || { echo "  FAILED to diff: $(rel "$base") <> $(rel "$current")" >&2; return 1; }
  echo "Verified diff $(rel "$base") <> $(rel "$current")"
}

# The base path of every input `emit` handled, captured or already present, so
# `verify_pairs` diffs every example pair without callers re-listing paths.
_emitted_bases=()

# emit <out> <capture_fn> [args...]
#   Unless should_generate skips <out>, runs `capture_fn <capture> args...`,
#   which must write to <capture>, then verifies the capture and moves it to
#   <out>. <capture> has the name of <out> but is in WORKDIR, because
#   should_generate skips a file a failed run leaves at <out>, and because a
#   profiler can record the path it writes to, which must not name the checkout.
emit() {
  local out=$1 fn=$2 capture
  shift 2
  if should_generate "$out"; then
    capture="$WORKDIR/captures/$(basename "$out")"
    mkdir -p "$WORKDIR/captures" || return 1
    "$fn" "$capture" "$@" || return 1
    verify_generated_input "$capture" || return 1
    mv "$capture" "$out" || return 1
  fi
  case "$out" in *.base.*) _emitted_bases+=("$out") ;; esac
}

# The directory of each run `copy_from_run` made, by the run's command.
declare -A _run_dirs=()

# capture_fn for emit, for a run that writes several inputs:
# $1=out  $2=file the run writes  $3=run function  [args...]
#   Copies <file> from the directory the run function writes to, which it
#   receives before its args. Runs each function once per args, even one that
#   fails, because a run can take minutes.
copy_from_run() {
  local out=$1 file=$2 run=$3 command="${*:3}"
  shift 3
  if [[ -z "${_run_dirs[$command]:-}" ]]; then
    local dir="$WORKDIR/run-${#_run_dirs[@]}"
    mkdir -p "$dir" || return 1
    _run_dirs[$command]=$dir
    "$run" "$dir" "$@" || { rm -rf "$dir"; return 1; }
  fi
  [[ -d "${_run_dirs[$command]}" ]] || return 1
  cp "${_run_dirs[$command]}/$file" "$out"
}

# Empties $1, a directory that outlives the run, and copies the remaining
# arguments into it.
fresh_run_dir() {
  local dir=$1
  shift
  rm -rf "$dir" || return 1
  mkdir -p "$dir" || return 1
  cp "$@" "$dir/"
}

# dump_dotnet_heap <out> <app_dll>
#   Dumps the heap of a .NET program once it prints a line starting with
#   `ready`, and then ends the program.
dump_dotnet_heap() {
  local out=$1 app_dll=$2 log="$WORKDIR/dotnet-heap.log" pid result=0
  dotnet "$app_dll" >"$log" &
  pid=$!
  until grep -q ^ready "$log"; do
    kill -0 "$pid" || return 1
    sleep 0.1
  done
  dotnet-gcdump collect --process-id "$pid" --output "$out" || result=1
  kill "$pid"
  wait "$pid" || true
  return "$result"
}

# Wrap each capture in `try`, so a failing capture sets `status`, which the
# script exits with, instead of aborting the script under set -e. A function
# `try` calls runs in a `||` context, where set -e is off, so guard each of its
# steps with `|| return 1`.
status=0
try() { "$@" || status=1; }

verify_pairs() {
  local base
  for base in ${_emitted_bases[@]+"${_emitted_bases[@]}"}; do
    try verify_pair "$base" "${base/.base./.current.}"
  done
}

# A scratch directory for clones and builds.
WORKDIR="$(mktemp -d "${TMPDIR:-/tmp}/profiler-md-input-generation.XXXXXX")"
cleanup_workdir() { _vm_stop; rm -rf "$WORKDIR"; }
trap cleanup_workdir EXIT

# Without this trap, captures wrapped in `try` or in `for side` loops swallow
# Ctrl+C and SIGTERM and continue to the next capture. `exit` still runs
# cleanup_workdir.
trap 'exit 130' INT TERM
