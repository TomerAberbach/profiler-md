#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

# Base and current elaborate consecutive Batteries releases, Lean's extended
# standard library, so a diff compares two versions of the same code. Each
# release builds only with the Lean release of its own version.
declare -A BATTERIES_TAG=([base]="v4.36.0" [current]="v4.37.0")
BATTERIES_REPO="https://github.com/leanprover-community/batteries"
declare -A LEAN_SHA256=(
  [base]="35471998152191ef809418ce5bf61f8fc5f209e5e3be05b48bdc4949fdb3e726"
  [current]="fa099aaa5180a3fe5ee9765eacab0db88f4c7c510b39fe01d03095643fef0483"
)

# capture_fn for emit: $1=out  $2=side
capture_lean_profile() {
  local out=$1 side=$2
  local tag=${BATTERIES_TAG[$side]}
  local dir="$WORKDIR/lean-$side"
  mkdir -p "$dir" || return 1

  fetch_asset "Lean ${tag#v}" \
    "https://github.com/leanprover/lean4/releases/download/$tag/lean-${tag#v}-linux_aarch64.tar.zst" \
    "${LEAN_SHA256[$side]}" "$dir/lean.tar.zst" || return 1

  notice "Profiling the elaboration of Batteries with Lean ($side)"

  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        ca-certificates git zstd

      mkdir -p /opt/lean
      tar --zstd -xf /out/lean.tar.zst -C /opt/lean --strip-components=1
      export PATH="/opt/lean/bin:$PATH"

      git clone --depth 1 --branch "'"$tag"'" "'"$BATTERIES_REPO"'" /src/batteries
      cd /src/batteries

      # The file imports compiled modules.
      lake build Batteries.Data.String.Lemmas

      lake env lean -Dtrace.profiler=true -Dtrace.profiler.output=/out/profile.json \
        Batteries/Data/String/Lemmas.lean
    ' || return 1

  cp "$dir/profile.json" "$out" || return 1
}

ensure_docker

for side in base current; do
  try emit "$GENERATED_INPUTS/lean.lean.$side.firefox-profile.json" capture_lean_profile "$side"
done

verify_pairs

exit "$status"
