#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

assets="$REPO/scripts/inputs/assets/csharp"

# Base and current profile consecutive Newtonsoft.Json releases, so a diff compares
# two versions of the same code.
declare -A NEWTONSOFT_JSON_VERSION=([base]="13.0.3" [current]="13.0.4")

# Each side builds in one directory, so both record the same paths.
app_dll="$WORKDIR/csharp-profile/bin/Release/net8.0/Profile.dll"
build_for_side() {
  local side=$1
  notice "Building Newtonsoft.Json ${NEWTONSOFT_JSON_VERSION[$side]} profile"

  local build="$WORKDIR/csharp-profile"
  rm -rf "$build"
  mkdir -p "$build"
  cp "$assets/Profile.csproj" "$assets/Profile.cs" "$build/"
  dotnet build "$build/Profile.csproj" --configuration Release \
    -p:NewtonsoftJsonVersion="${NEWTONSOFT_JSON_VERSION[$side]}"
}

# One recording in both of the formats dotnet-trace writes it to.
#
# run function for copy_from_run: $1=dir  $2=side
run_dotnet_trace() {
  local dir=$1 side=$2
  build_for_side "$side" || return 1

  notice "Profiling Newtonsoft.Json using dotnet-trace ($side)"
  dotnet-trace collect \
    --format speedscope \
    -o "$dir/profile.nettrace" \
    -- \
    dotnet "$app_dll"
}

# capture_fn for emit: $1=out  $2=side
capture_allocations() {
  local out=$1 side=$2
  build_for_side "$side" || return 1

  # The runtime records a tick per 100 KB of allocations, so two seconds record
  # tens of thousands.
  notice "Profiling Newtonsoft.Json allocations using dotnet-trace ($side)"
  dotnet-trace collect \
    --profile gc-verbose \
    --duration 00:00:00:02 \
    -o "$out" \
    -- \
    dotnet "$app_dll"
}

# capture_fn for emit: $1=out  $2=side
capture_gcdump() {
  local out=$1 side=$2
  local build="$WORKDIR/csharp-heap"
  fresh_run_dir "$build" "$assets/Heap.csproj" "$assets/Heap.cs" || return 1
  dotnet build "$build/Heap.csproj" --configuration Release \
    -p:NewtonsoftJsonVersion="${NEWTONSOFT_JSON_VERSION[$side]}" || return 1

  notice "Dumping the Newtonsoft.Json heap using dotnet-gcdump ($side)"
  dump_dotnet_heap "$out" "$build/bin/Release/net8.0/Store.dll"
}

DOTNET_10_IMAGE="mcr.microsoft.com/dotnet/sdk:10.0.405"
# The first dotnet-trace with collect-linux needs the .NET 10 runtime.
DOTNET_10_TRACE_VERSION="10.0.750501"

# capture_fn for emit: $1=out  $2=side
#   Records CPU samples with Linux perf events. The container shares the host's
#   pid namespace because the kernel numbers the recorded processes in that one.
capture_collect_linux() {
  local out=$1 side=$2
  local dir="$WORKDIR/csharp-collect-linux-$side"
  fresh_run_dir "$dir" "$assets/Profile.csproj" "$assets/Profile.cs" || return 1

  notice "Profiling Newtonsoft.Json using dotnet-trace collect-linux ($side) in docker"
  DOCKER_IMAGE="$DOTNET_10_IMAGE" docker_capture "$dir" '
    export DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_NOLOGO=1
    dotnet tool install --tool-path /tools dotnet-trace \
      --version "$DOTNET_TRACE_VERSION"

    cp -r /out /app
    sed -i s/net8.0/net10.0/ /app/Profile.csproj
    dotnet build /app/Profile.csproj --configuration Release --output /app/bin \
      -p:NewtonsoftJsonVersion="$NEWTONSOFT_JSON_VERSION"

    mount -t tracefs tracefs /sys/kernel/tracing 2>/dev/null || true

    # Without precompiled code, the runtime compiles and names every method, so
    # no managed frame is an address.
    DOTNET_ReadyToRun=0 dotnet /app/bin/Profile.dll &
    pid=$!
    sleep 1
    /tools/dotnet-trace collect-linux \
      --profile cpu-sampling \
      --process-id "$pid" \
      --duration 00:00:00:02 \
      --output /out/profile.nettrace
    wait "$pid"
  ' --privileged --pid=host \
    -e DOTNET_TRACE_VERSION="$DOTNET_10_TRACE_VERSION" \
    -e NEWTONSOFT_JSON_VERSION="${NEWTONSOFT_JSON_VERSION[$side]}" \
    || return 1
  mv "$dir/profile.nettrace" "$out"
}

ensure_docker

for side in base current; do
  prefix="$GENERATED_INPUTS/csharp.dotnet-trace"
  try emit "$prefix.$side.speedscope.json" \
    copy_from_run profile.speedscope.json run_dotnet_trace "$side"
  try emit "$prefix.$side.nettrace" \
    copy_from_run profile.nettrace run_dotnet_trace "$side"
  try emit "$prefix.alloc.$side.nettrace" capture_allocations "$side"
  try emit "$prefix.collect-linux.$side.nettrace" capture_collect_linux "$side"
  try emit "$GENERATED_INPUTS/csharp.dotnet-gcdump.$side.gcdump" \
    capture_gcdump "$side"
done

verify_pairs

exit "$status"
