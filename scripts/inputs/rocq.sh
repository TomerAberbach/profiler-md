#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

# Base and current check consecutive releases of Rocq's standard library with
# consecutive releases of Rocq, so a diff compares two versions of the same code.
# Version 9.1.0 of the library requires a Rocq before 9.3.
declare -A STDLIB_VERSION=([base]="9.1.0" [current]="9.2.0")
declare -A STDLIB_SHA256=(
  [base]="2d66421c52ed32719a15cb039c368e063c4d85f670e3d142f5eb7415fb427985"
  [current]="f2ee1cb0b9af3e7b20625f0e9ec4becb7a27bb453d53b9bc0ea3d67bc8b3142c"
)
declare -A ROCQ_VERSION=([base]="9.2.0" [current]="9.3.0")
# The image contains a copy of the opam repository, so its digest also pins
# Rocq's dependencies.
DOCKER_IMAGE="ocaml/opam:debian-12-ocaml-4.14@sha256:ceac7df6053dc8e56a803f814c685c660a323cbd16d083b2fa8b78e9427cf13e"

# capture_fn for emit: $1=out  $2=side
capture_rocq_trace() {
  local out=$1 side=$2
  local version=${STDLIB_VERSION[$side]}
  local dir="$WORKDIR/rocq-$side"
  mkdir -p "$dir" || return 1

  fetch_asset "Rocq standard library $version" \
    "https://github.com/rocq-prover/stdlib/releases/download/V$version/stdlib-$version.tar.gz" \
    "${STDLIB_SHA256[$side]}" "$dir/stdlib.tar.gz" || return 1

  notice "Tracing the check of the Rocq standard library with Rocq ($side)"

  docker_capture "$dir" '
      sudo apt-get update -qq
      sudo apt-get install -y -qq --no-install-recommends \
        libgmp-dev linux-libc-dev pkg-config

      opam install --yes "rocq-core.'"${ROCQ_VERSION[$side]}"'"
      eval "$(opam env)"

      mkdir /tmp/stdlib
      tar -xzf /out/stdlib.tar.gz -C /tmp/stdlib --strip-components=1
      cd /tmp/stdlib/theories

      # The file imports compiled modules.
      make -j"$(nproc)" ZArith/Znumtheory.vo

      rocq compile -q -w none -R . Stdlib -profile /out/profile.json ZArith/Znumtheory.v
    ' || return 1

  cp "$dir/profile.json" "$out" || return 1
}

ensure_docker

for side in base current; do
  try emit "$GENERATED_INPUTS/rocq.rocq.$side.trace-event.json" capture_rocq_trace "$side"
done

verify_pairs

exit "$status"
