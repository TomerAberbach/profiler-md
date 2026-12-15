#!/usr/bin/env bash

# A workload script sources this after _common.sh, then defines:
#
#   JVM_LANGUAGE      the generated-input filename prefix (e.g. `java`)
#   JVM_WORKLOAD      the notice phrase naming the workload (e.g. `Renaissance`)
#   run_jvm_workload  runs the workload once. $1 and $2 are the capture config
#                     and the input's extension, for workloads that shrink
#                     high-volume captures like nativemem. $3 is the side, for
#                     workloads that run a different version per side. The
#                     remaining arguments are JVM args to pass through
#
# and calls `emit_jvm_captures` followed by `verify_pairs`. A workload that also
# captures a heap dump sets:
#
#   JVM_HEAP_DUMP         capture a heap dump under the `heap` config
#   JVM_HEAP_DUMP_WARMUP  seconds to let that run work before dumping it
#                         (15 by default)
#
# A workload script that also captures JFR recordings with truncated stack
# traces sets:
#
#   JVM_TRUNCATED_JFR     capture the JDK_JFR_TRUNCATED_CONFIGS
#
# A workload script that also captures collapsed stacks under each garbage
# collector but G1, the JVM's default, sets:
#
#   JVM_COLLECTORS        capture the AP_COLLECTOR_CONFIGS
#
# A workload script that also captures the JVM's log of each garbage collector
# sets:
#
#   JVM_GC_LOGS           capture the GC_LOG_CONFIGS

# Resolves libasyncProfiler once per run. Call it directly rather than in a
# command substitution, whose subshell would discard the memoization.
ap_lib=""
ensure_ap_lib() {
  [[ -n "$ap_lib" ]] && return 0
  [[ -n "${ASYNC_PROFILER_HOME:-}" ]] \
    || { echo "ASYNC_PROFILER_HOME must point at the async-profiler install" >&2; return 1; }
  local lib
  lib="$(find "$ASYNC_PROFILER_HOME" -name 'libasyncProfiler.*' \
    \( -name '*.so' -o -name '*.dylib' \) -print -quit 2>/dev/null)"
  [[ -n "$lib" ]] || { echo "libasyncProfiler not found under $ASYNC_PROFILER_HOME" >&2; return 1; }
  ap_lib="$lib"
}

# Without a sampling interval, nativemem records every malloc and free, and a
# JVM's startup alone fills about 75 MB of stack traces. A 256 KiB interval
# records an allocation for each 256 KiB the program allocates.
declare -A AP_EVENT=(
  [cpu]="event=cpu"
  [wall]="event=wall"
  [alloc]="event=alloc"
  [live]="event=alloc,live"
  [nativemem]="event=nativemem,nativemem=256k"
  [lock]="event=lock,lock=0"
  [all]="event=cpu,event=alloc,event=lock,lock=0"
)
AP_JFR_CONFIGS=(cpu wall alloc live nativemem lock all)

# `settings=none` records only the events a config names, so each config holds
# the one profile it names. A compiler or analyzer contends only briefly, so the
# lock config records every contention. The `profile` template also records the
# JVM's environment variables and the machine's whole process list, so `all`
# disables them. profiler-md reads neither event.
declare -A JDK_JFR_OPTS=(
  [cpu]="settings=none,+jdk.ExecutionSample#enabled=true,+jdk.ExecutionSample#period=10ms,+jdk.NativeMethodSample#enabled=true,+jdk.NativeMethodSample#period=10ms"
  [alloc]="settings=none,+jdk.ObjectAllocationSample#enabled=true,+jdk.ObjectAllocationSample#throttle=150/s"
  [live]="settings=none,+jdk.OldObjectSample#enabled=true,+jdk.OldObjectSample#stackTrace=true"
  [lock]="settings=none,+jdk.JavaMonitorEnter#enabled=true,+jdk.JavaMonitorEnter#threshold=0ms,+jdk.ThreadPark#enabled=true,+jdk.ThreadPark#threshold=0ms"
  [all]="settings=profile,+jdk.InitialEnvironmentVariable#enabled=false,+jdk.SystemProcess#enabled=false,+jdk.JavaMonitorEnter#threshold=0ms,+jdk.ThreadPark#threshold=0ms"
)
JDK_JFR_CONFIGS=(cpu alloc live lock all)

# These configs record at Flight Recorder's default stack depth, which marks
# the workloads' deeper traces truncated, so they record truncated traces beside
# complete ones.
declare -A JDK_JFR_TRUNCATED_STACK_DEPTH=([cpu-stackdepth-64]=64)
JDK_JFR_OPTS[cpu-stackdepth-64]="${JDK_JFR_OPTS[cpu]}"
JDK_JFR_TRUNCATED_CONFIGS=(cpu-stackdepth-64)

# Flight Recorder records the innermost 64 frames of a stack trace by default,
# and marks a deeper trace truncated. The workloads' stacks run deeper, so a
# truncated trace lacks its outermost callers. 2048 matches the depth
# async-profiler records by default.
JDK_JFR_STACK_DEPTH=2048

# A JFR recording holds the JVM's command line, so a JFR capture writes to
# WORKDIR and moves the recording into place, and the recording names no path in
# the checkout.
capture_path() {
  echo "$WORKDIR/$(basename "$1")"
}

# capture_fn for emit: $1=out  $2=side  $3=config  $4=event-spec
capture_ap_jfr() {
  local out=$1 side=$2 cfg=$3 event_spec=$4 capture
  capture="$(capture_path "$out")"
  ensure_ap_lib || return 1
  notice "Profiling $JVM_WORKLOAD using async-profiler JFR ($side, $event_spec)"
  run_jvm_workload "$cfg" jfr "$side" "-agentpath:$ap_lib=start,$event_spec,file=$capture,jfr" \
    || return 1
  mv "$capture" "$out"
}

# The collapsed format holds one event type, so each config records one.
declare -A AP_COLLAPSED_OPTS=(
  [cpu]="event=cpu"
  [alloc]="event=alloc"
  [cpu-threads-ann-sig]="event=cpu,threads,ann,sig"
  [cpu-dot]="event=cpu,dot"
  [alloc-dot]="event=alloc,dot"
)
AP_COLLAPSED_CONFIGS=(cpu alloc cpu-threads-ann-sig cpu-dot alloc-dot)

declare -A AP_COLLECTOR_JVM_ARGS=(
  [cpu-parallel-gc]="-XX:+UseParallelGC"
  [cpu-serial-gc]="-XX:+UseSerialGC"
  [cpu-shenandoah-gc]="-XX:+UseShenandoahGC"
  [cpu-z-gc]="-XX:+UseZGC"
  [cpu-z-generational-gc]="-XX:+UseZGC -XX:+ZGenerational"
)
AP_COLLECTOR_CONFIGS=(cpu-parallel-gc cpu-serial-gc cpu-shenandoah-gc cpu-z-gc cpu-z-generational-gc)
for cfg in "${AP_COLLECTOR_CONFIGS[@]}"; do
  AP_COLLAPSED_OPTS[$cfg]="event=cpu"
done

# capture_fn for emit: $1=out  $2=side  $3=config  $4=agent options
capture_ap_collapsed() {
  local out=$1 side=$2 cfg=$3 opts=$4 collector_args
  read -ra collector_args <<<"${AP_COLLECTOR_JVM_ARGS[$cfg]:-}"
  ensure_ap_lib || return 1
  notice "Profiling $JVM_WORKLOAD using async-profiler collapsed ($side, $opts)"
  run_jvm_workload "$cfg" collapsed "$side" "-agentpath:$ap_lib=start,$opts,file=$out,collapsed" \
    "${collector_args[@]}"
}

# The JVMs running now, one PID per line, excluding the `jcmd` process listing
# them. A heap dump needs the workload's PID, and `jcmd -l` is how a JVM is
# discovered whichever launcher started it (`java`, `kotlinc`, or a compile
# daemon).
jvm_pids() {
  jcmd -l 2>/dev/null | grep -v 'sun\.tools\.jcmd\.JCmd' | awk '{print $1}' | sort
}

HEAP_DUMP_STARTUP_TIMEOUT=180

# capture_fn for emit: $1=out  $2=side
#
# Dumps the heap of a JVM running the workload, which a workload script keeps
# alive past JVM_HEAP_DUMP_WARMUP seconds so the dump holds the workload's own
# data rather than the JVM's startup state.
capture_jdk_heap_dump() {
  local out=$1 side=$2 before pid="" waited=0 workload_pid
  local warmup=${JVM_HEAP_DUMP_WARMUP:-15}
  notice "Dumping $JVM_WORKLOAD's heap using jcmd ($side)"
  before="$(jvm_pids)"
  # A heap dump holds the JVM's working directory, so the workload runs from
  # WORKDIR rather than the checkout.
  (cd "$WORKDIR" && run_jvm_workload heap hprof "$side" "-XX:+UsePerfData") &
  workload_pid=$!

  while ((waited < HEAP_DUMP_STARTUP_TIMEOUT)); do
    pid="$(comm -13 <(printf '%s\n' "$before") <(jvm_pids) | head -1)"
    [[ -n "$pid" ]] && break
    sleep 1
    ((waited++))
  done
  if [[ -z "$pid" ]]; then
    echo "  NO JVM started within ${HEAP_DUMP_STARTUP_TIMEOUT}s for the heap dump" >&2
    kill "$workload_pid" 2>/dev/null
    wait "$workload_pid" 2>/dev/null
    return 1
  fi

  waited=0
  while ((waited < warmup)) && kill -0 "$pid" 2>/dev/null; do
    sleep 1
    ((waited++))
  done
  if ! kill -0 "$pid" 2>/dev/null; then
    echo "  WORKLOAD exited before its ${warmup}s warmup finished, so its heap is gone" >&2
    wait "$workload_pid" 2>/dev/null
    return 1
  fi

  # -all=false collects garbage first, so the dump holds the live heap alone.
  jcmd "$pid" GC.heap_dump -all=false "$out" >&2
  local dumped=$?
  kill "$pid" "$workload_pid" 2>/dev/null
  wait "$workload_pid" 2>/dev/null
  return "$dumped"
}

# capture_fn for emit: $1=out  $2=side  $3=config  $4=extra StartFlightRecording options
capture_jdk_jfr() {
  local out=$1 side=$2 cfg=$3 extra=$4 capture
  local depth=${JDK_JFR_TRUNCATED_STACK_DEPTH[$cfg]:-$JDK_JFR_STACK_DEPTH}
  capture="$(capture_path "$out")"
  notice "Profiling $JVM_WORKLOAD using JDK Flight Recorder ($side, $extra, stackdepth=$depth)"
  run_jvm_workload "$cfg" jfr "$side" "-XX:FlightRecorderOptions:stackdepth=$depth" \
    "-XX:StartFlightRecording=filename=$capture,$extra" \
    || return 1
  mv "$capture" "$out"
}

declare -A GC_LOG_JVM_ARGS=(
  [serial-gc]="-XX:+UseSerialGC"
  [parallel-gc]="-XX:+UseParallelGC"
  [g1-gc]="-XX:+UseG1GC"
  [shenandoah-gc]="-XX:+UseShenandoahGC"
  [z-gc]="-XX:+UseZGC"
  [z-generational-gc]="-XX:+UseZGC -XX:+ZGenerational"
)
GC_LOG_CONFIGS=(serial-gc parallel-gc g1-gc shenandoah-gc z-gc z-generational-gc)

# The JVM's default maximum is a share of the machine's memory. Under a heap this
# small, G1 also marks the old generation and ZGC also stalls allocations.
GC_LOG_MAX_HEAP=400m

# capture_fn for emit: $1=out  $2=side  $3=config
#
# The default decorators leave out the host's name.
capture_gc_log() {
  local out=$1 side=$2 cfg=$3 capture collector_args
  capture="$(capture_path "$out")"
  read -ra collector_args <<<"${GC_LOG_JVM_ARGS[$cfg]}"
  notice "Logging $JVM_WORKLOAD's garbage collections ($side, ${collector_args[*]})"
  run_jvm_workload "$cfg" gc.log "$side" "${collector_args[@]}" \
    "-Xmx$GC_LOG_MAX_HEAP" "-Xlog:gc*,safepoint:file=$capture:uptime,level,tags:filecount=0" \
    || return 1
  mv "$capture" "$out"
}

emit_jvm_captures() {
  local side cfg out
  for side in base current; do
    for cfg in "${AP_JFR_CONFIGS[@]}"; do
      out="$GENERATED_INPUTS/$JVM_LANGUAGE.async-profiler.$cfg.$side.jfr"
      try emit "$out" capture_ap_jfr "$side" "$cfg" "${AP_EVENT[$cfg]}"
    done

    local ap_collapsed_configs=("${AP_COLLAPSED_CONFIGS[@]}")
    if [[ -n "${JVM_COLLECTORS:-}" ]]; then
      ap_collapsed_configs+=("${AP_COLLECTOR_CONFIGS[@]}")
    fi
    for cfg in "${ap_collapsed_configs[@]}"; do
      out="$GENERATED_INPUTS/$JVM_LANGUAGE.async-profiler.$cfg.$side.collapsed"
      try emit "$out" capture_ap_collapsed "$side" "$cfg" "${AP_COLLAPSED_OPTS[$cfg]}"
    done

    local jdk_jfr_configs=("${JDK_JFR_CONFIGS[@]}")
    if [[ -n "${JVM_TRUNCATED_JFR:-}" ]]; then
      jdk_jfr_configs+=("${JDK_JFR_TRUNCATED_CONFIGS[@]}")
    fi
    for cfg in "${jdk_jfr_configs[@]}"; do
      out="$GENERATED_INPUTS/$JVM_LANGUAGE.jdk.$cfg.$side.jfr"
      try emit "$out" capture_jdk_jfr "$side" "$cfg" "${JDK_JFR_OPTS[$cfg]}"
    done

    # Heap dumps are opt-in. A dump holds the live heap, which under the Kotlin
    # compiler and CodeNarc grows past the 100 MB input size limit, and one
    # JVM's dump already covers a format the JVM writes the same way whichever
    # language runs on it.
    if [[ -n "${JVM_HEAP_DUMP:-}" ]]; then
      try emit "$GENERATED_INPUTS/$JVM_LANGUAGE.jdk.$side.hprof" \
        capture_jdk_heap_dump "$side"
    fi

    if [[ -n "${JVM_GC_LOGS:-}" ]]; then
      for cfg in "${GC_LOG_CONFIGS[@]}"; do
        try emit "$GENERATED_INPUTS/$JVM_LANGUAGE.jdk.$cfg.$side.gc.log" \
          capture_gc_log "$side" "$cfg"
      done
    fi
  done
}
