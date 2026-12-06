# Trace

Recorded 1,785 events over 3.90s.

| Category    |     % |    Time | Count |
| ----------- | ----: | ------: | ----: |
| Compilation | 87.4% |   3.41s | 1,509 |
| Parsing     | 11.0% | 431.0ms |   276 |

## Threads

Threads with the most time in spans. Threads run concurrently, so percentages can sum to more than 100%.

|     % |  Time | Count | Thread |
| ----: | ----: | ----: | ------ |
| 98.5% | 3.84s | 1,785 | `Main` |

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |   Mean |     Max | Span                            |
| ----: | ------: | ----: | -----: | ------: | ------------------------------- |
| 29.2% |   1.14s |    83 | 13.7ms | 420.4ms | `checkSourceFile`               |
| 24.4% | 951.2ms |   565 |  1.7ms |  24.7ms | `checkExpression`               |
| 11.0% | 431.0ms |   276 |  1.6ms |  75.8ms | `createSourceFile`              |
| 10.9% | 424.9ms |   278 |  1.5ms |  33.5ms | `structuredTypeRelatedTo`       |
|  8.2% | 319.1ms |   275 |  1.2ms |  61.0ms | `bindSourceFile`                |
|  8.0% | 314.0ms |   117 |  2.7ms |  20.8ms | `checkDeferredNode`             |
|  2.9% | 114.5ms |    63 |  1.8ms |  17.5ms | `findSourceFile`                |
|  1.5% |  57.8ms |    24 |  2.4ms |   9.5ms | `getVariancesWorker`            |
|  1.3% |  52.1ms |    88 |  0.6ms |   5.2ms | `checkVariableDeclaration`      |
|  0.5% |  17.6ms |     1 | 17.6ms |  17.6ms | `processRootFiles`              |
|  0.2% |   9.2ms |     1 |  9.2ms |   9.2ms | `createProgram`                 |
|  0.2% |   6.2ms |     1 |  6.2ms |   6.2ms | `processTypeReferences`         |
|  0.1% |   4.2ms |     4 |  1.1ms |   2.0ms | `resolveModuleNamesWorker`      |
| <0.1% |   0.9ms |     5 |  0.2ms |   0.3ms | `processTypeReferenceDirective` |
| <0.1% |   0.6ms |     1 |  0.6ms |   0.6ms | `emit`                          |
| <0.1% |   0.4ms |     1 |  0.4ms |   0.4ms | `emitBuildInfo`                 |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time | Count |   Mean |     Max | Span                            |
| ----: | ------: | ----: | -----: | ------: | ------------------------------- |
| 29.2% |   1.14s |    83 | 13.7ms | 420.4ms | `checkSourceFile`               |
| 24.4% | 951.2ms |   565 |  1.7ms |  24.7ms | `checkExpression`               |
| 10.9% | 424.9ms |   278 |  1.5ms |  33.5ms | `structuredTypeRelatedTo`       |
|  8.2% | 319.1ms |   275 |  1.2ms |  61.0ms | `bindSourceFile`                |
|  8.0% | 314.0ms |   117 |  2.7ms |  20.8ms | `checkDeferredNode`             |
|  2.9% | 114.5ms |    63 |  1.8ms |  17.5ms | `findSourceFile`                |
|  1.5% |  57.8ms |    24 |  2.4ms |   9.5ms | `getVariancesWorker`            |
|  1.3% |  52.1ms |    88 |  0.6ms |   5.2ms | `checkVariableDeclaration`      |
|  0.5% |  17.6ms |     1 | 17.6ms |  17.6ms | `processRootFiles`              |
|  0.2% |   9.2ms |     1 |  9.2ms |   9.2ms | `createProgram`                 |
|  0.2% |   6.2ms |     1 |  6.2ms |   6.2ms | `processTypeReferences`         |
|  0.1% |   4.2ms |     4 |  1.1ms |   2.0ms | `resolveModuleNamesWorker`      |
| <0.1% |   0.9ms |     5 |  0.2ms |   0.3ms | `processTypeReferenceDirective` |
| <0.1% |   0.6ms |     1 |  0.6ms |   0.6ms | `emit`                          |
| <0.1% |   0.4ms |     1 |  0.4ms |   0.4ms | `emitBuildInfo`                 |

##### Parsing

|     % |    Time | Count |  Mean |    Max | Span               |
| ----: | ------: | ----: | ----: | -----: | ------------------ |
| 11.0% | 431.0ms |   276 | 1.6ms | 75.8ms | `createSourceFile` |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `checkExpression`

|     % |    Time | Count |  Mean |    Max | Parent                     |
| ----: | ------: | ----: | ----: | -----: | -------------------------- |
| 70.8% | 673.0ms |   383 | 1.8ms | 17.6ms | `checkExpression`          |
| 20.2% | 191.7ms |    86 | 2.2ms | 14.5ms | `checkVariableDeclaration` |
|  5.7% |  54.7ms |    53 | 1.0ms | 24.7ms | `checkDeferredNode`        |
|  3.3% |  31.7ms |    43 | 0.7ms |  8.5ms | `checkSourceFile`          |

##### `createSourceFile`

|     % |    Time | Count |  Mean |    Max | Parent                  |
| ----: | ------: | ----: | ----: | -----: | ----------------------- |
| 88.1% | 379.6ms |   215 | 1.8ms | 75.8ms | `findSourceFile`        |
| 10.1% |  43.5ms |    56 | 0.8ms |  3.7ms | `processRootFiles`      |
|  1.8% |   7.9ms |     5 | 1.6ms |  3.8ms | `processTypeReferences` |

##### `structuredTypeRelatedTo`

|     % |    Time | Count |  Mean |    Max | Parent                    |
| ----: | ------: | ----: | ----: | -----: | ------------------------- |
| 46.3% | 196.8ms |   179 | 1.1ms | 33.5ms | `structuredTypeRelatedTo` |
| 35.2% | 149.6ms |    29 | 5.2ms | 26.7ms | `getVariancesWorker`      |
| 11.2% |  47.8ms |    44 | 1.1ms | 15.3ms | `checkExpression`         |
|  4.0% |  16.8ms |    17 | 1.0ms |  4.5ms | `checkSourceFile`         |
|  3.3% |  14.0ms |     9 | 1.6ms |  3.0ms | `checkDeferredNode`       |

##### `checkDeferredNode`

|      % |    Time | Count |  Mean |    Max | Parent            |
| -----: | ------: | ----: | ----: | -----: | ----------------- |
| 100.0% | 314.0ms |   117 | 2.7ms | 20.8ms | `checkSourceFile` |

##### `findSourceFile`

|     % |   Time | Count |  Mean |    Max | Parent                          |
| ----: | -----: | ----: | ----: | -----: | ------------------------------- |
| 58.2% | 66.6ms |    46 | 1.4ms |  6.4ms | `findSourceFile`                |
| 28.4% | 32.5ms |     5 | 6.5ms | 17.5ms | `processTypeReferenceDirective` |
|  8.6% |  9.9ms |    10 | 1.0ms |  3.7ms | `processRootFiles`              |
|  4.8% |  5.5ms |     2 | 2.8ms |  3.0ms | `createProgram`                 |

##### `getVariancesWorker`

|     % |   Time | Count |  Mean |   Max | Parent                    |
| ----: | -----: | ----: | ----: | ----: | ------------------------- |
| 86.7% | 50.1ms |    21 | 2.4ms | 9.5ms | `structuredTypeRelatedTo` |
| 13.3% |  7.7ms |     3 | 2.6ms | 3.1ms | `checkExpression`         |

##### `checkVariableDeclaration`

|     % |   Time | Count |  Mean |   Max | Parent              |
| ----: | -----: | ----: | ----: | ----: | ------------------- |
| 83.7% | 43.6ms |    61 | 0.7ms | 5.2ms | `checkDeferredNode` |
| 16.3% |  8.5ms |    27 | 0.3ms | 1.2ms | `checkSourceFile`   |

##### `processRootFiles`

|      % |   Time | Count |   Mean |    Max | Parent          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 17.6ms |     1 | 17.6ms | 17.6ms | `createProgram` |

##### `processTypeReferences`

|      % |  Time | Count |  Mean |   Max | Parent          |
| -----: | ----: | ----: | ----: | ----: | --------------- |
| 100.0% | 6.2ms |     1 | 6.2ms | 6.2ms | `createProgram` |

##### `resolveModuleNamesWorker`

|      % |  Time | Count |  Mean |   Max | Parent           |
| -----: | ----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 4.2ms |     4 | 1.1ms | 2.0ms | `findSourceFile` |

##### `processTypeReferenceDirective`

|     % |  Time | Count |  Mean |   Max | Parent                  |
| ----: | ----: | ----: | ----: | ----: | ----------------------- |
| 75.3% | 0.7ms |     4 | 0.2ms | 0.3ms | `processTypeReferences` |
| 24.7% | 0.2ms |     1 | 0.2ms | 0.2ms | `findSourceFile`        |

##### `emitBuildInfo`

|      % |  Time | Count |  Mean |   Max | Parent |
| -----: | ----: | ----: | ----: | ----: | ------ |
| 100.0% | 0.4ms |     1 | 0.4ms | 0.4ms | `emit` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |    Mean |     Max | Span                            |
| ----: | ------: | ----: | ------: | ------: | ------------------------------- |
| 75.3% |   2.94s |    83 |  35.4ms | 643.9ms | `checkSourceFile`               |
| 27.6% |   1.08s |   565 |   1.9ms | 124.9ms | `checkExpression`               |
| 27.4% |   1.07s |   117 |   9.1ms | 128.2ms | `checkDeferredNode`             |
| 21.3% | 831.6ms |    88 |   9.5ms | 125.2ms | `checkVariableDeclaration`      |
| 15.0% | 583.7ms |     1 | 583.7ms | 583.7ms | `createProgram`                 |
| 12.8% | 498.6ms |    63 |   7.9ms | 204.2ms | `findSourceFile`                |
| 12.2% | 475.0ms |   278 |   1.7ms | 152.4ms | `structuredTypeRelatedTo`       |
| 11.0% | 431.0ms |   276 |   1.6ms |  75.8ms | `createSourceFile`              |
| 10.3% | 402.9ms |     1 | 402.9ms | 402.9ms | `processRootFiles`              |
|  8.2% | 319.1ms |   275 |   1.2ms |  61.0ms | `bindSourceFile`                |
|  6.2% | 242.4ms |    24 |  10.1ms | 152.0ms | `getVariancesWorker`            |
|  5.6% | 217.2ms |     5 |  43.4ms | 146.6ms | `processTypeReferenceDirective` |
|  2.2% |  84.8ms |     1 |  84.8ms |  84.8ms | `processTypeReferences`         |
|  0.1% |   4.2ms |     4 |   1.1ms |   2.0ms | `resolveModuleNamesWorker`      |
| <0.1% |   1.1ms |     1 |   1.1ms |   1.1ms | `emit`                          |
| <0.1% |   0.4ms |     1 |   0.4ms |   0.4ms | `emitBuildInfo`                 |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % |    Time | Count |    Mean |     Max | Span                            |
| ----: | ------: | ----: | ------: | ------: | ------------------------------- |
| 75.3% |   2.94s |    83 |  35.4ms | 643.9ms | `checkSourceFile`               |
| 27.6% |   1.08s |   565 |   1.9ms | 124.9ms | `checkExpression`               |
| 27.4% |   1.07s |   117 |   9.1ms | 128.2ms | `checkDeferredNode`             |
| 21.3% | 831.6ms |    88 |   9.5ms | 125.2ms | `checkVariableDeclaration`      |
| 15.0% | 583.7ms |     1 | 583.7ms | 583.7ms | `createProgram`                 |
| 12.8% | 498.6ms |    63 |   7.9ms | 204.2ms | `findSourceFile`                |
| 12.2% | 475.0ms |   278 |   1.7ms | 152.4ms | `structuredTypeRelatedTo`       |
| 10.3% | 402.9ms |     1 | 402.9ms | 402.9ms | `processRootFiles`              |
|  8.2% | 319.1ms |   275 |   1.2ms |  61.0ms | `bindSourceFile`                |
|  6.2% | 242.4ms |    24 |  10.1ms | 152.0ms | `getVariancesWorker`            |
|  5.6% | 217.2ms |     5 |  43.4ms | 146.6ms | `processTypeReferenceDirective` |
|  2.2% |  84.8ms |     1 |  84.8ms |  84.8ms | `processTypeReferences`         |
|  0.1% |   4.2ms |     4 |   1.1ms |   2.0ms | `resolveModuleNamesWorker`      |
| <0.1% |   1.1ms |     1 |   1.1ms |   1.1ms | `emit`                          |
| <0.1% |   0.4ms |     1 |   0.4ms |   0.4ms | `emitBuildInfo`                 |

##### Parsing

|     % |    Time | Count |  Mean |    Max | Span               |
| ----: | ------: | ----: | ----: | -----: | ------------------ |
| 11.0% | 431.0ms |   276 | 1.6ms | 75.8ms | `createSourceFile` |

#### Attribute values

Attribute values with the largest contribution to each span's total time.

##### `checkSourceFile`

|     % |    Time | Count |    Mean |     Max | Attribute | Value                                                 |
| ----: | ------: | ----: | ------: | ------: | --------- | ----------------------------------------------------- |
| 21.9% | 643.9ms |     1 | 643.9ms | 643.9ms | `path`    | `/src/zod/src/types.ts`                               |
|  9.9% | 291.1ms |     1 | 291.1ms | 291.1ms | `path`    | `/src/zod/src/__tests__/discriminated-unions.test.ts` |
|  8.7% | 255.1ms |     1 | 255.1ms | 255.1ms | `path`    | `/src/zod/src/helpers/partialUtil.ts`                 |
|  4.9% | 143.0ms |     1 | 143.0ms | 143.0ms | `path`    | `/src/zod/src/__tests__/object.test.ts`               |
|  4.1% | 120.1ms |     1 | 120.1ms | 120.1ms | `path`    | `/src/zod/src/__tests__/partials.test.ts`             |

##### `checkExpression`

|     % |    Time | Count |  Mean |     Max | Attribute | Value                                                 |
| ----: | ------: | ----: | ----: | ------: | --------- | ----------------------------------------------------- |
| 24.4% | 262.5ms |    85 | 3.1ms | 124.9ms | `path`    | `/src/zod/src/__tests__/discriminated-unions.test.ts` |
| 10.6% | 114.3ms |   114 | 1.0ms |  21.8ms | `path`    | `/src/zod/src/types.ts`                               |
|  8.6% |  92.6ms |    16 | 5.8ms |  83.5ms | `path`    | `/src/zod/src/__tests__/crazySchema.ts`               |
|  5.8% |  62.7ms |    26 | 2.4ms |  19.5ms | `path`    | `/src/zod/src/__tests__/object.test.ts`               |
|  5.6% |  60.3ms |    22 | 2.7ms |  16.8ms | `path`    | `/src/zod/src/__tests__/partials.test.ts`             |

##### `checkDeferredNode`

|     % |    Time | Count |   Mean |     Max | Attribute | Value                                                 |
| ----: | ------: | ----: | -----: | ------: | --------- | ----------------------------------------------------- |
| 26.2% | 280.4ms |    12 | 23.4ms | 128.2ms | `path`    | `/src/zod/src/__tests__/discriminated-unions.test.ts` |
|  7.5% |  80.2ms |     6 | 13.4ms |  43.1ms | `path`    | `/src/zod/src/__tests__/partials.test.ts`             |
|  7.3% |  78.1ms |    11 |  7.1ms |  23.1ms | `path`    | `/src/zod/src/__tests__/object.test.ts`               |
|  5.3% |  56.7ms |     7 |  8.1ms |  11.1ms | `path`    | `/src/zod/src/__tests__/function.test.ts`             |
|  4.8% |  51.1ms |     4 | 12.8ms |  19.3ms | `path`    | `/src/zod/src/__tests__/intersection.test.ts`         |

##### `checkVariableDeclaration`

|     % |    Time | Count |   Mean |     Max | Attribute | Value                                                 |
| ----: | ------: | ----: | -----: | ------: | --------- | ----------------------------------------------------- |
| 22.4% | 186.1ms |     5 | 37.2ms | 125.2ms | `path`    | `/src/zod/src/__tests__/discriminated-unions.test.ts` |
| 11.3% |  93.6ms |     2 | 46.8ms |  83.9ms | `path`    | `/src/zod/src/__tests__/crazySchema.ts`               |
|  8.2% |  68.5ms |     8 |  8.6ms |  22.3ms | `path`    | `/src/zod/src/__tests__/object.test.ts`               |
|  6.5% |  53.7ms |     7 |  7.7ms |  10.3ms | `path`    | `/src/zod/src/__tests__/function.test.ts`             |
|  5.0% |  41.3ms |     6 |  6.9ms |   9.8ms | `path`    | `/src/zod/src/__tests__/intersection.test.ts`         |

##### `createProgram`

|      % |    Time | Count |    Mean |     Max | Attribute        | Value                    |
| -----: | ------: | ----: | ------: | ------: | ---------------- | ------------------------ |
| 100.0% | 583.7ms |     1 | 583.7ms | 583.7ms | `configFilePath` | `/src/zod/tsconfig.json` |

##### `findSourceFile`

|     % |    Time | Count |    Mean |     Max | Attribute         | Value                                                      |
| ----: | ------: | ----: | ------: | ------: | ----------------- | ---------------------------------------------------------- |
| 68.6% | 341.8ms |    10 |  34.2ms | 204.2ms | `fileIncludeKind` | `RootFile`                                                 |
| 68.3% | 340.5ms |    21 |  16.2ms | 200.4ms | `fileIncludeKind` | `Import`                                                   |
| 29.3% | 146.3ms |     1 | 146.3ms | 146.3ms | `fileIncludeKind` | `TypeReferenceDirective`                                   |
| 17.4% |  86.9ms |     2 |  43.4ms |  64.2ms | `fileIncludeKind` | `LibFile`                                                  |
| 14.0% |  69.9ms |     4 |  17.5ms |  47.1ms | `fileIncludeKind` | `AutomaticTypeDirectiveFile`                               |
| 41.0% | 204.2ms |     1 | 204.2ms | 204.2ms | `fileName`        | `/src/zod/src/__tests__/all-errors.test.ts`                |
| 40.2% | 200.4ms |     1 | 200.4ms | 200.4ms | `fileName`        | `/src/zod/node_modules/@jest/globals/build/index.d.ts`     |
| 37.5% | 187.0ms |     1 | 187.0ms | 187.0ms | `fileName`        | `/src/zod/node_modules/@jest/environment/build/index.d.ts` |
| 29.3% | 146.3ms |     1 | 146.3ms | 146.3ms | `fileName`        | `/src/zod/node_modules/@types/node/index.d.ts`             |
| 24.9% | 124.0ms |     1 | 124.0ms | 124.0ms | `fileName`        | `/src/zod/src/ZodError.ts`                                 |

##### `createSourceFile`

|     % |   Time | Count |   Mean |    Max | Attribute | Value                                               |
| ----: | -----: | ----: | -----: | -----: | --------- | --------------------------------------------------- |
| 17.6% | 75.8ms |     1 | 75.8ms | 75.8ms | `path`    | `/src/zod/src/types.ts`                             |
| 14.2% | 61.2ms |     1 | 61.2ms | 61.2ms | `path`    | `/src/zod/node_modules/typescript/lib/lib.dom.d.ts` |
|  5.6% | 24.0ms |     1 | 24.0ms | 24.0ms | `path`    | `/src/zod/node_modules/@babel/types/lib/index.d.ts` |
|  3.7% | 16.1ms |     1 | 16.1ms | 16.1ms | `path`    | `/src/zod/src/ZodError.ts`                          |
|  2.8% | 11.9ms |     1 | 11.9ms | 11.9ms | `path`    | `/src/zod/node_modules/typescript/lib/lib.es5.d.ts` |

##### `bindSourceFile`

|     % |   Time | Count |   Mean |    Max | Attribute | Value                                               |
| ----: | -----: | ----: | -----: | -----: | --------- | --------------------------------------------------- |
| 19.1% | 61.0ms |     1 | 61.0ms | 61.0ms | `path`    | `/src/zod/node_modules/typescript/lib/lib.dom.d.ts` |
| 11.1% | 35.5ms |     1 | 35.5ms | 35.5ms | `path`    | `/src/zod/src/types.ts`                             |
|  6.8% | 21.8ms |     1 | 21.8ms | 21.8ms | `path`    | `/src/zod/node_modules/typescript/lib/lib.es5.d.ts` |
|  5.6% | 18.0ms |     1 | 18.0ms | 18.0ms | `path`    | `/src/zod/node_modules/@babel/types/lib/index.d.ts` |
|  2.3% |  7.3ms |     1 |  7.3ms |  7.3ms | `path`    | `/src/zod/node_modules/@types/node/inspector.d.ts`  |

##### `processTypeReferenceDirective`

|     % |    Time | Count |    Mean |     Max | Attribute   | Value                                                      |
| ----: | ------: | ----: | ------: | ------: | ----------- | ---------------------------------------------------------- |
| 67.5% | 146.6ms |     1 | 146.6ms | 146.6ms | `directive` | `node`                                                     |
| 21.7% |  47.2ms |     1 |  47.2ms |  47.2ms | `directive` | `babel__core`                                              |
|  7.7% |  16.8ms |     1 |  16.8ms |  16.8ms | `directive` | `semver`                                                   |
|  2.6% |   5.7ms |     1 |   5.7ms |   5.7ms | `directive` | `json-schema`                                              |
|  0.5% |   1.0ms |     1 |   1.0ms |   1.0ms | `directive` | `chai-subset`                                              |
| 67.5% | 146.6ms |     1 | 146.6ms | 146.6ms | `refPath`   | `/src/zod/node_modules/@jest/environment/build/index.d.ts` |

##### `resolveModuleNamesWorker`

|     % |  Time | Count |  Mean |   Max | Attribute            | Value                                                  |
| ----: | ----: | ----: | ----: | ----: | -------------------- | ------------------------------------------------------ |
| 47.4% | 2.0ms |     1 | 2.0ms | 2.0ms | `containingFileName` | `/src/zod/node_modules/@jest/globals/build/index.d.ts` |
| 29.0% | 1.2ms |     1 | 1.2ms | 1.2ms | `containingFileName` | `/src/zod/node_modules/@types/node/child_process.d.ts` |
| 13.5% | 0.6ms |     1 | 0.6ms | 0.6ms | `containingFileName` | `/src/zod/node_modules/jest-snapshot/build/index.d.ts` |
| 10.0% | 0.4ms |     1 | 0.4ms | 0.4ms | `containingFileName` | `/src/zod/src/external.ts`                             |

#### Threads

Threads with the largest contribution to each span's total time.

##### `checkSourceFile`

|      % |  Time | Count |   Mean |     Max | Thread |
| -----: | ----: | ----: | -----: | ------: | ------ |
| 100.0% | 2.94s |    83 | 35.4ms | 643.9ms | `Main` |

##### `checkExpression`

|      % |  Time | Count |  Mean |     Max | Thread |
| -----: | ----: | ----: | ----: | ------: | ------ |
| 100.0% | 1.08s |   565 | 1.9ms | 124.9ms | `Main` |

##### `checkDeferredNode`

|      % |  Time | Count |  Mean |     Max | Thread |
| -----: | ----: | ----: | ----: | ------: | ------ |
| 100.0% | 1.07s |   117 | 9.1ms | 128.2ms | `Main` |

##### `checkVariableDeclaration`

|      % |    Time | Count |  Mean |     Max | Thread |
| -----: | ------: | ----: | ----: | ------: | ------ |
| 100.0% | 831.6ms |    88 | 9.5ms | 125.2ms | `Main` |

##### `createProgram`

|      % |    Time | Count |    Mean |     Max | Thread |
| -----: | ------: | ----: | ------: | ------: | ------ |
| 100.0% | 583.7ms |     1 | 583.7ms | 583.7ms | `Main` |

##### `findSourceFile`

|      % |    Time | Count |  Mean |     Max | Thread |
| -----: | ------: | ----: | ----: | ------: | ------ |
| 100.0% | 498.6ms |    63 | 7.9ms | 204.2ms | `Main` |

##### `structuredTypeRelatedTo`

|      % |    Time | Count |  Mean |     Max | Thread |
| -----: | ------: | ----: | ----: | ------: | ------ |
| 100.0% | 475.0ms |   278 | 1.7ms | 152.4ms | `Main` |

##### `createSourceFile`

|      % |    Time | Count |  Mean |    Max | Thread |
| -----: | ------: | ----: | ----: | -----: | ------ |
| 100.0% | 431.0ms |   276 | 1.6ms | 75.8ms | `Main` |

##### `processRootFiles`

|      % |    Time | Count |    Mean |     Max | Thread |
| -----: | ------: | ----: | ------: | ------: | ------ |
| 100.0% | 402.9ms |     1 | 402.9ms | 402.9ms | `Main` |

##### `bindSourceFile`

|      % |    Time | Count |  Mean |    Max | Thread |
| -----: | ------: | ----: | ----: | -----: | ------ |
| 100.0% | 319.1ms |   275 | 1.2ms | 61.0ms | `Main` |

##### `getVariancesWorker`

|      % |    Time | Count |   Mean |     Max | Thread |
| -----: | ------: | ----: | -----: | ------: | ------ |
| 100.0% | 242.4ms |    24 | 10.1ms | 152.0ms | `Main` |

##### `processTypeReferenceDirective`

|      % |    Time | Count |   Mean |     Max | Thread |
| -----: | ------: | ----: | -----: | ------: | ------ |
| 100.0% | 217.2ms |     5 | 43.4ms | 146.6ms | `Main` |

##### `processTypeReferences`

|      % |   Time | Count |   Mean |    Max | Thread |
| -----: | -----: | ----: | -----: | -----: | ------ |
| 100.0% | 84.8ms |     1 | 84.8ms | 84.8ms | `Main` |

##### `resolveModuleNamesWorker`

|      % |  Time | Count |  Mean |   Max | Thread |
| -----: | ----: | ----: | ----: | ----: | ------ |
| 100.0% | 4.2ms |     4 | 1.1ms | 2.0ms | `Main` |

##### `emit`

|      % |  Time | Count |  Mean |   Max | Thread |
| -----: | ----: | ----: | ----: | ----: | ------ |
| 100.0% | 1.1ms |     1 | 1.1ms | 1.1ms | `Main` |

##### `emitBuildInfo`

|      % |  Time | Count |  Mean |   Max | Thread |
| -----: | ----: | ----: | ----: | ----: | ------ |
| 100.0% | 0.4ms |     1 | 0.4ms | 0.4ms | `Main` |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `checkExpression`

|     % |    Time | Count |  Mean |     Max | Parent                     |
| ----: | ------: | ----: | ----: | ------: | -------------------------- |
| 72.4% | 779.6ms |    86 | 9.1ms | 124.9ms | `checkVariableDeclaration` |
| 65.3% | 703.2ms |   383 | 1.8ms | 106.9ms | `checkExpression`          |
| 17.4% | 187.0ms |    53 | 3.5ms |  24.7ms | `checkDeferredNode`        |
| 10.3% | 110.4ms |    43 | 2.6ms |  21.8ms | `checkSourceFile`          |

##### `checkDeferredNode`

|      % |  Time | Count |  Mean |     Max | Parent            |
| -----: | ----: | ----: | ----: | ------: | ----------------- |
| 100.0% | 1.07s |   117 | 9.1ms | 128.2ms | `checkSourceFile` |

##### `checkVariableDeclaration`

|     % |    Time | Count |   Mean |     Max | Parent              |
| ----: | ------: | ----: | -----: | ------: | ------------------- |
| 66.5% | 552.7ms |    61 |  9.1ms | 125.2ms | `checkDeferredNode` |
| 33.5% | 278.9ms |    27 | 10.3ms |  83.9ms | `checkSourceFile`   |

##### `findSourceFile`

|     % |    Time | Count |   Mean |     Max | Parent                          |
| ----: | ------: | ----: | -----: | ------: | ------------------------------- |
| 72.0% | 359.0ms |    46 |  7.8ms | 200.4ms | `findSourceFile`                |
| 68.6% | 341.8ms |    10 | 34.2ms | 204.2ms | `processRootFiles`              |
| 43.4% | 216.3ms |     5 | 43.3ms | 146.3ms | `processTypeReferenceDirective` |
| 17.4% |  86.9ms |     2 | 43.4ms |  64.2ms | `createProgram`                 |

##### `structuredTypeRelatedTo`

|     % |    Time | Count |   Mean |     Max | Parent                    |
| ----: | ------: | ----: | -----: | ------: | ------------------------- |
| 77.1% | 366.1ms |   179 |  2.0ms | 142.5ms | `structuredTypeRelatedTo` |
| 71.9% | 341.3ms |    17 | 20.1ms | 152.4ms | `checkSourceFile`         |
| 46.6% | 221.3ms |    29 |  7.6ms | 148.9ms | `getVariancesWorker`      |
| 21.3% | 101.0ms |    44 |  2.3ms |  16.9ms | `checkExpression`         |
|  3.3% |  15.5ms |     9 |  1.7ms |   3.5ms | `checkDeferredNode`       |

##### `createSourceFile`

|     % |    Time | Count |  Mean |    Max | Parent                  |
| ----: | ------: | ----: | ----: | -----: | ----------------------- |
| 88.1% | 379.6ms |   215 | 1.8ms | 75.8ms | `findSourceFile`        |
| 10.1% |  43.5ms |    56 | 0.8ms |  3.7ms | `processRootFiles`      |
|  1.8% |   7.9ms |     5 | 1.6ms |  3.8ms | `processTypeReferences` |

##### `processRootFiles`

|      % |    Time | Count |    Mean |     Max | Parent          |
| -----: | ------: | ----: | ------: | ------: | --------------- |
| 100.0% | 402.9ms |     1 | 402.9ms | 402.9ms | `createProgram` |

##### `getVariancesWorker`

|     % |    Time | Count |   Mean |     Max | Parent                    |
| ----: | ------: | ----: | -----: | ------: | ------------------------- |
| 89.7% | 217.5ms |    21 | 10.4ms | 152.0ms | `structuredTypeRelatedTo` |
| 10.3% |  24.8ms |     3 |  8.3ms |  11.4ms | `checkExpression`         |

##### `processTypeReferenceDirective`

|     % |    Time | Count |    Mean |     Max | Parent                  |
| ----: | ------: | ----: | ------: | ------: | ----------------------- |
| 67.5% | 146.6ms |     1 | 146.6ms | 146.6ms | `findSourceFile`        |
| 32.5% |  70.7ms |     4 |  17.7ms |  47.2ms | `processTypeReferences` |

##### `processTypeReferences`

|      % |   Time | Count |   Mean |    Max | Parent          |
| -----: | -----: | ----: | -----: | -----: | --------------- |
| 100.0% | 84.8ms |     1 | 84.8ms | 84.8ms | `createProgram` |

##### `resolveModuleNamesWorker`

|      % |  Time | Count |  Mean |   Max | Parent           |
| -----: | ----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 4.2ms |     4 | 1.1ms | 2.0ms | `findSourceFile` |

##### `emitBuildInfo`

|      % |  Time | Count |  Mean |   Max | Parent |
| -----: | ----: | ----: | ----: | ----: | ------ |
| 100.0% | 0.4ms |     1 | 0.4ms | 0.4ms | `emit` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `checkSourceFile`

|     % |    Time | Count |   Mean |     Max | Child                      |
| ----: | ------: | ----: | -----: | ------: | -------------------------- |
| 36.4% |   1.07s |   117 |  9.1ms | 128.2ms | `checkDeferredNode`        |
| 11.6% | 341.3ms |    17 | 20.1ms | 152.4ms | `structuredTypeRelatedTo`  |
|  9.5% | 278.9ms |    27 | 10.3ms |  83.9ms | `checkVariableDeclaration` |
|  3.8% | 110.4ms |    43 |  2.6ms |  21.8ms | `checkExpression`          |

##### `checkExpression`

|     % |    Time | Count |  Mean |     Max | Child                     |
| ----: | ------: | ----: | ----: | ------: | ------------------------- |
| 65.3% | 703.2ms |   383 | 1.8ms | 106.9ms | `checkExpression`         |
|  9.4% | 101.0ms |    44 | 2.3ms |  16.9ms | `structuredTypeRelatedTo` |
|  2.3% |  24.8ms |     3 | 8.3ms |  11.4ms | `getVariancesWorker`      |

##### `checkDeferredNode`

|     % |    Time | Count |  Mean |     Max | Child                      |
| ----: | ------: | ----: | ----: | ------: | -------------------------- |
| 51.7% | 552.7ms |    61 | 9.1ms | 125.2ms | `checkVariableDeclaration` |
| 17.5% | 187.0ms |    53 | 3.5ms |  24.7ms | `checkExpression`          |
|  1.5% |  15.5ms |     9 | 1.7ms |   3.5ms | `structuredTypeRelatedTo`  |

##### `checkVariableDeclaration`

|     % |    Time | Count |  Mean |     Max | Child             |
| ----: | ------: | ----: | ----: | ------: | ----------------- |
| 93.7% | 779.6ms |    86 | 9.1ms | 124.9ms | `checkExpression` |

##### `createProgram`

|     % |    Time | Count |    Mean |     Max | Child                   |
| ----: | ------: | ----: | ------: | ------: | ----------------------- |
| 69.0% | 402.9ms |     1 | 402.9ms | 402.9ms | `processRootFiles`      |
| 14.9% |  86.9ms |     2 |  43.4ms |  64.2ms | `findSourceFile`        |
| 14.5% |  84.8ms |     1 |  84.8ms |  84.8ms | `processTypeReferences` |

##### `findSourceFile`

|     % |    Time | Count |    Mean |     Max | Child                           |
| ----: | ------: | ----: | ------: | ------: | ------------------------------- |
| 76.1% | 379.6ms |   215 |   1.8ms |  75.8ms | `createSourceFile`              |
| 72.0% | 359.0ms |    46 |   7.8ms | 200.4ms | `findSourceFile`                |
| 29.4% | 146.6ms |     1 | 146.6ms | 146.6ms | `processTypeReferenceDirective` |
|  0.8% |   4.2ms |     4 |   1.1ms |   2.0ms | `resolveModuleNamesWorker`      |

##### `structuredTypeRelatedTo`

|     % |    Time | Count |   Mean |     Max | Child                     |
| ----: | ------: | ----: | -----: | ------: | ------------------------- |
| 77.1% | 366.1ms |   179 |  2.0ms | 142.5ms | `structuredTypeRelatedTo` |
| 45.8% | 217.5ms |    21 | 10.4ms | 152.0ms | `getVariancesWorker`      |

##### `processRootFiles`

|     % |    Time | Count |   Mean |     Max | Child              |
| ----: | ------: | ----: | -----: | ------: | ------------------ |
| 84.8% | 341.8ms |    10 | 34.2ms | 204.2ms | `findSourceFile`   |
| 10.8% |  43.5ms |    56 |  0.8ms |   3.7ms | `createSourceFile` |

##### `getVariancesWorker`

|     % |    Time | Count |  Mean |     Max | Child                     |
| ----: | ------: | ----: | ----: | ------: | ------------------------- |
| 91.3% | 221.3ms |    29 | 7.6ms | 148.9ms | `structuredTypeRelatedTo` |

##### `processTypeReferenceDirective`

|     % |    Time | Count |   Mean |     Max | Child            |
| ----: | ------: | ----: | -----: | ------: | ---------------- |
| 99.6% | 216.3ms |     5 | 43.3ms | 146.3ms | `findSourceFile` |

##### `processTypeReferences`

|     % |   Time | Count |   Mean |    Max | Child                           |
| ----: | -----: | ----: | -----: | -----: | ------------------------------- |
| 83.4% | 70.7ms |     4 | 17.7ms | 47.2ms | `processTypeReferenceDirective` |
|  9.3% |  7.9ms |     5 |  1.6ms |  3.8ms | `createSourceFile`              |

##### `emit`

|     % |  Time | Count |  Mean |   Max | Child           |
| ----: | ----: | ----: | ----: | ----: | --------------- |
| 42.0% | 0.4ms |     1 | 0.4ms | 0.4ms | `emitBuildInfo` |

#### Longest instances

Instances of each span with the most time.

##### `checkSourceFile`

|     % |    Time | Start | Thread | Attributes                                                 |
| ----: | ------: | ----: | ------ | ---------------------------------------------------------- |
| 21.9% | 643.9ms | 1.35s | `Main` | `path=/src/zod/src/types.ts`                               |
|  9.9% | 291.1ms | 2.41s | `Main` | `path=/src/zod/src/__tests__/discriminated-unions.test.ts` |
|  8.7% | 255.1ms | 1.09s | `Main` | `path=/src/zod/src/helpers/partialUtil.ts`                 |
|  4.9% | 143.0ms | 3.11s | `Main` | `path=/src/zod/src/__tests__/object.test.ts`               |
|  4.1% | 120.1ms | 3.27s | `Main` | `path=/src/zod/src/__tests__/partials.test.ts`             |

##### `checkExpression`

|     % |    Time | Start | Thread | Attributes                                                 |
| ----: | ------: | ----: | ------ | ---------------------------------------------------------- |
| 11.6% | 124.9ms | 2.43s | `Main` | `path=/src/zod/src/__tests__/discriminated-unions.test.ts` |
|  9.9% | 106.9ms | 2.43s | `Main` | `path=/src/zod/src/__tests__/discriminated-unions.test.ts` |
|  7.7% |  83.5ms | 2.29s | `Main` | `path=/src/zod/src/__tests__/crazySchema.ts`               |
|  6.6% |  71.3ms | 2.29s | `Main` | `path=/src/zod/src/__tests__/crazySchema.ts`               |
|  2.6% |  28.2ms | 2.01s | `Main` | `path=/src/zod/src/__tests__/all-errors.test.ts`           |

##### `checkDeferredNode`

|     % |    Time | Start | Thread | Attributes                                                  |
| ----: | ------: | ----: | ------ | ----------------------------------------------------------- |
| 12.0% | 128.2ms | 2.43s | `Main` | `path=/src/zod/src/__tests__/discriminated-unions.test.ts`  |
|  4.0% |  43.1ms | 3.32s | `Main` | `path=/src/zod/src/__tests__/partials.test.ts`              |
|  2.8% |  29.7ms | 3.53s | `Main` | `path=/src/zod/src/__tests__/readonly.test.ts`              |
|  2.7% |  28.7ms | 2.81s | `Main` | `path=/src/zod/src/__tests__/firstpartyschematypes.test.ts` |
|  2.2% |  23.1ms | 3.23s | `Main` | `path=/src/zod/src/__tests__/object.test.ts`                |

##### `checkVariableDeclaration`

|     % |    Time | Start | Thread | Attributes                                                 |
| ----: | ------: | ----: | ------ | ---------------------------------------------------------- |
| 15.1% | 125.2ms | 2.43s | `Main` | `path=/src/zod/src/__tests__/discriminated-unions.test.ts` |
| 10.1% |  83.9ms | 2.29s | `Main` | `path=/src/zod/src/__tests__/crazySchema.ts`               |
|  3.4% |  28.6ms | 2.01s | `Main` | `path=/src/zod/src/__tests__/all-errors.test.ts`           |
|  2.7% |  22.3ms | 3.23s | `Main` | `path=/src/zod/src/__tests__/object.test.ts`               |
|  2.5% |  20.7ms | 2.63s | `Main` | `path=/src/zod/src/__tests__/discriminated-unions.test.ts` |

##### `createProgram`

|      % |    Time | Start | Thread | Attributes                              |
| -----: | ------: | ----: | ------ | --------------------------------------- |
| 100.0% | 583.7ms |   0ms | `Main` | `configFilePath=/src/zod/tsconfig.json` |

##### `findSourceFile`

|     % |    Time |   Start | Thread | Attributes                                                                                      |
| ----: | ------: | ------: | ------ | ----------------------------------------------------------------------------------------------- |
| 41.0% | 204.2ms | 126.0ms | `Main` | `fileName=/src/zod/src/__tests__/all-errors.test.ts, fileIncludeKind=RootFile`                  |
| 40.2% | 200.4ms | 129.7ms | `Main` | `fileName=/src/zod/node_modules/@jest/globals/build/index.d.ts, fileIncludeKind=Import`         |
| 37.5% | 187.0ms | 132.9ms | `Main` | `fileName=/src/zod/node_modules/@jest/environment/build/index.d.ts, fileIncludeKind=Import`     |
| 29.3% | 146.3ms | 137.2ms | `Main` | `fileName=/src/zod/node_modules/@types/node/index.d.ts, fileIncludeKind=TypeReferenceDirective` |
| 24.9% | 124.0ms |   0.9ms | `Main` | `fileName=/src/zod/src/ZodError.ts, fileIncludeKind=RootFile`                                   |

##### `structuredTypeRelatedTo`

|     % |    Time | Start | Thread |
| ----: | ------: | ----: | ------ |
| 32.1% | 152.4ms | 1.10s | `Main` |
| 31.3% | 148.9ms | 1.10s | `Main` |
| 30.0% | 142.5ms | 1.10s | `Main` |
| 29.7% | 141.2ms | 1.10s | `Main` |
| 28.6% | 135.8ms | 1.10s | `Main` |

##### `createSourceFile`

|     % |   Time |   Start | Thread | Attributes                                               |
| ----: | -----: | ------: | ------ | -------------------------------------------------------- |
| 17.6% | 75.8ms |  45.5ms | `Main` | `path=/src/zod/src/types.ts`                             |
| 14.2% | 61.2ms | 518.5ms | `Main` | `path=/src/zod/node_modules/typescript/lib/lib.dom.d.ts` |
|  5.6% | 24.0ms | 421.4ms | `Main` | `path=/src/zod/node_modules/@babel/types/lib/index.d.ts` |
|  3.7% | 16.1ms |   1.3ms | `Main` | `path=/src/zod/src/ZodError.ts`                          |
|  2.8% | 11.9ms | 249.1ms | `Main` | `path=/src/zod/node_modules/typescript/lib/lib.es5.d.ts` |

##### `processRootFiles`

|      % |    Time | Start | Thread |
| -----: | ------: | ----: | ------ |
| 100.0% | 402.9ms | 0.7ms | `Main` |

##### `bindSourceFile`

|     % |   Time |   Start | Thread | Attributes                                               |
| ----: | -----: | ------: | ------ | -------------------------------------------------------- |
| 19.1% | 61.0ms | 613.1ms | `Main` | `path=/src/zod/node_modules/typescript/lib/lib.dom.d.ts` |
| 11.1% | 35.5ms | 710.6ms | `Main` | `path=/src/zod/src/types.ts`                             |
|  6.8% | 21.8ms | 588.3ms | `Main` | `path=/src/zod/node_modules/typescript/lib/lib.es5.d.ts` |
|  5.6% | 18.0ms | 895.9ms | `Main` | `path=/src/zod/node_modules/@babel/types/lib/index.d.ts` |
|  2.3% |  7.3ms | 792.7ms | `Main` | `path=/src/zod/node_modules/@types/node/inspector.d.ts`  |

##### `getVariancesWorker`

|     % |    Time | Start | Thread |
| ----: | ------: | ----: | ------ |
| 62.7% | 152.0ms | 1.10s | `Main` |
| 58.2% | 141.0ms | 1.10s | `Main` |
| 53.2% | 128.9ms | 1.11s | `Main` |
| 42.8% | 103.8ms | 1.13s | `Main` |
| 39.9% |  96.8ms | 1.14s | `Main` |

##### `processTypeReferenceDirective`

|     % |    Time |   Start | Thread | Attributes                                                                         |
| ----: | ------: | ------: | ------ | ---------------------------------------------------------------------------------- |
| 67.5% | 146.6ms | 137.1ms | `Main` | `directive=node, refPath=/src/zod/node_modules/@jest/environment/build/index.d.ts` |
| 21.7% |  47.2ms | 410.4ms | `Main` | `directive=babel__core`                                                            |
|  7.7% |  16.8ms | 475.5ms | `Main` | `directive=semver`                                                                 |
|  2.6% |   5.7ms | 469.1ms | `Main` | `directive=json-schema`                                                            |
|  0.5% |   1.0ms | 462.3ms | `Main` | `directive=chai-subset`                                                            |

##### `processTypeReferences`

|      % |   Time |   Start | Thread |
| -----: | -----: | ------: | ------ |
| 100.0% | 84.8ms | 407.7ms | `Main` |

##### `resolveModuleNamesWorker`

|     % |  Time |   Start | Thread | Attributes                                                                |
| ----: | ----: | ------: | ------ | ------------------------------------------------------------------------- |
| 47.4% | 2.0ms | 130.7ms | `Main` | `containingFileName=/src/zod/node_modules/@jest/globals/build/index.d.ts` |
| 29.0% | 1.2ms | 152.5ms | `Main` | `containingFileName=/src/zod/node_modules/@types/node/child_process.d.ts` |
| 13.5% | 0.6ms | 322.2ms | `Main` | `containingFileName=/src/zod/node_modules/jest-snapshot/build/index.d.ts` |
| 10.0% | 0.4ms |  22.3ms | `Main` | `containingFileName=/src/zod/src/external.ts`                             |

##### `emit`

|      % |  Time | Start | Thread |
| -----: | ----: | ----: | ------ |
| 100.0% | 1.1ms | 3.90s | `Main` |

##### `emitBuildInfo`

|      % |  Time | Start | Thread |
| -----: | ----: | ----: | ------ |
| 100.0% | 0.4ms | 3.90s | `Main` |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                            |
| ----: | ----: | ------------------------------- |
| 31.7% |   565 | `checkExpression`               |
| 15.6% |   278 | `structuredTypeRelatedTo`       |
| 15.5% |   276 | `createSourceFile`              |
| 15.4% |   275 | `bindSourceFile`                |
|  6.6% |   117 | `checkDeferredNode`             |
|  4.9% |    88 | `checkVariableDeclaration`      |
|  4.7% |    83 | `checkSourceFile`               |
|  3.5% |    63 | `findSourceFile`                |
|  1.3% |    24 | `getVariancesWorker`            |
|  0.3% |     5 | `processTypeReferenceDirective` |
|  0.2% |     4 | `resolveModuleNamesWorker`      |
|  0.1% |     1 | `createProgram`                 |
|  0.1% |     1 | `processRootFiles`              |
|  0.1% |     1 | `processTypeReferences`         |
|  0.1% |     1 | `emit`                          |
|  0.1% |     1 | `emitBuildInfo`                 |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Compilation

|     % | Count | Span                            |
| ----: | ----: | ------------------------------- |
| 31.7% |   565 | `checkExpression`               |
| 15.6% |   278 | `structuredTypeRelatedTo`       |
| 15.4% |   275 | `bindSourceFile`                |
|  6.6% |   117 | `checkDeferredNode`             |
|  4.9% |    88 | `checkVariableDeclaration`      |
|  4.7% |    83 | `checkSourceFile`               |
|  3.5% |    63 | `findSourceFile`                |
|  1.3% |    24 | `getVariancesWorker`            |
|  0.3% |     5 | `processTypeReferenceDirective` |
|  0.2% |     4 | `resolveModuleNamesWorker`      |
|  0.1% |     1 | `createProgram`                 |
|  0.1% |     1 | `processRootFiles`              |
|  0.1% |     1 | `processTypeReferences`         |
|  0.1% |     1 | `emit`                          |
|  0.1% |     1 | `emitBuildInfo`                 |

##### Parsing

|     % | Count | Span               |
| ----: | ----: | ------------------ |
| 15.5% |   276 | `createSourceFile` |

## Most frequent instants

### Count

Instants with the most occurrences recorded.

#### Categories

Categories accounting for at least 1.0% of instants.

##### Compilation

|      % | Count | Instant                             |
| -----: | ----: | ----------------------------------- |
| 100.0% |     2 | `recursiveTypeRelatedTo_DepthLimit` |

#### Threads

Threads with the largest contribution to each instant's count.

##### `recursiveTypeRelatedTo_DepthLimit`

|      % | Count | Thread |
| -----: | ----: | ------ |
| 100.0% |     2 | `Main` |
