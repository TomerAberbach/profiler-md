#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

BAZEL_VERSION="9.3.3"
BAZEL_URL="https://github.com/bazelbuild/bazel/releases/download/$BAZEL_VERSION/bazel-$BAZEL_VERSION-linux-arm64"
BAZEL_SHA256="41349440c343005f0531ad128df3d3da58e39d5b50bda3eb495e186c2e0bd23b"
PROTOBUF_REPO="https://github.com/protocolbuffers/protobuf"
# Base and current build consecutive Protobuf releases, so a diff compares two
# versions of the same build.
declare -A PROTOBUF_VERSION=([base]="v36.2" [current]="v37.0")
# Bazel records absolute paths, so it runs in a container, where Protobuf is at
# /src/protobuf and Bazel's output base at /src/output_base on every machine.
DOCKER_IMAGE="debian:trixie-slim"

# $1=dir  $2=side
profile_build() {
  local dir=$1 side=$2

  # Bazel records the invocation ID, which is otherwise random.
  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        g++ git ca-certificates curl python3

      git clone --depth 1 --branch "$PROTOBUF_VERSION" "$PROTOBUF_REPO" /src/protobuf

      mkdir /src/output_base
      cd /src/protobuf
      bazel --output_base=/src/output_base build \
        --invocation_id=00000000-0000-4000-8000-000000000000 \
        --jobs=5 \
        --profile=/out/build.json \
        --starlark_cpu_profile=/out/starlark.pprof \
        --color=no --curses=no --show_progress=no \
        //:protoc
      bazel --output_base=/src/output_base shutdown
    ' \
    -v "$WORKDIR/bazel:/usr/local/bin/bazel:ro" \
    -e PROTOBUF_REPO="$PROTOBUF_REPO" \
    -e PROTOBUF_VERSION="${PROTOBUF_VERSION[$side]}"
}

# run function for copy_from_run: $1=dir
profile_builds() {
  local dir=$1 base_pid current_pid result=0
  fetch_asset "Bazel $BAZEL_VERSION" "$BAZEL_URL" "$BAZEL_SHA256" \
    "$WORKDIR/bazel" || return 1
  chmod +x "$WORKDIR/bazel" || return 1
  mkdir "$dir/base" "$dir/current" || return 1

  notice "Profiling Bazel building protoc"

  # Other programs on the machine lengthen a build, so both sides build at once,
  # under the same load.
  profile_build "$dir/base" base &
  base_pid=$!
  profile_build "$dir/current" current &
  current_pid=$!
  wait "$base_pid" || result=1
  wait "$current_pid" || result=1
  return "$result"
}

ensure_docker

for side in base current; do
  try emit "$GENERATED_INPUTS/starlark.bazel.$side.trace-event.json" \
    copy_from_run "$side/build.json" profile_builds
  try emit "$GENERATED_INPUTS/starlark.bazel.$side.pprof" \
    copy_from_run "$side/starlark.pprof" profile_builds
done

verify_pairs

exit "$status"
