#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

CONFIGS=(cpu heap heap-alloc goroutine goroutineleak block mutex threadcreate)
declare -A CONFIG_TO_PROFILE=(
  [cpu]=cpu [heap]=heap [heap-alloc]=allocs [goroutine]=goroutine
  [goroutineleak]=goroutineleak [block]=block [mutex]=mutex
  [threadcreate]=threadcreate
)

# Go 1.26 has the goroutineleak profile behind an experiment. Go 1.27 ships it
# by default and rejects the experiment's name, so delete this on upgrade.
export GOEXPERIMENT=goroutineleakprofile

# A profile records the workload's file paths, so the workload builds from a fixed
# directory outside the checkout, and a side regenerated alone records the same
# paths as the other.
profile_dir=/tmp/profiler-md-go-workload

# run function for copy_from_run: $1=dir  $2=side
run_go() {
  local dir=$1 side=$2
  fetch_twitter_json || return 1
  notice "Profiling encoding/json using go ($side)"
  fresh_run_dir "$profile_dir" "$REPO/scripts/inputs/assets/go/profile.go" || return 1
  GOCACHE="$WORKDIR/gocache" GOFLAGS=-mod=mod go run "$profile_dir/profile.go" "$dir" "$TWITTER_JSON"
}

# A -trimpath build rewrites every file path to its package's import path,
# dropping the GOROOT prefix from the standard library and the module cache
# prefix from downloaded modules. The workload is a module of its own, so a
# non-main package of the profiled program has a domain-like module path, the
# shape a downloaded module takes.
trimpath_workload="$REPO/scripts/inputs/assets/go/trimpath"

# run function for copy_from_run: $1=dir  $2=side
run_go_trimpath() {
  local dir=$1 side=$2
  fetch_twitter_json || return 1
  notice "Profiling encoding/json using a -trimpath go build ($side)"
  GOCACHE="$WORKDIR/gocache" go build -C "$trimpath_workload" -trimpath \
    -o "$dir/workload" . || return 1
  "$dir/workload" "$dir/cpu.pprof" "$TWITTER_JSON"
}

# A delta profile, whose values are negative where the heap shrank.
# capture_fn for emit: $1=out
capture_heap_delta() {
  local out=$1 dir=/tmp/profiler-md-go-heap-delta
  fetch_twitter_json || return 1
  notice "Profiling the change in an encoding/json workload's heap using go"
  fresh_run_dir "$dir" "$REPO/scripts/inputs/assets/go/heap-delta/main.go" || return 1
  GOCACHE="$WORKDIR/gocache" GOFLAGS=-mod=mod go run "$dir/main.go" "$out" "$TWITTER_JSON"
}

for side in base current; do
  for cfg in "${CONFIGS[@]}"; do
    out="$GENERATED_INPUTS/go.go.$cfg.$side.pprof"
    try emit "$out" copy_from_run "${CONFIG_TO_PROFILE[$cfg]}.pprof" run_go "$side"
  done
  try emit "$GENERATED_INPUTS/go.go.cpu-trimpath.$side.pprof" \
    copy_from_run cpu.pprof run_go_trimpath "$side"
  try emit "$GENERATED_INPUTS/go.go.heap-delta.$side.pprof" capture_heap_delta
done

verify_pairs

exit "$status"
