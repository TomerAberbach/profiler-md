# Sampling profile

Collected 4,366 samples in a 27.95s recording.

| Category           |     % | Samples |
| ------------------ | ----: | ------: |
| Native             | 56.7% |   2,476 |
| Third-party        | 20.3% |     885 |
| Garbage collector  | 12.8% |     561 |
| Compiler           | 10.0% |     437 |
| Regular expression |  0.1% |       4 |
| Standard library   | <0.1% |       2 |
| Idle               | <0.1% |       1 |

Paths starting with `./` or `../` are relative to `/zod/`.

Call stacks missing their outermost callers account for 1.0% of the samples collected.

`…` stands for omitted frames. `truncated` stands for missing outermost callers.

## Call tree

Call paths to the hottest functions.

```
├── … 3,745 samples (85.8%) GeneratorPrototypeNext
│   ├── 3,697 samples (84.7%) (anonymous) at ./tsc-run.mjs:1:1
│   │   └── 3,697 samples (84.7%) typeCheckProject at ./tsc-workload.mjs:3:33
│   │       ├── … 2,296 samples (52.6%) (anonymous) at ./node_modules/typescript/lib/typescript.js:123385:37
│   │       │   ├── … 2,101 samples (48.1%) checkSourceFileWorker at ./node_modules/typescript/lib/typescript.js:87270:33
│   │       │   │   ├── … 1,169 samples (26.8%) checkDeferredNode at ./node_modules/typescript/lib/typescript.js:87186:29
│   │       │   │   │   ├── 335 samples (7.7%) checkSourceElementWorker at 86895:36
│   │       │   │   │   │   ├── … 107 samples (2.5%) checkExpressionStatement at ./node_modules/typescript/lib/typescript.js:84124:36
│   │       │   │   │   │   │   └── 107 samples (2.5%) checkExpressionWorker at 81516:33
│   │       │   │   │   │   │       ├── … 4 samples (0.1%, self 3.1% globally) LoadICTrampoline_Megamorphic
│   │       │   │   │   │   │       └── 82 samples (1.9%) 12 more callees, led by (1.2%) checkCallExpression at ./node_modules/typescript/lib/typescript.js:78289:31
│   │       │   │   │   │   └── 228 samples (5.2%) 11 more callees, led by (3.8%) checkVariableDeclaration at ./node_modules/typescript/lib/typescript.js:84101:36
│   │       │   │   │   └── 834 samples (19.1%) 6 more callees, led by (18.9%) checkFunctionExpressionOrObjectLiteralMethodDeferred at 79840:64
│   │       │   │   └── 931 samples (21.3%) forEach at 2365:17
│   │       │   │       ├── … 898 samples (20.6%) checkSourceElement at ./node_modules/typescript/lib/typescript.js:86886:30
│   │       │   │       │   └── … 894 samples (20.5%) checkSourceElementWorker at ./node_modules/typescript/lib/typescript.js:86895:36
│   │       │   │       │       └── 894 samples (20.5%) 29 more callees, led by (6.2%) checkVariableDeclaration at 84101:36
│   │       │   │       └── … 17 samples (0.4%) checkParameter at ./node_modules/typescript/lib/typescript.js:81674:26
│   │       │   └── … 186 samples (4.3%) bind at ./node_modules/typescript/lib/typescript.js:46600:16
│   │       │       ├── … 8 samples (0.2%, self 9.4% globally) LoadIC_Megamorphic
│   │       │       └── 170 samples (3.9%) 14 more callees, led by (1.8%) bindWorker at ./node_modules/typescript/lib/typescript.js:46663:22
│   │       ├── 1,332 samples (30.5%) createProgram at ./node_modules/typescript/lib/typescript.js:122262:23
│   │       │   ├── 1,101 samples (25.2%) forEach at 2365:17
│   │       │   │   ├── … 514 samples (11.8%) findSourceFileWorker at ./node_modules/typescript/lib/typescript.js:123984:32
│   │       │   │   │   ├── 260 samples (6.0%) (anonymous) at 121493:10
│   │       │   │   │   │   ├── … 145 samples (3.3%) readFileSync at node:fs:433:22
│   │       │   │   │   │   │   ├── 55 samples (1.3%) openSync at 559:18
│   │       │   │   │   │   │   │   └── 55 samples (1.3%, self 22.4% globally) libc.so.6
│   │       │   │   │   │   │   └── 90 samples (2.1%) 6 more callees, led by (0.9%) tryReadSync at 412:21
│   │       │   │   │   │   └── 107 samples (2.5%) createSourceFile at 31293:26 …
│   │       │   │   │   └── 254 samples (5.8%) 8 more callees, led by (5.2%) processImportedModules at 124378:34
│   │       │   │   └── 585 samples (13.4%) 4 more callees, led by (5.8%) (anonymous) at ./node_modules/typescript/lib/typescript.js:124350:42
│   │       │   └── 231 samples (5.3%) 6 more callees, led by (4.4%) processTypeReferenceDirective at 124232:41
│   │       ├── 45 samples (1.0%) (unknown)
│   │       │   ├── … 21 samples (0.5%, self 10.0% globally) (compiler)
│   │       │   └── … 3 samples (0.1%, self 4.8% globally) node
│   │       └── 19 samples (0.4%) getParsedCommandLineOfConfigFile at ./node_modules/typescript/lib/typescript.js:40536:42
│   └── 48 samples (1.1%) 9 more callees, led by (0.9%) getUnmatchedProperties at ./node_modules/typescript/lib/typescript.js:69709:35
├── 561 samples (12.8%) (garbage collector)
└── 51 samples (1.2%) 6 more root frames, led by (1.0%) truncated
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                          | Location                                               |
| ----: | ------: | ------------------------------------------------- | ------------------------------------------------------ |
| 22.4% |     980 | `libc.so.6`                                       | `<unknown>`                                            |
| 12.8% |     561 | `(garbage collector)`                             | `<unknown>`                                            |
| 10.0% |     437 | `(compiler)`                                      | `<unknown>`                                            |
|  9.4% |     410 | `LoadIC_Megamorphic`                              | `<unknown>`                                            |
|  4.8% |     210 | `node`                                            | `<unknown>`                                            |
|  3.1% |     137 | `LoadICTrampoline_Megamorphic`                    | `<unknown>`                                            |
|  2.3% |     100 | `FindOrderedHashMapEntry`                         | `<unknown>`                                            |
|  1.9% |      83 | `LoadIC`                                          | `<unknown>`                                            |
|  1.2% |      52 | `ToBooleanForBaselineJump`                        | `<unknown>`                                            |
|  0.9% |      39 | `StrictEqual_Baseline`                            | `<unknown>`                                            |
|  0.8% |      35 | `Call_ReceiverIsNullOrUndefined_Baseline_Compact` | `<unknown>`                                            |
|  0.8% |      33 | `StoreIC_Megamorphic`                             | `<unknown>`                                            |
|  0.6% |      28 | `CallFunction_ReceiverIsNullOrUndefined`          | `<unknown>`                                            |
|  0.5% |      24 | `CompileLazy`                                     | `<unknown>`                                            |
|  0.5% |      24 | `scan`                                            | `./node_modules/typescript/lib/typescript.js:12765:16` |
|  0.5% |      22 | `MapPrototypeSet`                                 | `<unknown>`                                            |
|  0.5% |      20 | `BaselineOutOfLinePrologue`                       | `<unknown>`                                            |
|  0.5% |      20 | `isRelatedTo`                                     | `./node_modules/typescript/lib/typescript.js:66493:25` |
|  0.4% |      19 | `checkTypeRelatedTo`                              | `./node_modules/typescript/lib/typescript.js:66185:30` |
|  0.4% |      18 | `StringAdd_CheckNone`                             | `<unknown>`                                            |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                          | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 22.4% |     980 | `libc.so.6`                                       | `<unknown>` |
|  9.4% |     410 | `LoadIC_Megamorphic`                              | `<unknown>` |
|  4.8% |     210 | `node`                                            | `<unknown>` |
|  3.1% |     137 | `LoadICTrampoline_Megamorphic`                    | `<unknown>` |
|  2.3% |     100 | `FindOrderedHashMapEntry`                         | `<unknown>` |
|  1.9% |      83 | `LoadIC`                                          | `<unknown>` |
|  1.2% |      52 | `ToBooleanForBaselineJump`                        | `<unknown>` |
|  0.9% |      39 | `StrictEqual_Baseline`                            | `<unknown>` |
|  0.8% |      35 | `Call_ReceiverIsNullOrUndefined_Baseline_Compact` | `<unknown>` |
|  0.8% |      33 | `StoreIC_Megamorphic`                             | `<unknown>` |
|  0.6% |      28 | `CallFunction_ReceiverIsNullOrUndefined`          | `<unknown>` |
|  0.5% |      24 | `CompileLazy`                                     | `<unknown>` |
|  0.5% |      22 | `MapPrototypeSet`                                 | `<unknown>` |
|  0.5% |      20 | `BaselineOutOfLinePrologue`                       | `<unknown>` |
|  0.4% |      18 | `StringAdd_CheckNone`                             | `<unknown>` |
|  0.4% |      17 | `BaselineLeaveFrame`                              | `<unknown>` |
|  0.4% |      17 | `KeyedLoadIC_Megamorphic`                         | `<unknown>` |
|  0.4% |      16 | `Call_ReceiverIsNullOrUndefined`                  | `<unknown>` |
|  0.3% |      15 | `LoadICBaseline`                                  | `<unknown>` |
|  0.3% |      15 | `ToBoolean`                                       | `<unknown>` |

##### Third-party

|    % | Samples | Function                          | Location                                               |
| ---: | ------: | --------------------------------- | ------------------------------------------------------ |
| 0.5% |      24 | `scan`                            | `./node_modules/typescript/lib/typescript.js:12765:16` |
| 0.5% |      20 | `isRelatedTo`                     | `./node_modules/typescript/lib/typescript.js:66493:25` |
| 0.4% |      19 | `checkTypeRelatedTo`              | `./node_modules/typescript/lib/typescript.js:66185:30` |
| 0.4% |      18 | `getObjectTypeInstantiation`      | `./node_modules/typescript/lib/typescript.js:64785:38` |
| 0.4% |      17 | `recursiveTypeRelatedTo`          | `./node_modules/typescript/lib/typescript.js:67063:36` |
| 0.3% |      13 | `(anonymous)`                     | `./node_modules/typescript/lib/typescript.js:52487:21` |
| 0.3% |      12 | `declareSymbol`                   | `./node_modules/typescript/lib/typescript.js:44997:25` |
| 0.3% |      11 | `resolveNameHelper`               | `./node_modules/typescript/lib/typescript.js:22185:29` |
| 0.2% |      10 | `getConditionalTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:64979:43` |
| 0.2% |      10 | `getUnmatchedProperties`          | `./node_modules/typescript/lib/typescript.js:69709:35` |
| 0.2% |      10 | `instantiateSymbol`               | `./node_modules/typescript/lib/typescript.js:64758:29` |
| 0.2% |       9 | `getTypeFactsWorker`              | `./node_modules/typescript/lib/typescript.js:70941:30` |
| 0.2% |       9 | `inferFromTypes`                  | `./node_modules/typescript/lib/typescript.js:69901:28` |
| 0.2% |       8 | `bind`                            | `./node_modules/typescript/lib/typescript.js:46600:16` |
| 0.2% |       8 | `bindWorker`                      | `./node_modules/typescript/lib/typescript.js:46663:22` |
| 0.2% |       8 | `canHaveJSDoc`                    | `./node_modules/typescript/lib/typescript.js:17852:22` |
| 0.2% |       7 | `compareSignaturesRelated`        | `./node_modules/typescript/lib/typescript.js:65804:36` |
| 0.2% |       7 | `createTypeMapper`                | `./node_modules/typescript/lib/typescript.js:64649:28` |
| 0.2% |       7 | `doJSDocScan`                     | `./node_modules/typescript/lib/typescript.js:37253:27` |
| 0.2% |       7 | `getObjectFlags`                  | `./node_modules/typescript/lib/typescript.js:20242:24` |

##### Garbage collector

|     % | Samples | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 12.8% |     561 | `(garbage collector)` | `<unknown>` |

##### Compiler

|     % | Samples | Function     | Location    |
| ----: | ------: | ------------ | ----------- |
| 10.0% |     437 | `(compiler)` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `libc.so.6` (`<unknown>`)

|     % | Samples | Caller                  | Location                                              |
| ----: | ------: | ----------------------- | ----------------------------------------------------- |
| 29.8% |     292 | `fileSystemEntryExists` | `./node_modules/typescript/lib/typescript.js:8818:35` |
| 20.8% |     204 | `statSync`              | `node:fs:1745:18`                                     |
| 17.4% |     171 | `openSync`              | `node:fs:559:18`                                      |
| 10.7% |     105 | `readSync`              | `node:fs:695:18`                                      |
|  8.3% |      81 | `closeSync`             | `node:fs:516:19`                                      |

##### `(compiler)` (`<unknown>`)

|    % | Samples | Caller                         | Location                                               |
| ---: | ------: | ------------------------------ | ------------------------------------------------------ |
| 4.8% |      21 | `(unknown)`                    | `<unknown>`                                            |
| 2.1% |       9 | `isRelatedTo`                  | `./node_modules/typescript/lib/typescript.js:66493:25` |
| 1.4% |       6 | `MapPrototypeSet`              | `<unknown>`                                            |
| 1.4% |       6 | `resolveStructuredTypeMembers` | `./node_modules/typescript/lib/typescript.js:60090:40` |
| 1.1% |       5 | `ArrayIteratorPrototypeNext`   | `<unknown>`                                            |

##### `LoadIC_Megamorphic` (`<unknown>`)

|     % | Samples | Caller                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 12.7% |      52 | `isRelatedTo`              | `./node_modules/typescript/lib/typescript.js:66493:25` |
|  5.1% |      21 | `instantiateTypeWorker`    | `./node_modules/typescript/lib/typescript.js:65023:33` |
|  3.7% |      15 | `checkTypeRelatedTo`       | `./node_modules/typescript/lib/typescript.js:66185:30` |
|  2.9% |      12 | `recursiveTypeRelatedTo`   | `./node_modules/typescript/lib/typescript.js:67063:36` |
|  2.7% |      11 | `compareSignaturesRelated` | `./node_modules/typescript/lib/typescript.js:65804:36` |

##### `node` (`<unknown>`)

|     % | Samples | Caller               | Location                                               |
| ----: | ------: | -------------------- | ------------------------------------------------------ |
| 21.4% |      45 | `MapPrototypeSet`    | `<unknown>`                                            |
|  4.8% |      10 | `(unknown)`          | `<unknown>`                                            |
|  2.9% |       6 | `MapPrototypeGet`    | `<unknown>`                                            |
|  2.9% |       6 | `slice`              | `node:buffer:640:12`                                   |
|  1.9% |       4 | `checkTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:66185:30` |

##### `LoadICTrampoline_Megamorphic` (`<unknown>`)

|     % | Samples | Caller                              | Location                                               |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------ |
| 10.2% |      14 | `getObjectTypeInstantiation`        | `./node_modules/typescript/lib/typescript.js:64785:38` |
|  8.0% |      11 | `instantiateTypeWorker`             | `./node_modules/typescript/lib/typescript.js:65023:33` |
|  5.1% |       7 | `createUnionOrIntersectionProperty` | `./node_modules/typescript/lib/typescript.js:60498:45` |
|  3.6% |       5 | `isRelatedTo`                       | `./node_modules/typescript/lib/typescript.js:66493:25` |
|  2.2% |       3 | `applyToReturnTypes`                | `./node_modules/typescript/lib/typescript.js:69498:30` |

##### `FindOrderedHashMapEntry` (`<unknown>`)

|     % | Samples | Caller                          | Location                                               |
| ----: | ------: | ------------------------------- | ------------------------------------------------------ |
| 24.0% |      24 | `recursiveTypeRelatedTo`        | `./node_modules/typescript/lib/typescript.js:67063:36` |
|  9.0% |       9 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:64785:38` |
|  7.0% |       7 | `createNormalizedTypeReference` | `./node_modules/typescript/lib/typescript.js:62541:41` |
|  6.0% |       6 | `parseIdentifierName`           | `./node_modules/typescript/lib/typescript.js:32324:31` |
|  4.0% |       4 | `MapPrototypeGet`               | `<unknown>`                                            |

##### `LoadIC` (`<unknown>`)

|    % | Samples | Caller                          | Location                                                |
| ---: | ------: | ------------------------------- | ------------------------------------------------------- |
| 3.6% |       3 | `structuredTypeRelatedToWorker` | `./node_modules/typescript/lib/typescript.js:67277:43`  |
| 2.4% |       2 | `(anonymous)`                   | `./node_modules/typescript/lib/typescript.js:33416:157` |
| 2.4% |       2 | `checkObjectLiteral`            | `./node_modules/typescript/lib/typescript.js:74814:30`  |
| 2.4% |       2 | `checkPropertyAccessExpression` | `./node_modules/typescript/lib/typescript.js:75786:41`  |
| 2.4% |       2 | `checkTypeReferenceNode`        | `./node_modules/typescript/lib/typescript.js:82223:34`  |

##### `ToBooleanForBaselineJump` (`<unknown>`)

|    % | Samples | Caller                                 | Location                                               |
| ---: | ------: | -------------------------------------- | ------------------------------------------------------ |
| 5.8% |       3 | `isRelatedTo`                          | `./node_modules/typescript/lib/typescript.js:66493:25` |
| 5.8% |       3 | `structuredTypeRelatedTo`              | `./node_modules/typescript/lib/typescript.js:67207:37` |
| 3.8% |       2 | `checkExpressionWorker`                | `./node_modules/typescript/lib/typescript.js:81516:33` |
| 3.8% |       2 | `getPropertyOfUnionOrIntersectionType` | `./node_modules/typescript/lib/typescript.js:60674:48` |
| 3.8% |       2 | `setParentRecursive`                   | `./node_modules/typescript/lib/typescript.js:21708:28` |

##### `StrictEqual_Baseline` (`<unknown>`)

|     % | Samples | Caller                              | Location                                               |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------ |
| 28.2% |      11 | `bind`                              | `./node_modules/typescript/lib/typescript.js:46600:16` |
|  5.1% |       2 | `nextToken`                         | `./node_modules/typescript/lib/typescript.js:31960:21` |
|  5.1% |       2 | `propertyRelatedTo`                 | `./node_modules/typescript/lib/typescript.js:67970:31` |
|  2.6% |       1 | `checkArrayLiteral`                 | `./node_modules/typescript/lib/typescript.js:74651:29` |
|  2.6% |       1 | `checkExpressionForMutableLocation` | `./node_modules/typescript/lib/typescript.js:81239:45` |

##### `Call_ReceiverIsNullOrUndefined_Baseline_Compact` (`<unknown>`)

|    % | Samples | Caller                              | Location                                                |
| ---: | ------: | ----------------------------------- | ------------------------------------------------------- |
| 5.7% |       2 | `getSignatureApplicabilityError`    | `./node_modules/typescript/lib/typescript.js:76912:42`  |
| 2.9% |       1 | `(anonymous)`                       | `./node_modules/typescript/lib/typescript.js:64989:177` |
| 2.9% |       1 | `bind`                              | `./node_modules/typescript/lib/typescript.js:46600:16`  |
| 2.9% |       1 | `bindBlockScopedDeclaration`        | `./node_modules/typescript/lib/typescript.js:46333:38`  |
| 2.9% |       1 | `checkExpressionForMutableLocation` | `./node_modules/typescript/lib/typescript.js:81239:45`  |

##### `StoreIC_Megamorphic` (`<unknown>`)

|     % | Samples | Caller                          | Location                                               |
| ----: | ------: | ------------------------------- | ------------------------------------------------------ |
| 12.1% |       4 | `resolveAnonymousTypeMembers`   | `./node_modules/typescript/lib/typescript.js:59723:39` |
|  9.1% |       3 | `bindEach`                      | `./node_modules/typescript/lib/typescript.js:45226:20` |
|  9.1% |       3 | `forEachChildInTypeReference`   | `./node_modules/typescript/lib/typescript.js:30826:66` |
|  9.1% |       3 | `parseIntersectionTypeOrHigher` | `./node_modules/typescript/lib/typescript.js:34014:41` |
|  6.1% |       2 | `checkIdentifier`               | `./node_modules/typescript/lib/typescript.js:72959:27` |

##### `CallFunction_ReceiverIsNullOrUndefined` (`<unknown>`)

|     % | Samples | Caller                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 10.7% |       3 | `inferFromTypes`           | `./node_modules/typescript/lib/typescript.js:69901:28` |
|  7.1% |       2 | `getReturnTypeOfSignature` | `./node_modules/typescript/lib/typescript.js:61207:36` |
|  7.1% |       2 | `parseDeclaration`         | `./node_modules/typescript/lib/typescript.js:36040:28` |
|  3.6% |       1 | `binarySearch`             | `./node_modules/typescript/lib/typescript.js:3085:22`  |
|  3.6% |       1 | `bindChildren`             | `./node_modules/typescript/lib/typescript.js:45235:24` |

##### `CompileLazy` (`<unknown>`)

|     % | Samples | Caller                    | Location                                               |
| ----: | ------: | ------------------------- | ------------------------------------------------------ |
| 16.7% |       4 | `checkTypeRelatedTo`      | `./node_modules/typescript/lib/typescript.js:66185:30` |
| 16.7% |       4 | `isTypeOrBaseIdenticalTo` | `./node_modules/typescript/lib/typescript.js:70496:35` |
| 12.5% |       3 | `isRelatedTo`             | `./node_modules/typescript/lib/typescript.js:66493:25` |
|  8.3% |       2 | `invokeOnce`              | `./node_modules/typescript/lib/typescript.js:70091:24` |
|  8.3% |       2 | `structuredTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:67207:37` |

##### `scan` (`./node_modules/typescript/lib/typescript.js:12765:16`)

|     % | Samples | Caller                           | Location                                               |
| ----: | ------: | -------------------------------- | ------------------------------------------------------ |
| 29.2% |       7 | `nextToken`                      | `./node_modules/typescript/lib/typescript.js:31960:21` |
| 20.8% |       5 | `parseExpected`                  | `./node_modules/typescript/lib/typescript.js:32036:25` |
| 16.7% |       4 | `parsePropertyOrMethodSignature` | `./node_modules/typescript/lib/typescript.js:33493:42` |
|  4.2% |       1 | `createIdentifier`               | `./node_modules/typescript/lib/typescript.js:32283:28` |
|  4.2% |       1 | `isDeclaration2`                 | `./node_modules/typescript/lib/typescript.js:35780:26` |

##### `MapPrototypeSet` (`<unknown>`)

|     % | Samples | Caller                          | Location                                               |
| ----: | ------: | ------------------------------- | ------------------------------------------------------ |
| 45.5% |      10 | `resolveObjectTypeMembers`      | `./node_modules/typescript/lib/typescript.js:59210:36` |
|  9.1% |       2 | `inferFromTypes`                | `./node_modules/typescript/lib/typescript.js:69901:28` |
|  9.1% |       2 | `resetMaybeStack`               | `./node_modules/typescript/lib/typescript.js:67196:31` |
|  4.5% |       1 | `addInheritedMembers`           | `./node_modules/typescript/lib/typescript.js:59027:31` |
|  4.5% |       1 | `createInstantiatedSymbolTable` | `./node_modules/typescript/lib/typescript.js:59020:41` |

##### `BaselineOutOfLinePrologue` (`<unknown>`)

|    % | Samples | Caller                  | Location                                               |
| ---: | ------: | ----------------------- | ------------------------------------------------------ |
| 5.0% |       1 | `(anonymous)`           | `./node_modules/typescript/lib/typescript.js:31696:71` |
| 5.0% |       1 | `(anonymous)`           | `./node_modules/typescript/lib/typescript.js:50503:23` |
| 5.0% |       1 | `(anonymous)`           | `./node_modules/typescript/lib/typescript.js:74052:7`  |
| 5.0% |       1 | `applyToParameterTypes` | `./node_modules/typescript/lib/typescript.js:69472:33` |
| 5.0% |       1 | `bind`                  | `./node_modules/typescript/lib/typescript.js:46600:16` |

##### `isRelatedTo` (`./node_modules/typescript/lib/typescript.js:66493:25`)

|     % | Samples | Caller                    | Location                                               |
| ----: | ------: | ------------------------- | ------------------------------------------------------ |
| 45.0% |       9 | `checkTypeRelatedTo`      | `./node_modules/typescript/lib/typescript.js:66185:30` |
| 20.0% |       4 | `isTypeOrBaseIdenticalTo` | `./node_modules/typescript/lib/typescript.js:70496:35` |
| 10.0% |       2 | `isRelatedToWorker2`      | `./node_modules/typescript/lib/typescript.js:68378:34` |
| 10.0% |       2 | `propertyRelatedTo`       | `./node_modules/typescript/lib/typescript.js:67970:31` |
|  5.0% |       1 | `relateVariances`         | `./node_modules/typescript/lib/typescript.js:67794:31` |

##### `checkTypeRelatedTo` (`./node_modules/typescript/lib/typescript.js:66185:30`)

|     % | Samples | Caller                    | Location                                               |
| ----: | ------: | ------------------------- | ------------------------------------------------------ |
| 68.4% |      13 | `isTypeOrBaseIdenticalTo` | `./node_modules/typescript/lib/typescript.js:70496:35` |
| 15.8% |       3 | `isTypeAssignableTo`      | `./node_modules/typescript/lib/typescript.js:65221:30` |
| 10.5% |       2 | `isTypeRelatedTo`         | `./node_modules/typescript/lib/typescript.js:66101:27` |
|  5.3% |       1 | `areTypesComparable`      | `./node_modules/typescript/lib/typescript.js:65230:30` |

##### `StringAdd_CheckNone` (`<unknown>`)

|     % | Samples | Caller                  | Location                                               |
| ----: | ------: | ----------------------- | ------------------------------------------------------ |
| 27.8% |       5 | `isRelatedTo`           | `./node_modules/typescript/lib/typescript.js:66493:25` |
| 16.7% |       3 | `instantiateTypeWorker` | `./node_modules/typescript/lib/typescript.js:65023:33` |
| 11.1% |       2 | `invokeOnce`            | `./node_modules/typescript/lib/typescript.js:70091:24` |
|  5.6% |       1 | `filterType`            | `./node_modules/typescript/lib/typescript.js:71231:22` |
|  5.6% |       1 | `getIndexInfosOfType`   | `./node_modules/typescript/lib/typescript.js:60855:31` |

##### `getObjectTypeInstantiation` (`./node_modules/typescript/lib/typescript.js:64785:38`)

|     % | Samples | Caller                        | Location                                               |
| ----: | ------: | ----------------------------- | ------------------------------------------------------ |
| 94.4% |      17 | `instantiateTypeWorker`       | `./node_modules/typescript/lib/typescript.js:65023:33` |
|  5.6% |       1 | `getTypeOfInstantiatedSymbol` | `./node_modules/typescript/lib/typescript.js:58351:39` |

##### `BaselineLeaveFrame` (`<unknown>`)

|    % | Samples | Caller                                   | Location                                               |
| ---: | ------: | ---------------------------------------- | ------------------------------------------------------ |
| 5.9% |       1 | `bindChildren`                           | `./node_modules/typescript/lib/typescript.js:45235:24` |
| 5.9% |       1 | `bindPropertyWorker`                     | `./node_modules/typescript/lib/typescript.js:46892:30` |
| 5.9% |       1 | `bindWorker`                             | `./node_modules/typescript/lib/typescript.js:46663:22` |
| 5.9% |       1 | `checkCollisionsForDeclarationName`      | `./node_modules/typescript/lib/typescript.js:83858:45` |
| 5.9% |       1 | `checkExistingMemberForOverrideModifier` | `./node_modules/typescript/lib/typescript.js:85586:50` |

##### `KeyedLoadIC_Megamorphic` (`<unknown>`)

|     % | Samples | Caller                                 | Location                                               |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------ |
| 17.6% |       3 | `getNormalizedUnionOrIntersectionType` | `./node_modules/typescript/lib/typescript.js:66156:48` |
|  5.9% |       1 | `bindInStrictMode`                     | `./node_modules/typescript/lib/typescript.js:44901:28` |
|  5.9% |       1 | `checkThisExpression`                  | `./node_modules/typescript/lib/typescript.js:73219:31` |
|  5.9% |       1 | `compareSignaturesRelated`             | `./node_modules/typescript/lib/typescript.js:65804:36` |
|  5.9% |       1 | `getExportsOfSymbol`                   | `./node_modules/typescript/lib/typescript.js:52167:30` |

##### `recursiveTypeRelatedTo` (`./node_modules/typescript/lib/typescript.js:67063:36`)

|     % | Samples | Caller               | Location                                               |
| ----: | ------: | -------------------- | ------------------------------------------------------ |
| 82.4% |      14 | `isRelatedTo`        | `./node_modules/typescript/lib/typescript.js:66493:25` |
| 17.6% |       3 | `checkTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:66185:30` |

##### `Call_ReceiverIsNullOrUndefined` (`<unknown>`)

|    % | Samples | Caller                   | Location                                               |
| ---: | ------: | ------------------------ | ------------------------------------------------------ |
| 6.3% |       1 | `(anonymous)`            | `./node_modules/typescript/lib/typescript.js:68698:77` |
| 6.3% |       1 | `ArraySome`              | `<unknown>`                                            |
| 6.3% |       1 | `bindEachFunctionsFirst` | `./node_modules/typescript/lib/typescript.js:45222:34` |
| 6.3% |       1 | `checkBlock`             | `./node_modules/typescript/lib/typescript.js:83716:22` |
| 6.3% |       1 | `checkClassDeclaration`  | `./node_modules/typescript/lib/typescript.js:85417:33` |

##### `LoadICBaseline` (`<unknown>`)

|    % | Samples | Caller                                | Location                                               |
| ---: | ------: | ------------------------------------- | ------------------------------------------------------ |
| 6.7% |       1 | `bind`                                | `./node_modules/typescript/lib/typescript.js:46600:16` |
| 6.7% |       1 | `bindBlockScopedDeclaration`          | `./node_modules/typescript/lib/typescript.js:46333:38` |
| 6.7% |       1 | `bindPropertyOrMethodOrAccessor`      | `./node_modules/typescript/lib/typescript.js:47428:42` |
| 6.7% |       1 | `checkGrammarFunctionLikeDeclaration` | `./node_modules/typescript/lib/typescript.js:89509:47` |
| 6.7% |       1 | `checkPropertyAccessExpression`       | `./node_modules/typescript/lib/typescript.js:75786:41` |

##### `ToBoolean` (`<unknown>`)

|     % | Samples | Caller                                         | Location                                                |
| ----: | ------: | ---------------------------------------------- | ------------------------------------------------------- |
| 26.7% |       4 | `isRelatedTo`                                  | `./node_modules/typescript/lib/typescript.js:66493:25`  |
| 13.3% |       2 | `instantiateTypeWorker`                        | `./node_modules/typescript/lib/typescript.js:65023:33`  |
| 13.3% |       2 | `isTypeOrBaseIdenticalTo`                      | `./node_modules/typescript/lib/typescript.js:70496:35`  |
|  6.7% |       1 | `(anonymous)`                                  | `./node_modules/typescript/lib/typescript.js:60208:260` |
|  6.7% |       1 | `checkPropertyAccessExpressionOrQualifiedName` | `./node_modules/typescript/lib/typescript.js:75918:56`  |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:52487:21`)

|     % | Samples | Caller                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 69.2% |       9 | `MapPrototypeForEach`      | `<unknown>`                                            |
| 15.4% |       2 | `setStructuredTypeMembers` | `./node_modules/typescript/lib/typescript.js:52502:36` |
|  7.7% |       1 | `getNamedMembers`          | `./node_modules/typescript/lib/typescript.js:52485:27` |
|  7.7% |       1 | `resolveObjectTypeMembers` | `./node_modules/typescript/lib/typescript.js:59210:36` |

##### `declareSymbol` (`./node_modules/typescript/lib/typescript.js:44997:25`)

|     % | Samples | Caller                             | Location                                               |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------ |
| 75.0% |       9 | `declareSymbolAndAddToSymbolTable` | `./node_modules/typescript/lib/typescript.js:46199:44` |
|  8.3% |       1 | `declareClassMember`               | `./node_modules/typescript/lib/typescript.js:46246:30` |
|  8.3% |       1 | `declareModuleMember`              | `./node_modules/typescript/lib/typescript.js:45071:31` |
|  8.3% |       1 | `declareSourceFileMember`          | `./node_modules/typescript/lib/typescript.js:46249:35` |

##### `resolveNameHelper` (`./node_modules/typescript/lib/typescript.js:22185:29`)

|     % | Samples | Caller              | Location                                               |
| ----: | ------: | ------------------- | ------------------------------------------------------ |
| 81.8% |       9 | `getResolvedSymbol` | `./node_modules/typescript/lib/typescript.js:70627:29` |
| 18.2% |       2 | `resolveEntityName` | `./node_modules/typescript/lib/typescript.js:51625:29` |

##### `getConditionalTypeInstantiation` (`./node_modules/typescript/lib/typescript.js:64979:43`)

|      % | Samples | Caller                  | Location                                               |
| -----: | ------: | ----------------------- | ------------------------------------------------------ |
| 100.0% |      10 | `instantiateTypeWorker` | `./node_modules/typescript/lib/typescript.js:65023:33` |

##### `getUnmatchedProperties` (`./node_modules/typescript/lib/typescript.js:69709:35`)

|     % | Samples | Caller                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 60.0% |       6 | `GeneratorPrototypeNext`   | `<unknown>`                                            |
| 10.0% |       1 | `getUnmatchedProperty`     | `./node_modules/typescript/lib/typescript.js:69731:32` |
| 10.0% |       1 | `inferFromObjectTypes`     | `./node_modules/typescript/lib/typescript.js:70332:34` |
| 10.0% |       1 | `invokeOnce`               | `./node_modules/typescript/lib/typescript.js:70091:24` |
| 10.0% |       1 | `typesDefinitelyUnrelated` | `./node_modules/typescript/lib/typescript.js:69737:36` |

##### `instantiateSymbol` (`./node_modules/typescript/lib/typescript.js:64758:29`)

|     % | Samples | Caller                                                     | Location                                               |
| ----: | ------: | ---------------------------------------------------------- | ------------------------------------------------------ |
| 50.0% |       5 | `resolveObjectTypeMembers`                                 | `./node_modules/typescript/lib/typescript.js:59210:36` |
| 20.0% |       2 | `instantiateSignature`                                     | `./node_modules/typescript/lib/typescript.js:64733:32` |
| 10.0% |       1 | `contextuallyCheckFunctionExpressionOrObjectLiteralMethod` | `./node_modules/typescript/lib/typescript.js:79798:68` |
| 10.0% |       1 | `createSignatureInstantiation`                             | `./node_modules/typescript/lib/typescript.js:61306:40` |
| 10.0% |       1 | `instantiateSignatures`                                    | `./node_modules/typescript/lib/typescript.js:64643:33` |

##### `getTypeFactsWorker` (`./node_modules/typescript/lib/typescript.js:70941:30`)

|     % | Samples | Caller                         | Location                                               |
| ----: | ------: | ------------------------------ | ------------------------------------------------------ |
| 22.2% |       2 | `(anonymous)`                  | `./node_modules/typescript/lib/typescript.js:71020:29` |
| 22.2% |       2 | `(anonymous)`                  | `./node_modules/typescript/lib/typescript.js:71032:35` |
| 22.2% |       2 | `getTypeFactsWorker`           | `./node_modules/typescript/lib/typescript.js:70941:30` |
| 11.1% |       1 | `checkExpressionWorker`        | `./node_modules/typescript/lib/typescript.js:81516:33` |
| 11.1% |       1 | `checkNonNullTypeWithReporter` | `./node_modules/typescript/lib/typescript.js:75745:40` |

##### `inferFromTypes` (`./node_modules/typescript/lib/typescript.js:69901:28`)

|     % | Samples | Caller                                             | Location                                               |
| ----: | ------: | -------------------------------------------------- | ------------------------------------------------------ |
| 22.2% |       2 | `inferFromProperties`                              | `./node_modules/typescript/lib/typescript.js:70432:33` |
| 22.2% |       2 | `inferFromTypeArguments`                           | `./node_modules/typescript/lib/typescript.js:70136:36` |
| 11.1% |       1 | `applyToReturnTypes`                               | `./node_modules/typescript/lib/typescript.js:69498:30` |
| 11.1% |       1 | `inferFromContravariantTypes`                      | `./node_modules/typescript/lib/typescript.js:70146:41` |
| 11.1% |       1 | `inferFromContravariantTypesIfStrictFunctionTypes` | `./node_modules/typescript/lib/typescript.js:70151:62` |

##### `bind` (`./node_modules/typescript/lib/typescript.js:46600:16`)

|     % | Samples | Caller                              | Location                                               |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------ |
| 50.0% |       4 | `bindEach`                          | `./node_modules/typescript/lib/typescript.js:45226:20` |
| 12.5% |       1 | `bindExpressionStatement`           | `./node_modules/typescript/lib/typescript.js:45797:35` |
| 12.5% |       1 | `forEachChildInFunctionDeclaration` | `./node_modules/typescript/lib/typescript.js:30814:78` |
| 12.5% |       1 | `forEachChildInQualifiedName`       | `./node_modules/typescript/lib/typescript.js:30758:66` |
| 12.5% |       1 | `forEachChildInVariableDeclaration` | `./node_modules/typescript/lib/typescript.js:30782:78` |

##### `bindWorker` (`./node_modules/typescript/lib/typescript.js:46663:22`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |       8 | `bind` | `./node_modules/typescript/lib/typescript.js:46600:16` |

##### `canHaveJSDoc` (`./node_modules/typescript/lib/typescript.js:17852:22`)

|     % | Samples | Caller                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 37.5% |       3 | `bindChildren`             | `./node_modules/typescript/lib/typescript.js:45235:24` |
| 12.5% |       1 | `bind`                     | `./node_modules/typescript/lib/typescript.js:46600:16` |
| 12.5% |       1 | `bindJSDoc`                | `./node_modules/typescript/lib/typescript.js:46628:21` |
| 12.5% |       1 | `checkSourceElement`       | `./node_modules/typescript/lib/typescript.js:86886:30` |
| 12.5% |       1 | `checkSourceElementWorker` | `./node_modules/typescript/lib/typescript.js:86895:36` |

##### `compareSignaturesRelated` (`./node_modules/typescript/lib/typescript.js:65804:36`)

|     % | Samples | Caller                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 57.1% |       4 | `signatureRelatedTo`       | `./node_modules/typescript/lib/typescript.js:68375:32` |
| 28.6% |       2 | `signaturesRelatedTo`      | `./node_modules/typescript/lib/typescript.js:68245:33` |
| 14.3% |       1 | `compareSignaturesRelated` | `./node_modules/typescript/lib/typescript.js:65804:36` |

##### `createTypeMapper` (`./node_modules/typescript/lib/typescript.js:64649:28`)

|     % | Samples | Caller                          | Location                                               |
| ----: | ------: | ------------------------------- | ------------------------------------------------------ |
| 42.9% |       3 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:64785:38` |
| 14.3% |       1 | `checkTypeArgumentConstraints`  | `./node_modules/typescript/lib/typescript.js:82186:40` |
| 14.3% |       1 | `getTypeFromTypeAliasReference` | `./node_modules/typescript/lib/typescript.js:61648:41` |
| 14.3% |       1 | `instantiateTypeWorker`         | `./node_modules/typescript/lib/typescript.js:65023:33` |
| 14.3% |       1 | `resolveObjectTypeMembers`      | `./node_modules/typescript/lib/typescript.js:59210:36` |

##### `doJSDocScan` (`./node_modules/typescript/lib/typescript.js:37253:27`)

|      % | Samples | Caller                    | Location                                               |
| -----: | ------: | ------------------------- | ------------------------------------------------------ |
| 100.0% |       7 | `parseJSDocCommentWorker` | `./node_modules/typescript/lib/typescript.js:37231:37` |

##### `getObjectFlags` (`./node_modules/typescript/lib/typescript.js:20242:24`)

|     % | Samples | Caller                  | Location                                               |
| ----: | ------: | ----------------------- | ------------------------------------------------------ |
| 14.3% |       1 | `addTypeToIntersection` | `./node_modules/typescript/lib/typescript.js:62985:33` |
| 14.3% |       1 | `checkExpression`       | `./node_modules/typescript/lib/typescript.js:81476:27` |
| 14.3% |       1 | `checkIdentifier`       | `./node_modules/typescript/lib/typescript.js:72959:27` |
| 14.3% |       1 | `inferFromSignatures`   | `./node_modules/typescript/lib/typescript.js:70444:33` |
| 14.3% |       1 | `inferFromTypes`        | `./node_modules/typescript/lib/typescript.js:69901:28` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                   | Location                                                |
| ----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 86.0% |   3,754 | `AsyncFunctionAwaitResolveClosure`         | `<unknown>`                                             |
| 85.9% |   3,750 | `CallApiCallbackGeneric`                   | `<unknown>`                                             |
| 85.8% |   3,748 | `GeneratorPrototypeNext`                   | `<unknown>`                                             |
| 85.8% |   3,748 | `typeCheckProject`                         | `./tsc-workload.mjs:3:33`                               |
| 85.8% |   3,747 | `(anonymous)`                              | `./tsc-run.mjs:1:1`                                     |
| 85.8% |   3,746 | `run`                                      | `node:internal/modules/esm/module_job:332:12`           |
| 68.8% |   3,004 | `forEach`                                  | `./node_modules/typescript/lib/typescript.js:2365:17`   |
| 53.9% |   2,352 | `(anonymous)`                              | `./node_modules/typescript/lib/typescript.js:123317:76` |
| 53.9% |   2,352 | `getSemanticDiagnosticsForFile`            | `./node_modules/typescript/lib/typescript.js:123375:41` |
| 53.8% |   2,351 | `(anonymous)`                              | `./node_modules/typescript/lib/typescript.js:123385:37` |
| 53.8% |   2,351 | `flatMap`                                  | `./node_modules/typescript/lib/typescript.js:2612:17`   |
| 53.8% |   2,351 | `getAndCacheDiagnostics`                   | `./node_modules/typescript/lib/typescript.js:123670:34` |
| 53.8% |   2,351 | `getBindAndCheckDiagnosticsForFile`        | `./node_modules/typescript/lib/typescript.js:123381:45` |
| 53.8% |   2,351 | `getBindAndCheckDiagnosticsForFileNoCache` | `./node_modules/typescript/lib/typescript.js:123384:52` |
| 53.8% |   2,351 | `runWithCancellationToken`                 | `./node_modules/typescript/lib/typescript.js:123365:36` |
| 53.8% |   2,350 | `getDiagnosticsHelper`                     | `./node_modules/typescript/lib/typescript.js:123313:32` |
| 53.8% |   2,349 | `getSemanticDiagnostics`                   | `./node_modules/typescript/lib/typescript.js:123327:34` |
| 49.5% |   2,159 | `checkSourceFile`                          | `./node_modules/typescript/lib/typescript.js:87239:27`  |
| 49.5% |   2,159 | `checkSourceFileWorker`                    | `./node_modules/typescript/lib/typescript.js:87270:33`  |
| 49.4% |   2,158 | `checkSourceFileWithEagerDiagnostics`      | `./node_modules/typescript/lib/typescript.js:87336:47`  |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                          | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 86.0% |   3,754 | `AsyncFunctionAwaitResolveClosure`                | `<unknown>` |
| 85.9% |   3,750 | `CallApiCallbackGeneric`                          | `<unknown>` |
| 85.8% |   3,748 | `GeneratorPrototypeNext`                          | `<unknown>` |
| 27.3% |   1,194 | `SetPrototypeForEach`                             | `<unknown>` |
| 22.4% |     980 | `libc.so.6`                                       | `<unknown>` |
|  9.4% |     410 | `LoadIC_Megamorphic`                              | `<unknown>` |
|  4.8% |     210 | `node`                                            | `<unknown>` |
|  3.1% |     137 | `LoadICTrampoline_Megamorphic`                    | `<unknown>` |
|  2.3% |     100 | `FindOrderedHashMapEntry`                         | `<unknown>` |
|  1.9% |      83 | `LoadIC`                                          | `<unknown>` |
|  1.8% |      77 | `MapPrototypeSet`                                 | `<unknown>` |
|  1.2% |      52 | `ToBooleanForBaselineJump`                        | `<unknown>` |
|  0.9% |      39 | `StrictEqual_Baseline`                            | `<unknown>` |
|  0.8% |      35 | `Call_ReceiverIsNullOrUndefined_Baseline_Compact` | `<unknown>` |
|  0.8% |      34 | `StoreIC_Megamorphic`                             | `<unknown>` |
|  0.7% |      30 | `MapPrototypeForEach`                             | `<unknown>` |
|  0.6% |      28 | `CallFunction_ReceiverIsNullOrUndefined`          | `<unknown>` |
|  0.5% |      24 | `CompileLazy`                                     | `<unknown>` |
|  0.5% |      20 | `BaselineOutOfLinePrologue`                       | `<unknown>` |
|  0.4% |      18 | `StringAdd_CheckNone`                             | `<unknown>` |

##### Third-party

|     % | Samples | Function                                   | Location                                                |
| ----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 68.8% |   3,004 | `forEach`                                  | `./node_modules/typescript/lib/typescript.js:2365:17`   |
| 53.9% |   2,352 | `(anonymous)`                              | `./node_modules/typescript/lib/typescript.js:123317:76` |
| 53.9% |   2,352 | `getSemanticDiagnosticsForFile`            | `./node_modules/typescript/lib/typescript.js:123375:41` |
| 53.8% |   2,351 | `(anonymous)`                              | `./node_modules/typescript/lib/typescript.js:123385:37` |
| 53.8% |   2,351 | `flatMap`                                  | `./node_modules/typescript/lib/typescript.js:2612:17`   |
| 53.8% |   2,351 | `getAndCacheDiagnostics`                   | `./node_modules/typescript/lib/typescript.js:123670:34` |
| 53.8% |   2,351 | `getBindAndCheckDiagnosticsForFile`        | `./node_modules/typescript/lib/typescript.js:123381:45` |
| 53.8% |   2,351 | `getBindAndCheckDiagnosticsForFileNoCache` | `./node_modules/typescript/lib/typescript.js:123384:52` |
| 53.8% |   2,351 | `runWithCancellationToken`                 | `./node_modules/typescript/lib/typescript.js:123365:36` |
| 53.8% |   2,350 | `getDiagnosticsHelper`                     | `./node_modules/typescript/lib/typescript.js:123313:32` |
| 53.8% |   2,349 | `getSemanticDiagnostics`                   | `./node_modules/typescript/lib/typescript.js:123327:34` |
| 49.5% |   2,159 | `checkSourceFile`                          | `./node_modules/typescript/lib/typescript.js:87239:27`  |
| 49.5% |   2,159 | `checkSourceFileWorker`                    | `./node_modules/typescript/lib/typescript.js:87270:33`  |
| 49.4% |   2,158 | `checkSourceFileWithEagerDiagnostics`      | `./node_modules/typescript/lib/typescript.js:87336:47`  |
| 49.4% |   2,158 | `getDiagnosticsWorker`                     | `./node_modules/typescript/lib/typescript.js:87343:32`  |
| 49.4% |   2,156 | `getDiagnostics2`                          | `./node_modules/typescript/lib/typescript.js:87322:27`  |
| 49.0% |   2,140 | `checkSourceElementWorker`                 | `./node_modules/typescript/lib/typescript.js:86895:36`  |
| 49.0% |   2,138 | `checkSourceElement`                       | `./node_modules/typescript/lib/typescript.js:86886:30`  |
| 37.1% |   1,619 | `checkExpressionWorker`                    | `./node_modules/typescript/lib/typescript.js:81516:33`  |
| 36.8% |   1,606 | `checkBlock`                               | `./node_modules/typescript/lib/typescript.js:83716:22`  |

##### Garbage collector

|     % | Samples | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 12.8% |     561 | `(garbage collector)` | `<unknown>` |

##### Compiler

|     % | Samples | Function     | Location    |
| ----: | ------: | ------------ | ----------- |
| 10.0% |     437 | `(compiler)` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `CallApiCallbackGeneric` (`<unknown>`)

|     % | Samples | Caller      | Location                                      |
| ----: | ------: | ----------- | --------------------------------------------- |
| 99.9% |   3,746 | `run`       | `node:internal/modules/esm/module_job:332:12` |
|  0.1% |       4 | `(unknown)` | `<unknown>`                                   |
| <0.1% |       1 | `readSync`  | `node:fs:695:18`                              |

##### `GeneratorPrototypeNext` (`<unknown>`)

|     % | Samples | Caller                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 99.9% |   3,746 | `CallApiCallbackGeneric`   | `<unknown>`                                            |
|  0.9% |      35 | `getUnmatchedProperty`     | `./node_modules/typescript/lib/typescript.js:69731:32` |
|  0.2% |       8 | `firstOrUndefinedIterator` | `./node_modules/typescript/lib/typescript.js:3046:34`  |
|  0.2% |       6 | `inferFromObjectTypes`     | `./node_modules/typescript/lib/typescript.js:70332:34` |
| <0.1% |       1 | `typesDefinitelyUnrelated` | `./node_modules/typescript/lib/typescript.js:69737:36` |

##### `typeCheckProject` (`./tsc-workload.mjs:3:33`)

|      % | Samples | Caller        | Location            |
| -----: | ------: | ------------- | ------------------- |
| 100.0% |   3,747 | `(anonymous)` | `./tsc-run.mjs:1:1` |

##### `(anonymous)` (`./tsc-run.mjs:1:1`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |   3,746 | `GeneratorPrototypeNext` | `<unknown>` |

##### `run` (`node:internal/modules/esm/module_job:332:12`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |   3,746 | `AsyncFunctionAwaitResolveClosure` | `<unknown>` |

##### `forEach` (`./node_modules/typescript/lib/typescript.js:2365:17`)

|     % | Samples | Caller                         | Location                                                |
| ----: | ------: | ------------------------------ | ------------------------------------------------------- |
| 40.7% |   1,222 | `checkBlock`                   | `./node_modules/typescript/lib/typescript.js:83716:22`  |
| 36.7% |   1,102 | `createProgram`                | `./node_modules/typescript/lib/typescript.js:122262:23` |
| 32.1% |     964 | `checkSourceFileWorker`        | `./node_modules/typescript/lib/typescript.js:87270:33`  |
| 23.3% |     701 | `checkVariableDeclarationList` | `./node_modules/typescript/lib/typescript.js:84112:40`  |
| 11.0% |     329 | `checkClassDeclaration`        | `./node_modules/typescript/lib/typescript.js:85417:33`  |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:123317:76`)

|      % | Samples | Caller    | Location                                              |
| -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% |   2,351 | `flatMap` | `./node_modules/typescript/lib/typescript.js:2612:17` |

##### `getSemanticDiagnosticsForFile` (`./node_modules/typescript/lib/typescript.js:123375:41`)

|      % | Samples | Caller        | Location                                                |
| -----: | ------: | ------------- | ------------------------------------------------------- |
| 100.0% |   2,352 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:123317:76` |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:123385:37`)

|      % | Samples | Caller                     | Location                                                |
| -----: | ------: | -------------------------- | ------------------------------------------------------- |
| 100.0% |   2,351 | `runWithCancellationToken` | `./node_modules/typescript/lib/typescript.js:123365:36` |

##### `flatMap` (`./node_modules/typescript/lib/typescript.js:2612:17`)

|      % | Samples | Caller                 | Location                                                |
| -----: | ------: | ---------------------- | ------------------------------------------------------- |
| 100.0% |   2,350 | `getDiagnosticsHelper` | `./node_modules/typescript/lib/typescript.js:123313:32` |

##### `getAndCacheDiagnostics` (`./node_modules/typescript/lib/typescript.js:123670:34`)

|      % | Samples | Caller                              | Location                                                |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------- |
| 100.0% |   2,351 | `getBindAndCheckDiagnosticsForFile` | `./node_modules/typescript/lib/typescript.js:123381:45` |

##### `getBindAndCheckDiagnosticsForFile` (`./node_modules/typescript/lib/typescript.js:123381:45`)

|      % | Samples | Caller                          | Location                                                |
| -----: | ------: | ------------------------------- | ------------------------------------------------------- |
| 100.0% |   2,350 | `getSemanticDiagnosticsForFile` | `./node_modules/typescript/lib/typescript.js:123375:41` |

##### `getBindAndCheckDiagnosticsForFileNoCache` (`./node_modules/typescript/lib/typescript.js:123384:52`)

|      % | Samples | Caller                   | Location                                                |
| -----: | ------: | ------------------------ | ------------------------------------------------------- |
| 100.0% |   2,351 | `getAndCacheDiagnostics` | `./node_modules/typescript/lib/typescript.js:123670:34` |

##### `runWithCancellationToken` (`./node_modules/typescript/lib/typescript.js:123365:36`)

|      % | Samples | Caller                                     | Location                                                |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 100.0% |   2,351 | `getBindAndCheckDiagnosticsForFileNoCache` | `./node_modules/typescript/lib/typescript.js:123384:52` |

##### `getDiagnosticsHelper` (`./node_modules/typescript/lib/typescript.js:123313:32`)

|      % | Samples | Caller                   | Location                                                |
| -----: | ------: | ------------------------ | ------------------------------------------------------- |
| 100.0% |   2,349 | `getSemanticDiagnostics` | `./node_modules/typescript/lib/typescript.js:123327:34` |

##### `getSemanticDiagnostics` (`./node_modules/typescript/lib/typescript.js:123327:34`)

|      % | Samples | Caller             | Location                  |
| -----: | ------: | ------------------ | ------------------------- |
| 100.0% |   2,348 | `typeCheckProject` | `./tsc-workload.mjs:3:33` |

##### `checkSourceFile` (`./node_modules/typescript/lib/typescript.js:87239:27`)

|      % | Samples | Caller                                | Location                                               |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------ |
| 100.0% |   2,158 | `checkSourceFileWithEagerDiagnostics` | `./node_modules/typescript/lib/typescript.js:87336:47` |

##### `checkSourceFileWorker` (`./node_modules/typescript/lib/typescript.js:87270:33`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |   2,159 | `checkSourceFile` | `./node_modules/typescript/lib/typescript.js:87239:27` |

##### `checkSourceFileWithEagerDiagnostics` (`./node_modules/typescript/lib/typescript.js:87336:47`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |   2,158 | `getDiagnosticsWorker` | `./node_modules/typescript/lib/typescript.js:87343:32` |

##### `getDiagnosticsWorker` (`./node_modules/typescript/lib/typescript.js:87343:32`)

|     % | Samples | Caller            | Location                                               |
| ----: | ------: | ----------------- | ------------------------------------------------------ |
| 99.9% |   2,156 | `getDiagnostics2` | `./node_modules/typescript/lib/typescript.js:87322:27` |

##### `getDiagnostics2` (`./node_modules/typescript/lib/typescript.js:87322:27`)

|      % | Samples | Caller        | Location                                                |
| -----: | ------: | ------------- | ------------------------------------------------------- |
| 100.0% |   2,156 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:123385:37` |

##### `checkSourceElementWorker` (`./node_modules/typescript/lib/typescript.js:86895:36`)

|     % | Samples | Caller                         | Location                                               |
| ----: | ------: | ------------------------------ | ------------------------------------------------------ |
| 99.9% |   2,137 | `checkSourceElement`           | `./node_modules/typescript/lib/typescript.js:86886:30` |
| 16.0% |     343 | `checkDeferredNode`            | `./node_modules/typescript/lib/typescript.js:87186:29` |
|  0.2% |       5 | `checkSignatureDeclaration`    | `./node_modules/typescript/lib/typescript.js:81792:37` |
|  0.1% |       2 | `checkVariableLikeDeclaration` | `./node_modules/typescript/lib/typescript.js:83907:40` |

##### `checkSourceElement` (`./node_modules/typescript/lib/typescript.js:86886:30`)

|     % | Samples | Caller                                                 | Location                                               |
| ----: | ------: | ------------------------------------------------------ | ------------------------------------------------------ |
| 87.3% |   1,867 | `forEach`                                              | `./node_modules/typescript/lib/typescript.js:2365:17`  |
| 38.4% |     822 | `checkFunctionExpressionOrObjectLiteralMethodDeferred` | `./node_modules/typescript/lib/typescript.js:79840:64` |
| 17.9% |     382 | `checkBlock`                                           | `./node_modules/typescript/lib/typescript.js:83716:22` |
| 12.5% |     267 | `checkFunctionOrMethodDeclaration`                     | `./node_modules/typescript/lib/typescript.js:83398:44` |
| 11.7% |     250 | `checkTypeAliasDeclaration`                            | `./node_modules/typescript/lib/typescript.js:85990:37` |

##### `checkExpressionWorker` (`./node_modules/typescript/lib/typescript.js:81516:33`)

|     % | Samples | Caller                              | Location                                               |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------ |
| 76.0% |   1,231 | `checkExpression`                   | `./node_modules/typescript/lib/typescript.js:81476:27` |
| 34.3% |     556 | `checkExpressionWithContextualType` | `./node_modules/typescript/lib/typescript.js:81122:45` |
| 20.6% |     333 | `checkExpressionCached`             | `./node_modules/typescript/lib/typescript.js:81145:33` |
| 17.6% |     285 | `checkExpressionStatement`          | `./node_modules/typescript/lib/typescript.js:84124:36` |
| 15.6% |     253 | `checkExpressionWorker`             | `./node_modules/typescript/lib/typescript.js:81516:33` |

##### `checkBlock` (`./node_modules/typescript/lib/typescript.js:83716:22`)

|      % | Samples | Caller                     | Location                                               |
| -----: | ------: | -------------------------- | ------------------------------------------------------ |
| 100.0% |   1,606 | `checkSourceElementWorker` | `./node_modules/typescript/lib/typescript.js:86895:36` |
|   3.9% |      62 | `checkTryStatement`        | `./node_modules/typescript/lib/typescript.js:85102:29` |

##### `SetPrototypeForEach` (`<unknown>`)

|      % | Samples | Caller               | Location                                               |
| -----: | ------: | -------------------- | ------------------------------------------------------ |
| 100.0% |   1,194 | `checkDeferredNodes` | `./node_modules/typescript/lib/typescript.js:87179:30` |

##### `libc.so.6` (`<unknown>`)

|     % | Samples | Caller                  | Location                                              |
| ----: | ------: | ----------------------- | ----------------------------------------------------- |
| 29.8% |     292 | `fileSystemEntryExists` | `./node_modules/typescript/lib/typescript.js:8818:35` |
| 20.8% |     204 | `statSync`              | `node:fs:1745:18`                                     |
| 17.4% |     171 | `openSync`              | `node:fs:559:18`                                      |
| 10.7% |     105 | `readSync`              | `node:fs:695:18`                                      |
|  8.3% |      81 | `closeSync`             | `node:fs:516:19`                                      |

##### `(compiler)` (`<unknown>`)

|    % | Samples | Caller                         | Location                                               |
| ---: | ------: | ------------------------------ | ------------------------------------------------------ |
| 4.8% |      21 | `(unknown)`                    | `<unknown>`                                            |
| 2.1% |       9 | `isRelatedTo`                  | `./node_modules/typescript/lib/typescript.js:66493:25` |
| 1.4% |       6 | `MapPrototypeSet`              | `<unknown>`                                            |
| 1.4% |       6 | `resolveStructuredTypeMembers` | `./node_modules/typescript/lib/typescript.js:60090:40` |
| 1.1% |       5 | `ArrayIteratorPrototypeNext`   | `<unknown>`                                            |

##### `LoadIC_Megamorphic` (`<unknown>`)

|     % | Samples | Caller                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 12.7% |      52 | `isRelatedTo`              | `./node_modules/typescript/lib/typescript.js:66493:25` |
|  5.1% |      21 | `instantiateTypeWorker`    | `./node_modules/typescript/lib/typescript.js:65023:33` |
|  3.7% |      15 | `checkTypeRelatedTo`       | `./node_modules/typescript/lib/typescript.js:66185:30` |
|  2.9% |      12 | `recursiveTypeRelatedTo`   | `./node_modules/typescript/lib/typescript.js:67063:36` |
|  2.7% |      11 | `compareSignaturesRelated` | `./node_modules/typescript/lib/typescript.js:65804:36` |

##### `node` (`<unknown>`)

|     % | Samples | Caller               | Location                                               |
| ----: | ------: | -------------------- | ------------------------------------------------------ |
| 21.4% |      45 | `MapPrototypeSet`    | `<unknown>`                                            |
|  4.8% |      10 | `(unknown)`          | `<unknown>`                                            |
|  2.9% |       6 | `MapPrototypeGet`    | `<unknown>`                                            |
|  2.9% |       6 | `slice`              | `node:buffer:640:12`                                   |
|  1.9% |       4 | `checkTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:66185:30` |

##### `LoadICTrampoline_Megamorphic` (`<unknown>`)

|     % | Samples | Caller                              | Location                                               |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------ |
| 10.2% |      14 | `getObjectTypeInstantiation`        | `./node_modules/typescript/lib/typescript.js:64785:38` |
|  8.0% |      11 | `instantiateTypeWorker`             | `./node_modules/typescript/lib/typescript.js:65023:33` |
|  5.1% |       7 | `createUnionOrIntersectionProperty` | `./node_modules/typescript/lib/typescript.js:60498:45` |
|  3.6% |       5 | `isRelatedTo`                       | `./node_modules/typescript/lib/typescript.js:66493:25` |
|  2.2% |       3 | `applyToReturnTypes`                | `./node_modules/typescript/lib/typescript.js:69498:30` |

##### `FindOrderedHashMapEntry` (`<unknown>`)

|     % | Samples | Caller                          | Location                                               |
| ----: | ------: | ------------------------------- | ------------------------------------------------------ |
| 24.0% |      24 | `recursiveTypeRelatedTo`        | `./node_modules/typescript/lib/typescript.js:67063:36` |
|  9.0% |       9 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:64785:38` |
|  7.0% |       7 | `createNormalizedTypeReference` | `./node_modules/typescript/lib/typescript.js:62541:41` |
|  6.0% |       6 | `parseIdentifierName`           | `./node_modules/typescript/lib/typescript.js:32324:31` |
|  4.0% |       4 | `MapPrototypeGet`               | `<unknown>`                                            |

##### `LoadIC` (`<unknown>`)

|    % | Samples | Caller                          | Location                                                |
| ---: | ------: | ------------------------------- | ------------------------------------------------------- |
| 3.6% |       3 | `structuredTypeRelatedToWorker` | `./node_modules/typescript/lib/typescript.js:67277:43`  |
| 2.4% |       2 | `(anonymous)`                   | `./node_modules/typescript/lib/typescript.js:33416:157` |
| 2.4% |       2 | `checkObjectLiteral`            | `./node_modules/typescript/lib/typescript.js:74814:30`  |
| 2.4% |       2 | `checkPropertyAccessExpression` | `./node_modules/typescript/lib/typescript.js:75786:41`  |
| 2.4% |       2 | `checkTypeReferenceNode`        | `./node_modules/typescript/lib/typescript.js:82223:34`  |

##### `MapPrototypeSet` (`<unknown>`)

|     % | Samples | Caller                            | Location                                               |
| ----: | ------: | --------------------------------- | ------------------------------------------------------ |
| 15.6% |      12 | `resetMaybeStack`                 | `./node_modules/typescript/lib/typescript.js:67196:31` |
| 15.6% |      12 | `resolveObjectTypeMembers`        | `./node_modules/typescript/lib/typescript.js:59210:36` |
| 14.3% |      11 | `getObjectTypeInstantiation`      | `./node_modules/typescript/lib/typescript.js:64785:38` |
| 13.0% |      10 | `createNormalizedTypeReference`   | `./node_modules/typescript/lib/typescript.js:62541:41` |
|  7.8% |       6 | `getConditionalTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:64979:43` |

##### `ToBooleanForBaselineJump` (`<unknown>`)

|    % | Samples | Caller                                 | Location                                               |
| ---: | ------: | -------------------------------------- | ------------------------------------------------------ |
| 5.8% |       3 | `isRelatedTo`                          | `./node_modules/typescript/lib/typescript.js:66493:25` |
| 5.8% |       3 | `structuredTypeRelatedTo`              | `./node_modules/typescript/lib/typescript.js:67207:37` |
| 3.8% |       2 | `checkExpressionWorker`                | `./node_modules/typescript/lib/typescript.js:81516:33` |
| 3.8% |       2 | `getPropertyOfUnionOrIntersectionType` | `./node_modules/typescript/lib/typescript.js:60674:48` |
| 3.8% |       2 | `setParentRecursive`                   | `./node_modules/typescript/lib/typescript.js:21708:28` |

##### `StrictEqual_Baseline` (`<unknown>`)

|     % | Samples | Caller                              | Location                                               |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------ |
| 28.2% |      11 | `bind`                              | `./node_modules/typescript/lib/typescript.js:46600:16` |
|  5.1% |       2 | `nextToken`                         | `./node_modules/typescript/lib/typescript.js:31960:21` |
|  5.1% |       2 | `propertyRelatedTo`                 | `./node_modules/typescript/lib/typescript.js:67970:31` |
|  2.6% |       1 | `checkArrayLiteral`                 | `./node_modules/typescript/lib/typescript.js:74651:29` |
|  2.6% |       1 | `checkExpressionForMutableLocation` | `./node_modules/typescript/lib/typescript.js:81239:45` |

##### `Call_ReceiverIsNullOrUndefined_Baseline_Compact` (`<unknown>`)

|    % | Samples | Caller                              | Location                                                |
| ---: | ------: | ----------------------------------- | ------------------------------------------------------- |
| 5.7% |       2 | `getSignatureApplicabilityError`    | `./node_modules/typescript/lib/typescript.js:76912:42`  |
| 2.9% |       1 | `(anonymous)`                       | `./node_modules/typescript/lib/typescript.js:64989:177` |
| 2.9% |       1 | `bind`                              | `./node_modules/typescript/lib/typescript.js:46600:16`  |
| 2.9% |       1 | `bindBlockScopedDeclaration`        | `./node_modules/typescript/lib/typescript.js:46333:38`  |
| 2.9% |       1 | `checkExpressionForMutableLocation` | `./node_modules/typescript/lib/typescript.js:81239:45`  |

##### `StoreIC_Megamorphic` (`<unknown>`)

|     % | Samples | Caller                          | Location                                               |
| ----: | ------: | ------------------------------- | ------------------------------------------------------ |
| 11.8% |       4 | `resolveAnonymousTypeMembers`   | `./node_modules/typescript/lib/typescript.js:59723:39` |
|  8.8% |       3 | `bindEach`                      | `./node_modules/typescript/lib/typescript.js:45226:20` |
|  8.8% |       3 | `forEachChildInTypeReference`   | `./node_modules/typescript/lib/typescript.js:30826:66` |
|  8.8% |       3 | `parseIntersectionTypeOrHigher` | `./node_modules/typescript/lib/typescript.js:34014:41` |
|  5.9% |       2 | `checkIdentifier`               | `./node_modules/typescript/lib/typescript.js:72959:27` |

##### `MapPrototypeForEach` (`<unknown>`)

|     % | Samples | Caller                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 33.3% |      10 | `resolveObjectTypeMembers` | `./node_modules/typescript/lib/typescript.js:59210:36` |
| 30.0% |       9 | `setStructuredTypeMembers` | `./node_modules/typescript/lib/typescript.js:52502:36` |
|  6.7% |       2 | `extendExportSymbols`      | `./node_modules/typescript/lib/typescript.js:52179:31` |
|  6.7% |       2 | `getNamedMembers`          | `./node_modules/typescript/lib/typescript.js:52485:27` |
|  6.7% |       2 | `mergeSymbolTable`         | `./node_modules/typescript/lib/typescript.js:50183:28` |

##### `CallFunction_ReceiverIsNullOrUndefined` (`<unknown>`)

|     % | Samples | Caller                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 10.7% |       3 | `inferFromTypes`           | `./node_modules/typescript/lib/typescript.js:69901:28` |
|  7.1% |       2 | `getReturnTypeOfSignature` | `./node_modules/typescript/lib/typescript.js:61207:36` |
|  7.1% |       2 | `parseDeclaration`         | `./node_modules/typescript/lib/typescript.js:36040:28` |
|  3.6% |       1 | `binarySearch`             | `./node_modules/typescript/lib/typescript.js:3085:22`  |
|  3.6% |       1 | `bindChildren`             | `./node_modules/typescript/lib/typescript.js:45235:24` |

##### `CompileLazy` (`<unknown>`)

|     % | Samples | Caller                    | Location                                               |
| ----: | ------: | ------------------------- | ------------------------------------------------------ |
| 16.7% |       4 | `checkTypeRelatedTo`      | `./node_modules/typescript/lib/typescript.js:66185:30` |
| 16.7% |       4 | `isTypeOrBaseIdenticalTo` | `./node_modules/typescript/lib/typescript.js:70496:35` |
| 12.5% |       3 | `isRelatedTo`             | `./node_modules/typescript/lib/typescript.js:66493:25` |
|  8.3% |       2 | `invokeOnce`              | `./node_modules/typescript/lib/typescript.js:70091:24` |
|  8.3% |       2 | `structuredTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:67207:37` |

##### `BaselineOutOfLinePrologue` (`<unknown>`)

|    % | Samples | Caller                  | Location                                               |
| ---: | ------: | ----------------------- | ------------------------------------------------------ |
| 5.0% |       1 | `(anonymous)`           | `./node_modules/typescript/lib/typescript.js:31696:71` |
| 5.0% |       1 | `(anonymous)`           | `./node_modules/typescript/lib/typescript.js:50503:23` |
| 5.0% |       1 | `(anonymous)`           | `./node_modules/typescript/lib/typescript.js:74052:7`  |
| 5.0% |       1 | `applyToParameterTypes` | `./node_modules/typescript/lib/typescript.js:69472:33` |
| 5.0% |       1 | `bind`                  | `./node_modules/typescript/lib/typescript.js:46600:16` |

##### `StringAdd_CheckNone` (`<unknown>`)

|     % | Samples | Caller                  | Location                                               |
| ----: | ------: | ----------------------- | ------------------------------------------------------ |
| 27.8% |       5 | `isRelatedTo`           | `./node_modules/typescript/lib/typescript.js:66493:25` |
| 16.7% |       3 | `instantiateTypeWorker` | `./node_modules/typescript/lib/typescript.js:65023:33` |
| 11.1% |       2 | `invokeOnce`            | `./node_modules/typescript/lib/typescript.js:70091:24` |
|  5.6% |       1 | `filterType`            | `./node_modules/typescript/lib/typescript.js:71231:22` |
|  5.6% |       1 | `getIndexInfosOfType`   | `./node_modules/typescript/lib/typescript.js:60855:31` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `AsyncFunctionAwaitResolveClosure` (`<unknown>`)

|     % | Samples | Callee                            | Location                                      |
| ----: | ------: | --------------------------------- | --------------------------------------------- |
| 99.8% |   3,746 | `run`                             | `node:internal/modules/esm/module_job:332:12` |
|  0.2% |       6 | `getModuleJobForImport`           | `node:internal/modules/esm/loader:319:30`     |
| <0.1% |       1 | `_link`                           | `node:internal/modules/esm/module_job:161:14` |
| <0.1% |       1 | `onImport.tracePromise.__proto__` | `node:internal/modules/esm/loader:679:34`     |

##### `CallApiCallbackGeneric` (`<unknown>`)

|     % | Samples | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 99.9% |   3,746 | `GeneratorPrototypeNext` | `<unknown>` |
|  0.1% |       4 | `(unknown)`              | `<unknown>` |

##### `GeneratorPrototypeNext` (`<unknown>`)

|     % | Samples | Callee                              | Location                                               |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------ |
| 99.9% |   3,746 | `(anonymous)`                       | `./tsc-run.mjs:1:1`                                    |
|  1.1% |      41 | `getUnmatchedProperties`            | `./node_modules/typescript/lib/typescript.js:69709:35` |
|  0.1% |       2 | `LoadIC_Megamorphic`                | `<unknown>`                                            |
| <0.1% |       1 | `Call_ReceiverIsNotNullOrUndefined` | `<unknown>`                                            |
| <0.1% |       1 | `FindOrderedHashMapEntry`           | `<unknown>`                                            |

##### `typeCheckProject` (`./tsc-workload.mjs:3:33`)

|     % | Samples | Callee                             | Location                                                |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------- |
| 62.6% |   2,348 | `getSemanticDiagnostics`           | `./node_modules/typescript/lib/typescript.js:123327:34` |
| 35.6% |   1,333 | `createProgram`                    | `./node_modules/typescript/lib/typescript.js:122262:23` |
|  1.2% |      45 | `(unknown)`                        | `<unknown>`                                             |
|  0.5% |      19 | `getParsedCommandLineOfConfigFile` | `./node_modules/typescript/lib/typescript.js:40536:42`  |
|  0.1% |       2 | `findConfigFile`                   | `./node_modules/typescript/lib/typescript.js:121447:24` |

##### `(anonymous)` (`./tsc-run.mjs:1:1`)

|      % | Samples | Callee             | Location                  |
| -----: | ------: | ------------------ | ------------------------- |
| 100.0% |   3,747 | `typeCheckProject` | `./tsc-workload.mjs:3:33` |

##### `run` (`node:internal/modules/esm/module_job:332:12`)

|      % | Samples | Callee                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |   3,746 | `CallApiCallbackGeneric` | `<unknown>` |

##### `forEach` (`./node_modules/typescript/lib/typescript.js:2365:17`)

|     % | Samples | Callee               | Location                                                |
| ----: | ------: | -------------------- | ------------------------------------------------------- |
| 62.2% |   1,867 | `checkSourceElement` | `./node_modules/typescript/lib/typescript.js:86886:30`  |
| 29.2% |     877 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:122449:24` |
|  8.5% |     254 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:124350:42` |
|  8.3% |     249 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:124200:35` |
|  7.5% |     225 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:122498:30` |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:123317:76`)

|      % | Samples | Callee                          | Location                                                |
| -----: | ------: | ------------------------------- | ------------------------------------------------------- |
| 100.0% |   2,352 | `getSemanticDiagnosticsForFile` | `./node_modules/typescript/lib/typescript.js:123375:41` |

##### `getSemanticDiagnosticsForFile` (`./node_modules/typescript/lib/typescript.js:123375:41`)

|     % | Samples | Callee                              | Location                                                |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------- |
| 99.9% |   2,350 | `getBindAndCheckDiagnosticsForFile` | `./node_modules/typescript/lib/typescript.js:123381:45` |
| <0.1% |       1 | `getDiagnostics2`                   | `./node_modules/typescript/lib/typescript.js:18843:27`  |
| <0.1% |       1 | `getProgramDiagnostics`             | `./node_modules/typescript/lib/typescript.js:123337:33` |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:123385:37`)

|     % | Samples | Callee                             | Location                                                |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------- |
| 91.7% |   2,156 | `getDiagnostics2`                  | `./node_modules/typescript/lib/typescript.js:87322:27`  |
|  8.3% |     194 | `getTypeChecker`                   | `./node_modules/typescript/lib/typescript.js:123266:26` |
| <0.1% |       1 | `getMergedBindAndCheckDiagnostics` | `./node_modules/typescript/lib/typescript.js:123405:44` |

##### `flatMap` (`./node_modules/typescript/lib/typescript.js:2612:17`)

|      % | Samples | Callee        | Location                                                |
| -----: | ------: | ------------- | ------------------------------------------------------- |
| 100.0% |   2,351 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:123317:76` |

##### `getAndCacheDiagnostics` (`./node_modules/typescript/lib/typescript.js:123670:34`)

|      % | Samples | Callee                                     | Location                                                |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 100.0% |   2,351 | `getBindAndCheckDiagnosticsForFileNoCache` | `./node_modules/typescript/lib/typescript.js:123384:52` |

##### `getBindAndCheckDiagnosticsForFile` (`./node_modules/typescript/lib/typescript.js:123381:45`)

|      % | Samples | Callee                   | Location                                                |
| -----: | ------: | ------------------------ | ------------------------------------------------------- |
| 100.0% |   2,351 | `getAndCacheDiagnostics` | `./node_modules/typescript/lib/typescript.js:123670:34` |

##### `getBindAndCheckDiagnosticsForFileNoCache` (`./node_modules/typescript/lib/typescript.js:123384:52`)

|      % | Samples | Callee                     | Location                                                |
| -----: | ------: | -------------------------- | ------------------------------------------------------- |
| 100.0% |   2,351 | `runWithCancellationToken` | `./node_modules/typescript/lib/typescript.js:123365:36` |

##### `runWithCancellationToken` (`./node_modules/typescript/lib/typescript.js:123365:36`)

|      % | Samples | Callee        | Location                                                |
| -----: | ------: | ------------- | ------------------------------------------------------- |
| 100.0% |   2,351 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:123385:37` |

##### `getDiagnosticsHelper` (`./node_modules/typescript/lib/typescript.js:123313:32`)

|      % | Samples | Callee    | Location                                              |
| -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% |   2,350 | `flatMap` | `./node_modules/typescript/lib/typescript.js:2612:17` |

##### `getSemanticDiagnostics` (`./node_modules/typescript/lib/typescript.js:123327:34`)

|      % | Samples | Callee                 | Location                                                |
| -----: | ------: | ---------------------- | ------------------------------------------------------- |
| 100.0% |   2,349 | `getDiagnosticsHelper` | `./node_modules/typescript/lib/typescript.js:123313:32` |

##### `checkSourceFile` (`./node_modules/typescript/lib/typescript.js:87239:27`)

|      % | Samples | Callee                  | Location                                               |
| -----: | ------: | ----------------------- | ------------------------------------------------------ |
| 100.0% |   2,159 | `checkSourceFileWorker` | `./node_modules/typescript/lib/typescript.js:87270:33` |

##### `checkSourceFileWorker` (`./node_modules/typescript/lib/typescript.js:87270:33`)

|     % | Samples | Callee                       | Location                                               |
| ----: | ------: | ---------------------------- | ------------------------------------------------------ |
| 55.3% |   1,194 | `checkDeferredNodes`         | `./node_modules/typescript/lib/typescript.js:87179:30` |
| 44.7% |     964 | `forEach`                    | `./node_modules/typescript/lib/typescript.js:2365:17`  |
| <0.1% |       1 | `checkExternalModuleExports` | `./node_modules/typescript/lib/typescript.js:86845:38` |

##### `checkSourceFileWithEagerDiagnostics` (`./node_modules/typescript/lib/typescript.js:87336:47`)

|      % | Samples | Callee            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |   2,158 | `checkSourceFile` | `./node_modules/typescript/lib/typescript.js:87239:27` |

##### `getDiagnosticsWorker` (`./node_modules/typescript/lib/typescript.js:87343:32`)

|      % | Samples | Callee                                | Location                                               |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------ |
| 100.0% |   2,158 | `checkSourceFileWithEagerDiagnostics` | `./node_modules/typescript/lib/typescript.js:87336:47` |

##### `getDiagnostics2` (`./node_modules/typescript/lib/typescript.js:87322:27`)

|      % | Samples | Callee                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |   2,156 | `getDiagnosticsWorker` | `./node_modules/typescript/lib/typescript.js:87343:32` |

##### `checkSourceElementWorker` (`./node_modules/typescript/lib/typescript.js:86895:36`)

|     % | Samples | Callee                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 75.0% |   1,606 | `checkBlock`               | `./node_modules/typescript/lib/typescript.js:83716:22` |
| 41.9% |     897 | `checkVariableDeclaration` | `./node_modules/typescript/lib/typescript.js:84101:36` |
| 41.9% |     897 | `checkVariableStatement`   | `./node_modules/typescript/lib/typescript.js:84119:34` |
| 25.4% |     543 | `checkExpressionStatement` | `./node_modules/typescript/lib/typescript.js:84124:36` |
| 19.3% |     413 | `checkClassDeclaration`    | `./node_modules/typescript/lib/typescript.js:85417:33` |

##### `checkSourceElement` (`./node_modules/typescript/lib/typescript.js:86886:30`)

|      % | Samples | Callee                                            | Location                                               |
| -----: | ------: | ------------------------------------------------- | ------------------------------------------------------ |
| 100.0% |   2,137 | `checkSourceElementWorker`                        | `./node_modules/typescript/lib/typescript.js:86895:36` |
|  <0.1% |       1 | `(compiler)`                                      | `<unknown>`                                            |
|  <0.1% |       1 | `Call_ReceiverIsNullOrUndefined_Baseline_Compact` | `<unknown>`                                            |
|  <0.1% |       1 | `canHaveJSDoc`                                    | `./node_modules/typescript/lib/typescript.js:17852:22` |
|  <0.1% |       1 | `checkTypeLiteral`                                | `./node_modules/typescript/lib/typescript.js:82270:28` |

##### `checkExpressionWorker` (`./node_modules/typescript/lib/typescript.js:81516:33`)

|     % | Samples | Callee                          | Location                                               |
| ----: | ------: | ------------------------------- | ------------------------------------------------------ |
| 89.8% |   1,454 | `checkCallExpression`           | `./node_modules/typescript/lib/typescript.js:78289:31` |
| 28.1% |     455 | `checkObjectLiteral`            | `./node_modules/typescript/lib/typescript.js:74814:30` |
| 15.6% |     253 | `checkExpressionWorker`         | `./node_modules/typescript/lib/typescript.js:81516:33` |
| 15.3% |     248 | `checkArrayLiteral`             | `./node_modules/typescript/lib/typescript.js:74651:29` |
| 12.5% |     202 | `checkPropertyAccessExpression` | `./node_modules/typescript/lib/typescript.js:75786:41` |

##### `checkBlock` (`./node_modules/typescript/lib/typescript.js:83716:22`)

|     % | Samples | Callee                           | Location                                               |
| ----: | ------: | -------------------------------- | ------------------------------------------------------ |
| 76.1% |   1,222 | `forEach`                        | `./node_modules/typescript/lib/typescript.js:2365:17`  |
| 23.8% |     382 | `checkSourceElement`             | `./node_modules/typescript/lib/typescript.js:86886:30` |
|  0.1% |       1 | `Call_ReceiverIsNullOrUndefined` | `<unknown>`                                            |

##### `SetPrototypeForEach` (`<unknown>`)

|      % | Samples | Callee              | Location                                               |
| -----: | ------: | ------------------- | ------------------------------------------------------ |
| 100.0% |   1,194 | `checkDeferredNode` | `./node_modules/typescript/lib/typescript.js:87186:29` |

##### `MapPrototypeSet` (`<unknown>`)

|     % | Samples | Callee              | Location    |
| ----: | ------: | ------------------- | ----------- |
| 58.4% |      45 | `node`              | `<unknown>` |
|  7.8% |       6 | `(compiler)`        | `<unknown>` |
|  3.9% |       3 | `RecordWriteSaveFP` | `<unknown>` |
|  1.3% |       1 | `libc.so.6`         | `<unknown>` |

##### `StoreIC_Megamorphic` (`<unknown>`)

|    % | Samples | Callee | Location    |
| ---: | ------: | ------ | ----------- |
| 2.9% |       1 | `node` | `<unknown>` |

##### `MapPrototypeForEach` (`<unknown>`)

|     % | Samples | Callee               | Location                                               |
| ----: | ------: | -------------------- | ------------------------------------------------------ |
| 56.7% |      17 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:52487:21` |
| 16.7% |       5 | `LoadIC_Megamorphic` | `<unknown>`                                            |
| 10.0% |       3 | `(compiler)`         | `<unknown>`                                            |
|  6.7% |       2 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:50184:20` |
|  3.3% |       1 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:52218:32` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `typeCheckProject` (`./tsc-workload.mjs:3:33`) ← `(anonymous)` (`./tsc-run.mjs:1:1`) ← `GeneratorPrototypeNext` ← `CallApiCallbackGeneric` ← `run` (`node:internal/modules/esm/module_job:332:12`) ← `AsyncFunctionAwaitResolveClosure`

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.8% |      37 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8722:28`) ← `readFile` (8747:22) ← `readFile` (121562:15) ← `(anonymous)` (121549:40) ← `(anonymous)` (121493:10) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `(anonymous)` (124200:35) ← `forEach` (2365:17) ← `processReferencedFiles` (124199:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `processTypeReferenceDirectives` (124212:42) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.8% |      36 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8722:28`) ← `readFile` (8747:22) ← `readFile` (121562:15) ← `(anonymous)` (121549:40) ← `(anonymous)` (121493:10) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 0.5% |      22 | `libc.so.6` ← `closeSync` (`node:fs:516:19`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8722:28`) ← `readFile` (8747:22) ← `readFile` (121562:15) ← `(anonymous)` (121549:40) ← `(anonymous)` (121493:10) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.5% |      22 | `libc.so.6` ← `readSync` (`node:fs:695:18`) ← `tryReadSync` (412:21) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8722:28`) ← `readFile` (8747:22) ← `readFile` (121562:15) ← `(anonymous)` (121549:40) ← `(anonymous)` (121493:10) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 0.5% |      21 | `(compiler)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 0.4% |      19 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8602:22`) ← `fileSystemEntryExists` (8818:35) ← `fileExists` (8840:24) ← `fileExists` (121561:17) ← `tryFileLookup` (43475:23) ← `tryFile` (43466:17) ← `tryExtension` (43461:24) ← `tryAddingExtensions` (43432:29) ← `loadModuleFromFile` (43394:28) ← `loader` (44365:18) ← `loadModuleFromSpecificNodeModulesDirectory` (44343:52) ← `loadModuleFromImmediateNodeModulesDirectory` (44319:53) ← `(anonymous)` (44308:66) ← `forEachAncestorDirectory` (9318:34) ← `lookup` (44307:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (44293:57) ← `loadModuleFromNearestNodeModulesDirectory` (44267:51) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `(anonymous)` (124200:35) ← `forEach` (2365:17) ← `processReferencedFiles` (124199:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `processTypeReferenceDirectives` (124212:42) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                   |
| 0.4% |      18 | `libc.so.6` ← `readSync` (`node:fs:695:18`) ← `tryReadSync` (412:21) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8722:28`) ← `readFile` (8747:22) ← `readFile` (121562:15) ← `(anonymous)` (121549:40) ← `(anonymous)` (121493:10) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `(anonymous)` (124200:35) ← `forEach` (2365:17) ← `processReferencedFiles` (124199:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `processTypeReferenceDirectives` (124212:42) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 0.3% |      15 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8602:22`) ← `fileSystemEntryExists` (8818:35) ← `directoryExists` (8843:29) ← `directoryExists` (121564:22) ← `directoryProbablyExists` (19966:33) ← `loadModuleFromImmediateNodeModulesDirectory` (44319:53) ← `(anonymous)` (44308:66) ← `forEachAncestorDirectory` (9318:34) ← `lookup` (44307:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (44293:57) ← `loadModuleFromNearestNodeModulesDirectory` (44267:51) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `(anonymous)` (124200:35) ← `forEach` (2365:17) ← `processReferencedFiles` (124199:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `processTypeReferenceDirectives` (124212:42) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 0.3% |      13 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8722:28`) ← `readFile` (8747:22) ← `readFile` (121562:15) ← `(anonymous)` (121549:40) ← `(anonymous)` (121493:10) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 0.3% |      12 | `libc.so.6` ← `closeSync` (`node:fs:516:19`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8722:28`) ← `readFile` (8747:22) ← `readFile` (121562:15) ← `(anonymous)` (121549:40) ← `(anonymous)` (121493:10) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `(anonymous)` (124200:35) ← `forEach` (2365:17) ← `processReferencedFiles` (124199:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `processTypeReferenceDirectives` (124212:42) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 0.3% |      12 | `libc.so.6` ← `tryStatSync` (`node:fs:389:21`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8722:28`) ← `readFile` (8747:22) ← `readFile` (121562:15) ← `(anonymous)` (121549:40) ← `(anonymous)` (121493:10) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `(anonymous)` (124200:35) ← `forEach` (2365:17) ← `processReferencedFiles` (124199:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `processTypeReferenceDirectives` (124212:42) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 0.3% |      11 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8818:35`) ← `directoryExists` (8843:29) ← `directoryExists` (121564:22) ← `directoryProbablyExists` (19966:33) ← `loadModuleFromImmediateNodeModulesDirectory` (44319:53) ← `(anonymous)` (44308:66) ← `forEachAncestorDirectory` (9318:34) ← `lookup` (44307:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (44293:57) ← `loadModuleFromNearestNodeModulesDirectory` (44267:51) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `(anonymous)` (124200:35) ← `forEach` (2365:17) ← `processReferencedFiles` (124199:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `processTypeReferenceDirectives` (124212:42) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 0.3% |      11 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8602:22`) ← `fileSystemEntryExists` (8818:35) ← `fileExists` (8840:24) ← `fileExists` (121561:17) ← `tryFileLookup` (43475:23) ← `tryFile` (43466:17) ← `tryExtension` (43461:24) ← `tryAddingExtensions` (43432:29) ← `loadModuleFromFile` (43394:28) ← `nodeLoadModuleByRelativeName` (43330:38) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 0.2% |      10 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8722:28`) ← `readFile` (8747:22) ← `readFile` (121562:15) ← `(anonymous)` (121549:40) ← `(anonymous)` (121493:10) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 0.2% |      10 | `libc.so.6` ← `tryStatSync` (`node:fs:389:21`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8722:28`) ← `readFile` (8747:22) ← `readFile` (121562:15) ← `(anonymous)` (121549:40) ← `(anonymous)` (121493:10) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.2% |       9 | `libc.so.6` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 0.2% |       9 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8818:35`) ← `directoryProbablyExists` (19966:33) ← `loadNodeModuleFromDirectoryWorker` (43730:43) ← `loader` (44365:18) ← `loadModuleFromSpecificNodeModulesDirectory` (44343:52) ← `loadModuleFromImmediateNodeModulesDirectory` (44319:53) ← `(anonymous)` (44308:66) ← `forEachAncestorDirectory` (9318:34) ← `lookup` (44307:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (44293:57) ← `loadModuleFromNearestNodeModulesDirectory` (44267:51) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolveLibrary` (42855:24) ← `actualResolveLibrary` (122384:28) ← `pathForLibFileWorker` (124310:32) ← `pathForLibFile` (124302:26) ← `(anonymous)` (124350:42) ← `forEach` (2365:17) ← `processLibReferenceDirectives` (124349:41) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (124350:42) ← `forEach` (2365:17) ← `processLibReferenceDirectives` (124349:41) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (124350:42) ← `forEach` (2365:17) ← `processLibReferenceDirectives` (124349:41) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (124350:42) ← `forEach` (2365:17) ← `processLibReferenceDirectives` (124349:41) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (124350:42) ← `forEach` (2365:17) ← `processLibReferenceDirectives` (124349:41) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122498:30) ← `forEach` (2365:17) ← `createProgram` (122262:23) |
| 0.2% |       9 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8818:35`) ← `tryExtension` (43461:24) ← `tryAddingExtensions` (43432:29) ← `loadModuleFromFile` (43394:28) ← `nodeLoadModuleByRelativeName` (43330:38) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 0.2% |       9 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8602:22`) ← `fileSystemEntryExists` (8818:35) ← `directoryExists` (8843:29) ← `directoryExists` (121564:22) ← `directoryProbablyExists` (19966:33) ← `loadNodeModuleFromDirectoryWorker` (43730:43) ← `loader` (44365:18) ← `loadModuleFromSpecificNodeModulesDirectory` (44343:52) ← `loadModuleFromImmediateNodeModulesDirectory` (44319:53) ← `(anonymous)` (44308:66) ← `forEachAncestorDirectory` (9318:34) ← `lookup` (44307:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (44293:57) ← `loadModuleFromNearestNodeModulesDirectory` (44267:51) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `(anonymous)` (124200:35) ← `forEach` (2365:17) ← `processReferencedFiles` (124199:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `processTypeReferenceDirectives` (124212:42) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                      |
| 0.2% |       8 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8722:28`) ← `readFile` (8747:22) ← `readFile` (121562:15) ← `(anonymous)` (121549:40) ← `(anonymous)` (121493:10) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `createProgram` (122262:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

# Trace

Recorded 16,814 events over 27.95s.

Paths starting with `./` or `../` are relative to `/zod/`.

| Category                 |     % |   Time |  Count |
| ------------------------ | ----: | -----: | -----: |
| Script                   | 94.2% | 26.34s |     20 |
| Compilation              | 54.4% | 15.21s | 16,477 |
| Garbage collection pause |  0.2% | 42.7ms |    314 |
| Other                    | <0.1% | 12.4ms |      3 |

Threads run concurrently, so percentages can sum to more than 100%.

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |   Mean |     Max | Span                                                                  |
| ----: | ------: | ----: | -----: | ------: | --------------------------------------------------------------------- |
| 94.2% |  26.34s |    10 |  2.63s |  26.33s | `V8.ExecuteMicroSeconds`                                              |
| 49.0% |  13.70s | 1,851 |  7.4ms | 150.8ms | `V8.RecompileConcurrent`                                              |
|  3.1% | 871.1ms | 5,554 |  0.2ms |  13.8ms | `V8.RecompileSynchronous`                                             |
|  1.4% | 397.5ms | 4,365 |  0.1ms | 108.9ms | `V8.CompileCode`                                                      |
|  0.5% | 141.0ms | 2,823 | 49.9µs |  14.7ms | `V8.OptimizeCode`                                                     |
|  0.2% |  53.0ms | 1,586 | 33.4µs |   5.0ms | `V8.DeoptimizeCode`                                                   |
|  0.1% |  23.2ms |   308 |  0.1ms |   4.1ms | `V8.GCIncrementalMarking`                                             |
|  0.1% |  22.7ms |    74 |  0.3ms |  17.1ms | `V8.CompileEvalMicroSeconds`                                          |
|  0.1% |  18.4ms |    76 |  0.2ms |  12.9ms | `V8.CompileScriptMicroSeconds`                                        |
|  0.1% |  17.1ms |     2 |  8.5ms |  12.7ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground` |
| <0.1% |   7.2ms |     1 |  7.2ms |   7.2ms | `V8.SnapshotDeserializeIsolateMicroSeconds`                           |
| <0.1% |   4.0ms |    73 |  0.1ms |   0.2ms | `V8.CompileSerializeMicroSeconds`                                     |
| <0.1% |   3.2ms |     1 |  3.2ms |   3.2ms | `V8.SnapshotDeserializeContextMicroSeconds`                           |
| <0.1% |   2.4ms |     2 |  1.2ms |   2.1ms | `V8.GCIncrementalMarkingStart`                                        |
| <0.1% |   2.0ms |     1 |  2.0ms |   2.0ms | `V8.SnapshotDeserializeRoSpaceMicroSeconds`                           |
| <0.1% |   1.4ms |    73 | 19.6µs |   0.6ms | `V8.CompileDeserializeMicroSeconds`                                   |
| <0.1% |   0.1ms |    10 |  9.2µs |  19.0µs | `V8.Execute`                                                          |
| <0.1% |   0.1ms |     2 | 28.0µs |  35.0µs | `V8.CompileMicroSeconds`                                              |
| <0.1% |  29.0µs |     2 | 14.5µs |  17.0µs | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`            |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|     % |   Time | Count |  Mean |    Max | Span                     |
| ----: | -----: | ----: | ----: | -----: | ------------------------ |
| 94.2% | 26.34s |    10 | 2.63s | 26.33s | `V8.ExecuteMicroSeconds` |
| <0.1% |  0.1ms |    10 | 9.2µs | 19.0µs | `V8.Execute`             |

##### Compilation

|     % |    Time | Count |   Mean |     Max | Span                                |
| ----: | ------: | ----: | -----: | ------: | ----------------------------------- |
| 49.0% |  13.70s | 1,851 |  7.4ms | 150.8ms | `V8.RecompileConcurrent`            |
|  3.1% | 871.1ms | 5,554 |  0.2ms |  13.8ms | `V8.RecompileSynchronous`           |
|  1.4% | 397.5ms | 4,365 |  0.1ms | 108.9ms | `V8.CompileCode`                    |
|  0.5% | 141.0ms | 2,823 | 49.9µs |  14.7ms | `V8.OptimizeCode`                   |
|  0.2% |  53.0ms | 1,586 | 33.4µs |   5.0ms | `V8.DeoptimizeCode`                 |
|  0.1% |  22.7ms |    74 |  0.3ms |  17.1ms | `V8.CompileEvalMicroSeconds`        |
|  0.1% |  18.4ms |    76 |  0.2ms |  12.9ms | `V8.CompileScriptMicroSeconds`      |
| <0.1% |   4.0ms |    73 |  0.1ms |   0.2ms | `V8.CompileSerializeMicroSeconds`   |
| <0.1% |   1.4ms |    73 | 19.6µs |   0.6ms | `V8.CompileDeserializeMicroSeconds` |
| <0.1% |   0.1ms |     2 | 28.0µs |  35.0µs | `V8.CompileMicroSeconds`            |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `V8.ExecuteMicroSeconds`

|      % |   Time | Count |  Mean |    Max | Parent       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 26.34s |    10 | 2.63s | 26.33s | `V8.Execute` |

##### `V8.RecompileSynchronous`

|     % |    Time | Count |  Mean |    Max | Parent                   |
| ----: | ------: | ----: | ----: | -----: | ------------------------ |
| 59.5% | 518.6ms | 2,777 | 0.2ms | 13.8ms | `V8.ExecuteMicroSeconds` |
| 40.5% | 352.6ms | 2,777 | 0.1ms |  9.8ms | `V8.OptimizeCode`        |

##### `V8.CompileCode`

|     % |    Time | Count |  Mean |     Max | Parent                         |
| ----: | ------: | ----: | ----: | ------: | ------------------------------ |
| 69.0% | 274.4ms | 4,263 | 0.1ms |   7.8ms | `V8.ExecuteMicroSeconds`       |
| 30.6% | 121.6ms |    76 | 1.6ms | 108.9ms | `V8.CompileScriptMicroSeconds` |

##### `V8.OptimizeCode`

|      % |    Time | Count |   Mean |    Max | Parent                   |
| -----: | ------: | ----: | -----: | -----: | ------------------------ |
| 100.0% | 141.0ms | 2,823 | 49.9µs | 14.7ms | `V8.ExecuteMicroSeconds` |

##### `V8.DeoptimizeCode`

|     % |   Time | Count |   Mean |   Max | Parent                   |
| ----: | -----: | ----: | -----: | ----: | ------------------------ |
| 60.0% | 31.8ms |   686 | 46.4µs | 5.0ms | `V8.DeoptimizeCode`      |
| 40.0% | 21.2ms |   900 | 23.6µs | 2.9ms | `V8.ExecuteMicroSeconds` |

##### `V8.GCIncrementalMarking`

|      % |   Time | Count |  Mean |   Max | Parent                   |
| -----: | -----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 23.2ms |   308 | 0.1ms | 4.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileEvalMicroSeconds`

|      % |   Time | Count |  Mean |    Max | Parent           |
| -----: | -----: | ----: | ----: | -----: | ---------------- |
| 100.0% | 22.7ms |    74 | 0.3ms | 17.1ms | `V8.CompileCode` |

##### `V8.CompileScriptMicroSeconds`

|     % |   Time | Count |  Mean |    Max | Parent                   |
| ----: | -----: | ----: | ----: | -----: | ------------------------ |
| 98.1% | 18.0ms |    68 | 0.3ms | 12.9ms | `V8.ExecuteMicroSeconds` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground`

|      % |   Time | Count |  Mean |    Max | Parent                                                     |
| -----: | -----: | ----: | ----: | -----: | ---------------------------------------------------------- |
| 100.0% | 17.1ms |     2 | 8.5ms | 12.7ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular` |

##### `V8.CompileSerializeMicroSeconds`

|     % |  Time | Count |  Mean |   Max | Parent                   |
| ----: | ----: | ----: | ----: | ----: | ------------------------ |
| 87.4% | 3.5ms |    67 | 0.1ms | 0.2ms | `V8.ExecuteMicroSeconds` |

##### `V8.GCIncrementalMarkingStart`

|      % |  Time | Count |  Mean |   Max | Parent                   |
| -----: | ----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 2.4ms |     2 | 1.2ms | 2.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileDeserializeMicroSeconds`

|      % |  Time | Count |   Mean |   Max | Parent                         |
| -----: | ----: | ----: | -----: | ----: | ------------------------------ |
| 100.0% | 1.4ms |    73 | 19.6µs | 0.6ms | `V8.CompileScriptMicroSeconds` |

##### `V8.Execute`

|     % |   Time | Count |  Mean |    Max | Parent                   |
| ----: | -----: | ----: | ----: | -----: | ------------------------ |
| 29.3% | 27.0µs |     3 | 9.0µs | 14.0µs | `V8.ExecuteMicroSeconds` |

##### `V8.CompileMicroSeconds`

|      % |  Time | Count |   Mean |    Max | Parent           |
| -----: | ----: | ----: | -----: | -----: | ---------------- |
| 100.0% | 0.1ms |     2 | 28.0µs | 35.0µs | `V8.CompileCode` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`

|      % |   Time | Count |   Mean |    Max | Parent                   |
| -----: | -----: | ----: | -----: | -----: | ------------------------ |
| 100.0% | 29.0µs |     2 | 14.5µs | 17.0µs | `V8.ExecuteMicroSeconds` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |   Mean |     Max | Span                                                                  |
| ----: | ------: | ----: | -----: | ------: | --------------------------------------------------------------------- |
| 99.8% |  27.89s |    10 |  2.79s |  27.85s | `V8.Execute`                                                          |
| 99.8% |  27.89s |    10 |  2.79s |  27.85s | `V8.ExecuteMicroSeconds`                                              |
| 49.0% |  13.70s | 1,851 |  7.4ms | 150.8ms | `V8.RecompileConcurrent`                                              |
|  3.1% | 871.1ms | 5,554 |  0.2ms |  13.8ms | `V8.RecompileSynchronous`                                             |
|  1.8% | 493.6ms | 2,823 |  0.2ms |  14.8ms | `V8.OptimizeCode`                                                     |
|  1.5% | 420.3ms | 4,365 |  0.1ms | 126.0ms | `V8.CompileCode`                                                      |
|  0.6% | 164.2ms |    76 |  2.2ms | 138.9ms | `V8.CompileScriptMicroSeconds`                                        |
|  0.2% |  53.0ms | 1,586 | 33.4µs |   5.1ms | `V8.DeoptimizeCode`                                                   |
|  0.1% |  23.2ms |   308 |  0.1ms |   4.1ms | `V8.GCIncrementalMarking`                                             |
|  0.1% |  22.7ms |    74 |  0.3ms |  17.1ms | `V8.CompileEvalMicroSeconds`                                          |
|  0.1% |  17.1ms |     2 |  8.5ms |  12.7ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`            |
|  0.1% |  17.1ms |     2 |  8.5ms |  12.7ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground` |
| <0.1% |   7.2ms |     1 |  7.2ms |   7.2ms | `V8.SnapshotDeserializeIsolateMicroSeconds`                           |
| <0.1% |   4.0ms |    73 |  0.1ms |   0.2ms | `V8.CompileSerializeMicroSeconds`                                     |
| <0.1% |   3.2ms |     1 |  3.2ms |   3.2ms | `V8.SnapshotDeserializeContextMicroSeconds`                           |
| <0.1% |   2.4ms |     2 |  1.2ms |   2.1ms | `V8.GCIncrementalMarkingStart`                                        |
| <0.1% |   2.0ms |     1 |  2.0ms |   2.0ms | `V8.SnapshotDeserializeRoSpaceMicroSeconds`                           |
| <0.1% |   1.4ms |    73 | 19.6µs |   0.6ms | `V8.CompileDeserializeMicroSeconds`                                   |
| <0.1% |   0.1ms |     2 | 28.0µs |  35.0µs | `V8.CompileMicroSeconds`                                              |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|     % |   Time | Count |  Mean |    Max | Span                     |
| ----: | -----: | ----: | ----: | -----: | ------------------------ |
| 99.8% | 27.89s |    10 | 2.79s | 27.85s | `V8.Execute`             |
| 99.8% | 27.89s |    10 | 2.79s | 27.85s | `V8.ExecuteMicroSeconds` |

##### Compilation

|     % |    Time | Count |   Mean |     Max | Span                                |
| ----: | ------: | ----: | -----: | ------: | ----------------------------------- |
| 49.0% |  13.70s | 1,851 |  7.4ms | 150.8ms | `V8.RecompileConcurrent`            |
|  3.1% | 871.1ms | 5,554 |  0.2ms |  13.8ms | `V8.RecompileSynchronous`           |
|  1.8% | 493.6ms | 2,823 |  0.2ms |  14.8ms | `V8.OptimizeCode`                   |
|  1.5% | 420.3ms | 4,365 |  0.1ms | 126.0ms | `V8.CompileCode`                    |
|  0.6% | 164.2ms |    76 |  2.2ms | 138.9ms | `V8.CompileScriptMicroSeconds`      |
|  0.2% |  53.0ms | 1,586 | 33.4µs |   5.1ms | `V8.DeoptimizeCode`                 |
|  0.1% |  22.7ms |    74 |  0.3ms |  17.1ms | `V8.CompileEvalMicroSeconds`        |
| <0.1% |   4.0ms |    73 |  0.1ms |   0.2ms | `V8.CompileSerializeMicroSeconds`   |
| <0.1% |   1.4ms |    73 | 19.6µs |   0.6ms | `V8.CompileDeserializeMicroSeconds` |
| <0.1% |   0.1ms |     2 | 28.0µs |  35.0µs | `V8.CompileMicroSeconds`            |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `V8.Execute`

|    % |   Time | Count |  Mean |    Max | Parent                   |
| ---: | -----: | ----: | ----: | -----: | ------------------------ |
| 0.1% | 22.8ms |     3 | 7.6ms | 22.2ms | `V8.ExecuteMicroSeconds` |

##### `V8.ExecuteMicroSeconds`

|      % |   Time | Count |  Mean |    Max | Parent       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 27.89s |    10 | 2.79s | 27.85s | `V8.Execute` |

##### `V8.RecompileSynchronous`

|     % |    Time | Count |  Mean |    Max | Parent                   |
| ----: | ------: | ----: | ----: | -----: | ------------------------ |
| 59.5% | 518.6ms | 2,777 | 0.2ms | 13.8ms | `V8.ExecuteMicroSeconds` |
| 40.5% | 352.6ms | 2,777 | 0.1ms |  9.8ms | `V8.OptimizeCode`        |

##### `V8.OptimizeCode`

|      % |    Time | Count |  Mean |    Max | Parent                   |
| -----: | ------: | ----: | ----: | -----: | ------------------------ |
| 100.0% | 493.6ms | 2,823 | 0.2ms | 14.8ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileCode`

|     % |    Time | Count |  Mean |     Max | Parent                         |
| ----: | ------: | ----: | ----: | ------: | ------------------------------ |
| 65.3% | 274.4ms | 4,263 | 0.1ms |   7.8ms | `V8.ExecuteMicroSeconds`       |
| 34.3% | 144.4ms |    76 | 1.9ms | 126.0ms | `V8.CompileScriptMicroSeconds` |

##### `V8.CompileScriptMicroSeconds`

|     % |    Time | Count |  Mean |     Max | Parent                   |
| ----: | ------: | ----: | ----: | ------: | ------------------------ |
| 99.0% | 162.6ms |    68 | 2.4ms | 138.9ms | `V8.ExecuteMicroSeconds` |

##### `V8.DeoptimizeCode`

|      % |   Time | Count |   Mean |   Max | Parent                   |
| -----: | -----: | ----: | -----: | ----: | ------------------------ |
| 100.0% | 53.0ms |   900 |  0.1ms | 5.1ms | `V8.ExecuteMicroSeconds` |
|  60.0% | 31.8ms |   686 | 46.4µs | 5.0ms | `V8.DeoptimizeCode`      |

##### `V8.GCIncrementalMarking`

|      % |   Time | Count |  Mean |   Max | Parent                   |
| -----: | -----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 23.2ms |   308 | 0.1ms | 4.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileEvalMicroSeconds`

|      % |   Time | Count |  Mean |    Max | Parent           |
| -----: | -----: | ----: | ----: | -----: | ---------------- |
| 100.0% | 22.7ms |    74 | 0.3ms | 17.1ms | `V8.CompileCode` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`

|      % |   Time | Count |  Mean |    Max | Parent                   |
| -----: | -----: | ----: | ----: | -----: | ------------------------ |
| 100.0% | 17.1ms |     2 | 8.5ms | 12.7ms | `V8.ExecuteMicroSeconds` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground`

|      % |   Time | Count |  Mean |    Max | Parent                                                     |
| -----: | -----: | ----: | ----: | -----: | ---------------------------------------------------------- |
| 100.0% | 17.1ms |     2 | 8.5ms | 12.7ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular` |

##### `V8.CompileSerializeMicroSeconds`

|     % |  Time | Count |  Mean |   Max | Parent                   |
| ----: | ----: | ----: | ----: | ----: | ------------------------ |
| 87.4% | 3.5ms |    67 | 0.1ms | 0.2ms | `V8.ExecuteMicroSeconds` |

##### `V8.GCIncrementalMarkingStart`

|      % |  Time | Count |  Mean |   Max | Parent                   |
| -----: | ----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 2.4ms |     2 | 1.2ms | 2.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileDeserializeMicroSeconds`

|      % |  Time | Count |   Mean |   Max | Parent                         |
| -----: | ----: | ----: | -----: | ----: | ------------------------------ |
| 100.0% | 1.4ms |    73 | 19.6µs | 0.6ms | `V8.CompileScriptMicroSeconds` |

##### `V8.CompileMicroSeconds`

|      % |  Time | Count |   Mean |    Max | Parent           |
| -----: | ----: | ----: | -----: | -----: | ---------------- |
| 100.0% | 0.1ms |     2 | 28.0µs | 35.0µs | `V8.CompileCode` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `V8.Execute`

|      % |   Time | Count |  Mean |    Max | Child                    |
| -----: | -----: | ----: | ----: | -----: | ------------------------ |
| 100.0% | 27.89s |    10 | 2.79s | 27.85s | `V8.ExecuteMicroSeconds` |

##### `V8.ExecuteMicroSeconds`

|    % |    Time | Count |  Mean |     Max | Child                          |
| ---: | ------: | ----: | ----: | ------: | ------------------------------ |
| 1.9% | 518.6ms | 2,777 | 0.2ms |  13.8ms | `V8.RecompileSynchronous`      |
| 1.8% | 493.6ms | 2,823 | 0.2ms |  14.8ms | `V8.OptimizeCode`              |
| 1.0% | 274.4ms | 4,263 | 0.1ms |   7.8ms | `V8.CompileCode`               |
| 0.6% | 162.6ms |    68 | 2.4ms | 138.9ms | `V8.CompileScriptMicroSeconds` |
| 0.2% |  53.0ms |   900 | 0.1ms |   5.1ms | `V8.DeoptimizeCode`            |

##### `V8.OptimizeCode`

|     % |    Time | Count |  Mean |   Max | Child                     |
| ----: | ------: | ----: | ----: | ----: | ------------------------- |
| 71.4% | 352.6ms | 2,777 | 0.1ms | 9.8ms | `V8.RecompileSynchronous` |

##### `V8.CompileCode`

|     % |   Time | Count |   Mean |    Max | Child                        |
| ----: | -----: | ----: | -----: | -----: | ---------------------------- |
|  5.4% | 22.7ms |    74 |  0.3ms | 17.1ms | `V8.CompileEvalMicroSeconds` |
| <0.1% |  0.1ms |     2 | 28.0µs | 35.0µs | `V8.CompileMicroSeconds`     |

##### `V8.CompileScriptMicroSeconds`

|     % |    Time | Count |   Mean |     Max | Child                               |
| ----: | ------: | ----: | -----: | ------: | ----------------------------------- |
| 87.9% | 144.4ms |    76 |  1.9ms | 126.0ms | `V8.CompileCode`                    |
|  0.9% |   1.4ms |    73 | 19.6µs |   0.6ms | `V8.CompileDeserializeMicroSeconds` |

##### `V8.DeoptimizeCode`

|     % |   Time | Count |   Mean |   Max | Child               |
| ----: | -----: | ----: | -----: | ----: | ------------------- |
| 60.0% | 31.8ms |   686 | 46.4µs | 5.0ms | `V8.DeoptimizeCode` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`

|     % |   Time | Count |  Mean |    Max | Child                                                                 |
| ----: | -----: | ----: | ----: | -----: | --------------------------------------------------------------------- |
| 99.8% | 17.1ms |     2 | 8.5ms | 12.7ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground` |

#### Longest instances

Instances of each span with the most time.

##### `V8.Execute`

|     % |   Time |  Start |
| ----: | -----: | -----: |
| 99.9% | 27.85s | 95.1ms |
|  0.1% | 22.2ms | 69.7ms |
|  0.1% | 22.2ms | 69.7ms |
| <0.1% | 13.3ms | 27.2ms |
| <0.1% |  1.2ms | 27.95s |

##### `V8.ExecuteMicroSeconds`

|     % |   Time |  Start |
| ----: | -----: | -----: |
| 99.9% | 27.85s | 95.1ms |
|  0.1% | 22.2ms | 69.7ms |
|  0.1% | 22.2ms | 69.7ms |
| <0.1% | 13.3ms | 27.2ms |
| <0.1% |  1.1ms | 27.95s |

##### `V8.RecompileConcurrent`

|    % |    Time |  Start |
| ---: | ------: | -----: |
| 1.1% | 150.8ms |  6.50s |
| 0.9% | 129.5ms | 17.54s |
| 0.9% | 127.0ms | 17.54s |
| 0.9% | 123.6ms |  6.78s |
| 0.9% | 122.8ms | 17.67s |

##### `V8.RecompileSynchronous`

|    % |   Time |  Start |
| ---: | -----: | -----: |
| 1.6% | 13.8ms |  4.64s |
| 1.1% |  9.8ms |  8.03s |
| 1.1% |  9.8ms | 18.37s |
| 1.1% |  9.4ms |  6.65s |
| 1.0% |  8.9ms |  7.86s |

##### `V8.OptimizeCode`

|    % |   Time |  Start |
| ---: | -----: | -----: |
| 3.0% | 14.8ms | 13.41s |
| 2.0% |  9.9ms |  8.03s |
| 1.8% |  9.0ms |  7.86s |
| 1.6% |  7.7ms | 17.62s |
| 1.5% |  7.6ms |  7.95s |

##### `V8.CompileCode`

|     % |    Time |   Start |
| ----: | ------: | ------: |
| 30.0% | 126.0ms | 165.5ms |
|  1.8% |   7.8ms |   8.16s |
|  1.5% |   6.4ms |   8.32s |
|  1.1% |   4.5ms |   3.51s |
|  1.0% |   4.3ms |   4.22s |

##### `V8.CompileScriptMicroSeconds`

|     % |    Time |   Start |
| ----: | ------: | ------: |
| 84.6% | 138.9ms | 152.7ms |
|  1.3% |   2.2ms |  86.0ms |
|  0.8% |   1.4ms | 326.3ms |
|  0.6% |   1.0ms |  77.4ms |
|  0.5% |   0.7ms |  74.4ms |

##### `V8.DeoptimizeCode`

|    % |  Time |  Start |
| ---: | ----: | -----: |
| 9.7% | 5.1ms |  8.47s |
| 9.5% | 5.0ms |  8.47s |
| 7.5% | 4.0ms | 16.89s |
| 7.4% | 3.9ms | 16.89s |
| 5.5% | 2.9ms |  6.24s |

##### `V8.GCIncrementalMarking`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 17.7% | 4.1ms | 7.75s |
| 14.8% | 3.4ms | 7.69s |
|  9.2% | 2.1ms | 7.71s |
|  6.0% | 1.4ms | 7.63s |
|  4.9% | 1.1ms | 7.61s |

##### `V8.CompileEvalMicroSeconds`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 75.0% | 17.1ms | 274.4ms |
|  2.2% |  0.5ms |  87.6ms |
|  1.1% |  0.3ms | 327.4ms |
|  0.9% |  0.2ms |  73.5ms |
|  0.9% |  0.2ms |  76.2ms |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 74.2% | 12.7ms | 7.80s |
| 25.8% |  4.4ms | 1.42s |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground`

|     % |   Time | Start |
| ----: | -----: | ----: |
| 74.2% | 12.7ms | 7.80s |
| 25.8% |  4.4ms | 1.42s |

##### `V8.SnapshotDeserializeIsolateMicroSeconds`

|      % |  Time | Start |
| -----: | ----: | ----: |
| 100.0% | 7.2ms | 8.3ms |

##### `V8.CompileSerializeMicroSeconds`

|    % |  Time |   Start |
| ---: | ----: | ------: |
| 5.4% | 0.2ms | 329.5ms |
| 5.1% | 0.2ms |  27.0ms |
| 4.7% | 0.2ms | 320.7ms |
| 4.5% | 0.2ms |  72.4ms |
| 3.8% | 0.1ms | 323.8ms |

##### `V8.SnapshotDeserializeContextMicroSeconds`

|      % |  Time |  Start |
| -----: | ----: | -----: |
| 100.0% | 3.2ms | 22.5ms |

##### `V8.GCIncrementalMarkingStart`

|     % |  Time | Start |
| ----: | ----: | ----: |
| 86.8% | 2.1ms | 7.61s |
| 13.2% | 0.3ms | 1.41s |

##### `V8.SnapshotDeserializeRoSpaceMicroSeconds`

|      % |  Time | Start |
| -----: | ----: | ----: |
| 100.0% | 2.0ms | 4.4ms |

##### `V8.CompileDeserializeMicroSeconds`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 38.9% |  0.6ms |  38.5ms |
|  1.8% | 26.0µs | 309.6ms |
|  1.7% | 24.0µs |  71.8ms |
|  1.6% | 23.0µs |  36.8ms |
|  1.6% | 23.0µs |  81.7ms |

##### `V8.CompileMicroSeconds`

|     % |   Time |  Start |
| ----: | -----: | -----: |
| 62.5% | 35.0µs | 93.1ms |
| 37.5% | 21.0µs | 61.0ms |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                                                  |
| ----: | ----: | --------------------------------------------------------------------- |
| 33.0% | 5,554 | `V8.RecompileSynchronous`                                             |
| 26.0% | 4,365 | `V8.CompileCode`                                                      |
| 16.8% | 2,823 | `V8.OptimizeCode`                                                     |
| 11.0% | 1,851 | `V8.RecompileConcurrent`                                              |
|  9.4% | 1,586 | `V8.DeoptimizeCode`                                                   |
|  1.8% |   308 | `V8.GCIncrementalMarking`                                             |
|  0.5% |    76 | `V8.CompileScriptMicroSeconds`                                        |
|  0.4% |    74 | `V8.CompileEvalMicroSeconds`                                          |
|  0.4% |    73 | `V8.CompileDeserializeMicroSeconds`                                   |
|  0.4% |    73 | `V8.CompileSerializeMicroSeconds`                                     |
|  0.1% |    10 | `V8.Execute`                                                          |
|  0.1% |    10 | `V8.ExecuteMicroSeconds`                                              |
| <0.1% |     2 | `V8.CompileMicroSeconds`                                              |
| <0.1% |     2 | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`            |
| <0.1% |     2 | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground` |
| <0.1% |     2 | `V8.GCIncrementalMarkingStart`                                        |
| <0.1% |     1 | `V8.SnapshotDeserializeContextMicroSeconds`                           |
| <0.1% |     1 | `V8.SnapshotDeserializeIsolateMicroSeconds`                           |
| <0.1% |     1 | `V8.SnapshotDeserializeRoSpaceMicroSeconds`                           |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|    % | Count | Span                     |
| ---: | ----: | ------------------------ |
| 0.1% |    10 | `V8.Execute`             |
| 0.1% |    10 | `V8.ExecuteMicroSeconds` |

##### Compilation

|     % | Count | Span                                |
| ----: | ----: | ----------------------------------- |
| 33.0% | 5,554 | `V8.RecompileSynchronous`           |
| 26.0% | 4,365 | `V8.CompileCode`                    |
| 16.8% | 2,823 | `V8.OptimizeCode`                   |
| 11.0% | 1,851 | `V8.RecompileConcurrent`            |
|  9.4% | 1,586 | `V8.DeoptimizeCode`                 |
|  0.5% |    76 | `V8.CompileScriptMicroSeconds`      |
|  0.4% |    74 | `V8.CompileEvalMicroSeconds`        |
|  0.4% |    73 | `V8.CompileDeserializeMicroSeconds` |
|  0.4% |    73 | `V8.CompileSerializeMicroSeconds`   |
| <0.1% |     2 | `V8.CompileMicroSeconds`            |
