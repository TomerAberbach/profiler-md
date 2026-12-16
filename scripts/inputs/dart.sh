#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

# Base and current trace consecutive Dart Sass releases, so a diff compares two
# versions of the same code. Each version's lockfile pins its dependencies.
declare -A SASS_VERSION=([base]="1.108.2" [current]="1.109.0")

# The stylesheets Dart Sass compiles.
BOOTSTRAP_VERSION="5.3.9"
BOOTSTRAP_SHA256="06bdf78289c3c12ea99d40df84eedf6278c724c73eebf38f11f3a65b44ec8c94"

DOCKER_IMAGE="dart:3.14.4"

assets="$REPO/scripts/inputs/assets/dart"

# capture_fn for emit: $1=out  $2=side
capture_dart_timeline() {
  local out=$1 side=$2
  local dir="$WORKDIR/dart-$side"
  mkdir -p "$dir/workload" || return 1
  cp "$assets/pubspec.yaml" "$dir/workload/pubspec.yaml" || return 1
  cp "$assets/pubspec-${SASS_VERSION[$side]}.lock" "$dir/workload/pubspec.lock" || return 1
  fetch_asset "Bootstrap $BOOTSTRAP_VERSION" \
    "https://registry.npmjs.org/bootstrap/-/bootstrap-$BOOTSTRAP_VERSION.tgz" \
    "$BOOTSTRAP_SHA256" "$WORKDIR/bootstrap.tgz" || return 1
  cp "$WORKDIR/bootstrap.tgz" "$dir/bootstrap.tgz" || return 1

  notice "Tracing Dart Sass compiling Bootstrap with the Dart VM's timeline ($side)"

  docker_capture "$dir" '
      dart --disable-analytics >/dev/null

      mkdir /bootstrap
      tar -xzf /out/bootstrap.tgz -C /bootstrap --strip-components 1
      cp -r /out/workload /workload
      cd /workload
      dart pub get --enforce-lockfile >/dev/null

      # The first run compiles the program to a snapshot that later runs load.
      dart run sass --version

      # The streams of the API and of the steps of each compilation are left out,
      # because they record every call and make up nine tenths of a timeline of
      # all streams.
      dart --timeline-recorder=file:/out/dart-timeline.json \
        --timeline-streams=Compiler,Dart,Embedder,GC,Isolate,VM \
        run sass --quiet --no-source-map /bootstrap/scss:/css
    ' || return 1

  cp "$dir/dart-timeline.json" "$out"
}

ensure_docker

for side in base current; do
  try emit "$GENERATED_INPUTS/dart.dart.$side.trace-event.json" capture_dart_timeline "$side"
done

verify_pairs

exit "$status"
