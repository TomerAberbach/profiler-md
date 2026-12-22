#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

# Base and current profile consecutive composer releases, so a diff compares
# two versions of the same code.
declare -A COMPOSER_VERSION=([base]="2.7.7" [current]="2.7.8")
declare -A COMPOSER_SHA256=(
  [base]="aab940cd53d285a54c50465820a2080fcb7182a4ba1e5f795abfb10414a4b4be"
  [current]="3da35dc2abb99d8ef3fdb1dec3166c39189f7cb29974a225e7bbca04c1b2c6e0"
)

GUZZLE_URL="https://github.com/guzzle/guzzle"
GUZZLE_TAG="7.9.2"

EXTS=(speedscope.json collapsed)

CONFIGS=(cpu wall)
if ! php -r 'exit(defined("EXCIMER_CPU") ? 0 : 1);' >/dev/null 2>&1; then
  notice "EXCIMER_CPU unavailable on this platform (macOS); capturing wall only"
  CONFIGS=(wall)
fi

# Composer's stacks run deeper than 16 frames, so this config records truncated
# stacks beside complete ones.
declare -A MAX_DEPTH=([wall-maxdepth-16]=16)
CONFIGS+=(wall-maxdepth-16)

workload_assets="$REPO/scripts/inputs/assets/php"

# Excimer names each frame by the file it was defined in, so the workload's
# absolute paths appear in the generated input and a diff pairs functions by
# them. The workload therefore runs from a fixed directory rather than from
# WORKDIR, which mktemp names anew per run.
WORKLOAD_DIR="/tmp/profiler-md-php-workload"

setup_workload() {
  local side=$1
  setup_workload_dir || return 1
  setup_composer "$side" || return 1
  setup_guzzle || return 1
}

workload_ready=""
setup_workload_dir() {
  [[ -n "$workload_ready" ]] && return 0

  rm -rf "$WORKLOAD_DIR" || return 1
  mkdir -p "$WORKLOAD_DIR" || return 1

  # The profiling script is one of the sampled frames, and the manifest names
  # the sources composer dumps a classmap for, so both are copied beside the
  # workload rather than read from the repo.
  cp "$workload_assets"/composer*.json "$workload_assets"/profile*.php \
    "$WORKLOAD_DIR" || return 1

  workload_ready=1
}

# Each side extracts its composer into one directory, so both record the same
# paths.
composer_src="$WORKLOAD_DIR/composer"
composer_side=""
setup_composer() {
  local side=$1
  [[ "$composer_side" == "$side" ]] && return 0

  local version=${COMPOSER_VERSION[$side]}
  local phar="$WORKDIR/composer-$version.phar"
  fetch_asset "composer $version" \
    "https://getcomposer.org/download/$version/composer.phar" \
    "${COMPOSER_SHA256[$side]}" "$phar" || return 1

  # Composer runs from the extracted phar so its frames name plain file paths,
  # as a PHP application's frames do, rather than `phar://` URLs.
  notice "Extracting composer $version"
  rm -rf "$composer_src" || return 1
  php -r '$p = new Phar($argv[1]); $p->extractTo($argv[2], null, true);' \
    "$phar" "$composer_src" || return 1

  composer_side=$side
}

guzzle_src=""
setup_guzzle() {
  [[ -n "$guzzle_src" ]] && return 0

  notice "Cloning guzzle $GUZZLE_TAG"

  local src="$WORKLOAD_DIR/guzzle"
  git clone --quiet --depth 1 --branch "$GUZZLE_TAG" "$GUZZLE_URL" "$src" || return 1

  guzzle_src="$src"
}

# Both sides profile the workload from the same paths, so their functions pair
# across a diff.
#
# run function for copy_from_run: $1=dir  $2=side  $3=config (cpu|wall)
run_excimer() {
  local dir=$1 side=$2 cfg=$3
  setup_workload "$side" || return 1

  notice "Profiling composer dump-autoload using excimer ($cfg, $side)"
  php "$WORKLOAD_DIR/profile.php" "$dir" "${cfg%%-*}" "$composer_src" \
    "$WORKLOAD_DIR" ${MAX_DEPTH[$cfg]:+"${MAX_DEPTH[$cfg]}"}
}

for side in base current; do
  for cfg in "${CONFIGS[@]}"; do
    for ext in "${EXTS[@]}"; do
      out="$GENERATED_INPUTS/php.excimer.$cfg.$side.$ext"
      try emit "$out" copy_from_run "php.$ext" run_excimer "$side" "$cfg"
    done
  done
done

# XHProf, Xdebug, and memprof run under PHP 8.4, which names a closure by the
# function that defines it.
PHP_8_4_IMAGE="php:8.4.28-cli-trixie"
XHPROF_VERSION="2.3.10"
XHPROF_SHA256="251aee99c2726ebc6126e1ff0bb2db6e2d5fd22056aa335e84db9f1055d59d95"

# From PHP 8.2, the last Tideways release records each built-in function twice
# and ends `main()` before the program runs. PHP 8.1 names every closure
# `{closure}`.
TIDEWAYS_IMAGE="php:8.1.34-cli-trixie"
TIDEWAYS_TAG="v5.0.4"
TIDEWAYS_SHA256="a414e5d30cba360fbbc54ce929a6db4ae8a9b93a2e58d447e6a5dd7af6fecf72"

# The start of a container script, which builds the extension in
# /out/extension.tgz.
BUILD_EXTENSION='
  export DEBIAN_FRONTEND=noninteractive

  apt-get update -qq
  apt-get install -y -qq --no-install-recommends $PHPIZE_DEPS ${EXTENSION_PACKAGES:-} \
    >/dev/null

  mkdir /extension
  tar -xzf /out/extension.tgz -C /extension --strip-components=1
  cd "/extension/$EXTENSION_DIR"
  phpize >/dev/null
  ./configure >/dev/null
  make -j"$(nproc)" >/dev/null
  make install >/dev/null
'

# Profiles the workload once per mode.
CALL_GRAPH_SCRIPT="$BUILD_EXTENSION"'
  # Reading the mount takes longer than the rest of the workload.
  cp -r /mounted-workload /workload

  for mode in $MODES; do
    rm -rf /workload/vendor
    php -d "extension=$EXTENSION" -d memory_limit=-1 \
      /workload/profile-call-graph.php "/out/$mode.xhprof" "$mode" \
      /workload/composer /workload
  done
'

# The container mounts the workload that the Excimer inputs profile.
#
# run function for copy_from_run: $1=dir  $2=side
run_xhprof() {
  local dir=$1 side=$2
  setup_workload "$side" || return 1
  fetch_asset "xhprof $XHPROF_VERSION" \
    "https://pecl.php.net/get/xhprof-$XHPROF_VERSION.tgz" \
    "$XHPROF_SHA256" "$dir/extension.tgz" || return 1

  notice "Profiling composer dump-autoload using xhprof ($side)"
  DOCKER_IMAGE="$PHP_8_4_IMAGE" docker_capture "$dir" "$CALL_GRAPH_SCRIPT" \
    -v "$WORKLOAD_DIR:/mounted-workload:ro" \
    -e EXTENSION=xhprof -e EXTENSION_DIR=extension \
    -e MODES="xhprof xhprof-sampled"
}

# run function for copy_from_run: $1=dir  $2=side
run_tideways() {
  local dir=$1 side=$2
  setup_workload "$side" || return 1
  fetch_asset "tideways_xhprof $TIDEWAYS_TAG" \
    "https://github.com/tideways/php-xhprof-extension/archive/refs/tags/$TIDEWAYS_TAG.tar.gz" \
    "$TIDEWAYS_SHA256" "$dir/extension.tgz" || return 1

  notice "Profiling composer dump-autoload using tideways_xhprof ($side)"
  DOCKER_IMAGE="$TIDEWAYS_IMAGE" docker_capture "$dir" "$CALL_GRAPH_SCRIPT" \
    -v "$WORKLOAD_DIR:/mounted-workload:ro" \
    -e EXTENSION=tideways_xhprof -e EXTENSION_DIR=. \
    -e MODES="tideways tideways-alloc"
}

XDEBUG_VERSION="3.5.3"
XDEBUG_SHA256="f073de91bea046106abf4d6071c963ea71e58571df6ce58948ceca89d121cb2d"

# The path is the one the Excimer inputs record. Xdebug writes every call apart,
# so the manifest lists only Guzzle's sources, which keeps the input small.
XDEBUG_SCRIPT="$BUILD_EXTENSION"'
  cp -r /mounted-workload "$WORKLOAD_DIR"
  cd "$WORKLOAD_DIR"
  COMPOSER=composer-guzzle.json php \
    -d zend_extension=xdebug \
    -d xdebug.mode=profile \
    -d xdebug.start_with_request=yes \
    -d xdebug.use_compression=false \
    -d xdebug.output_dir=/out \
    -d xdebug.profiler_output_name=xdebug.callgrind \
    composer/bin/composer dump-autoload --optimize
'

# Composer restarts itself without Xdebug unless COMPOSER_ALLOW_XDEBUG is set.
#
# run function for copy_from_run: $1=dir  $2=side
run_xdebug() {
  local dir=$1 side=$2
  setup_workload "$side" || return 1
  fetch_asset "xdebug $XDEBUG_VERSION" \
    "https://pecl.php.net/get/xdebug-$XDEBUG_VERSION.tgz" \
    "$XDEBUG_SHA256" "$dir/extension.tgz" || return 1

  notice "Profiling composer dump-autoload using xdebug ($side)"
  DOCKER_IMAGE="$PHP_8_4_IMAGE" docker_capture "$dir" "$XDEBUG_SCRIPT" \
    -v "$WORKLOAD_DIR:/mounted-workload:ro" \
    -e EXTENSION_DIR=. -e WORKLOAD_DIR="$WORKLOAD_DIR" \
    -e COMPOSER_ALLOW_XDEBUG=1 -e COMPOSER_ALLOW_SUPERUSER=1
}

MEMPROF_VERSION="3.1.0"
MEMPROF_SHA256="231c8866fc86001659e98b0230d4a19799fd5a3621e8e709f490ea0e9cb7a48f"

MEMPROF_SCRIPT="$BUILD_EXTENSION"'
  cp -r /mounted-workload "$WORKLOAD_DIR"
  MEMPROF_PROFILE=1 php -d extension=memprof -d memory_limit=-1 \
    "$WORKLOAD_DIR/profile-memory.php" /out/memprof.callgrind \
    "$WORKLOAD_DIR/composer" "$WORKLOAD_DIR"
'

# run function for copy_from_run: $1=dir  $2=side
run_memprof() {
  local dir=$1 side=$2
  setup_workload "$side" || return 1
  fetch_asset "memprof $MEMPROF_VERSION" \
    "https://pecl.php.net/get/memprof-$MEMPROF_VERSION.tgz" \
    "$MEMPROF_SHA256" "$dir/extension.tgz" || return 1

  notice "Profiling composer dump-autoload using memprof ($side)"
  DOCKER_IMAGE="$PHP_8_4_IMAGE" docker_capture "$dir" "$MEMPROF_SCRIPT" \
    -v "$WORKLOAD_DIR:/mounted-workload:ro" \
    -e EXTENSION_DIR=. -e EXTENSION_PACKAGES=libjudy-dev \
    -e WORKLOAD_DIR="$WORKLOAD_DIR"
}

for side in base current; do
  try emit "$GENERATED_INPUTS/php.xhprof.$side.xhprof" \
    copy_from_run xhprof.xhprof run_xhprof "$side"
  try emit "$GENERATED_INPUTS/php.xhprof.sampled.$side.xhprof" \
    copy_from_run xhprof-sampled.xhprof run_xhprof "$side"
  try emit "$GENERATED_INPUTS/php.tideways.$side.xhprof" \
    copy_from_run tideways.xhprof run_tideways "$side"
  try emit "$GENERATED_INPUTS/php.tideways.alloc.$side.xhprof" \
    copy_from_run tideways-alloc.xhprof run_tideways "$side"
  try emit "$GENERATED_INPUTS/php.xdebug.$side.callgrind" \
    copy_from_run xdebug.callgrind run_xdebug "$side"
  try emit "$GENERATED_INPUTS/php.memprof.$side.callgrind" \
    copy_from_run memprof.callgrind run_memprof "$side"
done

verify_pairs

exit "$status"
