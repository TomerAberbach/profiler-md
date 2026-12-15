#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

# Debian bookworm ships Ruby 3.1, whose backtrace labels contain the method name
# alone. Ruby 3.4 qualifies each label with the method's owner, and rbspy
# records those labels, so the captures run on the official Ruby image instead.
DOCKER_IMAGE="ruby:3.4.11-slim-bookworm"

# Base and current profile consecutive Rails releases, so a diff compares two
# versions of the same code.
declare -A RAILS_VERSION=([base]="8.1.3.1" [current]="8.1.4")
RBSPY_VERSION="0.53.0"
RBSPY_URL="https://github.com/rbspy/rbspy/releases/download/v$RBSPY_VERSION/rbspy-aarch64-unknown-linux-musl.tar.gz"

VERNIER_VERSION="1.12.0"

STACKPROF_VERSION="0.2.28"

REQUEST_SECONDS=15
# Shorter than rbspy's run, because Vernier also writes a marker each time the
# thread releases the interpreter lock.
VERNIER_REQUEST_SECONDS=2

EXTS=(speedscope.json collapsed pprof callgrind)

assets="$REPO/scripts/inputs/assets/ruby"

# The start of a container script that creates a Rails app whose page lists
# tweets, and enters its directory.
CREATE_RAILS_APP='
      export DEBIAN_FRONTEND=noninteractive

      # Rails requires git to generate an app and a compiler for gems without a
      # prebuilt extension.
      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        curl ca-certificates git build-essential

      # A minimal app has only the request stack: no database, asset pipeline,
      # or background jobs. Generate the app under /src so its frames
      # contain a source path rather than the mount the capture is written to.
      gem install rails --version "$RAILS_VERSION" -N
      mkdir -p /src
      cd /src
      rails new app --minimal --skip-active-record --skip-asset-pipeline \
        --skip-git --skip-test --skip-docker --skip-bundle
      cd app
      # The generated Gemfile accepts any later patch release, so pin the one
      # installed above.
      sed -i "s/^gem \"rails\".*/gem \"rails\", \"$RAILS_VERSION\"/" Gemfile
      bundle install --quiet
      cp /out/statuses_controller.rb app/controllers/
      mkdir -p app/views/statuses
      cp /out/index.html.erb app/views/statuses/
      cp /out/routes.rb config/routes.rb
      cp /out/statuses.rb config/initializers/
      cp /out/twitter.json /out/profile.rb ./

      # Production mode renders like a deployed app: templates compile once and
      # the request log stays out of the profile.
      export RAILS_ENV=production SECRET_KEY_BASE_DUMMY=1 RAILS_LOG_LEVEL=warn
'

# Each side records once and renders the recording into every format. A
# partial regeneration records again, so formats emitted by separate runs come
# from separate recordings.
#
# run function for copy_from_run: $1=dir  $2=side
run_rbspy() {
  local dir=$1 side=$2
  fetch_twitter_json || return 1
  cp "$assets"/* "$TWITTER_JSON" "$dir" || return 1

  notice "Profiling rails with rbspy ($side) in docker ($DOCKER_PLATFORM)"
  docker_capture "$dir" "$CREATE_RAILS_APP"'
      # Debian lacks an rbspy package, so install the pinned linux/arm64 release
      # binary.
      curl -fsSL --retry 5 "$RBSPY_URL" -o /tmp/rbspy.tgz
      tar -xzf /tmp/rbspy.tgz -C /tmp
      install -m755 \
        "$(find /tmp -maxdepth 1 -name "rbspy*" -type f -perm -u+x | head -1)" \
        /usr/local/bin/rbspy

      rbspy record --silent \
        --raw-file /out/ruby.raw.gz \
        --format collapsed --file /out/ruby.collapsed \
        -- ruby profile.rb "$REQUEST_SECONDS"

      rbspy report --input /out/ruby.raw.gz --format speedscope --output /out/ruby.speedscope.json
      rbspy report --input /out/ruby.raw.gz --format pprof --output /out/ruby.pprof
      rbspy report --input /out/ruby.raw.gz --format callgrind --output /out/ruby.callgrind
    ' \
    --cap-add SYS_PTRACE \
    -e RBSPY_URL="$RBSPY_URL" \
    -e RAILS_VERSION="${RAILS_VERSION[$side]}" \
    -e REQUEST_SECONDS="$REQUEST_SECONDS"
}

# Both recordings of a side come from one container.
#
# run function for copy_from_run: $1=dir  $2=side
run_vernier() {
  local dir=$1 side=$2
  fetch_twitter_json || return 1
  cp "$assets"/* "$TWITTER_JSON" "$dir" || return 1

  notice "Profiling rails with vernier ($side) in docker ($DOCKER_PLATFORM)"
  docker_capture "$dir" "$CREATE_RAILS_APP"'
      bundle add vernier --version "$VERNIER_VERSION" --quiet

      bundle exec ruby -r ./config/environment -r vernier -e "
        Vernier.profile(
          mode: :wall, interval: 1000, allocation_interval: 1000,
          out: %(/out/default.json),
        ) { load %(profile.rb) }
      " "$VERNIER_REQUEST_SECONDS"
      # The objects Rails allocates while it boots and still holds once every
      # class is loaded.
      bundle exec ruby -r vernier -e "
        Vernier.profile(mode: :retained, out: %(/out/retained.json)) do
          require %(./config/environment)
          Rails.application.eager_load!
        end
      "
    ' \
    -e RAILS_VERSION="${RAILS_VERSION[$side]}" \
    -e VERNIER_VERSION="$VERNIER_VERSION" \
    -e VERNIER_REQUEST_SECONDS="$VERNIER_REQUEST_SECONDS"
}

# A dump with `raw: true` grows with every sampled call stack, to about 1 MB a
# second.
STACKPROF_SECONDS=3

# The cpu and object dumps contain per-frame totals alone, which StackProf
# records without `raw: true`. The object dump is the JSON that its CLI prints,
# and the cpu-combined dump is two dumps that its CLI combined.
#
# run function for copy_from_run: $1=dir  $2=side
run_stackprof() {
  local dir=$1 side=$2
  fetch_twitter_json || return 1
  cp "$assets"/* "$TWITTER_JSON" "$dir" || return 1

  notice "Profiling rails with StackProf ($side) in docker ($DOCKER_PLATFORM)"
  docker_capture "$dir" "$CREATE_RAILS_APP"'
      echo "gem \"stackprof\", \"$STACKPROF_VERSION\"" >>Gemfile
      bundle install --quiet
      cp /out/stackprof.rb ./

      ruby stackprof.rb wall /out/wall.stackprof 1000 raw "$STACKPROF_SECONDS"
      ruby stackprof.rb cpu /out/cpu.stackprof 1000 totals "$STACKPROF_SECONDS"
      ruby stackprof.rb object /out/object.dump 1 totals "$STACKPROF_SECONDS"
      bundle exec stackprof --json /out/object.dump >/out/object.stackprof
      for run in first second; do
        ruby stackprof.rb cpu "/out/$run.dump" 1000 totals "$STACKPROF_SECONDS"
      done
      bundle exec stackprof --dump /out/first.dump /out/second.dump \
        >/out/cpu-combined.stackprof
    ' \
    -e RAILS_VERSION="${RAILS_VERSION[$side]}" \
    -e STACKPROF_VERSION="$STACKPROF_VERSION" \
    -e STACKPROF_SECONDS="$STACKPROF_SECONDS"
}

ensure_docker

for side in base current; do
  for ext in "${EXTS[@]}"; do
    try emit "$GENERATED_INPUTS/ruby.rbspy.cpu.$side.$ext" copy_from_run "ruby.$ext" run_rbspy "$side"
  done
  try emit "$GENERATED_INPUTS/ruby.vernier.$side.firefox-profile.json" \
    copy_from_run default.json run_vernier "$side"
  try emit "$GENERATED_INPUTS/ruby.vernier.retained.$side.firefox-profile.json" \
    copy_from_run retained.json run_vernier "$side"
done

for side in base current; do
  for mode in wall cpu cpu-combined object; do
    try emit "$GENERATED_INPUTS/ruby.stackprof.$mode.$side.stackprof" copy_from_run "$mode.stackprof" run_stackprof "$side"
  done
done

verify_pairs

exit "$status"
