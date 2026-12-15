#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

export CARGO_TARGET_DIR="$WORKDIR/cargo-target"
# The inputs record registry crates' paths under CARGO_HOME, so it is fixed
# like the crate's directory below.
export CARGO_HOME="/tmp/profiler-md-rust-cargo-home"

profile_dir="$REPO/scripts/inputs/assets/rust/profile"
bin="$CARGO_TARGET_DIR/release/json_bench"
dhat_dir="$REPO/scripts/inputs/assets/rust/dhat"
dhat_bin="$CARGO_TARGET_DIR/release/json_dhat"

# Base and current profile consecutive serde_json releases, so a diff compares
# two versions of the same code. The committed lockfile pins base's, and each
# side builds a copy of the crate in one directory, so both record the same
# paths. The directory is fixed rather than under WORKDIR, which mktemp names
# anew per run, so a side regenerated alone records the same paths as the
# other.
declare -A SERDE_JSON_VERSION=([base]="1.0.140" [current]="1.0.141")
project="/tmp/profiler-md-rust-profile"
# The two releases allocate the same bytes for one document, leaving the dhat-rs
# diffs with nothing to report, so the current side parses the document again.
declare -A DHAT_RESPONSES=([base]=1 [current]=2)

# build_crate <asset_dir> <side>
#   Builds a copy of the crate in $project with the side's serde_json, unless it
#   is the last crate built.
built=
build_crate() {
  local crate_dir=$1 side=$2
  [[ "$built" == "$crate_dir $side" ]] && return 0
  local version=${SERDE_JSON_VERSION[$side]}
  notice "Building rust $(basename "$crate_dir") crate (serde_json $version)"
  rm -rf "$project"
  cp -R "$crate_dir" "$project" || return 1
  sed -i.orig "s/^serde_json = \".*\"/serde_json = \"=$version\"/" \
    "$project/Cargo.toml" || return 1
  rm -f "$project/Cargo.toml.orig"
  cargo update --manifest-path "$project/Cargo.toml" \
    --package serde_json --precise "$version" || return 1
  cargo build --release --locked --manifest-path "$project/Cargo.toml" || return 1
  built="$crate_dir $side"
}

# capture_fn for emit: $1=out  $2=side
run_rust_profile() {
  local out=$1 side=$2
  build_crate "$profile_dir" "$side" || return 1
  fetch_twitter_json
  notice "Profiling serde_json using pprof-rs ($side)"
  "$bin" "$out" "$TWITTER_JSON"
}

# capture_fn for emit: $1=out  $2=side  $3=dhat mode
run_dhat() {
  local out=$1 side=$2 mode=$3
  build_crate "$dhat_dir" "$side" || return 1
  fetch_twitter_json || return 1
  notice "Profiling serde_json using dhat-rs ($mode, $side)"
  # dhat-rs records the command line, so the capture runs the program on paths
  # relative to a directory that has no name from this machine.
  local dir=/tmp/profiler-md-rust-dhat
  rm -rf "$dir" && mkdir -p "$dir" || return 1
  cp "$TWITTER_JSON" "$dir/twitter.json" || return 1
  cp "$dhat_bin" "$dir/json_dhat" || return 1
  (cd "$dir" && ./json_dhat "$mode" dhat.json twitter.json \
    "${DHAT_RESPONSES[$side]}") || return 1
  cp "$dir/dhat.json" "$out"
}

# Base and current profile consecutive ripgrep releases, so a diff compares two
# versions of the same code.
declare -A RIPGREP_VERSION=([base]="15.0.0" [current]="15.1.0")
RUST_DOCKER_IMAGE="rust:1.90-bookworm"
NODE_VERSION="24.11.1"
SILESIA_DICKENS_URL="https://raw.githubusercontent.com/MiloszKrajewski/SilesiaCorpus/3f3fa2cdbbb3795c903b74e774acb309e1360337/dickens.zip"

# capture_fn for emit: $1=out  $2=side
#   Writes what the Firefox Profiler saves after `samply load` opens a recording
#   in it and serves it the symbols.
capture_samply() {
  local out=$1 side=$2
  local dir="$WORKDIR/rust-samply-$side"
  mkdir -p "$dir" || return 1
  stage_container_samply "$dir" || return 1
  stage_profiler_edit "$dir" || return 1

  notice "Profiling ripgrep with samply ($side)"

  # perf_event_open goes to the real kernel, so the container must be
  # `--privileged` (Docker's default seccomp profile blocks the syscall) and
  # the platform cannot be emulated.
  DOCKER_IMAGE="$RUST_DOCKER_IMAGE" docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends unzip procps
      curl -fsSL --retry 5 \
        "https://nodejs.org/dist/v$NODE_VERSION/node-v$NODE_VERSION-linux-arm64.tar.gz" \
        | tar -xz -C /usr/local --strip-components 1

      # samply needs a paranoia level that permits recording.
      sysctl -w kernel.perf_event_paranoid=-1 >/dev/null

      git -c advice.detachedHead=false clone --quiet --depth 1 \
        --branch "$RIPGREP_VERSION" https://github.com/BurntSushi/ripgrep /src/ripgrep
      cd /src/ripgrep
      # Debug info resolves inlined functions and lines, and frame pointers let
      # samply walk the stack.
      CARGO_PROFILE_RELEASE_DEBUG=true RUSTFLAGS="-C force-frame-pointers=yes" \
        cargo build --quiet --release --locked

      # ripgrep searches files in parallel, and each link is a file to it.
      curl -fsSL --retry 5 -o /tmp/dickens.zip "$SILESIA_DICKENS_URL"
      mkdir -p /work/corpus
      unzip -q /tmp/dickens.zip dickens -d /work/corpus
      for link in $(seq 1 150); do
        ln /work/corpus/dickens "/work/corpus/dickens-$link"
      done

      # The no-literal pattern of the ripgrep benchmark suite, so the time goes
      # to the regex engine rather than to a substring search.
      cd /work
      /out/samply record --save-only --rate 1000 -o /tmp/recorded.json -- \
        /src/ripgrep/target/release/rg --threads 4 --line-number \
        "\\w{5}\\s+\\w{5}\\s+\\w{5}\\s+\\w{5}\\s+\\w{5}" corpus >/dev/null

      # The URL samply prints for the web app contains its symbol server, whose
      # path is a random token.
      /out/samply load --no-open --port 3111 /tmp/recorded.json >/tmp/samply.log 2>&1 &
      for _ in $(seq 1 60); do
        grep -q symbolServer= /tmp/samply.log && break
        sleep 1
      done
      token=$(sed -nE "s|.*symbolServer=http%3A%2F%2F127.0.0.1%3A3111%2F([a-z0-9]+).*|\1|p" /tmp/samply.log)
      [ -n "$token" ]
      node /out/profiler-edit.js -i /tmp/recorded.json -o /out/profile.json \
        --symbolicate-with-server "http://127.0.0.1:3111/$token"
    ' --privileged \
    -e NODE_VERSION="$NODE_VERSION" \
    -e RIPGREP_VERSION="${RIPGREP_VERSION[$side]}" \
    -e SILESIA_DICKENS_URL="$SILESIA_DICKENS_URL" || return 1

  cp "$dir/profile.json" "$out" || return 1
}

WASMTIME_VERSION="48.0.11"
WASMTIME_SHA256="b849d6f371f4affed3e2ad81183dfa0ce15db71e6fdf5f1c0c65f46cd0854ec7"

# capture_fn for emit: $1=out  $2=side
capture_wasmtime() {
  local out=$1 side=$2
  local dir="$WORKDIR/rust-wasmtime-$side"
  mkdir -p "$dir" || return 1
  fetch_asset "wasmtime" \
    "https://github.com/bytecodealliance/wasmtime/releases/download/v$WASMTIME_VERSION/wasmtime-v$WASMTIME_VERSION-aarch64-linux.tar.xz" \
    "$WASMTIME_SHA256" "$WORKDIR/wasmtime.tar.xz" || return 1
  cp "$WORKDIR/wasmtime.tar.xz" "$dir/" || return 1

  notice "Profiling ripgrep compiled to WebAssembly with wasmtime ($side)"
  DOCKER_IMAGE="$RUST_DOCKER_IMAGE" docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends unzip xz-utils
      tar -xJf /out/wasmtime.tar.xz -C /opt --strip-components 1

      git -c advice.detachedHead=false clone --quiet --depth 1 \
        --branch "$RIPGREP_VERSION" https://github.com/BurntSushi/ripgrep /src/ripgrep
      cd /src/ripgrep
      # ripgrep pins no toolchain, so the target is of the one that builds it.
      rustup target add wasm32-wasip1
      cargo build --quiet --release --locked --target wasm32-wasip1

      curl -fsSL --retry 5 -o /tmp/dickens.zip "$SILESIA_DICKENS_URL"
      mkdir -p /work/corpus
      unzip -q /tmp/dickens.zip dickens -d /work/corpus
      for link in $(seq 1 60); do
        ln /work/corpus/dickens "/work/corpus/dickens-$link"
      done

      # WebAssembly has no threads here, so ripgrep searches with one.
      cd /work
      /opt/wasmtime run --profile=guest,/out/profile.json,1ms --dir . \
        /src/ripgrep/target/wasm32-wasip1/release/rg.wasm --threads 1 --line-number \
        "\\w{5}\\s+\\w{5}\\s+\\w{5}\\s+\\w{5}\\s+\\w{5}" corpus >/dev/null
    ' \
    -e RIPGREP_VERSION="${RIPGREP_VERSION[$side]}" \
    -e SILESIA_DICKENS_URL="$SILESIA_DICKENS_URL" || return 1

  cp "$dir/profile.json" "$out" || return 1
}

for side in base current; do
  out="$GENERATED_INPUTS/rust.pprof-rs.cpu.$side.pprof"
  try emit "$out" run_rust_profile "$side"
done
for side in base current; do
  try emit "$GENERATED_INPUTS/rust.dhat-rs.heap.$side.dhat.json"   run_dhat "$side" heap
  try emit "$GENERATED_INPUTS/rust.dhat-rs.ad-hoc.$side.dhat.json" run_dhat "$side" ad-hoc
done

ensure_docker

for side in base current; do
  try emit "$GENERATED_INPUTS/rust.samply.$side.firefox-profile.json" capture_samply "$side"
  try emit "$GENERATED_INPUTS/rust.wasmtime.$side.firefox-profile.json" capture_wasmtime "$side"
done

verify_pairs

exit "$status"
