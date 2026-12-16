#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh
source scripts/inputs/_jvm.sh

JVM_LANGUAGE=java
JVM_WORKLOAD=Renaissance

# Base and current profile consecutive Renaissance releases, so a diff compares
# two versions of the same code.
declare -A RENAISSANCE_VERSION=([base]="0.15.0" [current]="0.16.0")
declare -A RENAISSANCE_SHA256=(
  [base]="a3a85f16cdf6c4b7e58c13c41c38f30ca4ca661442d276e17fc612c07ca55a32"
  [current]="02cbebf14a886632a6387722365c0c9ec6f0954474254d15319600822e468361"
)

# Consecutive Apache Tika releases extract the text of a document. Tika parses
# XML with the JDK's parser, whose `org.xml.sax` package is named unlike the
# JDK's others.
declare -A TIKA_VERSION=([base]="3.3.3" [current]="3.4.0")
declare -A TIKA_SHA256=(
  [base]="f29d4e0d2cff1fc32396f6ac5ce436dfc7b19f9303d3b899e1f56fde85711c96"
  [current]="c59db2203a85f3019f863ae2ece714d786d35f1c2e5852f9f0f7bf8382345857"
)

# The OpenDocument 1.3 specification, an OpenDocument file itself.
TIKA_DOCUMENT_URL="https://docs.oasis-open.org/office/OpenDocument/v1.3/os/part3-schema/OpenDocument-v1.3-os-part3-schema.odt"
TIKA_DOCUMENT_SHA256="1fd30cb217f7a832dc3740ee3c79b435f578bd1e14adb0ca996f55578c666f71"

# Consecutive google-java-format releases format Guava's sources. Google builds
# each release's executable with GraalVM Native Image.
declare -A GOOGLE_JAVA_FORMAT_VERSION=([base]="1.37.0" [current]="2.0.0")
declare -A GOOGLE_JAVA_FORMAT_SHA256=(
  [base]="e8c1c4ae92f5a86367500d78ff0d09ad12bf8ad213fa35b372468fcabf281bd3"
  [current]="3193ae2e3a32634a45effc9f575005e7adf202699ab4d9d6488ff1a715588d10"
)
GUAVA_VERSION="33.8.0-jre"
GUAVA_SHA256="4f183ff540044f5ce4f9c1084888510632dfac2953ced0da45760bc74d99f4ca"

# The default maximum is a share of the machine's memory.
NATIVE_IMAGE_MAX_HEAP=256m

# Extracting the document once takes about a second, most of it JVM startup.
TIKA_REPETITIONS=100

REPETITIONS=4

# A capture per collector adds an input pair for each, so each covers one
# repetition.
COLLECTOR_REPETITIONS=1

JVM_HEAP_DUMP=1
JVM_TRUNCATED_JFR=1
JVM_COLLECTORS=1
JVM_GC_LOGS=1

# The heap dump is taken from a running JVM, so its run is bounded by wall-clock
# time rather than repetitions and outlives the warmup below on any machine.
HEAP_DUMP_RUN_SECONDS=60
JVM_HEAP_DUMP_WARMUP=25

# fj-kmeans clusters 500,000 vectors by default, a live heap of ~85 MB that
# dumps to a file near GitHub's 100 MB limit. The heap capture clusters 100,000
# of them, which is the same workload over a fifth of the data.
HEAP_DUMP_VECTOR_LENGTH=100000

# From 0.16, fj-kmeans validates its cluster centers against ones computed for
# the default vector length, so the heap capture overrides them with the
# centers its vector length converges to.
declare -A HEAP_DUMP_EXPECTED_POINTS=(
  [current]="coordinate0, coordinate1, coordinate2, coordinate3, coordinate4;0.24992170287227722, 0.6492727870058589, 1.0511945345078835, 0.44934561868989414, 0.8493923661524304;0.45053931565868804, 0.8509558480737087, 0.24883125081337304, 0.6519977831993364, 1.049698185913669;0.6491151977765435, 1.0506295357745101, 0.44988652172175025, 0.8501008597770866, 0.251657845682231;0.8484528634024726, 0.25014989114637026, 0.6502588078986579, 1.0511308356593196, 0.4518147524365666;1.0502066590081758, 0.4503247351008006, 0.8499705067648112, 0.2505385829218838, 0.6508093545303877;"
)

run_tika() {
  local side=$1
  local jvm_args=("${@:2}")
  local version=${TIKA_VERSION[$side]}
  local assets="$REPO/scripts/inputs/assets/java" documents=() i
  local jar="$assets/tika-app-$version.jar" document="$assets/opendocument-1.3-schema.odt"
  fetch_asset "Apache Tika $version jar" \
    "https://repo1.maven.org/maven2/org/apache/tika/tika-app/$version/tika-app-$version.jar" \
    "${TIKA_SHA256[$side]}" "$jar" || return 1
  fetch_asset "OpenDocument specification" \
    "$TIKA_DOCUMENT_URL" "$TIKA_DOCUMENT_SHA256" "$document" || return 1
  cp "$jar" "$WORKDIR/tika-app.jar" || return 1
  cp "$document" "$WORKDIR/document.odt" || return 1
  for ((i = 0; i < TIKA_REPETITIONS; i++)); do
    documents+=("$WORKDIR/document.odt")
  done
  java "${jvm_args[@]}" -jar "$WORKDIR/tika-app.jar" --xml "${documents[@]}" >/dev/null
}

run_jvm_workload() {
  local cfg=$1 ext=$2 side=$3
  local jvm_args=("${@:4}")
  if [[ "$cfg" == cpu-xml ]]; then
    run_tika "$side" "${jvm_args[@]}"
    return
  fi
  local version=${RENAISSANCE_VERSION[$side]}
  local jar="$REPO/scripts/inputs/assets/java/renaissance-mit-$version.jar"
  fetch_asset "Renaissance $version jar" \
    "https://github.com/renaissance-benchmarks/renaissance/releases/download/v$version/renaissance-mit-$version.jar" \
    "${RENAISSANCE_SHA256[$side]}" "$jar" || return 1
  # The JVM's command line names the jar, and a recording holds the command
  # line, so the jar runs from WORKDIR rather than the checkout.
  cp "$jar" "$WORKDIR/renaissance.jar" || return 1
  jar="$WORKDIR/renaissance.jar"
  if [[ "$cfg" == heap ]]; then
    local overrides=(-o "vector_length=$HEAP_DUMP_VECTOR_LENGTH")
    if [[ -n "${HEAP_DUMP_EXPECTED_POINTS[$side]:-}" ]]; then
      overrides+=(-o "expected_points=${HEAP_DUMP_EXPECTED_POINTS[$side]}")
    fi
    java "${jvm_args[@]}" -jar "$jar" \
      --scratch-base "$WORKDIR" \
      "${overrides[@]}" \
      -t "$HEAP_DUMP_RUN_SECONDS" fj-kmeans
    return
  fi
  local repetitions=$REPETITIONS
  if [[ "$ext" == gc.log || -n "${AP_COLLECTOR_JVM_ARGS[$cfg]:-}" ]]; then
    repetitions=$COLLECTOR_REPETITIONS
  fi
  java "${jvm_args[@]}" -jar "$jar" \
    --scratch-base "$WORKDIR" -r "$repetitions" fj-kmeans
}

# capture_fn for emit: $1=out  $2=side
capture_native_image_gc_log() {
  local out=$1 side=$2
  local dir="$WORKDIR/java-native-image-$side"
  local version="${GOOGLE_JAVA_FORMAT_VERSION[$side]}"
  local assets="$REPO/scripts/inputs/assets/java"
  local executable="$assets/google-java-format-$version"
  local sources="$assets/guava-$GUAVA_VERSION-sources.jar"
  fetch_asset "google-java-format $version executable" \
    "https://github.com/google/google-java-format/releases/download/v$version/google-java-format_linux-arm64" \
    "${GOOGLE_JAVA_FORMAT_SHA256[$side]}" "$executable" || return 1
  fetch_asset "Guava $GUAVA_VERSION sources" \
    "https://repo1.maven.org/maven2/com/google/guava/guava/$GUAVA_VERSION/guava-$GUAVA_VERSION-sources.jar" \
    "$GUAVA_SHA256" "$sources" || return 1
  mkdir -p "$dir/guava" || return 1
  cp "$executable" "$dir/google-java-format" || return 1
  unzip -qo "$sources" '*.java' -d "$dir/guava" || return 1

  notice "Logging the garbage collections of google-java-format's native image ($side)"
  docker_capture "$dir" '
      cp /out/google-java-format /usr/local/bin/
      chmod +x /usr/local/bin/google-java-format
      find /out/guava -name "*.java" | sort >/tmp/sources
      google-java-format -Xmx"$NATIVE_IMAGE_MAX_HEAP" -XX:+PrintGC \
        @/tmp/sources >/dev/null 2>/out/gc.log
    ' -e NATIVE_IMAGE_MAX_HEAP="$NATIVE_IMAGE_MAX_HEAP" || return 1

  mv "$dir/gc.log" "$out"
}

emit_jvm_captures
JVM_WORKLOAD="Apache Tika"
for side in base current; do
  try emit "$GENERATED_INPUTS/java.jdk.cpu-xml.$side.jfr" \
    capture_jdk_jfr "$side" cpu-xml "${JDK_JFR_OPTS[cpu]}"
done
ensure_docker
for side in base current; do
  try emit "$GENERATED_INPUTS/java.native-image.$side.gc.log" \
    capture_native_image_gc_log "$side"
done
verify_pairs

exit "$status"
