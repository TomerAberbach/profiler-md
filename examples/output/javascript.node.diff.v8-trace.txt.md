# Trace diff

Recorded 4,033 → 4,102 events (+69, +1.7%) over 8.81s → 17.17s (+8.365s, +95.0%).

| Category                 | Change |     Delta |             % |            Time |         Count |
| ------------------------ | -----: | --------: | ------------: | --------------: | ------------: |
| Compilation              | +47.6% |   +2.464s | 58.8% → 44.5% |   5.18s → 7.64s | 3,908 → 3,977 |
| Garbage collection pause | +81.1% | +646.77ms |   9.1% → 8.4% | 797.5ms → 1.44s |           125 |

## Threads

Threads with the largest change in time in spans.

| Change |     Delta |           % |            Time | Count | Thread      |
| -----: | --------: | ----------: | --------------: | ----: | ----------- |
| +81.1% | +646.77ms | 9.1% → 8.4% | 797.5ms → 1.44s |   125 | `Isolate 1` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Total time

#### Regressions

Thread spans with the largest increase in time. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |     Delta |             % |            Time |         Count |           Mean |             Max | Span                  |
| -------: | --------: | ------------: | --------------: | ------------: | -------------: | --------------: | --------------------- |
|   +47.5% |   +2.461s | 58.8% → 44.5% |   5.18s → 7.64s | 1,587 → 1,580 |  3.3ms → 4.8ms | 45.1ms → 87.3ms | `turbofan`            |
|   +71.1% | +555.63ms |   8.9% → 7.8% | 781.1ms → 1.34s |           121 | 6.5ms → 11.0ms | 35.3ms → 79.2ms | `Scavenge`            |
| +1907.9% |  +72.50ms |  <0.1% → 0.4% |  3.8ms → 76.3ms |             2 | 1.9ms → 38.2ms |  3.0ms → 75.6ms | `Incremental marking` |
|  +147.6% |  +18.64ms |   0.1% → 0.2% | 12.6ms → 31.3ms |             2 | 6.3ms → 15.6ms |  7.8ms → 24.4ms | `Mark-Compact`        |
|  +123.0% |   +3.19ms |         <0.1% |   2.6ms → 5.8ms |             2 |  1.3ms → 2.9ms |   1.6ms → 5.0ms | `turbofan OSR`        |

##### Compilation

|  Change |   Delta |             % |          Time |         Count |          Mean |             Max | Span           |
| ------: | ------: | ------------: | ------------: | ------------: | ------------: | --------------: | -------------- |
|  +47.5% | +2.461s | 58.8% → 44.5% | 5.18s → 7.64s | 1,587 → 1,580 | 3.3ms → 4.8ms | 45.1ms → 87.3ms | `turbofan`     |
| +123.0% | +3.19ms |         <0.1% | 2.6ms → 5.8ms |             2 | 1.3ms → 2.9ms |   1.6ms → 5.0ms | `turbofan OSR` |

##### Garbage collection pause

|   Change |     Delta |            % |            Time | Count |           Mean |             Max | Span                  |
| -------: | --------: | -----------: | --------------: | ----: | -------------: | --------------: | --------------------- |
|   +71.1% | +555.63ms |  8.9% → 7.8% | 781.1ms → 1.34s |   121 | 6.5ms → 11.0ms | 35.3ms → 79.2ms | `Scavenge`            |
| +1907.9% |  +72.50ms | <0.1% → 0.4% |  3.8ms → 76.3ms |     2 | 1.9ms → 38.2ms |  3.0ms → 75.6ms | `Incremental marking` |
|  +147.6% |  +18.64ms |  0.1% → 0.2% | 12.6ms → 31.3ms |     2 | 6.3ms → 15.6ms |  7.8ms → 24.4ms | `Mark-Compact`        |

#### Attribute values

Attribute values with the largest change in contribution to each span's total time.

##### `Scavenge`

|  Change |     Delta |           % |            Time | Count |           Mean |             Max | Attribute | Value                |
| ------: | --------: | ----------: | --------------: | ----: | -------------: | --------------: | --------- | -------------------- |
|  +71.1% | +555.63ms |      100.0% | 781.1ms → 1.34s |   121 | 6.5ms → 11.0ms | 35.3ms → 79.2ms | `cause`   | `allocation failure` |
| +284.1% |  +14.29ms | 0.6% → 1.4% |  5.0ms → 19.3ms | 1 → 2 |  5.0ms → 9.7ms |  5.0ms → 14.1ms | `mode`    | `interleaved`        |

##### `Mark-Compact`

|  Change |    Delta |      % |            Time | Count |           Mean |            Max | Attribute          | Value                                          |
| ------: | -------: | -----: | --------------: | ----: | -------------: | -------------: | ------------------ | ---------------------------------------------- |
| +147.6% | +18.64ms | 100.0% | 12.6ms → 31.3ms |     2 | 6.3ms → 15.6ms | 7.8ms → 24.4ms | `cause`            | `finalize incremental marking via stack guard` |
| +147.6% | +18.64ms | 100.0% | 12.6ms → 31.3ms |     2 | 6.3ms → 15.6ms | 7.8ms → 24.4ms | `collector reason` | `GC in old space requested`                    |

#### Attribute amounts

Attribute amounts of each span with the largest relative change.

##### `turbofan`

|      % |          Time |         Count | Attribute  | Change |    Delta |             Total |          Mean |             Max |
| -----: | ------------: | ------------: | ---------- | -----: | -------: | ----------------: | ------------: | --------------: |
| 100.0% | 5.18s → 7.64s | 1,587 → 1,580 | `execute`  | +48.2% |  +2.438s |     5.06s → 7.50s | 3.2ms → 4.7ms | 45.0ms → 87.1ms |
| 100.0% | 5.18s → 7.64s | 1,587 → 1,580 | `prepare`  | +43.0% |  +4.07ms |    9.5ms → 13.5ms | 6.0µs → 8.6µs |   0.7ms → 3.0ms |
| 100.0% | 5.18s → 7.64s | 1,587 → 1,580 | `finalize` | +17.0% | +18.09ms | 106.2ms → 124.3ms |         0.1ms |  8.5ms → 10.2ms |

##### `Scavenge`

|      % |            Time | Count | Attribute   | Change |    Delta |               Total |     Mean |                 Max |
| -----: | --------------: | ----: | ----------- | -----: | -------: | ------------------: | -------: | ------------------: |
| 100.0% | 781.1ms → 1.34s |   121 | `reclaimed` |  +0.3% | +3.7 MiB | 1.32 GiB → 1.33 GiB | 11.2 MiB | 15.2 MiB → 15.4 MiB |

##### `Mark-Compact`

|      % |            Time | Count | Attribute   | Change |      Delta |             Total |              Mean |               Max |
| -----: | --------------: | ----: | ----------- | -----: | ---------: | ----------------: | ----------------: | ----------------: |
| 100.0% | 12.6ms → 31.3ms |     2 | `reclaimed` |  +7.8% | +819.2 KiB | 10.2 MiB → 11 MiB | 5.1 MiB → 5.5 MiB | 8.2 MiB → 8.8 MiB |

##### `turbofan OSR`

|      % |          Time | Count | Attribute  |    Change |   Delta |          Total |          Mean |             Max |
| -----: | ------------: | ----: | ---------- | --------: | ------: | -------------: | ------------: | --------------: |
| 100.0% | 2.6ms → 5.8ms |     2 | `prepare`  | +27918.2% | +3.07ms | 11.0µs → 3.1ms | 5.5µs → 1.5ms |   7.0µs → 3.1ms |
| 100.0% | 2.6ms → 5.8ms |     2 | `execute`  |     +4.7% | +0.12ms |  2.5ms → 2.7ms |         1.3ms |   1.6ms → 1.8ms |
| 100.0% | 2.6ms → 5.8ms |     2 | `finalize` |      0.0% |     0ms |         48.0µs |        24.0µs | 24.0µs → 29.0µs |

#### Functions

Functions with the largest change in contribution to each span's total time.

##### `turbofan`

|   Change |     Delta |            % |              Time |   Count |            Mean |             Max | Function                   | Location                                         |
| -------: | --------: | -----------: | ----------------: | ------: | --------------: | --------------: | -------------------------- | ------------------------------------------------ |
|  +175.6% | +170.44ms |  1.9% → 3.5% |  97.1ms → 267.5ms |       6 | 16.2ms → 44.6ms | 27.8ms → 87.3ms | `isRelatedTo`              | `/zod/node_modules/typescript/lib/typescript.js` |
|  +129.3% | +103.15ms |  1.5% → 2.4% |  79.8ms → 182.9ms | 12 → 11 |  6.6ms → 16.6ms | 14.1ms → 76.9ms | `bindWorker`               | `/zod/node_modules/typescript/lib/typescript.js` |
|  +178.9% |  +92.12ms |  1.0% → 1.9% |  51.5ms → 143.6ms |   9 → 8 |  5.7ms → 18.0ms |  8.4ms → 53.3ms | `bindChildren`             | `/zod/node_modules/typescript/lib/typescript.js` |
|   +70.3% |  +80.65ms |  2.2% → 2.6% | 114.7ms → 195.4ms |       6 | 19.1ms → 32.6ms | 22.4ms → 61.5ms | `resolveNameHelper`        | `/zod/node_modules/typescript/lib/typescript.js` |
| +4358.5% |  +61.80ms | <0.1% → 0.8% |    1.4ms → 63.2ms |       1 |  1.4ms → 63.2ms |  1.4ms → 63.2ms | `appendIfCommentDirective` | `/zod/node_modules/typescript/lib/typescript.js` |

##### `turbofan OSR`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Function            | Location                                         |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------- | ------------------------------------------------ |
| +123.0% | +3.19ms | 100.0% | 2.6ms → 5.8ms |     2 | 1.3ms → 2.9ms | 1.6ms → 5.0ms | `computeLineStarts` | `/zod/node_modules/typescript/lib/typescript.js` |

#### Threads

Threads with the largest change in contribution to each span's total time.

##### `Scavenge`

| Change |     Delta |      % |            Time | Count |           Mean |             Max | Thread      |
| -----: | --------: | -----: | --------------: | ----: | -------------: | --------------: | ----------- |
| +71.1% | +555.63ms | 100.0% | 781.1ms → 1.34s |   121 | 6.5ms → 11.0ms | 35.3ms → 79.2ms | `Isolate 1` |

##### `Incremental marking`

|   Change |    Delta |      % |           Time | Count |           Mean |            Max | Thread      |
| -------: | -------: | -----: | -------------: | ----: | -------------: | -------------: | ----------- |
| +1907.9% | +72.50ms | 100.0% | 3.8ms → 76.3ms |     2 | 1.9ms → 38.2ms | 3.0ms → 75.6ms | `Isolate 1` |

##### `Mark-Compact`

|  Change |    Delta |      % |            Time | Count |           Mean |            Max | Thread      |
| ------: | -------: | -----: | --------------: | ----: | -------------: | -------------: | ----------- |
| +147.6% | +18.64ms | 100.0% | 12.6ms → 31.3ms |     2 | 6.3ms → 15.6ms | 7.8ms → 24.4ms | `Isolate 1` |

### Count

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

##### Compilation

| Change | Delta |     % |         Count | Span       |
| -----: | ----: | ----: | ------------: | ---------- |
|  -0.4% |    -7 | 92.6% | 1,587 → 1,580 | `turbofan` |

## Most frequent instants

### Count

#### Regressions

Instants with the largest increase in occurrences recorded. Categories account for at least 1.0% of instants on the base or the current side.

##### Compilation

|  Change | Delta |           % |         Count | Instant                    |
| ------: | ----: | ----------: | ------------: | -------------------------- |
|   +3.3% |   +53 |       68.9% | 1,598 → 1,651 | `marking for optimization` |
| +105.0% |   +21 | 0.9% → 1.7% |       20 → 41 | `OSR entry`                |
|   +3.4% |    +5 |        6.3% |     147 → 152 | `deopt-lazy`               |
|   +2.0% |    +2 | 4.4% → 4.3% |     102 → 104 | `dependency-change`        |

#### Improvements

Instants with the largest decrease in occurrences recorded. Categories account for at least 1.0% of instants on the base or the current side.

##### Compilation

| Change | Delta |             % |     Count | Instant       |
| -----: | ----: | ------------: | --------: | ------------- |
|  -1.1% |    -5 | 19.1% → 18.3% | 444 → 439 | `deopt-eager` |

#### Attribute values

Attribute values with the largest change in contribution to each instant's count.

##### `marking for optimization`

| Change | Delta |      % |         Count | Attribute | Value            |
| -----: | ----: | -----: | ------------: | --------- | ---------------- |
|  +3.3% |   +53 | 100.0% | 1,598 → 1,651 | `reason`  | `hot and stable` |
|  +3.3% |   +53 | 100.0% | 1,598 → 1,651 | `tier`    | `turbofan`       |

##### `deopt-lazy`

| Change | Delta |      % |     Count | Attribute | Value      |
| -----: | ----: | -----: | --------: | --------- | ---------- |
|  +3.4% |    +5 | 100.0% | 147 → 152 | `tier`    | `turbofan` |

##### `dependency-change`

| Change | Delta |             % |     Count | Attribute | Value               |
| -----: | ----: | ------------: | --------: | --------- | ------------------- |
|  +2.0% |    +2 |        100.0% | 102 → 104 | `tier`    | `turbofan`          |
|  +1.0% |    +1 | 97.1% → 96.2% |  99 → 100 | `reason`  | `code dependencies` |
| +33.3% |    +1 |   2.9% → 3.8% |     3 → 4 | `reason`  | `weak objects`      |

##### `deopt-eager`

| Change | Delta |             % |     Count | Attribute | Value                                                 |
| -----: | ----: | ------------: | --------: | --------- | ----------------------------------------------------- |
|  -1.1% |    -5 |        100.0% | 444 → 439 | `tier`    | `turbofan`                                            |
|  -2.1% |    -2 | 21.8% → 21.6% |   97 → 95 | `reason`  | `Insufficient type feedback for call`                 |
|  -5.3% |    -2 |   8.6% → 8.2% |   38 → 36 | `reason`  | `Insufficient type feedback for generic named access` |
| +11.1% |    +1 |   2.0% → 2.3% |    9 → 10 | `reason`  | `wrong call target`                                   |
| -33.3% |    -1 |   0.7% → 0.5% |     3 → 2 | `reason`  | `wrong feedback cell`                                 |
|  -0.4% |    -1 | 57.2% → 57.6% | 254 → 253 | `reason`  | `wrong map`                                           |

#### Functions

Functions with the largest change in contribution to each instant's count.

##### `marking for optimization`

|  Change | Delta |           % | Count | Function                 | Location                                         |
| ------: | ----: | ----------: | ----: | ------------------------ | ------------------------------------------------ |
| +125.0% |    +5 | 0.3% → 0.5% | 4 → 9 | `addDeclarationToSymbol` | `/zod/node_modules/typescript/lib/typescript.js` |
| +200.0% |    +4 | 0.1% → 0.4% | 2 → 6 | `appendIfUnique`         | `/zod/node_modules/typescript/lib/typescript.js` |
| +400.0% |    +4 | 0.1% → 0.3% | 1 → 5 | `isExportSpecifier`      | `/zod/node_modules/typescript/lib/typescript.js` |
| +100.0% |    +3 | 0.2% → 0.4% | 3 → 6 | `declareSymbol`          | `/zod/node_modules/typescript/lib/typescript.js` |
|  +75.0% |    +3 | 0.3% → 0.4% | 4 → 7 | `setValueDeclaration`    | `/zod/node_modules/typescript/lib/typescript.js` |

##### `OSR entry`

|  Change | Delta |      % |   Count | Function            | Location    |
| ------: | ----: | -----: | ------: | ------------------- | ----------- |
| +105.0% |   +21 | 100.0% | 20 → 41 | `computeLineStarts` | `<unknown>` |

##### `deopt-lazy`

|  Change | Delta |             % |   Count | Function                     | Location                                         |
| ------: | ----: | ------------: | ------: | ---------------------------- | ------------------------------------------------ |
|  +13.9% |    +5 | 24.5% → 27.0% | 36 → 41 | `bindChildren`               | `/zod/node_modules/typescript/lib/typescript.js` |
|  +30.0% |    +3 |   6.8% → 8.6% | 10 → 13 | `isRelatedTo`                | `/zod/node_modules/typescript/lib/typescript.js` |
|  -50.0% |    -2 |   2.7% → 1.3% |   4 → 2 | `parseUpdateExpression`      | `/zod/node_modules/typescript/lib/typescript.js` |
| removed |    -1 |   0.7% → 0.0% |   1 → 0 | `declareSymbol`              | `/zod/node_modules/typescript/lib/typescript.js` |
| removed |    -1 |   0.7% → 0.0% |   1 → 0 | `getObjectTypeInstantiation` | `/zod/node_modules/typescript/lib/typescript.js` |

##### `dependency-change`

|  Change | Delta |           % | Count | Function                       | Location    |
| ------: | ----: | ----------: | ----: | ------------------------------ | ----------- |
| removed |    -1 | 1.0% → 0.0% | 1 → 0 | `addDeclarationToSymbol`       | `<unknown>` |
|     new |    +1 | 0.0% → 1.0% | 0 → 1 | `createPropertySignature`      | `<unknown>` |
|     new |    +1 | 0.0% → 1.0% | 0 → 1 | `narrowTypeByBinaryExpression` | `<unknown>` |
|     new |    +1 | 0.0% → 1.0% | 0 → 1 | `parseIdentifier`              | `<unknown>` |
|  -50.0% |    -1 | 2.0% → 1.0% | 2 → 1 | `parseIdentifierName`          | `<unknown>` |

##### `deopt-eager`

|  Change | Delta |           % | Count | Function                    | Location                                         |
| ------: | ----: | ----------: | ----: | --------------------------- | ------------------------------------------------ |
|  -66.7% |    -2 | 0.7% → 0.2% | 3 → 1 | `checkContextualIdentifier` | `/zod/node_modules/typescript/lib/typescript.js` |
|  +16.7% |    +1 | 1.4% → 1.6% | 6 → 7 | `(anonymous)`               | `/zod/node_modules/typescript/lib/typescript.js` |
| +100.0% |    +1 | 0.2% → 0.5% | 1 → 2 | `applyToParameterTypes`     | `/zod/node_modules/typescript/lib/typescript.js` |
|  -12.5% |    -1 | 1.8% → 1.6% | 8 → 7 | `bindChildren`              | `/zod/node_modules/typescript/lib/typescript.js` |
| removed |    -1 | 0.2% → 0.0% | 1 → 0 | `bindParentToChild`         | `/zod/node_modules/typescript/lib/typescript.js` |

## Gauges

Gauges with the largest relative change in their last reading. Means are weighted by how long each level lasted.

| Gauge                            | Change |      Delta | Readings |                                       Min |              Mean |                                  Max |               First |              Last | Trend                                         |
| -------------------------------- | -----: | ---------: | -------: | ----------------------------------------: | ----------------: | -----------------------------------: | ------------------: | ----------------: | --------------------------------------------- |
| `Heap used after collection`     |  +1.1% | +2.899 MiB |      123 | 18.5 MiB at 511.0ms → 18.7 MiB at 353.0ms | 131 MiB → 114 MiB | 264 MiB at 8.81s → 267 MiB at 17.17s | 18.5 MiB → 18.7 MiB | 264 MiB → 267 MiB | `·▁▁▂▂▂▂▃▃▄▅▅▅▆▆▆▇▇██ → ▁▁▁▂▂▂▂▃▃▃▄▄▅▅▅▆▆▇▇█` |
| `Heap used before collection`    |  +1.0% | +2.899 MiB |      123 |   18.8 MiB at 507.0ms → 19 MiB at 351.5ms | 140 MiB → 122 MiB | 279 MiB at 8.80s → 282 MiB at 17.17s |   18.8 MiB → 19 MiB | 279 MiB → 282 MiB | `·▁▁▂▂▂▂▃▃▄▅▅▅▆▆▆▇▇██ → ▁▁▁▂▂▂▃▃▃▃▄▄▅▅▅▆▆▇▇█` |
| `Heap capacity after collection` |  +0.8% | +2.399 MiB |      123 | 20.6 MiB at 511.0ms → 20.7 MiB at 353.0ms | 162 MiB → 144 MiB | 303 MiB at 8.81s → 305 MiB at 17.17s | 20.6 MiB → 20.7 MiB | 303 MiB → 305 MiB | `·▁▂▂▂▃▃▃▃▄▅▅▆▆▆▇▇▇██ → ▂▂▂▂▂▃▃▃▃▄▄▅▅▅▆▆▆▇▇█` |
