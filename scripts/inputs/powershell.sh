#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

# The tag moves between patch releases of PowerShell, so the digest pins 7.5.0.
POWERSHELL_IMAGE="mcr.microsoft.com/powershell:7.5-azurelinux-3.0-arm64@sha256:60d31793816646c4dd80b719b350ca68c8a53c000cbb2740655ddafe5e127903"

PROFILER_VERSION="4.3.0"
PROFILER_SHA256="4bb44c89117eabaafda17b3dffa622cfdfc770ed05eb6084469203c66db43e0f"

# Base and current profile consecutive Pester releases, so a diff compares two
# versions of the same code.
declare -A PESTER_VERSION=([base]="6.2.0" [current]="6.3.0")
declare -A PESTER_SHA256=(
  [base]="e6ac7418d4f12500269aaca58ae56cf1caafbbf1afa2cec334e289d1cf50a239"
  [current]="cb60972ace947c6f4ca37b4d32fef91b49bfc317bc3a66fddf74d4193fc2a3a2"
)

# The tests Pester runs. The package contains Pode's compiled assemblies, and
# the repository its tests.
PODE_VERSION="2.14.2"
PODE_SHA256="eef4c9811ce5eb106d3547a719311e676b0ae97987ec955db610d20960433120"
PODE_SOURCE_SHA256="4041c5b0d5aafdecadb8a5683700d9b74459420d26091d381336ca902a05c969"

# fetch_module <name> <version> <sha256>
#   Downloads a PowerShell Gallery package, which is a zip file.
fetch_module() {
  local name=$1 version=$2 sha256=$3
  fetch_asset "$name $version" \
    "https://www.powershellgallery.com/api/v2/package/$name/$version" \
    "$sha256" "$WORKDIR/$name-$version.zip"
}

# run function for copy_from_run: $1=dir  $2=side
run_profiler() {
  local dir=$1 side=$2
  local pester_version=${PESTER_VERSION[$side]}
  local pode_source="$WORKDIR/pode"
  fetch_module Profiler "$PROFILER_VERSION" "$PROFILER_SHA256" || return 1
  fetch_module Pester "$pester_version" "${PESTER_SHA256[$side]}" || return 1
  fetch_module Pode "$PODE_VERSION" "$PODE_SHA256" || return 1
  fetch_asset "Pode $PODE_VERSION's tests" \
    "https://github.com/Badgerati/Pode/archive/refs/tags/v$PODE_VERSION.tar.gz" \
    "$PODE_SOURCE_SHA256" "$pode_source.tar.gz" || return 1
  mkdir -p "$pode_source" || return 1
  tar -xzf "$pode_source.tar.gz" -C "$pode_source" --strip-components 1 || return 1

  notice "Profiling Pester $pester_version using Profiler ($side)"
  DOCKER_IMAGE="$POWERSHELL_IMAGE" docker_capture "$dir" \
    'pwsh -NoProfile -File /assets/profile.ps1' \
    -v "$REPO/scripts/inputs/assets/powershell:/assets:ro" \
    -v "$WORKDIR/Profiler-$PROFILER_VERSION.zip:/packages/Profiler.zip:ro" \
    -v "$WORKDIR/Pester-$pester_version.zip:/packages/Pester.zip:ro" \
    -v "$WORKDIR/Pode-$PODE_VERSION.zip:/packages/Pode.zip:ro" \
    -v "$pode_source:/pode-tests:ro"
}

ensure_docker

for side in base current; do
  try emit "$GENERATED_INPUTS/powershell.powershell-profiler.$side.speedscope.json" \
    copy_from_run powershell.speedscope.json run_profiler "$side"
done

verify_pairs

exit "$status"
