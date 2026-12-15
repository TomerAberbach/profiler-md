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

for side in base current; do
  out="$GENERATED_INPUTS/rust.pprof-rs.cpu.$side.pprof"
  try emit "$out" run_rust_profile "$side"
done
for side in base current; do
  try emit "$GENERATED_INPUTS/rust.dhat-rs.heap.$side.dhat.json"   run_dhat "$side" heap
  try emit "$GENERATED_INPUTS/rust.dhat-rs.ad-hoc.$side.dhat.json" run_dhat "$side" ad-hoc
done

verify_pairs

exit "$status"
