#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

CMAKE_VERSION="4.5.1"
CMAKE_URL="https://github.com/Kitware/CMake/releases/download/v$CMAKE_VERSION/cmake-$CMAKE_VERSION-linux-aarch64.tar.gz"
CMAKE_SHA256="3bec208f11ed96c173032eeaf97937c54dd246acefee22acd7794a6b4e70d536"
CURL_REPO="https://github.com/curl/curl"
# Base and current configure consecutive curl releases, so a diff compares two
# versions of the same scripts.
declare -A CURL_TAG=([base]="curl-8_23_0" [current]="curl-8_24_0")
# CMake records absolute paths, so it runs in a container, where curl is at
# /src/curl on every machine.
DOCKER_IMAGE="debian:trixie-slim"

# run function for copy_from_run: $1=dir
trace_configures() {
  local dir=$1
  fetch_asset "CMake $CMAKE_VERSION" "$CMAKE_URL" "$CMAKE_SHA256" \
    "$dir/cmake.tar.gz" || return 1

  notice "Tracing CMake configuring curl"

  # Other programs on the machine lengthen a run, so this alternates between
  # the sides and keeps the shortest run of each.
  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        gcc libc6-dev make perl pkg-config git ca-certificates \
        libssl-dev zlib1g-dev libnghttp2-dev libpsl-dev

      mkdir /opt/cmake
      tar -xzf /out/cmake.tar.gz -C /opt/cmake --strip-components 1

      git clone --depth 1 --branch "$BASE_TAG" "$CURL_REPO" /src/base
      git clone --depth 1 --branch "$CURRENT_TAG" "$CURL_REPO" /src/current

      declare -A shortest=()
      for run in {1..8}; do
        for side in base current; do
          mv "/src/$side" /src/curl
          start=$(date +%s%N)
          /opt/cmake/bin/cmake -S /src/curl -B /src/curl/build \
            --profiling-format=google-trace --profiling-output=/src/run.json
          duration=$(($(date +%s%N) - start))
          echo "Run $run of $side took $((duration / 1000000)) ms"
          if [[ -z "${shortest[$side]:-}" || $duration -lt ${shortest[$side]} ]]; then
            shortest[$side]=$duration
            mv /src/run.json "/out/$side.json"
          fi
          rm -r /src/curl/build
          mv /src/curl "/src/$side"
        done
      done
    ' \
    -e CURL_REPO="$CURL_REPO" \
    -e BASE_TAG="${CURL_TAG[base]}" \
    -e CURRENT_TAG="${CURL_TAG[current]}" || return 1
}

ensure_docker

for side in base current; do
  try emit "$GENERATED_INPUTS/cmake.cmake.$side.trace-event.json" \
    copy_from_run "$side.json" trace_configures
done

verify_pairs

exit "$status"
