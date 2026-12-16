#!/usr/bin/env bash
# py-spy crashes intermittently (SIGABRT) sampling the short-lived Black process
# on macOS, so its captures run in a Linux container with SYS_PTRACE, which
# needs no sudo.

cd "$(dirname "$0")/../.." || exit 1
source scripts/inputs/_common.sh

PY_SPY_VERSION="0.4.0"
# memray 1.19 writes capture version 12 and 1.20 writes version 13, so the
# captures cover both header versions the parser reads.
MEMRAY_V12_VERSION="1.19.3"
MEMRAY_V13_VERSION="1.20.0"
PYINSTRUMENT_VERSION="5.1.3"
YAPPI_VERSION="1.7.6"
VIZTRACER_VERSION="1.1.1"
# Base and current profile consecutive Black releases, and the Hypothesis
# captures consecutive Hypothesis releases, so a diff compares two versions of
# the same code.
declare -A BLACK_VERSION=([base]="24.8.0" [current]="24.10.0")

# Black formats CPython's own _pydecimal.py as a real, sizeable workload.
CPYTHON_VERSION="3.13.2"
TARGET="$REPO/scripts/inputs/assets/python/_pydecimal.py"
TARGET_URL="https://raw.githubusercontent.com/python/cpython/v$CPYTHON_VERSION/Lib/_pydecimal.py"
TARGET_SHA256="87a3372df4c4269adcdac5725e04675d306abcfa8d65e8dda59c1846e3d202ac"
# viztracer writes an event per function call, so its capture formats CPython's
# decimal.py, which is 3 KB instead of 230 KB.
SMALL_TARGET="$REPO/scripts/inputs/assets/python/decimal.py"
SMALL_TARGET_URL="https://raw.githubusercontent.com/python/cpython/v$CPYTHON_VERSION/Lib/decimal.py"
SMALL_TARGET_SHA256="ed070025c9742f71f7ea92ec1a3d24f85b3199dd79b9d15a141716154e647989"

fetch_pydecimal() {
  fetch_asset "CPython $CPYTHON_VERSION _pydecimal.py" \
    "$TARGET_URL" "$TARGET_SHA256" "$TARGET"
}

# run function for copy_from_run: $1=dir  $2=side
run_py_spy() {
  local dir=$1 side=$2
  fetch_pydecimal || return 1
  cp "$TARGET" "$dir/_pydecimal.py" || return 1

  notice "Profiling black with py-spy ($side)"
  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends python3 python3-venv python3-pip

      python3 -m venv /venv
      /venv/bin/pip install --quiet "py-spy==$PY_SPY_VERSION" "black==$BLACK_VERSION"

      # Each capture formats a fresh copy of the input so Black always has work.
      # --idle adds off-CPU samples for the wall-clock profile. py-spy
      # occasionally races Black at exit ("No child process"), so retry.
      cap() {
        local out=$1 fmt=$2 n
        shift 2
        for n in 1 2 3; do
          cp /out/_pydecimal.py /tmp/work.py
          /venv/bin/py-spy record -o "$out" -f "$fmt" "$@" \
            -- /venv/bin/python -m black /tmp/work.py && return 0
          echo "py-spy attempt $n failed; retrying" >&2
        done
        return 1
      }
      # Without --full-filenames, the raw format shortens each path to its
      # package, hiding the directory that identifies installed code.
      cap /out/cpu.collapsed raw --full-filenames
      cap /out/cpu.speedscope.json speedscope
      cap /out/wall.collapsed raw --full-filenames --idle
      # --function writes the first line of each function in place of the
      # executing line, in the same "name (file:line)" shape, so one function
      # is one frame string.
      cap /out/function.collapsed raw --full-filenames --function
      cap /out/function.speedscope.json speedscope --function
    ' --cap-add SYS_PTRACE \
    -e PY_SPY_VERSION="$PY_SPY_VERSION" \
    -e BLACK_VERSION="${BLACK_VERSION[$side]}"
}

# py-spy unwinds native stacks (`--native`) on x86_64 Linux only, and reads a
# single bogus address from a process Rosetta emulates, so the native captures
# run in the emulated x86_64 VM. They record the C frames between the Python
# ones: Black's mypyc-compiled modules, libc, and the frames py-spy cannot
# symbolicate, which it writes with the path `?`. Emulation slows Black
# tenfold, and each sample pauses the emulated process for longer still,
# so the captures sample at 10 Hz to record about as many samples as the other
# py-spy inputs do at 100 Hz. One VM runs both sides' captures, since booting
# and installing into it takes minutes.
#
# run function for copy_from_run: $1=dir
run_native() {
  local dir=$1
  mkdir "$dir/base" "$dir/current" || return 1
  fetch_pydecimal || return 1
  cp "$TARGET" "$dir/_pydecimal.py" || return 1

  notice "Profiling black with py-spy --native (base and current)"
  x86_64_vm_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends python3 python3-venv python3-pip

      python3 -m venv /venv
      /venv/bin/pip install --quiet "py-spy==$PY_SPY_VERSION"

      # Each capture formats a fresh copy of the input so Black always has work.
      # Because py-spy runs Black as the SSH user, the copy is world-readable.
      # py-spy exits 0 when Black fails, and an empty capture counts as a
      # failure instead. It also occasionally races Black at exit ("No child
      # process"), so retry.
      cap() {
        local out=$1 fmt=$2 n
        shift 2
        for n in 1 2 3; do
          install -m 644 /out/_pydecimal.py /tmp/work.py
          if /venv/bin/py-spy record -o "$out" -f "$fmt" --native --rate 10 "$@" \
              -- /venv/bin/python -m black /tmp/work.py 2>&1 | tee /tmp/py-spy.log \
            && ! grep -q "Samples: 0 " /tmp/py-spy.log; then
            return 0
          fi
          echo "py-spy attempt $n failed; retrying" >&2
        done
        return 1
      }
      # Each side installs its Black into one environment, so both record the
      # same paths.
      for side in base current; do
        version=BLACK_VERSION_$side
        /venv/bin/pip install --quiet "black==${!version}"
        cap /out/$side/native.collapsed raw --full-filenames
        cap /out/$side/native.speedscope.json speedscope
      done
    ' PY_SPY_VERSION="$PY_SPY_VERSION" \
    BLACK_VERSION_base="${BLACK_VERSION[base]}" \
    BLACK_VERSION_current="${BLACK_VERSION[current]}"
}

# memray traces every allocation Black makes, in both capture file formats: the
# default one record per allocation, and the smaller `--aggregate` one holding
# each call stack's peak and leaked totals.
#
# Black is installed from a checkout rather than from PyPI, so its frames use
# the paths of its own sources instead of an installed package's. That is how a
# project being worked on appears, and it keeps its code out of the third-party
# category.
#
# run function for copy_from_run: $1=dir  $2=side
run_memray() {
  local dir=$1 side=$2
  fetch_pydecimal || return 1
  cp "$TARGET" "$dir/_pydecimal.py" || return 1

  notice "Profiling black with memray ($side)"
  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends python3 python3-venv python3-pip git

      git clone --quiet --depth 1 --branch "$BLACK_VERSION" \
        https://github.com/psf/black /src/black

      python3 -m venv /venv
      /venv/bin/pip install --quiet "memray==$MEMRAY_V12_VERSION"
      /venv/bin/pip install --quiet -e /src/black

      # Each memray release needs its own environment because it installs its
      # own extension module.
      python3 -m venv /venv13
      /venv13/bin/pip install --quiet "memray==$MEMRAY_V13_VERSION"
      /venv13/bin/pip install --quiet -e /src/black

      # Each capture formats a fresh copy of the input so Black always has work.
      cap() {
        cp /out/_pydecimal.py /tmp/work.py
        "$1"/bin/memray run --force -o "$2" "${@:3}" -m black /tmp/work.py
      }
      cap /venv /out/default.memray.bin
      cap /venv /out/aggregated.memray.bin --aggregate
      # --native unwinds the C stack under each Python frame, recording the
      # allocator and interpreter frames the default capture leaves out.
      cap /venv /out/native.memray.bin --native
      cap /venv13 /out/v13.memray.bin
    ' -e MEMRAY_V12_VERSION="$MEMRAY_V12_VERSION" \
    -e MEMRAY_V13_VERSION="$MEMRAY_V13_VERSION" \
    -e BLACK_VERSION="${BLACK_VERSION[$side]}"
}

# CPython 3.10 encodes a code object's line table differently from both 3.11
# and 3.9, so one capture traces Black under the official 3.10 image.
MEMRAY_PY310_IMAGE="python:3.10.22-slim-bookworm"

# run function for copy_from_run: $1=dir  $2=side
run_memray_py310() {
  local dir=$1 side=$2
  fetch_pydecimal || return 1
  cp "$TARGET" "$dir/_pydecimal.py" || return 1

  notice "Profiling black with memray under Python 3.10 ($side)"
  DOCKER_IMAGE="$MEMRAY_PY310_IMAGE" docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends git

      git clone --quiet --depth 1 --branch "$BLACK_VERSION" \
        https://github.com/psf/black /src/black

      python -m venv /venv
      /venv/bin/pip install --quiet "memray==$MEMRAY_V13_VERSION"
      /venv/bin/pip install --quiet -e /src/black

      cp /out/_pydecimal.py /tmp/work.py
      /venv/bin/memray run --force -o /out/py310.memray.bin -m black /tmp/work.py
    ' -e MEMRAY_V13_VERSION="$MEMRAY_V13_VERSION" \
    -e BLACK_VERSION="${BLACK_VERSION[$side]}"
}

# pyinstrument samples from inside the interpreter and exports speedscope with
# its default frame selection, which keeps the frames above pyinstrument's 1%
# threshold and absorbs the rest into their parents. --show-all keeps every
# frame, but it sometimes exports a tree covering a few milliseconds instead
# of the whole run, so no input uses it.
#
# Black is installed from a checkout for the same reason memray's capture
# installs one, and because pyinstrument hides installed-package frames by
# default.
#
# run function for copy_from_run: $1=dir  $2=side
run_pyinstrument() {
  local dir=$1 side=$2
  fetch_pydecimal || return 1
  cp "$TARGET" "$dir/_pydecimal.py" || return 1

  notice "Profiling black with pyinstrument ($side)"
  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends python3 python3-venv python3-pip git

      git clone --quiet --depth 1 --branch "$BLACK_VERSION" \
        https://github.com/psf/black /src/black

      python3 -m venv /venv
      /venv/bin/pip install --quiet "pyinstrument==$PYINSTRUMENT_VERSION"
      /venv/bin/pip install --quiet -e /src/black

      # The capture formats a fresh copy of the input so Black always has work.
      #
      # Black runs as its console script rather than as "-m black". Under
      # "-m", pyinstrument trims the leading runpy frames by descending into
      # the first child of each. That child is the import subtree rather than
      # the module body, so the speedscope export covers only the imports.
      cp /out/_pydecimal.py /tmp/work.py
      /venv/bin/pyinstrument -r speedscope -o /out/default.speedscope.json \
        /venv/bin/black /tmp/work.py
    ' -e PYINSTRUMENT_VERSION="$PYINSTRUMENT_VERSION" \
    -e BLACK_VERSION="${BLACK_VERSION[$side]}"
}

# Every profiler that writes pstats from inside the interpreter, in one container.
#
# cProfile runs Black as a module, and the others as its console script. The
# pure-Python `profile` names its outermost call with the script's code object,
# which marshal encodes unlike every other value of a pstats file. yappi writes C
# functions only under -b. The tracing profilers slow Black severalfold.
#
# Black is installed from a checkout for the same reason memray's capture
# installs one.
#
# run function for copy_from_run: $1=dir  $2=side
run_pstats() {
  local dir=$1 side=$2
  fetch_pydecimal || return 1
  cp "$TARGET" "$dir/_pydecimal.py" || return 1

  notice "Profiling black with the pstats profilers ($side)"
  docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends python3 python3-venv python3-pip git

      git clone --quiet --depth 1 --branch "$BLACK_VERSION" \
        https://github.com/psf/black /src/black

      python3 -m venv /venv
      /venv/bin/pip install --quiet "yappi==$YAPPI_VERSION" \
        "pyinstrument==$PYINSTRUMENT_VERSION"
      /venv/bin/pip install --quiet -e /src/black

      # Each capture formats a fresh copy of the input so Black always has work.
      cap() {
        cp /out/_pydecimal.py /tmp/work.py
        "$@" /tmp/work.py
      }
      cap /venv/bin/python -m cProfile -o /out/cprofile.pstats -m black
      cap /venv/bin/python -m profile -o /out/profile.pstats /venv/bin/black
      cap /venv/bin/yappi -b -o /out/yappi.pstats /venv/bin/black
      cap /venv/bin/pyinstrument -r pstats -o /out/pyinstrument.pstats \
        /venv/bin/black
    ' -e YAPPI_VERSION="$YAPPI_VERSION" \
    -e PYINSTRUMENT_VERSION="$PYINSTRUMENT_VERSION" \
    -e BLACK_VERSION="${BLACK_VERSION[$side]}"
}

PYTHON_IMAGE="python:3.13.18-slim-bookworm"

# viztracer traces the calls Black makes once it is imported, because the
# imports would take most of the trace. By default the trace embeds the source
# of every file with a traced function, whose comments contain the email
# addresses of CPython's authors.
#
# Black is installed from a checkout for the same reason memray's capture
# installs one.
#
# run function for copy_from_run: $1=dir  $2=side
run_viztracer() {
  local dir=$1 side=$2
  fetch_asset "CPython $CPYTHON_VERSION decimal.py" \
    "$SMALL_TARGET_URL" "$SMALL_TARGET_SHA256" "$SMALL_TARGET" || return 1
  cp "$SMALL_TARGET" "$dir/decimal.py" || return 1

  notice "Profiling black with viztracer ($side)"
  DOCKER_IMAGE="$PYTHON_IMAGE" docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends git ca-certificates

      git clone --quiet --depth 1 --branch "$BLACK_VERSION" \
        https://github.com/psf/black /src/black

      python -m venv /venv
      /venv/bin/pip install --quiet "viztracer==$VIZTRACER_VERSION" -e /src/black

      cat >/tmp/trace.py <<EOF
import black
from viztracer import VizTracer

with VizTracer(output_file="/out/trace.json", file_info=False):
    black.main(["/tmp/work.py"], standalone_mode=False)
EOF
      cp /out/decimal.py /tmp/work.py
      /venv/bin/python /tmp/trace.py
    ' -e VIZTRACER_VERSION="$VIZTRACER_VERSION" \
    -e BLACK_VERSION="${BLACK_VERSION[$side]}"
}

# torch runs the operators the profiler records, so each side installs its own
# release.
declare -A TORCH_VERSION=([base]="2.14.1" [current]="2.15.0")
NUMPY_VERSION="2.5.5"
NANOGPT_REPO="https://github.com/karpathy/nanoGPT"
NANOGPT_REV="3adf61e154c3fe3fca428ad6bc3818b27a3b8291"

# nanoGPT's bench.py trains GPT-2 (124M parameters) under the PyTorch profiler
# and exports the trace of five of its training steps. On a machine without a
# GPU, it can only train on tokens it draws at random, and a small batch keeps a
# step short.
#
# The trace records the host's name, so the container sets a fixed one.
#
# run function for copy_from_run: $1=dir  $2=side
run_pytorch() {
  local dir=$1 side=$2

  notice "Profiling nanoGPT with the PyTorch profiler ($side)"
  DOCKER_IMAGE="$PYTHON_IMAGE" docker_capture "$dir" '
      export DEBIAN_FRONTEND=noninteractive

      apt-get update -qq
      apt-get install -y -qq --no-install-recommends git ca-certificates

      git init --quiet /src/nanoGPT
      cd /src/nanoGPT
      git fetch --quiet --depth 1 "$NANOGPT_REPO" "$NANOGPT_REV"
      git -c advice.detachedHead=false checkout --quiet FETCH_HEAD

      python -m venv /venv
      /venv/bin/pip install --quiet "numpy==$NUMPY_VERSION"
      /venv/bin/pip install --quiet "torch==$TORCH_VERSION" \
        --index-url https://download.pytorch.org/whl/cpu

      /venv/bin/python bench.py --profile=True --device=cpu --dtype=float32 \
        --compile=False --real_data=False --batch_size=2 --block_size=64
      mv bench_log/*.pt.trace.json /out/trace.json
    ' --hostname profiler-md \
    -e OMP_NUM_THREADS=4 \
    -e NANOGPT_REPO="$NANOGPT_REPO" \
    -e NANOGPT_REV="$NANOGPT_REV" \
    -e NUMPY_VERSION="$NUMPY_VERSION" \
    -e TORCH_VERSION="${TORCH_VERSION[$side]}"
}

# Tachyon is the sampling profiler CPython 3.15 ships in its standard library.
# It reads the profiled interpreter's memory from outside the process. On macOS
# that requires root (task_for_pid), so the captures run in the official Python
# 3.15 image instead of under sudo on the host. They add SYS_PTRACE because the
# default seccomp profile permits process_vm_readv only with it. Black publishes
# no compiled wheel for 3.15 yet, so its frames are the pure-Python ones.
TACHYON_PYTHON_IMAGE="python:3.15.0rc1-trixie"
declare -A HYPOTHESIS_VERSION=([base]="6.165.10" [current]="6.165.11")
PYTEST_VERSION="9.1.1"

# The sampling modes to capture Black under, and the sampling options that
# change which frames a call stack contains, each in the default wall mode.
# `--all-threads` roots call stacks at every thread's `tid:` frame instead of
# the main thread's alone, and `--native` inserts a bare `<native>` frame where
# the interpreter was running non-Python code.
TACHYON_BLACK_CONFIGS=(
  "wall --mode wall"
  "cpu --mode cpu"
  "gil --mode gil"
  "all-threads --all-threads"
  "native --native"
)

# run function for copy_from_run: $1=dir  $2=side  $3=output format
run_tachyon() {
  local dir=$1 side=$2 format=$3
  fetch_pydecimal || return 1
  cp "$TARGET" "$dir/_pydecimal.py" || return 1

  notice "Profiling black with tachyon --$format ($side)"
  DOCKER_IMAGE="$TACHYON_PYTHON_IMAGE" docker_capture "$dir" '
      python -m venv /venv
      /venv/bin/pip install --quiet "black==$BLACK_VERSION"

      # Each capture formats a fresh copy of the input so Black always has work.
      while read -r config flags; do
        cp /out/_pydecimal.py /tmp/work.py
        # shellcheck disable=SC2086
        /venv/bin/python -m profiling.sampling run $flags "--$FORMAT" \
          -o "/out/$config.$FORMAT" -m black /tmp/work.py
      done <<<"$TACHYON_CONFIGS"

      cp /out/_pydecimal.py /tmp/work.py
      /venv/bin/python -m profiling.sampling run --gecko \
        -o /out/gecko.json -m black /tmp/work.py
    ' --cap-add SYS_PTRACE \
    -e BLACK_VERSION="${BLACK_VERSION[$side]}" \
    -e FORMAT="$format" \
    -e TACHYON_CONFIGS="$(printf '%s\n' "${TACHYON_BLACK_CONFIGS[@]}")"
}

# Exception mode keeps a sample only while the thread has an exception in
# flight or an `except` block on its base exception stack. A Black run produces
# none because its handlers `continue` or re-raise at once, and the ones in
# generators set the generator's own exception stack. The capture profiles
# Hypothesis's shrink-quality tests instead. Each shrink step re-runs the
# failing example, and the engine formats its traceback inside the `except`
# block that caught it.
#
# run function for copy_from_run: $1=dir  $2=side
run_tachyon_exception() {
  local dir=$1 side=$2

  notice "Profiling the hypothesis shrink-quality tests with tachyon --mode exception ($side)"
  DOCKER_IMAGE="$TACHYON_PYTHON_IMAGE" docker_capture "$dir" '
      python -m venv /venv
      /venv/bin/pip install --quiet "hypothesis==$HYPOTHESIS_VERSION" "pytest==$PYTEST_VERSION"

      git -c advice.detachedHead=false clone --quiet --depth 1 \
        --branch "v$HYPOTHESIS_VERSION" \
        https://github.com/HypothesisWorks/hypothesis /src/hypothesis
      cd /src/hypothesis/hypothesis

      /venv/bin/python -m profiling.sampling run --mode exception --collapsed \
        -o /out/exception.collapsed \
        -m pytest -q -p no:cacheprovider tests/quality/test_shrink_quality.py
    ' --cap-add SYS_PTRACE \
    -e HYPOTHESIS_VERSION="${HYPOTHESIS_VERSION[$side]}" \
    -e PYTEST_VERSION="$PYTEST_VERSION"
}

ensure_docker

for side in base current; do
  try emit "$GENERATED_INPUTS/python.py-spy.cpu.$side.collapsed" \
    copy_from_run cpu.collapsed run_py_spy "$side"
  try emit "$GENERATED_INPUTS/python.py-spy.cpu.$side.speedscope.json" \
    copy_from_run cpu.speedscope.json run_py_spy "$side"
  try emit "$GENERATED_INPUTS/python.py-spy.wall.$side.collapsed" \
    copy_from_run wall.collapsed run_py_spy "$side"
  try emit "$GENERATED_INPUTS/python.py-spy.function.$side.collapsed" \
    copy_from_run function.collapsed run_py_spy "$side"
  try emit "$GENERATED_INPUTS/python.py-spy.function.$side.speedscope.json" \
    copy_from_run function.speedscope.json run_py_spy "$side"
  try emit "$GENERATED_INPUTS/python.py-spy.native.$side.collapsed" \
    copy_from_run "$side/native.collapsed" run_native
  try emit "$GENERATED_INPUTS/python.py-spy.native.$side.speedscope.json" \
    copy_from_run "$side/native.speedscope.json" run_native
  try emit "$GENERATED_INPUTS/python.memray.$side.memray.bin" \
    copy_from_run default.memray.bin run_memray "$side"
  try emit "$GENERATED_INPUTS/python.memray.aggregated.$side.memray.bin" \
    copy_from_run aggregated.memray.bin run_memray "$side"
  try emit "$GENERATED_INPUTS/python.memray.native.$side.memray.bin" \
    copy_from_run native.memray.bin run_memray "$side"
  try emit "$GENERATED_INPUTS/python.memray.v13.$side.memray.bin" \
    copy_from_run v13.memray.bin run_memray "$side"
  try emit "$GENERATED_INPUTS/python.memray.py310.$side.memray.bin" \
    copy_from_run py310.memray.bin run_memray_py310 "$side"
  try emit "$GENERATED_INPUTS/python.pyinstrument.$side.speedscope.json" \
    copy_from_run default.speedscope.json run_pyinstrument "$side"
  for profiler in cprofile profile yappi pyinstrument; do
    try emit "$GENERATED_INPUTS/python.$profiler.$side.pstats" \
      copy_from_run "$profiler.pstats" run_pstats "$side"
  done
  try emit "$GENERATED_INPUTS/python.viztracer.$side.trace-event.json" \
    copy_from_run trace.json run_viztracer "$side"
  try emit "$GENERATED_INPUTS/python.pytorch.$side.trace-event.json" \
    copy_from_run trace.json run_pytorch "$side"
  for config in "${TACHYON_BLACK_CONFIGS[@]%% *}"; do
    try emit "$GENERATED_INPUTS/python.tachyon.$config.$side.collapsed" \
      copy_from_run "$config.collapsed" run_tachyon "$side" collapsed
  done
  for config in wall native; do
    try emit "$GENERATED_INPUTS/python.tachyon.$config.$side.pstats" \
      copy_from_run "$config.pstats" run_tachyon "$side" pstats
  done
  try emit "$GENERATED_INPUTS/python.tachyon.$side.firefox-profile.json" \
    copy_from_run gecko.json run_tachyon "$side"
  try emit "$GENERATED_INPUTS/python.tachyon.exception.$side.collapsed" \
    copy_from_run exception.collapsed run_tachyon_exception "$side"
done

verify_pairs

exit "$status"
