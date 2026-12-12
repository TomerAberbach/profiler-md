#!/usr/bin/env bash

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

JSON_FORTRAN_REPO="https://github.com/jacobwilliams/json-fortran"
# Base and current profile consecutive json-fortran releases, so a diff
# compares two versions of the same code.
declare -A JSON_FORTRAN_TAG=([base]="8.5.2" [current]="9.0.0")

profile="$REPO/scripts/inputs/assets/fortran/profile.f90"

# run function for copy_from_run: $1=dir  $2=side
run_gperftools() {
  local dir=$1 side=$2
  # Stage the workload and its input where the container can read them.
  fetch_twitter_json || return 1
  cp "$profile" "$TWITTER_JSON" "$dir" || return 1

  stage_container_pprof "$dir" || return 1

  notice "Profiling json-fortran with gperftools ($side)"

  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends \
        google-perftools libgoogle-perftools-dev llvm \
        gfortran git ca-certificates

      git clone --depth 1 --branch "'"${JSON_FORTRAN_TAG[$side]}"'" \
        "'"$JSON_FORTRAN_REPO"'" /src/json-fortran

      # Compile the library sources in dependency order, then the workload
      # against them. Frame pointers let gperftools walk the stack, and -g adds
      # source locations to the frames. -DINT64 widens json-fortran integers to
      # 64 bits, which tweet IDs need.
      mkdir -p /build
      cd /build
      FFLAGS="-O2 -g -fno-omit-frame-pointer -DINT64"
      for source in json_kinds json_parameters json_string_utilities \
                    json_value_module json_file_module json_module; do
        gfortran $FFLAGS -c "/src/json-fortran/src/$source.F90"
      done
      gfortran $FFLAGS -o /out/binary /out/profile.f90 /build/*.o

      LIBPROFILER=$(find / -name "libprofiler.so*" -print -quit 2>/dev/null)
      LIBTCMALLOC=$(find / -name "libtcmalloc.so*" -print -quit 2>/dev/null)
      if [[ -z "$LIBPROFILER" ]]; then
        echo "libprofiler.so not found" >&2
        exit 1
      fi
      if [[ -z "$LIBTCMALLOC" ]]; then
        echo "libtcmalloc.so not found" >&2
        exit 1
      fi

      # 1 kHz sampling, against the 100 Hz default, gives a denser profile. 200
      # passes keep the recording a few seconds long.
      CPUPROFILE=/out/cpu.raw CPUPROFILE_FREQUENCY=1000 LD_PRELOAD="$LIBPROFILER" \
        /out/binary /out/twitter.json 200

      # tcmalloc dumps numbered heap.NNNN.heap files. Parsing allocates a node
      # per JSON value, so dump every 256 MB rather than leaving thousands of dumps behind. Keeping the first
      # dump captures both sides at the same allocated volume, so their diff
      # reflects the workload instead of where each run stopped.
      # libc lacks frame pointers, so the default frame pointer walk continues
      # past the program'"'"'s entry into invalid frames. The libgcc unwinder reads
      # unwind tables instead, so it walks through libc.
      TCMALLOC_STACKTRACE_METHOD=libgcc HEAPPROFILE=/out/heap LD_PRELOAD="$LIBTCMALLOC" \
        HEAP_PROFILE_ALLOCATION_INTERVAL=268435456 \
        /out/binary /out/twitter.json 200
      cp "$(ls -1 /out/heap.*.heap | sort | head -n1)" /out/heap.raw
    '"$SYMBOLIZE_GPERFTOOLS_PROFILES"
}

ensure_docker

for side in base current; do
  try emit "$GENERATED_INPUTS/fortran.gperftools.cpu.$side.pprof"  copy_from_run cpu.pprof run_gperftools "$side"
  try emit "$GENERATED_INPUTS/fortran.gperftools.heap.$side.pprof" copy_from_run heap.pprof run_gperftools "$side"
done

verify_pairs

exit "$status"
