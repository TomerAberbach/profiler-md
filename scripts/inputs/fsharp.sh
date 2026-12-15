#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

assets="$REPO/scripts/inputs/assets/fsharp"

# Base and current profile consecutive Argu releases, so a diff compares
# two versions of the same code.
declare -A ARGU_VERSION=([base]="6.2.4" [current]="6.2.5")

# Each side builds in one directory, so both record the same paths.
app_dll="$WORKDIR/fsharp-profile/bin/Release/net8.0/Profile.dll"
build_for_side() {
  local side=$1
  notice "Building Argu ${ARGU_VERSION[$side]} profile"

  local build="$WORKDIR/fsharp-profile"
  rm -rf "$build"
  mkdir -p "$build"
  cp "$assets/Profile.fsproj" "$assets/Profile.fs" "$build/"
  dotnet build "$build/Profile.fsproj" --configuration Release \
    -p:ArguVersion="${ARGU_VERSION[$side]}"
}

# One recording in both of the formats dotnet-trace writes it to.
#
# run function for copy_from_run: $1=dir  $2=side
run_dotnet_trace() {
  local dir=$1 side=$2
  build_for_side "$side" || return 1

  # The whole run would record a nettrace file of about 10 MB.
  notice "Profiling Argu using dotnet-trace ($side)"
  dotnet-trace collect \
    --format speedscope \
    --duration 00:00:00:05 \
    -o "$dir/profile.nettrace" \
    -- \
    dotnet "$app_dll"
}

# capture_fn for emit: $1=out  $2=side
capture_gcdump() {
  local out=$1 side=$2
  local build="$WORKDIR/fsharp-heap"
  fresh_run_dir "$build" "$assets/Heap.fsproj" "$assets/Heap.fs" || return 1
  dotnet build "$build/Heap.fsproj" --configuration Release \
    -p:ArguVersion="${ARGU_VERSION[$side]}" || return 1

  notice "Dumping the Argu heap using dotnet-gcdump ($side)"
  dump_dotnet_heap "$out" "$build/bin/Release/net8.0/Inventory.dll"
}

for side in base current; do
  prefix="$GENERATED_INPUTS/fsharp.dotnet-trace"
  try emit "$prefix.$side.speedscope.json" \
    copy_from_run profile.speedscope.json run_dotnet_trace "$side"
  try emit "$prefix.$side.nettrace" \
    copy_from_run profile.nettrace run_dotnet_trace "$side"
  try emit "$GENERATED_INPUTS/fsharp.dotnet-gcdump.$side.gcdump" \
    capture_gcdump "$side"
done

verify_pairs

exit "$status"
