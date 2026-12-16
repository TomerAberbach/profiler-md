# Heap snapshot diff

Held 5.26 MiB → 5.27 MiB (+16.953 KiB, +0.3%) over 30,263 → 30,296 nodes and 93,011 → 92,928 edges, including 152 KiB from 524 unreachable nodes.

| Category           | Change |       Delta |             % |                Size |         Nodes |
| ------------------ | -----: | ----------: | ------------: | ------------------: | ------------: |
| Native             |   0.0% |         0 B | 39.1% → 39.0% |            2.06 MiB |           841 |
| Code               |  +1.0% | +16.039 KiB | 28.9% → 29.1% | 1.52 MiB → 1.54 MiB | 6,234 → 6,235 |
| Object             |   0.0% |         0 B |          8.4% |             451 KiB |         2,833 |
| Function           |   0.0% |         0 B |          7.6% |             411 KiB |         7,074 |
| Array              |    ~0% |      +120 B |          5.6% |             304 KiB | 3,796 → 3,797 |
| String             |  +0.3% |      +816 B |          5.2% |   280 KiB → 281 KiB | 6,510 → 6,541 |
| Object shape       |   0.0% |         0 B |          3.7% |             200 KiB |         1,584 |
| Internal           |   0.0% |         0 B |          1.0% |            53.2 KiB |         1,319 |
| Regular expression |   0.0% |         0 B |          0.4% |            21.3 KiB |            69 |
| Symbol             |   0.0% |         0 B |         <0.1% |                32 B |             2 |
| Synthetic          |   0.0% |         0 B |         <0.1% |                 1 B |             1 |

Paths starting with `./` or `../` are relative to `http://127.0.0.1:52789/`.

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

#### Regressions

Constructors with the largest increase in instance bytes, excluding referenced nodes. Categories account for at least 1.0% of self size on the base or the current side.

| Change |      Delta |             % |              Size |     Instances | Constructor        | Location                           |
| -----: | ---------: | ------------: | ----------------: | ------------: | ------------------ | ---------------------------------- |
|  +1.7% | +9.054 KiB | 10.0% → 10.2% | 540 KiB → 549 KiB |     586 → 587 | `js::jit::JitCode` | `<unknown>`                        |
|  +1.1% | +7.312 KiB | 12.7% → 12.8% | 685 KiB → 693 KiB |         2,510 | `js::BaseScript`   | `./node_modules/d3/dist/d3.min.js` |
|    ~0% |     +120 B |          5.6% |           303 KiB | 3,779 → 3,780 | `Array`            | `<unknown>`                        |

##### Code

| Change |      Delta |             % |              Size | Instances | Constructor        | Location                           |
| -----: | ---------: | ------------: | ----------------: | --------: | ------------------ | ---------------------------------- |
|  +1.7% | +9.054 KiB | 10.0% → 10.2% | 540 KiB → 549 KiB | 586 → 587 | `js::jit::JitCode` | `<unknown>`                        |
|  +1.1% | +7.312 KiB | 12.7% → 12.8% | 685 KiB → 693 KiB |     2,510 | `js::BaseScript`   | `./node_modules/d3/dist/d3.min.js` |

##### Array

| Change |  Delta |    % |    Size |     Instances | Constructor | Location    |
| -----: | -----: | ---: | ------: | ------------: | ----------- | ----------- |
|    ~0% | +120 B | 5.6% | 303 KiB | 3,779 → 3,780 | `Array`     | `<unknown>` |

#### Improvements

Constructors with the largest decrease in instance bytes, excluding referenced nodes. Categories account for at least 1.0% of self size on the base or the current side.

##### Code

| Change |  Delta |    % |                Size | Instances | Constructor      | Location      |
| -----: | -----: | ---: | ------------------: | --------: | ---------------- | ------------- |
|  -0.6% | -320 B | 0.9% | 49.6 KiB → 49.3 KiB |        33 | `js::BaseScript` | `self-hosted` |
|    ~0% |  -16 B | 4.6% |             250 KiB |     3,045 | `js::Scope`      | `<unknown>`   |

#### Retainer paths

Retainer paths with the largest change in contribution to each constructor's self size.

##### `js::jit::JitCode` (`<unknown>`)

|  Change |       Delta |           % |           Size |  Nodes | Path                                                                                                                                                                                                                                                                                                                                      |
| ------: | ----------: | ----------: | -------------: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     new | +10.992 KiB | 0.0% → 2.0% |   0 B → 11 KiB | 0 → 18 | `js::jit::JitCode ←baseline-method– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                              |
| removed | -10.312 KiB | 1.9% → 0.0% | 10.3 KiB → 0 B |  1 → 0 | `js::jit::JitCode ←method– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                                                                                                                   |
|     new |   +9.39 KiB | 0.0% → 1.7% | 0 B → 9.39 KiB |  0 → 1 | `js::jit::JitCode ←method– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                  |
|     new |  +9.062 KiB | 0.0% → 1.7% | 0 B → 9.06 KiB |  0 → 1 | `js::jit::JitCode ←method– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)` |
| removed |  -8.843 KiB | 1.6% → 0.0% | 8.84 KiB → 0 B | 14 → 0 | `js::jit::JitCode ←baseline-method– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                                            |

##### `js::BaseScript` (`./node_modules/d3/dist/d3.min.js`)

| Change |       Delta |             % |                Size |         Nodes | Path                                                                                                                                                                                                                                                                         |
| -----: | ----------: | ------------: | ------------------: | ------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    new |     +16 KiB |   0.0% → 2.3% |        0 B → 16 KiB |         0 → 2 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                  |
| -63.4% | -11.687 KiB |   2.7% → 1.0% | 18.4 KiB → 6.75 KiB |             3 | `js::BaseScript ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                                                                                                                   |
| -48.4% | -10.218 KiB |   3.1% → 1.6% | 21.1 KiB → 10.9 KiB |        10 → 7 | `js::BaseScript ← (GC root)`                                                                                                                                                                                                                                                 |
|    new |      +8 KiB |   0.0% → 1.2% |         0 B → 8 KiB |         0 → 1 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)` |
|  +1.8% |  +7.734 KiB | 63.9% → 64.3% |   438 KiB → 446 KiB | 1,560 → 1,562 | `js::BaseScript ←(several paths)– (GC root)`                                                                                                                                                                                                                                 |

##### `Array` (`<unknown>`)

|  Change |  Delta |           % |          Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                      |
| ------: | -----: | ----------: | ------------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +164.3% | +552 B | 0.1% → 0.3% | 336 B → 888 B | 6 → 7 | `Array ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                       |
| removed | -552 B | 0.2% → 0.0% |   552 B → 0 B | 1 → 0 | `Array ← (GC root)`                                                                                                                                                                                                                                                                                                                                                                       |
| removed | -248 B | 0.1% → 0.0% |   248 B → 0 B | 1 → 0 | `Array ←.t– Call ←.native_func_or_env– Function ←.e– Call`                                                                                                                                                                                                                                                                                                                                |
|     new | +248 B | 0.0% → 0.1% |   0 B → 248 B | 0 → 1 | `Array ←.t– Call ←.native_func_or_env– Function ←.e– Call ←nursery-object– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)` |
| removed | -176 B | 0.1% → 0.0% |   176 B → 0 B | 2 → 0 | `Array ←Call [kind: cacheir-object, ops: LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadInt32Constant NewArrayFromLengthResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                    |

##### `js::BaseScript` (`self-hosted`)

|  Change |      Delta |             % |                Size |   Nodes | Path                                                                       |
| ------: | ---------: | ------------: | ------------------: | ------: | -------------------------------------------------------------------------- |
|  +38.7% | +1.125 KiB |   5.9% → 8.2% | 2.91 KiB → 4.03 KiB |   1 → 3 | `js::BaseScript ← (GC root)`                                               |
|  -32.3% | -1.015 KiB |   6.3% → 4.3% | 3.14 KiB → 2.13 KiB |   3 → 1 | `js::BaseScript ←.JSFunction script– Function`                             |
| removed |     -752 B |   1.5% → 0.0% |         752 B → 0 B |   1 → 0 | `js::BaseScript ←.JSFunction script– Function ←.isFinite– Window`          |
|   +0.8% |     +320 B | 82.0% → 83.1% |   40.7 KiB → 41 KiB | 23 → 24 | `js::BaseScript ←.JSFunction script– Function ←(several paths)– (GC root)` |

##### `js::Scope` (`<unknown>`)

|  Change |      Delta |           % |           Size |  Nodes | Path                                                                                                                                                                                                                                                                                 |
| ------: | ---------: | ----------: | -------------: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|     new | +2.609 KiB | 0.0% → 1.0% | 0 B → 2.61 KiB | 0 → 38 | `js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window` |
|     new | +1.468 KiB | 0.0% → 0.6% | 0 B → 1.47 KiB | 0 → 20 | `js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                                                                |
| removed | -1.421 KiB | 0.6% → 0.0% | 1.42 KiB → 0 B | 20 → 0 | `js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                |
| removed |  -1.25 KiB | 0.5% → 0.0% | 1.25 KiB → 0 B | 18 → 0 | `js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                                                                              |
| removed | -1.109 KiB | 0.4% → 0.0% | 1.11 KiB → 0 B | 17 → 0 | `js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                               |

### Retained size

#### Regressions

Constructors with the largest increase in instance bytes, including nodes only the instances keep alive. Categories account for at least 1.0% of self size on the base or the current side.

| Change |        Delta |             % |                Size |     Instances | Constructor        | Location                           |
| -----: | -----------: | ------------: | ------------------: | ------------: | ------------------ | ---------------------------------- |
|  +4.8% | +100.867 KiB | 39.0% → 40.7% | 2.05 MiB → 2.15 MiB |         7,074 | `Function`         | `<unknown>`                        |
| +79.4% |  +60.796 KiB |   1.4% → 2.5% |  76.6 KiB → 137 KiB |             1 | `Window`           | `<unknown>`                        |
|  +1.3% |  +20.867 KiB | 29.1% → 29.4% | 1.53 MiB → 1.55 MiB |         2,510 | `js::BaseScript`   | `./node_modules/d3/dist/d3.min.js` |
|  +1.7% |   +9.054 KiB | 10.0% → 10.2% |   540 KiB → 549 KiB |     586 → 587 | `js::jit::JitCode` | `<unknown>`                        |
|  +0.1% |       +816 B |         14.1% |             761 KiB |         1,890 | `Object`           | `<unknown>`                        |
|  +0.2% |       +816 B |          6.7% |   360 KiB → 361 KiB | 3,779 → 3,780 | `Array`            | `<unknown>`                        |

##### Code

| Change |       Delta |             % |                Size | Instances | Constructor        | Location                           |
| -----: | ----------: | ------------: | ------------------: | --------: | ------------------ | ---------------------------------- |
|  +1.3% | +20.867 KiB | 29.1% → 29.4% | 1.53 MiB → 1.55 MiB |     2,510 | `js::BaseScript`   | `./node_modules/d3/dist/d3.min.js` |
|  +1.7% |  +9.054 KiB | 10.0% → 10.2% |   540 KiB → 549 KiB | 586 → 587 | `js::jit::JitCode` | `<unknown>`                        |

##### Object

| Change |       Delta |           % |               Size | Instances | Constructor | Location    |
| -----: | ----------: | ----------: | -----------------: | --------: | ----------- | ----------- |
| +79.4% | +60.796 KiB | 1.4% → 2.5% | 76.6 KiB → 137 KiB |         1 | `Window`    | `<unknown>` |
|  +0.1% |      +816 B |       14.1% |            761 KiB |     1,890 | `Object`    | `<unknown>` |

##### Function

| Change |        Delta |             % |                Size | Instances | Constructor | Location    |
| -----: | -----------: | ------------: | ------------------: | --------: | ----------- | ----------- |
|  +4.8% | +100.867 KiB | 39.0% → 40.7% | 2.05 MiB → 2.15 MiB |     7,074 | `Function`  | `<unknown>` |

##### Array

| Change |  Delta |    % |              Size |     Instances | Constructor | Location    |
| -----: | -----: | ---: | ----------------: | ------------: | ----------- | ----------- |
|  +0.2% | +816 B | 6.7% | 360 KiB → 361 KiB | 3,779 → 3,780 | `Array`     | `<unknown>` |

#### Improvements

Constructors with the largest decrease in instance bytes, including nodes only the instances keep alive. Categories account for at least 1.0% of self size on the base or the current side.

##### Code

| Change |      Delta |    % |              Size | Instances | Constructor      | Location      |
| -----: | ---------: | ---: | ----------------: | --------: | ---------------- | ------------- |
|  -1.0% | -1.203 KiB | 2.2% | 118 KiB → 117 KiB |        33 | `js::BaseScript` | `self-hosted` |
|    ~0% |      -16 B | 4.9% |           263 KiB |     3,045 | `js::Scope`      | `<unknown>`   |

#### Retainer paths

Retainer paths with the largest change in contribution to each constructor's retained size.

##### `Function` (`<unknown>`)

|     Change |       Delta |            % |                Size |  Nodes | Path                                                                                                                                    |
| ---------: | ----------: | -----------: | ------------------: | -----: | --------------------------------------------------------------------------------------------------------------------------------------- |
|   +1950.3% | +65.976 KiB |  0.2% → 3.2% | 3.38 KiB → 69.4 KiB |  4 → 5 | `LexicalEnvironment ←(several Function paths)– (GC root)`                                                                               |
| +113814.3% | +62.242 KiB | <0.1% → 2.8% |     56 B → 62.3 KiB |      1 | `Function ←.buildAndRetainDom– Window`                                                                                                  |
|        new | +58.062 KiB |  0.0% → 2.6% |      0 B → 58.1 KiB |  0 → 2 | `Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)` |
|        new | +51.476 KiB |  0.0% → 2.3% |      0 B → 51.5 KiB | 0 → 17 | `Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                   |
|    removed | -50.054 KiB |  2.4% → 0.0% |      50.1 KiB → 0 B |  1 → 0 | `js::BaseScript ←(several Function paths)– (GC root)`                                                                                   |

##### `Window` (`<unknown>`)

| Change |       Delta |      % |               Size | Nodes | Path                 |
| -----: | ----------: | -----: | -----------------: | ----: | -------------------- |
| +79.4% | +60.796 KiB | 100.0% | 76.6 KiB → 137 KiB |     1 | `Window ← (GC root)` |

##### `js::BaseScript` (`./node_modules/d3/dist/d3.min.js`)

| Change |       Delta |           % |                Size |         Nodes | Path                                                                                                                                                                                                                                                                         |
| -----: | ----------: | ----------: | ------------------: | ------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    new | +57.953 KiB | 0.0% → 3.7% |        0 B → 58 KiB |         0 → 2 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                  |
| +65.5% | +27.773 KiB | 2.7% → 4.4% | 42.4 KiB → 70.2 KiB |             3 | `js::BaseScript ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                                                                                                                   |
| +21.7% |  +27.75 KiB | 8.2% → 9.8% |   128 KiB → 156 KiB | 1,566 → 1,565 | `Function ←(several js::BaseScript paths)– (GC root)`                                                                                                                                                                                                                        |
|    new | +23.914 KiB | 0.0% → 1.5% |      0 B → 23.9 KiB |         0 → 1 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)` |
| -49.4% | -23.414 KiB | 3.0% → 1.5% | 47.4 KiB → 23.9 KiB |        10 → 7 | `js::BaseScript ← (GC root)`                                                                                                                                                                                                                                                 |

##### `js::jit::JitCode` (`<unknown>`)

|  Change |       Delta |           % |           Size |  Nodes | Path                                                                                                                                                                                                                                                                                                                                      |
| ------: | ----------: | ----------: | -------------: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     new | +10.992 KiB | 0.0% → 2.0% |   0 B → 11 KiB | 0 → 18 | `js::jit::JitCode ←baseline-method– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                              |
| removed | -10.312 KiB | 1.9% → 0.0% | 10.3 KiB → 0 B |  1 → 0 | `js::jit::JitCode ←method– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                                                                                                                   |
|     new |   +9.39 KiB | 0.0% → 1.7% | 0 B → 9.39 KiB |  0 → 1 | `js::jit::JitCode ←method– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                  |
|     new |  +9.062 KiB | 0.0% → 1.7% | 0 B → 9.06 KiB |  0 → 1 | `js::jit::JitCode ←method– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←(several paths)– (GC root)` |
| removed |  -8.843 KiB | 1.6% → 0.0% | 8.84 KiB → 0 B | 14 → 0 | `js::jit::JitCode ←baseline-method– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                                            |

##### `Object` (`<unknown>`)

|  Change |  Delta |           % |              Size | Nodes | Path                                                                                |
| ------: | -----: | ----------: | ----------------: | ----: | ----------------------------------------------------------------------------------- |
|   +0.1% | +816 B |       71.4% | 543 KiB → 544 KiB |   342 | `Object ←(several paths)– (GC root)`                                                |
| removed | -552 B | 0.1% → 0.0% |       552 B → 0 B | 1 → 0 | `Object ←.**SYMBOL KEY**– Array`                                                    |
|     new | +552 B | 0.0% → 0.1% |       0 B → 552 B | 0 → 1 | `Object ←.**SYMBOL KEY**– Array ←(several paths)– (GC root)`                        |
| removed | -504 B | 0.1% → 0.0% |       504 B → 0 B | 1 → 0 | `Object ←.prototype– Function ←.Qm– LexicalEnvironment ←(several paths)– (GC root)` |
|     new | +392 B | 0.0% → 0.1% |       0 B → 392 B | 0 → 1 | `Object ←.prototype– Function ←.tx– LexicalEnvironment ←(several paths)– (GC root)` |

##### `Array` (`<unknown>`)

|  Change |      Delta |           % |                Size |   Nodes | Path                                                                  |
| ------: | ---------: | ----------: | ------------------: | ------: | --------------------------------------------------------------------- |
| +528.6% | +1.734 KiB | 0.1% → 0.6% |    336 B → 2.06 KiB |   6 → 7 | `Array ←(several paths)– (GC root)`                                   |
| removed | -1.734 KiB | 0.5% → 0.0% |      1.73 KiB → 0 B |   1 → 0 | `Array ← (GC root)`                                                   |
|     new |     +360 B | 0.0% → 0.1% |         0 B → 360 B |   0 → 1 | `Array ←.schemeObservable10– Object ←(several paths)– (GC root)`      |
|   -9.9% |     -336 B | 0.9% → 0.8% | 3.31 KiB → 2.98 KiB | 91 → 77 | `JSString ←(several Array paths)– Object ←(several paths)– (GC root)` |
| removed |     -248 B | 0.1% → 0.0% |         248 B → 0 B |   1 → 0 | `Array ←.t– Call ←.native_func_or_env– Function ←.e– Call`            |

##### `js::BaseScript` (`self-hosted`)

|  Change |      Delta |             % |                Size |   Nodes | Path                                                                       |
| ------: | ---------: | ------------: | ------------------: | ------: | -------------------------------------------------------------------------- |
|  +38.6% | +2.328 KiB |   5.1% → 7.2% | 6.04 KiB → 8.37 KiB |   1 → 3 | `js::BaseScript ← (GC root)`                                               |
| removed | -1.593 KiB |   1.4% → 0.0% |      1.59 KiB → 0 B |   1 → 0 | `js::BaseScript ←.JSFunction script– Function ←.isFinite– Window`          |
|  -19.3% | -1.398 KiB |   6.2% → 5.0% | 7.25 KiB → 5.85 KiB |   3 → 1 | `js::BaseScript ←.JSFunction script– Function`                             |
|  -17.1% |     -496 B |   2.4% → 2.0% | 2.84 KiB → 2.35 KiB |  10 → 8 | `js::jit::JitCode ←(several js::BaseScript paths)– (GC root)`              |
|   -0.1% |      -56 B | 81.4% → 82.1% | 95.8 KiB → 95.7 KiB | 23 → 24 | `js::BaseScript ←.JSFunction script– Function ←(several paths)– (GC root)` |

##### `js::Scope` (`<unknown>`)

|  Change |      Delta |            % |                Size |     Nodes | Path                                                                                                                                                                                                                                                                                 |
| ------: | ---------: | -----------: | ------------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|     new | +2.609 KiB |  0.0% → 1.0% |      0 B → 2.61 KiB |    0 → 38 | `js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window` |
|     new | +2.015 KiB |  0.0% → 0.8% |      0 B → 2.02 KiB |    0 → 20 | `js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                                                                |
| removed | -1.476 KiB |  0.6% → 0.0% |      1.48 KiB → 0 B |    18 → 0 | `js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                                                                              |
| removed | -1.421 KiB |  0.5% → 0.0% |      1.42 KiB → 0 B |    20 → 0 | `js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                |
|   -4.2% |  -1.14 KiB | 10.2% → 9.8% | 26.9 KiB → 25.7 KiB | 154 → 150 | `js::Scope ←(several paths)– (GC root)`                                                                                                                                                                                                                                              |

## Largest strings

### Regressions

Strings with the largest increase in bytes. Categories account for at least 1.0% of self size on the base or the current side.

#### String

|  Change |  Delta |            % |                Size | Instances |  Paths | Example path                                                                                                                                                                                                                                                                        |
| ------: | -----: | -----------: | ------------------: | --------: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     new | +816 B | 0.0% → <0.1% |         0 B → 816 B |     0 → 9 |  0 → 1 | `JSString ←.atom– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                                               |
|     new | +816 B | 0.0% → <0.1% |         0 B → 816 B |    0 → 11 |  0 → 1 | `JSString ←(several paths)– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                                                               |
|     new | +368 B | 0.0% → <0.1% |         0 B → 368 B |     0 → 5 |  0 → 1 | `JSString ←.atom– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                                                                                                                              |
|     new | +336 B | 0.0% → <0.1% |         0 B → 336 B |     0 → 7 |  0 → 1 | `JSString ←(several paths)– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                                                                                                                                              |
|     new | +256 B | 0.0% → <0.1% |         0 B → 256 B |     0 → 8 |  0 → 1 | `JSString ←scope name– js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                                         |
|     new | +240 B | 0.0% → <0.1% |         0 B → 240 B |    0 → 10 | 0 → 10 | `JSString ←[0]– Array ←.schemeObservable10– Object ←(several paths)– (GC root)`                                                                                                                                                                                                     |
| +133.3% | +192 B |        <0.1% |       144 B → 336 B |    6 → 14 |      1 | `JSString ←(several paths)– Array ←.schemeRdBu– Object ←(several paths)– (GC root)`                                                                                                                                                                                                 |
| +116.7% | +168 B |        <0.1% |       144 B → 312 B |    6 → 13 |      1 | `JSString ←(several paths)– Array ←.schemeRdGy– Object ←(several paths)– (GC root)`                                                                                                                                                                                                 |
|     new | +136 B | 0.0% → <0.1% |         0 B → 136 B |     0 → 5 |  0 → 1 | `JSString ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                                                                                                                                               |
|     new | +120 B | 0.0% → <0.1% |         0 B → 120 B |     0 → 4 |  0 → 1 | `JSString ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                                                                |
|   +2.9% |  +96 B |         0.1% | 3.19 KiB → 3.28 KiB |  98 → 101 |      1 | `JSString ←(several paths)– Window`                                                                                                                                                                                                                                                 |
|     new |  +96 B | 0.0% → <0.1% |          0 B → 96 B |     0 → 3 |  0 → 1 | `JSString ←scope name– js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                                                                                                                        |
|  +42.9% |  +72 B |        <0.1% |       168 B → 240 B |    7 → 10 |      1 | `JSString ←(several paths)– Array ←.schemeGreys– Object ←(several paths)– (GC root)`                                                                                                                                                                                                |
|   +0.3% |  +64 B |         0.5% |   25 KiB → 25.1 KiB |       355 |      1 | `JSString ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                                                                                           |
|     new |  +64 B | 0.0% → <0.1% |          0 B → 64 B |     0 → 1 |  0 → 1 | `JSString ←.atom– Function ←.buildAndRetainDom– Window`                                                                                                                                                                                                                             |
|  +33.3% |  +48 B |        <0.1% |       144 B → 192 B |     6 → 8 |  6 → 8 | `JSString ←[0]– Array ←.schemePastel1– Object ←(several paths)– (GC root)`                                                                                                                                                                                                          |
|     new |  +48 B | 0.0% → <0.1% |          0 B → 48 B |     0 → 2 |  0 → 1 | `JSString ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window` |
|     new |  +32 B | 0.0% → <0.1% |          0 B → 32 B |     0 → 1 |  0 → 1 | `JSString ←(several paths)– TypedArrayPrototype ←(several paths)– (GC root)`                                                                                                                                                                                                        |
|     new |  +32 B | 0.0% → <0.1% |          0 B → 32 B |     0 → 1 |  0 → 1 | `JSString ←.**UNKNOWN SLOT 1**– RegExp ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←.buildAndRetainDom– Window`                                                   |
|  +16.7% |  +24 B |        <0.1% |       144 B → 168 B |     6 → 7 |  6 → 7 | `JSString ←[0]– Array ←.schemeDark2– Object ←(several paths)– (GC root)`                                                                                                                                                                                                            |

### Improvements

Strings with the largest decrease in bytes. Categories account for at least 1.0% of self size on the base or the current side.

#### String

|  Change |  Delta |            % |               Size |     Instances | Paths | Example path                                                                                                                                                                                                                                          |
| ------: | -----: | -----------: | -----------------: | ------------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -496 B | <0.1% → 0.0% |        496 B → 0 B |         6 → 0 | 1 → 0 | `JSString ←(several paths)– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                                                |
| removed | -384 B | <0.1% → 0.0% |        384 B → 0 B |         4 → 0 | 1 → 0 | `JSString ←.atom– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                                |
| removed | -368 B | <0.1% → 0.0% |        368 B → 0 B |         5 → 0 | 1 → 0 | `JSString ←.atom– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                                                                                                              |
|   -7.0% | -336 B |         0.1% | 4.7 KiB → 4.37 KiB |     140 → 126 |     1 | `JSString ←(several paths)– Object ←(several paths)– (GC root)`                                                                                                                                                                                       |
| removed | -336 B | <0.1% → 0.0% |        336 B → 0 B |         4 → 0 | 1 → 0 | `JSString ←.atom– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                               |
|   -0.4% | -312 B |         1.4% |  75 KiB → 74.7 KiB | 2,216 → 2,207 |     1 | `JSString ←(several paths)– (GC root)`                                                                                                                                                                                                                |
| removed | -288 B | <0.1% → 0.0% |        288 B → 0 B |         4 → 0 | 1 → 0 | `JSString ←(several paths)– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                                               |
| removed | -240 B | <0.1% → 0.0% |        240 B → 0 B |         4 → 0 | 1 → 0 | `JSString ←(several paths)– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                                                                                                                              |
| removed | -224 B | <0.1% → 0.0% |        224 B → 0 B |         7 → 0 | 1 → 0 | `JSString ←scope name– js::Scope ←(several paths)– (GC root)`                                                                                                                                                                                         |
| removed |  -96 B | <0.1% → 0.0% |         96 B → 0 B |         3 → 0 | 1 → 0 | `JSString ←scope name– js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                         |
| removed |  -88 B | <0.1% → 0.0% |         88 B → 0 B |         3 → 0 | 1 → 0 | `JSString ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                                                |
| removed |  -80 B | <0.1% → 0.0% |         80 B → 0 B |         3 → 0 | 1 → 0 | `JSString ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                                                                                                                               |
|  -18.2% |  -64 B |        <0.1% |      352 B → 288 B |             9 |     1 | `JSString ←.atom– Function ←(several paths)– (GC root)`                                                                                                                                                                                               |
| removed |  -48 B | <0.1% → 0.0% |         48 B → 0 B |         2 → 0 | 1 → 0 | `JSString ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)` |
| removed |  -32 B | <0.1% → 0.0% |         32 B → 0 B |         1 → 0 | 1 → 0 | `JSString ←.atom– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js)`                                                                                                                                                        |
| removed |  -32 B | <0.1% → 0.0% |         32 B → 0 B |         1 → 0 | 1 → 0 | `JSString ←(several paths)– TypedArrayPrototype`                                                                                                                                                                                                      |
| removed |  -32 B | <0.1% → 0.0% |         32 B → 0 B |         1 → 0 | 1 → 0 | `JSString ←scope name– js::Scope ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                                                                                                        |
| removed |  -32 B | <0.1% → 0.0% |         32 B → 0 B |         1 → 0 | 1 → 0 | `JSString ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                                                 |
| removed |  -32 B | <0.1% → 0.0% |         32 B → 0 B |         1 → 0 | 1 → 0 | `JSString ←.**UNKNOWN SLOT 1**– RegExp ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                   |
