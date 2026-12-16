# Sampling profile

Collected 5,442 samples in a 31.23s recording.

| Category           |     % | Samples |
| ------------------ | ----: | ------: |
| Native             | 54.7% |   2,975 |
| Third-party        | 24.0% |   1,304 |
| Garbage collector  | 12.8% |     694 |
| Compiler           |  8.5% |     464 |
| Regular expression | <0.1% |       2 |
| Unknown            | <0.1% |       1 |
| Standard library   | <0.1% |       1 |
| Idle               | <0.1% |       1 |

Paths starting with `./` or `../` are relative to `/zod/`.

Call stacks missing their outermost callers account for 1.0% of the samples collected.

`…` stands for omitted frames. `truncated` stands for missing outermost callers.

## Call tree

Call paths to the hottest functions.

```
├── … 4,670 samples (85.8%) GeneratorPrototypeNext
│   ├── 4,611 samples (84.7%) (anonymous) at ./tsc-run.mjs:1:1
│   │   └── 4,611 samples (84.7%) typeCheckProject at ./tsc-workload.mjs:3:33
│   │       ├── … 3,114 samples (57.2%) (anonymous) at ./node_modules/typescript/lib/typescript.js:124967:37
│   │       │   ├── … 2,872 samples (52.8%) checkSourceFileWorker at ./node_modules/typescript/lib/typescript.js:88583:33
│   │       │   │   ├── … 1,660 samples (30.5%) checkDeferredNode at ./node_modules/typescript/lib/typescript.js:88499:29
│   │       │   │   │   ├── 1,111 samples (20.4%) checkFunctionExpressionOrObjectLiteralMethodDeferred at 81135:64
│   │       │   │   │   │   └── 1,111 samples (20.4%) 4 more callees, led by (20.0%) checkSourceElement at 88199:30
│   │       │   │   │   └── 549 samples (10.1%) 6 more callees, led by (9.9%) checkSourceElementWorker at 88208:36
│   │       │   │   └── 1,202 samples (22.1%) forEach at 2378:17
│   │       │   │       ├── … 1,169 samples (21.5%) checkSourceElement at ./node_modules/typescript/lib/typescript.js:88199:30
│   │       │   │       │   └── … 1,167 samples (21.4%) checkSourceElementWorker at ./node_modules/typescript/lib/typescript.js:88208:36
│   │       │   │       │       └── 1,167 samples (21.4%) 34 more callees, led by (6.5%) checkVariableDeclaration at 85396:36
│   │       │   │       └── … 18 samples (0.3%) checkParameter at ./node_modules/typescript/lib/typescript.js:82969:26
│   │       │   └── … 234 samples (4.3%) bind at ./node_modules/typescript/lib/typescript.js:47793:16
│   │       │       ├── … 11 samples (0.2%, self 1.1% globally) StrictEqual_Baseline
│   │       │       ├── … 4 samples (0.1%, self 2.6% globally) LoadICTrampoline_Megamorphic
│   │       │       ├── … 4 samples (0.1%, self 0.7% globally) StoreIC_Megamorphic
│   │       │       └── 206 samples (3.8%) 14 more callees, led by (1.9%) bindWorker at ./node_modules/typescript/lib/typescript.js:47856:22
│   │       ├── 1,423 samples (26.1%) createProgram at ./node_modules/typescript/lib/typescript.js:123840:23
│   │       │   ├── 1,139 samples (20.9%) forEach at 2378:17
│   │       │   │   ├── … 478 samples (8.8%) findSourceFileWorker at ./node_modules/typescript/lib/typescript.js:125566:32
│   │       │   │   │   ├── 285 samples (5.2%) (anonymous) at 123071:10
│   │       │   │   │   │   ├── 143 samples (2.6%) createSourceFile at 32345:26 …
│   │       │   │   │   │   └── … 134 samples (2.5%) readFileSync at node:fs:433:22
│   │       │   │   │   │       ├── 49 samples (0.9%) openSync at 559:18
│   │       │   │   │   │       │   └── 47 samples (0.9%, self 18.9% globally) libc.so.6
│   │       │   │   │   │       └── 85 samples (1.6%) 5 more callees, led by (0.7%) tryReadSync at 412:21
│   │       │   │   │   └── 193 samples (3.5%) 8 more callees, led by (3.0%) processImportedModules at 125960:34
│   │       │   │   ├── … 71 samples (1.3%) (anonymous) at ./node_modules/typescript/lib/typescript.js:123071:10
│   │       │   │   │   ├── 61 samples (1.1%) createSourceFile at 32345:26 …
│   │       │   │   │   └── … 6 samples (0.1%, self 5.1% globally) node
│   │       │   │   └── 583 samples (10.7%) 3 more callees, led by (6.2%) (anonymous) at ./node_modules/typescript/lib/typescript.js:125932:42
│   │       │   └── 284 samples (5.2%) 5 more callees, led by (4.2%) processTypeReferenceDirective at 125814:41
│   │       ├── 45 samples (0.8%) (unknown)
│   │       │   └── … 20 samples (0.4%, self 8.5% globally) (compiler)
│   │       └── 27 samples (0.5%) getParsedCommandLineOfConfigFile at ./node_modules/typescript/lib/typescript.js:41625:42
│   └── 57 samples (1.0%) 9 more callees, led by (0.8%) getUnmatchedProperties at ./node_modules/typescript/lib/typescript.js:70992:35
├── 694 samples (12.8%) (garbage collector)
└── 66 samples (1.2%) 5 more root frames, led by (1.0%) truncated
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                                          | Location                                               |
| ----: | ------: | ------------------------------------------------- | ------------------------------------------------------ |
| 18.9% |   1,031 | `libc.so.6`                                       | `<unknown>`                                            |
| 12.8% |     694 | `(garbage collector)`                             | `<unknown>`                                            |
| 10.8% |     588 | `LoadIC_Megamorphic`                              | `<unknown>`                                            |
|  8.5% |     464 | `(compiler)`                                      | `<unknown>`                                            |
|  5.1% |     279 | `node`                                            | `<unknown>`                                            |
|  2.6% |     139 | `LoadICTrampoline_Megamorphic`                    | `<unknown>`                                            |
|  1.9% |     106 | `FindOrderedHashMapEntry`                         | `<unknown>`                                            |
|  1.9% |     105 | `LoadIC`                                          | `<unknown>`                                            |
|  1.1% |      59 | `StrictEqual_Baseline`                            | `<unknown>`                                            |
|  1.1% |      59 | `ToBooleanForBaselineJump`                        | `<unknown>`                                            |
|  1.0% |      53 | `Call_ReceiverIsNullOrUndefined_Baseline_Compact` | `<unknown>`                                            |
|  0.9% |      51 | `checkTypeRelatedTo`                              | `./node_modules/typescript/lib/typescript.js:67445:30` |
|  0.7% |      38 | `StoreIC_Megamorphic`                             | `<unknown>`                                            |
|  0.7% |      37 | `getObjectTypeInstantiation`                      | `./node_modules/typescript/lib/typescript.js:66040:38` |
|  0.7% |      36 | `MapPrototypeSet`                                 | `<unknown>`                                            |
|  0.6% |      33 | `CallFunction_ReceiverIsNullOrUndefined`          | `<unknown>`                                            |
|  0.6% |      32 | `BaselineOutOfLinePrologue`                       | `<unknown>`                                            |
|  0.5% |      29 | `scan`                                            | `./node_modules/typescript/lib/typescript.js:12895:16` |
|  0.5% |      26 | `StringAdd_CheckNone`                             | `<unknown>`                                            |
|  0.5% |      25 | `Call_ReceiverIsNullOrUndefined`                  | `<unknown>`                                            |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                          | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 18.9% |   1,031 | `libc.so.6`                                       | `<unknown>` |
| 10.8% |     588 | `LoadIC_Megamorphic`                              | `<unknown>` |
|  5.1% |     279 | `node`                                            | `<unknown>` |
|  2.6% |     139 | `LoadICTrampoline_Megamorphic`                    | `<unknown>` |
|  1.9% |     106 | `FindOrderedHashMapEntry`                         | `<unknown>` |
|  1.9% |     105 | `LoadIC`                                          | `<unknown>` |
|  1.1% |      59 | `StrictEqual_Baseline`                            | `<unknown>` |
|  1.1% |      59 | `ToBooleanForBaselineJump`                        | `<unknown>` |
|  1.0% |      53 | `Call_ReceiverIsNullOrUndefined_Baseline_Compact` | `<unknown>` |
|  0.7% |      38 | `StoreIC_Megamorphic`                             | `<unknown>` |
|  0.7% |      36 | `MapPrototypeSet`                                 | `<unknown>` |
|  0.6% |      33 | `CallFunction_ReceiverIsNullOrUndefined`          | `<unknown>` |
|  0.6% |      32 | `BaselineOutOfLinePrologue`                       | `<unknown>` |
|  0.5% |      26 | `StringAdd_CheckNone`                             | `<unknown>` |
|  0.5% |      25 | `Call_ReceiverIsNullOrUndefined`                  | `<unknown>` |
|  0.4% |      21 | `StoreIC`                                         | `<unknown>` |
|  0.4% |      20 | `LoadICBaseline`                                  | `<unknown>` |
|  0.3% |      18 | `ToBoolean`                                       | `<unknown>` |
|  0.3% |      15 | `CompileLazy`                                     | `<unknown>` |
|  0.3% |      14 | `BaselineLeaveFrame`                              | `<unknown>` |

##### Third-party

|    % | Samples | Function                        | Location                                               |
| ---: | ------: | ------------------------------- | ------------------------------------------------------ |
| 0.9% |      51 | `checkTypeRelatedTo`            | `./node_modules/typescript/lib/typescript.js:67445:30` |
| 0.7% |      37 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:66040:38` |
| 0.5% |      29 | `scan`                          | `./node_modules/typescript/lib/typescript.js:12895:16` |
| 0.4% |      21 | `isRelatedTo`                   | `./node_modules/typescript/lib/typescript.js:67753:25` |
| 0.3% |      17 | `recursiveTypeRelatedTo`        | `./node_modules/typescript/lib/typescript.js:68323:36` |
| 0.3% |      17 | `getMappedType`                 | `./node_modules/typescript/lib/typescript.js:65907:25` |
| 0.2% |      13 | `getTypeFactsWorker`            | `./node_modules/typescript/lib/typescript.js:72224:30` |
| 0.2% |      12 | `some`                          | `./node_modules/typescript/lib/typescript.js:2794:14`  |
| 0.2% |      12 | `declareSymbol`                 | `./node_modules/typescript/lib/typescript.js:46190:25` |
| 0.2% |      12 | `resolveNameHelper`             | `./node_modules/typescript/lib/typescript.js:23186:29` |
| 0.2% |      12 | `instantiateSymbol`             | `./node_modules/typescript/lib/typescript.js:66013:29` |
| 0.2% |      12 | `inferFromTypes`                | `./node_modules/typescript/lib/typescript.js:71184:28` |
| 0.2% |      10 | `structuredTypeRelatedToWorker` | `./node_modules/typescript/lib/typescript.js:68537:43` |
| 0.2% |      10 | `propertiesRelatedTo`           | `./node_modules/typescript/lib/typescript.js:69333:33` |
| 0.2% |       9 | `bind`                          | `./node_modules/typescript/lib/typescript.js:47793:16` |
| 0.2% |       9 | `bindWorker`                    | `./node_modules/typescript/lib/typescript.js:47856:22` |
| 0.2% |       9 | `instantiateType`               | `./node_modules/typescript/lib/typescript.js:66256:27` |
| 0.2% |       9 | `getUnmatchedProperties`        | `./node_modules/typescript/lib/typescript.js:70992:35` |
| 0.2% |       9 | `instantiateTypes`              | `./node_modules/typescript/lib/typescript.js:65895:28` |
| 0.2% |       9 | `isDeeplyNestedType`            | `./node_modules/typescript/lib/typescript.js:70031:30` |

##### Garbage collector

|     % | Samples | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 12.8% |     694 | `(garbage collector)` | `<unknown>` |

##### Compiler

|    % | Samples | Function     | Location    |
| ---: | ------: | ------------ | ----------- |
| 8.5% |     464 | `(compiler)` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `libc.so.6` (`<unknown>`)

|     % | Samples | Caller                  | Location                                              |
| ----: | ------: | ----------------------- | ----------------------------------------------------- |
| 18.6% |     192 | `statSync`              | `node:fs:1745:18`                                     |
| 15.9% |     164 | `fileSystemEntryExists` | `./node_modules/typescript/lib/typescript.js:8847:35` |
| 14.8% |     153 | `openSync`              | `node:fs:559:18`                                      |
| 13.3% |     137 | `readSync`              | `node:fs:695:18`                                      |
| 11.2% |     115 | `closeSync`             | `node:fs:516:19`                                      |

##### `LoadIC_Megamorphic` (`<unknown>`)

|     % | Samples | Caller                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 13.4% |      79 | `isRelatedTo`            | `./node_modules/typescript/lib/typescript.js:67753:25` |
|  5.3% |      31 | `instantiateTypeWorker`  | `./node_modules/typescript/lib/typescript.js:66283:33` |
|  3.7% |      22 | `recursiveTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:68323:36` |
|  3.1% |      18 | `inferFromObjectTypes`   | `./node_modules/typescript/lib/typescript.js:71615:34` |
|  3.1% |      18 | `inferFromMatchingTypes` | `./node_modules/typescript/lib/typescript.js:71402:36` |

##### `(compiler)` (`<unknown>`)

|    % | Samples | Caller                         | Location                                               |
| ---: | ------: | ------------------------------ | ------------------------------------------------------ |
| 5.0% |      23 | `(unknown)`                    | `<unknown>`                                            |
| 1.9% |       9 | `resolveStructuredTypeMembers` | `./node_modules/typescript/lib/typescript.js:61345:40` |
| 1.5% |       7 | `checkIdentifier`              | `./node_modules/typescript/lib/typescript.js:74242:27` |
| 1.3% |       6 | `compileForInternalLoader`     | `node:internal/bootstrap/realm:385:27`                 |
| 1.3% |       6 | `getTypeOfSymbol`              | `./node_modules/typescript/lib/typescript.js:59663:27` |

##### `node` (`<unknown>`)

|     % | Samples | Caller                       | Location                                               |
| ----: | ------: | ---------------------------- | ------------------------------------------------------ |
| 17.6% |      49 | `MapPrototypeSet`            | `<unknown>`                                            |
|  7.2% |      20 | `(unknown)`                  | `<unknown>`                                            |
|  4.3% |      12 | `slice`                      | `node:buffer:640:12`                                   |
|  4.3% |      12 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66040:38` |
|  3.9% |      11 | `recursiveTypeRelatedTo`     | `./node_modules/typescript/lib/typescript.js:68323:36` |

##### `LoadICTrampoline_Megamorphic` (`<unknown>`)

|    % | Samples | Caller                   | Location                                               |
| ---: | ------: | ------------------------ | ------------------------------------------------------ |
| 7.9% |      11 | `instantiateTypeWorker`  | `./node_modules/typescript/lib/typescript.js:66283:33` |
| 4.3% |       6 | `recursiveTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:68323:36` |
| 4.3% |       6 | `inferFromTypes`         | `./node_modules/typescript/lib/typescript.js:71184:28` |
| 4.3% |       6 | `isRelatedTo`            | `./node_modules/typescript/lib/typescript.js:67753:25` |
| 2.9% |       4 | `bind`                   | `./node_modules/typescript/lib/typescript.js:47793:16` |

##### `FindOrderedHashMapEntry` (`<unknown>`)

|     % | Samples | Caller                       | Location                                               |
| ----: | ------: | ---------------------------- | ------------------------------------------------------ |
| 24.5% |      26 | `recursiveTypeRelatedTo`     | `./node_modules/typescript/lib/typescript.js:68323:36` |
| 16.0% |      17 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66040:38` |
| 12.3% |      13 | `MapPrototypeGet`            | `<unknown>`                                            |
|  3.8% |       4 | `createTypeReference`        | `./node_modules/typescript/lib/typescript.js:62794:31` |
|  3.8% |       4 | `getPropertyOfType`          | `./node_modules/typescript/lib/typescript.js:61994:29` |

##### `LoadIC` (`<unknown>`)

|    % | Samples | Caller                                         | Location                                               |
| ---: | ------: | ---------------------------------------------- | ------------------------------------------------------ |
| 3.8% |       4 | `compareSignaturesRelated`                     | `./node_modules/typescript/lib/typescript.js:67064:36` |
| 2.9% |       3 | `instantiateAnonymousType`                     | `./node_modules/typescript/lib/typescript.js:66215:36` |
| 2.9% |       3 | `checkPropertyAccessExpressionOrQualifiedName` | `./node_modules/typescript/lib/typescript.js:77201:56` |
| 2.9% |       3 | `inferFromTypes`                               | `./node_modules/typescript/lib/typescript.js:71184:28` |
| 2.9% |       3 | `inferFromSignatures`                          | `./node_modules/typescript/lib/typescript.js:71727:33` |

##### `StrictEqual_Baseline` (`<unknown>`)

|     % | Samples | Caller                  | Location                                               |
| ----: | ------: | ----------------------- | ------------------------------------------------------ |
| 18.6% |      11 | `bind`                  | `./node_modules/typescript/lib/typescript.js:47793:16` |
|  8.5% |       5 | `nextToken`             | `./node_modules/typescript/lib/typescript.js:33015:21` |
|  3.4% |       2 | `nextTokenWithoutCheck` | `./node_modules/typescript/lib/typescript.js:33008:33` |
|  3.4% |       2 | `inferFromSignatures`   | `./node_modules/typescript/lib/typescript.js:71727:33` |
|  3.4% |       2 | `signatureRelatedTo`    | `./node_modules/typescript/lib/typescript.js:69635:32` |

##### `ToBooleanForBaselineJump` (`<unknown>`)

|    % | Samples | Caller                                       | Location                                               |
| ---: | ------: | -------------------------------------------- | ------------------------------------------------------ |
| 3.4% |       2 | `instantiateTypeWorker`                      | `./node_modules/typescript/lib/typescript.js:66283:33` |
| 3.4% |       2 | `structuredTypeRelatedTo`                    | `./node_modules/typescript/lib/typescript.js:68467:37` |
| 3.4% |       2 | `loadModuleFromSpecificNodeModulesDirectory` | `./node_modules/typescript/lib/typescript.js:45536:52` |
| 3.4% |       2 | `resolveCallExpression`                      | `./node_modules/typescript/lib/typescript.js:78984:33` |
| 1.7% |       1 | `forEachChildRecursively`                    | `./node_modules/typescript/lib/typescript.js:32296:33` |

##### `Call_ReceiverIsNullOrUndefined_Baseline_Compact` (`<unknown>`)

|    % | Samples | Caller                    | Location                                               |
| ---: | ------: | ------------------------- | ------------------------------------------------------ |
| 3.8% |       2 | `instantiateTypeWorker`   | `./node_modules/typescript/lib/typescript.js:66283:33` |
| 3.8% |       2 | `checkExpressionWorker`   | `./node_modules/typescript/lib/typescript.js:82811:33` |
| 3.8% |       2 | `structuredTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:68467:37` |
| 3.8% |       2 | `checkTypeRelatedTo`      | `./node_modules/typescript/lib/typescript.js:67445:30` |
| 3.8% |       2 | `chooseOverload`          | `./node_modules/typescript/lib/typescript.js:78765:28` |

##### `checkTypeRelatedTo` (`./node_modules/typescript/lib/typescript.js:67445:30`)

|     % | Samples | Caller                    | Location                                               |
| ----: | ------: | ------------------------- | ------------------------------------------------------ |
| 74.5% |      38 | `isTypeOrBaseIdenticalTo` | `./node_modules/typescript/lib/typescript.js:71779:35` |
|  9.8% |       5 | `isTypeRelatedTo`         | `./node_modules/typescript/lib/typescript.js:67361:27` |
|  7.8% |       4 | `isTypeAssignableTo`      | `./node_modules/typescript/lib/typescript.js:66481:30` |
|  2.0% |       1 | `checkTypeAssignableTo`   | `./node_modules/typescript/lib/typescript.js:66493:33` |
|  2.0% |       1 | `isTypeIdenticalTo`       | `./node_modules/typescript/lib/typescript.js:66463:29` |

##### `StoreIC_Megamorphic` (`<unknown>`)

|     % | Samples | Caller                              | Location                                               |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------ |
| 13.2% |       5 | `bindEach`                          | `./node_modules/typescript/lib/typescript.js:46419:20` |
|  7.9% |       3 | `bind`                              | `./node_modules/typescript/lib/typescript.js:47793:16` |
|  5.3% |       2 | `parsePropertyAccessExpressionRest` | `./node_modules/typescript/lib/typescript.js:36157:45` |
|  5.3% |       2 | `setParentRecursive`                | `./node_modules/typescript/lib/typescript.js:22701:28` |
|  5.3% |       2 | `parsePrimaryExpression`            | `./node_modules/typescript/lib/typescript.js:36337:34` |

##### `getObjectTypeInstantiation` (`./node_modules/typescript/lib/typescript.js:66040:38`)

|      % | Samples | Caller                  | Location                                               |
| -----: | ------: | ----------------------- | ------------------------------------------------------ |
| 100.0% |      37 | `instantiateTypeWorker` | `./node_modules/typescript/lib/typescript.js:66283:33` |

##### `MapPrototypeSet` (`<unknown>`)

|     % | Samples | Caller                          | Location                                               |
| ----: | ------: | ------------------------------- | ------------------------------------------------------ |
| 27.8% |      10 | `resolveObjectTypeMembers`      | `./node_modules/typescript/lib/typescript.js:60465:36` |
| 11.1% |       4 | `resetMaybeStack`               | `./node_modules/typescript/lib/typescript.js:68456:31` |
|  8.3% |       3 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:66040:38` |
|  5.6% |       2 | `createInstantiatedSymbolTable` | `./node_modules/typescript/lib/typescript.js:60275:41` |
|  5.6% |       2 | `invokeOnce`                    | `./node_modules/typescript/lib/typescript.js:71374:24` |

##### `CallFunction_ReceiverIsNullOrUndefined` (`<unknown>`)

|    % | Samples | Caller                      | Location                                               |
| ---: | ------: | --------------------------- | ------------------------------------------------------ |
| 9.1% |       3 | `structuredTypeRelatedTo`   | `./node_modules/typescript/lib/typescript.js:68467:37` |
| 6.1% |       2 | `resolveSignature`          | `./node_modules/typescript/lib/typescript.js:79450:28` |
| 6.1% |       2 | `chooseOverload`            | `./node_modules/typescript/lib/typescript.js:78765:28` |
| 3.0% |       1 | `nextJSDocCommentTextToken` | `./node_modules/typescript/lib/typescript.js:33024:37` |
| 3.0% |       1 | `wrappedFn`                 | `node:internal/errors:535:21`                          |

##### `BaselineOutOfLinePrologue` (`<unknown>`)

|    % | Samples | Caller                                         | Location                                               |
| ---: | ------: | ---------------------------------------------- | ------------------------------------------------------ |
| 9.4% |       3 | `checkPropertyAccessExpressionOrQualifiedName` | `./node_modules/typescript/lib/typescript.js:77201:56` |
| 9.4% |       3 | `some`                                         | `./node_modules/typescript/lib/typescript.js:2794:14`  |
| 6.3% |       2 | `getIndexedAccessTypeOrUndefined`              | `./node_modules/typescript/lib/typescript.js:65149:43` |
| 3.1% |       1 | `parseTagComments`                             | `./node_modules/typescript/lib/typescript.js:38564:32` |
| 3.1% |       1 | `createIdentifier`                             | `./node_modules/typescript/lib/typescript.js:33338:28` |

##### `scan` (`./node_modules/typescript/lib/typescript.js:12895:16`)

|     % | Samples | Caller                           | Location                                               |
| ----: | ------: | -------------------------------- | ------------------------------------------------------ |
| 13.8% |       4 | `nextToken`                      | `./node_modules/typescript/lib/typescript.js:33015:21` |
| 13.8% |       4 | `parseDelimitedList`             | `./node_modules/typescript/lib/typescript.js:33930:30` |
| 13.8% |       4 | `parseExpected`                  | `./node_modules/typescript/lib/typescript.js:33091:25` |
| 13.8% |       4 | `parsePropertyOrMethodSignature` | `./node_modules/typescript/lib/typescript.js:34548:42` |
| 10.3% |       3 | `parseSemicolon`                 | `./node_modules/typescript/lib/typescript.js:33284:26` |

##### `StringAdd_CheckNone` (`<unknown>`)

|     % | Samples | Caller                       | Location                                               |
| ----: | ------: | ---------------------------- | ------------------------------------------------------ |
| 34.6% |       9 | `instantiateTypeWorker`      | `./node_modules/typescript/lib/typescript.js:66283:33` |
| 15.4% |       4 | `invokeOnce`                 | `./node_modules/typescript/lib/typescript.js:71374:24` |
| 11.5% |       3 | `isRelatedTo`                | `./node_modules/typescript/lib/typescript.js:67753:25` |
|  7.7% |       2 | `getTypeListId`              | `./node_modules/typescript/lib/typescript.js:62753:25` |
|  7.7% |       2 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66040:38` |

##### `Call_ReceiverIsNullOrUndefined` (`<unknown>`)

|    % | Samples | Caller                                  | Location                                               |
| ---: | ------: | --------------------------------------- | ------------------------------------------------------ |
| 8.0% |       2 | `forEachChildInUnionOrIntersectionType` | `./node_modules/typescript/lib/typescript.js:32237:47` |
| 4.0% |       1 | `parseObjectLiteralExpression`          | `./node_modules/typescript/lib/typescript.js:36477:40` |
| 4.0% |       1 | `loader`                                | `./node_modules/typescript/lib/typescript.js:45558:18` |
| 4.0% |       1 | `isTypeRelatedTo`                       | `./node_modules/typescript/lib/typescript.js:67361:27` |
| 4.0% |       1 | `isInAmbientOrTypeNode`                 | `./node_modules/typescript/lib/typescript.js:71925:33` |

##### `StoreIC` (`<unknown>`)

|     % | Samples | Caller                             | Location                                               |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------ |
| 14.3% |       3 | `checkExpressionWorker`            | `./node_modules/typescript/lib/typescript.js:82811:33` |
|  9.5% |       2 | `parseSourceFile`                  | `./node_modules/typescript/lib/typescript.js:32523:27` |
|  4.8% |       1 | `getConstraintFromConditionalType` | `./node_modules/typescript/lib/typescript.js:61528:44` |
|  4.8% |       1 | `instantiateSymbol`                | `./node_modules/typescript/lib/typescript.js:66013:29` |
|  4.8% |       1 | `getEffectsSignature`              | `./node_modules/typescript/lib/typescript.js:72717:31` |

##### `isRelatedTo` (`./node_modules/typescript/lib/typescript.js:67753:25`)

|     % | Samples | Caller                         | Location                                               |
| ----: | ------: | ------------------------------ | ------------------------------------------------------ |
| 57.1% |      12 | `checkTypeRelatedTo`           | `./node_modules/typescript/lib/typescript.js:67445:30` |
| 14.3% |       3 | `isRelatedToWorker2`           | `./node_modules/typescript/lib/typescript.js:69638:34` |
| 14.3% |       3 | `propertyRelatedTo`            | `./node_modules/typescript/lib/typescript.js:69230:31` |
|  9.5% |       2 | `unionOrIntersectionRelatedTo` | `./node_modules/typescript/lib/typescript.js:68017:42` |
|  4.8% |       1 | `compareSignaturesRelated`     | `./node_modules/typescript/lib/typescript.js:67064:36` |

##### `LoadICBaseline` (`<unknown>`)

|    % | Samples | Caller                                | Location                                               |
| ---: | ------: | ------------------------------------- | ------------------------------------------------------ |
| 5.0% |       1 | `getUnionType`                        | `./node_modules/typescript/lib/typescript.js:64095:24` |
| 5.0% |       1 | `getLineStarts`                       | `./node_modules/typescript/lib/typescript.js:11831:23` |
| 5.0% |       1 | `isFromInferenceBlockedSource`        | `./node_modules/typescript/lib/typescript.js:71043:40` |
| 5.0% |       1 | `checkAccessorDeclarationDiagnostics` | `./node_modules/typescript/lib/typescript.js:83430:49` |
| 5.0% |       1 | `getCovariantInference`               | `./node_modules/typescript/lib/typescript.js:71808:33` |

##### `ToBoolean` (`<unknown>`)

|     % | Samples | Caller                            | Location                                               |
| ----: | ------: | --------------------------------- | ------------------------------------------------------ |
| 27.8% |       5 | `isRelatedTo`                     | `./node_modules/typescript/lib/typescript.js:67753:25` |
| 16.7% |       3 | `inferFromSignatures`             | `./node_modules/typescript/lib/typescript.js:71727:33` |
|  5.6% |       1 | `checkIdentifier`                 | `./node_modules/typescript/lib/typescript.js:74242:27` |
|  5.6% |       1 | `createInstantiatedSymbolTable`   | `./node_modules/typescript/lib/typescript.js:60275:41` |
|  5.6% |       1 | `getIndexedAccessTypeOrUndefined` | `./node_modules/typescript/lib/typescript.js:65149:43` |

##### `recursiveTypeRelatedTo` (`./node_modules/typescript/lib/typescript.js:68323:36`)

|     % | Samples | Caller                    | Location                                               |
| ----: | ------: | ------------------------- | ------------------------------------------------------ |
| 76.5% |      13 | `isRelatedTo`             | `./node_modules/typescript/lib/typescript.js:67753:25` |
| 11.8% |       2 | `checkTypeRelatedTo`      | `./node_modules/typescript/lib/typescript.js:67445:30` |
|  5.9% |       1 | `propertyRelatedTo`       | `./node_modules/typescript/lib/typescript.js:69230:31` |
|  5.9% |       1 | `structuredTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:68467:37` |

##### `getMappedType` (`./node_modules/typescript/lib/typescript.js:65907:25`)

|     % | Samples | Caller                            | Location                                               |
| ----: | ------: | --------------------------------- | ------------------------------------------------------ |
| 47.1% |       8 | `getMappedType`                   | `./node_modules/typescript/lib/typescript.js:65907:25` |
| 23.5% |       4 | `instantiateTypeWorker`           | `./node_modules/typescript/lib/typescript.js:66283:33` |
| 17.6% |       3 | `getConditionalTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66239:43` |
|  5.9% |       1 | `instantiateType`                 | `./node_modules/typescript/lib/typescript.js:66256:27` |
|  5.9% |       1 | `getTypeOfInstantiatedSymbol`     | `./node_modules/typescript/lib/typescript.js:59606:39` |

##### `CompileLazy` (`<unknown>`)

|     % | Samples | Caller                                      | Location                                               |
| ----: | ------: | ------------------------------------------- | ------------------------------------------------------ |
| 20.0% |       3 | `checkTypeRelatedTo`                        | `./node_modules/typescript/lib/typescript.js:67445:30` |
| 13.3% |       2 | `onSuccessfullyResolvedSymbol`              | `./node_modules/typescript/lib/typescript.js:51743:40` |
|  6.7% |       1 | `isInPropertyInitializerOrClassStaticBlock` | `./node_modules/typescript/lib/typescript.js:77384:53` |
|  6.7% |       1 | `chooseOverload`                            | `./node_modules/typescript/lib/typescript.js:78765:28` |
|  6.7% |       1 | `isTypeOrBaseIdenticalTo`                   | `./node_modules/typescript/lib/typescript.js:71779:35` |

##### `BaselineLeaveFrame` (`<unknown>`)

|    % | Samples | Caller                      | Location                                               |
| ---: | ------: | --------------------------- | ------------------------------------------------------ |
| 7.1% |       1 | `isIdentifierPart`          | `./node_modules/typescript/lib/typescript.js:12223:26` |
| 7.1% |       1 | `parseMemberExpressionRest` | `./node_modules/typescript/lib/typescript.js:36198:37` |
| 7.1% |       1 | `createIdentifier`          | `./node_modules/typescript/lib/typescript.js:33338:28` |
| 7.1% |       1 | `scan`                      | `./node_modules/typescript/lib/typescript.js:12895:16` |
| 7.1% |       1 | `bindWorker`                | `./node_modules/typescript/lib/typescript.js:47856:22` |

##### `getTypeFactsWorker` (`./node_modules/typescript/lib/typescript.js:72224:30`)

|     % | Samples | Caller                  | Location                                               |
| ----: | ------: | ----------------------- | ------------------------------------------------------ |
| 38.5% |       5 | `(anonymous)`           | `./node_modules/typescript/lib/typescript.js:72303:29` |
| 30.8% |       4 | `(anonymous)`           | `./node_modules/typescript/lib/typescript.js:72315:35` |
|  7.7% |       1 | `getTypeFactsWorker`    | `./node_modules/typescript/lib/typescript.js:72224:30` |
|  7.7% |       1 | `resolveCallExpression` | `./node_modules/typescript/lib/typescript.js:78984:33` |
|  7.7% |       1 | `getResolvedSignature`  | `./node_modules/typescript/lib/typescript.js:79468:32` |

##### `some` (`./node_modules/typescript/lib/typescript.js:2794:14`)

|     % | Samples | Caller                          | Location                                               |
| ----: | ------: | ------------------------------- | ------------------------------------------------------ |
| 16.7% |       2 | `isConstTypeVariable`           | `./node_modules/typescript/lib/typescript.js:61461:31` |
| 16.7% |       2 | `compareSignaturesRelated`      | `./node_modules/typescript/lib/typescript.js:67064:36` |
|  8.3% |       1 | `hasContextSensitiveParameters` | `./node_modules/typescript/lib/typescript.js:22824:39` |
|  8.3% |       1 | `chooseOverload`                | `./node_modules/typescript/lib/typescript.js:78765:28` |
|  8.3% |       1 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:66040:38` |

##### `declareSymbol` (`./node_modules/typescript/lib/typescript.js:46190:25`)

|     % | Samples | Caller                             | Location                                               |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------ |
| 66.7% |       8 | `declareSymbolAndAddToSymbolTable` | `./node_modules/typescript/lib/typescript.js:47392:44` |
| 16.7% |       2 | `declareModuleMember`              | `./node_modules/typescript/lib/typescript.js:46264:31` |
|  8.3% |       1 | `declareClassMember`               | `./node_modules/typescript/lib/typescript.js:47439:30` |
|  8.3% |       1 | `bindBlockScopedDeclaration`       | `./node_modules/typescript/lib/typescript.js:47526:38` |

##### `resolveNameHelper` (`./node_modules/typescript/lib/typescript.js:23186:29`)

|     % | Samples | Caller              | Location                                               |
| ----: | ------: | ------------------- | ------------------------------------------------------ |
| 58.3% |       7 | `resolveEntityName` | `./node_modules/typescript/lib/typescript.js:52866:29` |
| 41.7% |       5 | `getResolvedSymbol` | `./node_modules/typescript/lib/typescript.js:71910:29` |

##### `instantiateSymbol` (`./node_modules/typescript/lib/typescript.js:66013:29`)

|     % | Samples | Caller                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 33.3% |       4 | `instantiateSignature`     | `./node_modules/typescript/lib/typescript.js:65988:32` |
| 25.0% |       3 | `resolveObjectTypeMembers` | `./node_modules/typescript/lib/typescript.js:60465:36` |
| 16.7% |       2 | `instantiateSignatures`    | `./node_modules/typescript/lib/typescript.js:65898:33` |
| 16.7% |       2 | `instantiateList`          | `./node_modules/typescript/lib/typescript.js:65878:27` |
|  8.3% |       1 | `createErasedSignature`    | `./node_modules/typescript/lib/typescript.js:62575:33` |

##### `inferFromTypes` (`./node_modules/typescript/lib/typescript.js:71184:28`)

|     % | Samples | Caller                                             | Location                                               |
| ----: | ------: | -------------------------------------------------- | ------------------------------------------------------ |
| 41.7% |       5 | `inferFromTypeArguments`                           | `./node_modules/typescript/lib/typescript.js:71419:36` |
| 25.0% |       3 | `inferTypes`                                       | `./node_modules/typescript/lib/typescript.js:71175:22` |
|  8.3% |       1 | `inferFromProperties`                              | `./node_modules/typescript/lib/typescript.js:71715:33` |
|  8.3% |       1 | `inferFromMatchingTypes`                           | `./node_modules/typescript/lib/typescript.js:71402:36` |
|  8.3% |       1 | `inferFromContravariantTypesIfStrictFunctionTypes` | `./node_modules/typescript/lib/typescript.js:71434:62` |

##### `structuredTypeRelatedToWorker` (`./node_modules/typescript/lib/typescript.js:68537:43`)

|     % | Samples | Caller                    | Location                                               |
| ----: | ------: | ------------------------- | ------------------------------------------------------ |
| 90.0% |       9 | `structuredTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:68467:37` |
| 10.0% |       1 | `recursiveTypeRelatedTo`  | `./node_modules/typescript/lib/typescript.js:68323:36` |

##### `propertiesRelatedTo` (`./node_modules/typescript/lib/typescript.js:69333:33`)

|     % | Samples | Caller                          | Location                                               |
| ----: | ------: | ------------------------------- | ------------------------------------------------------ |
| 50.0% |       5 | `structuredTypeRelatedToWorker` | `./node_modules/typescript/lib/typescript.js:68537:43` |
| 40.0% |       4 | `structuredTypeRelatedTo`       | `./node_modules/typescript/lib/typescript.js:68467:37` |
| 10.0% |       1 | `recursiveTypeRelatedTo`        | `./node_modules/typescript/lib/typescript.js:68323:36` |

##### `bind` (`./node_modules/typescript/lib/typescript.js:47793:16`)

|     % | Samples | Caller                            | Location                                               |
| ----: | ------: | --------------------------------- | ------------------------------------------------------ |
| 33.3% |       3 | `bindEach`                        | `./node_modules/typescript/lib/typescript.js:46419:20` |
| 22.2% |       2 | `bindParameterFlow`               | `./node_modules/typescript/lib/typescript.js:47252:29` |
| 11.1% |       1 | `bindChildren`                    | `./node_modules/typescript/lib/typescript.js:46428:24` |
| 11.1% |       1 | `forEachChildInPropertySignature` | `./node_modules/typescript/lib/typescript.js:31828:74` |
| 11.1% |       1 | `forEachChildInVariableStatement` | `./node_modules/typescript/lib/typescript.js:31996:74` |

##### `bindWorker` (`./node_modules/typescript/lib/typescript.js:47856:22`)

|      % | Samples | Caller | Location                                               |
| -----: | ------: | ------ | ------------------------------------------------------ |
| 100.0% |       9 | `bind` | `./node_modules/typescript/lib/typescript.js:47793:16` |

##### `instantiateType` (`./node_modules/typescript/lib/typescript.js:66256:27`)

|     % | Samples | Caller                        | Location                                               |
| ----: | ------: | ----------------------------- | ------------------------------------------------------ |
| 44.4% |       4 | `instantiateTypes`            | `./node_modules/typescript/lib/typescript.js:65895:28` |
| 33.3% |       3 | `getObjectTypeInstantiation`  | `./node_modules/typescript/lib/typescript.js:66040:38` |
| 11.1% |       1 | `getInferredType`             | `./node_modules/typescript/lib/typescript.js:71816:27` |
| 11.1% |       1 | `resolveTypeReferenceMembers` | `./node_modules/typescript/lib/typescript.js:60519:39` |

##### `getUnmatchedProperties` (`./node_modules/typescript/lib/typescript.js:70992:35`)

|     % | Samples | Caller                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 44.4% |       4 | `GeneratorPrototypeNext` | `<unknown>`                                            |
| 44.4% |       4 | `getUnmatchedProperty`   | `./node_modules/typescript/lib/typescript.js:71014:32` |
| 11.1% |       1 | `invokeOnce`             | `./node_modules/typescript/lib/typescript.js:71374:24` |

##### `instantiateTypes` (`./node_modules/typescript/lib/typescript.js:65895:28`)

|     % | Samples | Caller                        | Location                                               |
| ----: | ------: | ----------------------------- | ------------------------------------------------------ |
| 55.6% |       5 | `instantiateTypeWorker`       | `./node_modules/typescript/lib/typescript.js:66283:33` |
| 11.1% |       1 | `instantiateTypes`            | `./node_modules/typescript/lib/typescript.js:65895:28` |
| 11.1% |       1 | `getObjectTypeInstantiation`  | `./node_modules/typescript/lib/typescript.js:66040:38` |
| 11.1% |       1 | `chooseOverload`              | `./node_modules/typescript/lib/typescript.js:78765:28` |
| 11.1% |       1 | `getTypeOfInstantiatedSymbol` | `./node_modules/typescript/lib/typescript.js:59606:39` |

##### `isDeeplyNestedType` (`./node_modules/typescript/lib/typescript.js:70031:30`)

|     % | Samples | Caller                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 44.4% |       4 | `invokeOnce`             | `./node_modules/typescript/lib/typescript.js:71374:24` |
| 33.3% |       3 | `recursiveTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:68323:36` |
| 22.2% |       2 | `isRelatedTo`            | `./node_modules/typescript/lib/typescript.js:67753:25` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                   | Location                                                |
| ----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 86.0% |   4,682 | `AsyncFunctionAwaitResolveClosure`         | `<unknown>`                                             |
| 86.0% |   4,679 | `CallApiCallbackGeneric`                   | `<unknown>`                                             |
| 85.9% |   4,674 | `GeneratorPrototypeNext`                   | `<unknown>`                                             |
| 85.8% |   4,671 | `typeCheckProject`                         | `./tsc-workload.mjs:3:33`                               |
| 85.8% |   4,671 | `(anonymous)`                              | `./tsc-run.mjs:1:1`                                     |
| 85.8% |   4,670 | `run`                                      | `node:internal/modules/esm/module_job:332:12`           |
| 67.0% |   3,647 | `forEach`                                  | `./node_modules/typescript/lib/typescript.js:2378:17`   |
| 58.4% |   3,177 | `flatMap`                                  | `./node_modules/typescript/lib/typescript.js:2625:17`   |
| 58.4% |   3,176 | `(anonymous)`                              | `./node_modules/typescript/lib/typescript.js:124967:37` |
| 58.4% |   3,176 | `runWithCancellationToken`                 | `./node_modules/typescript/lib/typescript.js:124947:36` |
| 58.4% |   3,176 | `getSemanticDiagnosticsForFile`            | `./node_modules/typescript/lib/typescript.js:124957:41` |
| 58.4% |   3,176 | `(anonymous)`                              | `./node_modules/typescript/lib/typescript.js:124899:76` |
| 58.3% |   3,175 | `getBindAndCheckDiagnosticsForFileNoCache` | `./node_modules/typescript/lib/typescript.js:124966:52` |
| 58.3% |   3,175 | `getAndCacheDiagnostics`                   | `./node_modules/typescript/lib/typescript.js:125252:34` |
| 58.3% |   3,175 | `getBindAndCheckDiagnosticsForFile`        | `./node_modules/typescript/lib/typescript.js:124963:45` |
| 58.3% |   3,175 | `getDiagnosticsHelper`                     | `./node_modules/typescript/lib/typescript.js:124895:32` |
| 58.3% |   3,175 | `getSemanticDiagnostics`                   | `./node_modules/typescript/lib/typescript.js:124909:34` |
| 54.0% |   2,936 | `getDiagnosticsWorker`                     | `./node_modules/typescript/lib/typescript.js:88656:32`  |
| 54.0% |   2,936 | `getDiagnostics2`                          | `./node_modules/typescript/lib/typescript.js:88635:27`  |
| 54.0% |   2,936 | `checkSourceFileWorker`                    | `./node_modules/typescript/lib/typescript.js:88583:33`  |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Native

|     % | Samples | Function                                          | Location    |
| ----: | ------: | ------------------------------------------------- | ----------- |
| 86.0% |   4,682 | `AsyncFunctionAwaitResolveClosure`                | `<unknown>` |
| 86.0% |   4,679 | `CallApiCallbackGeneric`                          | `<unknown>` |
| 85.9% |   4,674 | `GeneratorPrototypeNext`                          | `<unknown>` |
| 31.1% |   1,690 | `SetPrototypeForEach`                             | `<unknown>` |
| 18.9% |   1,031 | `libc.so.6`                                       | `<unknown>` |
| 10.8% |     588 | `LoadIC_Megamorphic`                              | `<unknown>` |
|  5.1% |     279 | `node`                                            | `<unknown>` |
|  2.6% |     139 | `LoadICTrampoline_Megamorphic`                    | `<unknown>` |
|  1.9% |     106 | `FindOrderedHashMapEntry`                         | `<unknown>` |
|  1.9% |     105 | `LoadIC`                                          | `<unknown>` |
|  1.8% |      98 | `MapPrototypeSet`                                 | `<unknown>` |
|  1.1% |      59 | `StrictEqual_Baseline`                            | `<unknown>` |
|  1.1% |      59 | `ToBooleanForBaselineJump`                        | `<unknown>` |
|  1.0% |      53 | `Call_ReceiverIsNullOrUndefined_Baseline_Compact` | `<unknown>` |
|  0.7% |      40 | `StoreIC_Megamorphic`                             | `<unknown>` |
|  0.6% |      33 | `CallFunction_ReceiverIsNullOrUndefined`          | `<unknown>` |
|  0.6% |      32 | `BaselineOutOfLinePrologue`                       | `<unknown>` |
|  0.5% |      27 | `MapPrototypeGet`                                 | `<unknown>` |
|  0.5% |      26 | `StringAdd_CheckNone`                             | `<unknown>` |
|  0.5% |      25 | `Call_ReceiverIsNullOrUndefined`                  | `<unknown>` |

##### Third-party

|     % | Samples | Function                                   | Location                                                |
| ----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 67.0% |   3,647 | `forEach`                                  | `./node_modules/typescript/lib/typescript.js:2378:17`   |
| 58.4% |   3,177 | `flatMap`                                  | `./node_modules/typescript/lib/typescript.js:2625:17`   |
| 58.4% |   3,176 | `(anonymous)`                              | `./node_modules/typescript/lib/typescript.js:124967:37` |
| 58.4% |   3,176 | `runWithCancellationToken`                 | `./node_modules/typescript/lib/typescript.js:124947:36` |
| 58.4% |   3,176 | `getSemanticDiagnosticsForFile`            | `./node_modules/typescript/lib/typescript.js:124957:41` |
| 58.4% |   3,176 | `(anonymous)`                              | `./node_modules/typescript/lib/typescript.js:124899:76` |
| 58.3% |   3,175 | `getBindAndCheckDiagnosticsForFileNoCache` | `./node_modules/typescript/lib/typescript.js:124966:52` |
| 58.3% |   3,175 | `getAndCacheDiagnostics`                   | `./node_modules/typescript/lib/typescript.js:125252:34` |
| 58.3% |   3,175 | `getBindAndCheckDiagnosticsForFile`        | `./node_modules/typescript/lib/typescript.js:124963:45` |
| 58.3% |   3,175 | `getDiagnosticsHelper`                     | `./node_modules/typescript/lib/typescript.js:124895:32` |
| 58.3% |   3,175 | `getSemanticDiagnostics`                   | `./node_modules/typescript/lib/typescript.js:124909:34` |
| 54.0% |   2,936 | `getDiagnosticsWorker`                     | `./node_modules/typescript/lib/typescript.js:88656:32`  |
| 54.0% |   2,936 | `getDiagnostics2`                          | `./node_modules/typescript/lib/typescript.js:88635:27`  |
| 54.0% |   2,936 | `checkSourceFileWorker`                    | `./node_modules/typescript/lib/typescript.js:88583:33`  |
| 54.0% |   2,936 | `checkSourceFile`                          | `./node_modules/typescript/lib/typescript.js:88552:27`  |
| 53.9% |   2,935 | `checkSourceFileWithEagerDiagnostics`      | `./node_modules/typescript/lib/typescript.js:88649:47`  |
| 53.3% |   2,903 | `checkSourceElementWorker`                 | `./node_modules/typescript/lib/typescript.js:88208:36`  |
| 53.3% |   2,903 | `checkSourceElement`                       | `./node_modules/typescript/lib/typescript.js:88199:30`  |
| 41.4% |   2,251 | `checkExpressionWorker`                    | `./node_modules/typescript/lib/typescript.js:82811:33`  |
| 40.7% |   2,214 | `checkBlock`                               | `./node_modules/typescript/lib/typescript.js:85011:22`  |

##### Garbage collector

|     % | Samples | Function              | Location    |
| ----: | ------: | --------------------- | ----------- |
| 12.8% |     694 | `(garbage collector)` | `<unknown>` |

##### Compiler

|    % | Samples | Function     | Location    |
| ---: | ------: | ------------ | ----------- |
| 8.5% |     464 | `(compiler)` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `CallApiCallbackGeneric` (`<unknown>`)

|     % | Samples | Caller      | Location                                      |
| ----: | ------: | ----------- | --------------------------------------------- |
| 99.8% |   4,670 | `run`       | `node:internal/modules/esm/module_job:332:12` |
|  0.2% |       9 | `(unknown)` | `<unknown>`                                   |

##### `GeneratorPrototypeNext` (`<unknown>`)

|     % | Samples | Caller                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 99.9% |   4,670 | `CallApiCallbackGeneric`   | `<unknown>`                                            |
|  0.9% |      43 | `getUnmatchedProperty`     | `./node_modules/typescript/lib/typescript.js:71014:32` |
|  0.2% |      11 | `firstOrUndefinedIterator` | `./node_modules/typescript/lib/typescript.js:3059:34`  |
|  0.1% |       7 | `inferFromObjectTypes`     | `./node_modules/typescript/lib/typescript.js:71615:34` |
| <0.1% |       2 | `typesDefinitelyUnrelated` | `./node_modules/typescript/lib/typescript.js:71020:36` |

##### `typeCheckProject` (`./tsc-workload.mjs:3:33`)

|      % | Samples | Caller        | Location            |
| -----: | ------: | ------------- | ------------------- |
| 100.0% |   4,671 | `(anonymous)` | `./tsc-run.mjs:1:1` |

##### `(anonymous)` (`./tsc-run.mjs:1:1`)

|      % | Samples | Caller                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |   4,670 | `GeneratorPrototypeNext` | `<unknown>` |

##### `run` (`node:internal/modules/esm/module_job:332:12`)

|      % | Samples | Caller                             | Location    |
| -----: | ------: | ---------------------------------- | ----------- |
| 100.0% |   4,670 | `AsyncFunctionAwaitResolveClosure` | `<unknown>` |

##### `forEach` (`./node_modules/typescript/lib/typescript.js:2378:17`)

|     % | Samples | Caller                         | Location                                                |
| ----: | ------: | ------------------------------ | ------------------------------------------------------- |
| 44.7% |   1,629 | `checkBlock`                   | `./node_modules/typescript/lib/typescript.js:85011:22`  |
| 33.9% |   1,237 | `checkSourceFileWorker`        | `./node_modules/typescript/lib/typescript.js:88583:33`  |
| 31.2% |   1,139 | `createProgram`                | `./node_modules/typescript/lib/typescript.js:123840:23` |
| 24.0% |     877 | `checkVariableDeclarationList` | `./node_modules/typescript/lib/typescript.js:85407:40`  |
| 10.7% |     392 | `checkClassDeclaration`        | `./node_modules/typescript/lib/typescript.js:86712:33`  |

##### `flatMap` (`./node_modules/typescript/lib/typescript.js:2625:17`)

|     % | Samples | Caller                              | Location                                                |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------- |
| 99.9% |   3,175 | `getDiagnosticsHelper`              | `./node_modules/typescript/lib/typescript.js:124895:32` |
| <0.1% |       1 | `getRegularExpressionsForWildcards` | `./node_modules/typescript/lib/typescript.js:22090:43`  |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:124967:37`)

|      % | Samples | Caller                     | Location                                                |
| -----: | ------: | -------------------------- | ------------------------------------------------------- |
| 100.0% |   3,176 | `runWithCancellationToken` | `./node_modules/typescript/lib/typescript.js:124947:36` |

##### `runWithCancellationToken` (`./node_modules/typescript/lib/typescript.js:124947:36`)

|      % | Samples | Caller                                     | Location                                                |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 100.0% |   3,175 | `getBindAndCheckDiagnosticsForFileNoCache` | `./node_modules/typescript/lib/typescript.js:124966:52` |

##### `getSemanticDiagnosticsForFile` (`./node_modules/typescript/lib/typescript.js:124957:41`)

|      % | Samples | Caller        | Location                                                |
| -----: | ------: | ------------- | ------------------------------------------------------- |
| 100.0% |   3,176 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:124899:76` |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:124899:76`)

|      % | Samples | Caller    | Location                                              |
| -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% |   3,176 | `flatMap` | `./node_modules/typescript/lib/typescript.js:2625:17` |

##### `getBindAndCheckDiagnosticsForFileNoCache` (`./node_modules/typescript/lib/typescript.js:124966:52`)

|      % | Samples | Caller                   | Location                                                |
| -----: | ------: | ------------------------ | ------------------------------------------------------- |
| 100.0% |   3,175 | `getAndCacheDiagnostics` | `./node_modules/typescript/lib/typescript.js:125252:34` |

##### `getAndCacheDiagnostics` (`./node_modules/typescript/lib/typescript.js:125252:34`)

|      % | Samples | Caller                              | Location                                                |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------- |
| 100.0% |   3,175 | `getBindAndCheckDiagnosticsForFile` | `./node_modules/typescript/lib/typescript.js:124963:45` |

##### `getBindAndCheckDiagnosticsForFile` (`./node_modules/typescript/lib/typescript.js:124963:45`)

|      % | Samples | Caller                          | Location                                                |
| -----: | ------: | ------------------------------- | ------------------------------------------------------- |
| 100.0% |   3,175 | `getSemanticDiagnosticsForFile` | `./node_modules/typescript/lib/typescript.js:124957:41` |

##### `getDiagnosticsHelper` (`./node_modules/typescript/lib/typescript.js:124895:32`)

|      % | Samples | Caller                   | Location                                                |
| -----: | ------: | ------------------------ | ------------------------------------------------------- |
| 100.0% |   3,175 | `getSemanticDiagnostics` | `./node_modules/typescript/lib/typescript.js:124909:34` |

##### `getSemanticDiagnostics` (`./node_modules/typescript/lib/typescript.js:124909:34`)

|      % | Samples | Caller             | Location                  |
| -----: | ------: | ------------------ | ------------------------- |
| 100.0% |   3,175 | `typeCheckProject` | `./tsc-workload.mjs:3:33` |

##### `getDiagnosticsWorker` (`./node_modules/typescript/lib/typescript.js:88656:32`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |   2,936 | `getDiagnostics2` | `./node_modules/typescript/lib/typescript.js:88635:27` |

##### `getDiagnostics2` (`./node_modules/typescript/lib/typescript.js:88635:27`)

|      % | Samples | Caller        | Location                                                |
| -----: | ------: | ------------- | ------------------------------------------------------- |
| 100.0% |   2,935 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:124967:37` |

##### `checkSourceFileWorker` (`./node_modules/typescript/lib/typescript.js:88583:33`)

|      % | Samples | Caller            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |   2,936 | `checkSourceFile` | `./node_modules/typescript/lib/typescript.js:88552:27` |

##### `checkSourceFile` (`./node_modules/typescript/lib/typescript.js:88552:27`)

|      % | Samples | Caller                                | Location                                               |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------ |
| 100.0% |   2,935 | `checkSourceFileWithEagerDiagnostics` | `./node_modules/typescript/lib/typescript.js:88649:47` |

##### `checkSourceFileWithEagerDiagnostics` (`./node_modules/typescript/lib/typescript.js:88649:47`)

|      % | Samples | Caller                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |   2,935 | `getDiagnosticsWorker` | `./node_modules/typescript/lib/typescript.js:88656:32` |

##### `checkSourceElementWorker` (`./node_modules/typescript/lib/typescript.js:88208:36`)

|      % | Samples | Caller                         | Location                                               |
| -----: | ------: | ------------------------------ | ------------------------------------------------------ |
| 100.0% |   2,903 | `checkSourceElement`           | `./node_modules/typescript/lib/typescript.js:88199:30` |
|  18.8% |     546 | `checkDeferredNode`            | `./node_modules/typescript/lib/typescript.js:88499:29` |
|   0.3% |       9 | `checkSignatureDeclaration`    | `./node_modules/typescript/lib/typescript.js:83087:37` |
|   0.2% |       5 | `checkVariableLikeDeclaration` | `./node_modules/typescript/lib/typescript.js:85202:40` |
|  <0.1% |       1 | `checkParameter`               | `./node_modules/typescript/lib/typescript.js:82969:26` |

##### `checkSourceElement` (`./node_modules/typescript/lib/typescript.js:88199:30`)

|     % | Samples | Caller                                                 | Location                                               |
| ----: | ------: | ------------------------------------------------------ | ------------------------------------------------------ |
| 85.0% |   2,467 | `forEach`                                              | `./node_modules/typescript/lib/typescript.js:2378:17`  |
| 38.2% |   1,110 | `checkFunctionExpressionOrObjectLiteralMethodDeferred` | `./node_modules/typescript/lib/typescript.js:81135:64` |
| 20.1% |     583 | `checkBlock`                                           | `./node_modules/typescript/lib/typescript.js:85011:22` |
| 12.5% |     362 | `checkTypeAliasDeclaration`                            | `./node_modules/typescript/lib/typescript.js:87285:37` |
| 11.1% |     321 | `checkFunctionOrMethodDeclaration`                     | `./node_modules/typescript/lib/typescript.js:84693:44` |

##### `checkExpressionWorker` (`./node_modules/typescript/lib/typescript.js:82811:33`)

|     % | Samples | Caller                              | Location                                               |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------ |
| 80.0% |   1,800 | `checkExpression`                   | `./node_modules/typescript/lib/typescript.js:82771:27` |
| 33.9% |     763 | `checkExpressionWithContextualType` | `./node_modules/typescript/lib/typescript.js:82417:45` |
| 19.1% |     430 | `checkExpressionCached`             | `./node_modules/typescript/lib/typescript.js:82440:33` |
| 18.6% |     418 | `checkExpressionWorker`             | `./node_modules/typescript/lib/typescript.js:82811:33` |
| 16.8% |     378 | `checkExpressionStatement`          | `./node_modules/typescript/lib/typescript.js:85419:36` |

##### `checkBlock` (`./node_modules/typescript/lib/typescript.js:85011:22`)

|      % | Samples | Caller                     | Location                                               |
| -----: | ------: | -------------------------- | ------------------------------------------------------ |
| 100.0% |   2,214 | `checkSourceElementWorker` | `./node_modules/typescript/lib/typescript.js:88208:36` |
|   3.1% |      69 | `checkTryStatement`        | `./node_modules/typescript/lib/typescript.js:86397:29` |

##### `SetPrototypeForEach` (`<unknown>`)

|      % | Samples | Caller               | Location                                               |
| -----: | ------: | -------------------- | ------------------------------------------------------ |
| 100.0% |   1,690 | `checkDeferredNodes` | `./node_modules/typescript/lib/typescript.js:88492:30` |

##### `libc.so.6` (`<unknown>`)

|     % | Samples | Caller                  | Location                                              |
| ----: | ------: | ----------------------- | ----------------------------------------------------- |
| 18.6% |     192 | `statSync`              | `node:fs:1745:18`                                     |
| 15.9% |     164 | `fileSystemEntryExists` | `./node_modules/typescript/lib/typescript.js:8847:35` |
| 14.8% |     153 | `openSync`              | `node:fs:559:18`                                      |
| 13.3% |     137 | `readSync`              | `node:fs:695:18`                                      |
| 11.2% |     115 | `closeSync`             | `node:fs:516:19`                                      |

##### `LoadIC_Megamorphic` (`<unknown>`)

|     % | Samples | Caller                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 13.4% |      79 | `isRelatedTo`            | `./node_modules/typescript/lib/typescript.js:67753:25` |
|  5.3% |      31 | `instantiateTypeWorker`  | `./node_modules/typescript/lib/typescript.js:66283:33` |
|  3.7% |      22 | `recursiveTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:68323:36` |
|  3.1% |      18 | `inferFromObjectTypes`   | `./node_modules/typescript/lib/typescript.js:71615:34` |
|  3.1% |      18 | `inferFromMatchingTypes` | `./node_modules/typescript/lib/typescript.js:71402:36` |

##### `(compiler)` (`<unknown>`)

|    % | Samples | Caller                         | Location                                               |
| ---: | ------: | ------------------------------ | ------------------------------------------------------ |
| 5.0% |      23 | `(unknown)`                    | `<unknown>`                                            |
| 1.9% |       9 | `resolveStructuredTypeMembers` | `./node_modules/typescript/lib/typescript.js:61345:40` |
| 1.5% |       7 | `checkIdentifier`              | `./node_modules/typescript/lib/typescript.js:74242:27` |
| 1.3% |       6 | `compileForInternalLoader`     | `node:internal/bootstrap/realm:385:27`                 |
| 1.3% |       6 | `getTypeOfSymbol`              | `./node_modules/typescript/lib/typescript.js:59663:27` |

##### `node` (`<unknown>`)

|     % | Samples | Caller                       | Location                                               |
| ----: | ------: | ---------------------------- | ------------------------------------------------------ |
| 17.6% |      49 | `MapPrototypeSet`            | `<unknown>`                                            |
|  7.2% |      20 | `(unknown)`                  | `<unknown>`                                            |
|  4.3% |      12 | `slice`                      | `node:buffer:640:12`                                   |
|  4.3% |      12 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66040:38` |
|  3.9% |      11 | `recursiveTypeRelatedTo`     | `./node_modules/typescript/lib/typescript.js:68323:36` |

##### `LoadICTrampoline_Megamorphic` (`<unknown>`)

|    % | Samples | Caller                   | Location                                               |
| ---: | ------: | ------------------------ | ------------------------------------------------------ |
| 7.9% |      11 | `instantiateTypeWorker`  | `./node_modules/typescript/lib/typescript.js:66283:33` |
| 4.3% |       6 | `recursiveTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:68323:36` |
| 4.3% |       6 | `inferFromTypes`         | `./node_modules/typescript/lib/typescript.js:71184:28` |
| 4.3% |       6 | `isRelatedTo`            | `./node_modules/typescript/lib/typescript.js:67753:25` |
| 2.9% |       4 | `bind`                   | `./node_modules/typescript/lib/typescript.js:47793:16` |

##### `FindOrderedHashMapEntry` (`<unknown>`)

|     % | Samples | Caller                       | Location                                               |
| ----: | ------: | ---------------------------- | ------------------------------------------------------ |
| 24.5% |      26 | `recursiveTypeRelatedTo`     | `./node_modules/typescript/lib/typescript.js:68323:36` |
| 16.0% |      17 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66040:38` |
| 12.3% |      13 | `MapPrototypeGet`            | `<unknown>`                                            |
|  3.8% |       4 | `createTypeReference`        | `./node_modules/typescript/lib/typescript.js:62794:31` |
|  3.8% |       4 | `getPropertyOfType`          | `./node_modules/typescript/lib/typescript.js:61994:29` |

##### `LoadIC` (`<unknown>`)

|    % | Samples | Caller                                         | Location                                               |
| ---: | ------: | ---------------------------------------------- | ------------------------------------------------------ |
| 3.8% |       4 | `compareSignaturesRelated`                     | `./node_modules/typescript/lib/typescript.js:67064:36` |
| 2.9% |       3 | `instantiateAnonymousType`                     | `./node_modules/typescript/lib/typescript.js:66215:36` |
| 2.9% |       3 | `checkPropertyAccessExpressionOrQualifiedName` | `./node_modules/typescript/lib/typescript.js:77201:56` |
| 2.9% |       3 | `inferFromTypes`                               | `./node_modules/typescript/lib/typescript.js:71184:28` |
| 2.9% |       3 | `inferFromSignatures`                          | `./node_modules/typescript/lib/typescript.js:71727:33` |

##### `MapPrototypeSet` (`<unknown>`)

|     % | Samples | Caller                          | Location                                               |
| ----: | ------: | ------------------------------- | ------------------------------------------------------ |
| 18.4% |      18 | `resetMaybeStack`               | `./node_modules/typescript/lib/typescript.js:68456:31` |
| 14.3% |      14 | `resolveObjectTypeMembers`      | `./node_modules/typescript/lib/typescript.js:60465:36` |
| 13.3% |      13 | `createNormalizedTypeReference` | `./node_modules/typescript/lib/typescript.js:63796:41` |
| 10.2% |      10 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:66040:38` |
|  5.1% |       5 | `recursiveTypeRelatedTo`        | `./node_modules/typescript/lib/typescript.js:68323:36` |

##### `StrictEqual_Baseline` (`<unknown>`)

|     % | Samples | Caller                  | Location                                               |
| ----: | ------: | ----------------------- | ------------------------------------------------------ |
| 18.6% |      11 | `bind`                  | `./node_modules/typescript/lib/typescript.js:47793:16` |
|  8.5% |       5 | `nextToken`             | `./node_modules/typescript/lib/typescript.js:33015:21` |
|  3.4% |       2 | `nextTokenWithoutCheck` | `./node_modules/typescript/lib/typescript.js:33008:33` |
|  3.4% |       2 | `inferFromSignatures`   | `./node_modules/typescript/lib/typescript.js:71727:33` |
|  3.4% |       2 | `signatureRelatedTo`    | `./node_modules/typescript/lib/typescript.js:69635:32` |

##### `ToBooleanForBaselineJump` (`<unknown>`)

|    % | Samples | Caller                                       | Location                                               |
| ---: | ------: | -------------------------------------------- | ------------------------------------------------------ |
| 3.4% |       2 | `instantiateTypeWorker`                      | `./node_modules/typescript/lib/typescript.js:66283:33` |
| 3.4% |       2 | `structuredTypeRelatedTo`                    | `./node_modules/typescript/lib/typescript.js:68467:37` |
| 3.4% |       2 | `loadModuleFromSpecificNodeModulesDirectory` | `./node_modules/typescript/lib/typescript.js:45536:52` |
| 3.4% |       2 | `resolveCallExpression`                      | `./node_modules/typescript/lib/typescript.js:78984:33` |
| 1.7% |       1 | `forEachChildRecursively`                    | `./node_modules/typescript/lib/typescript.js:32296:33` |

##### `Call_ReceiverIsNullOrUndefined_Baseline_Compact` (`<unknown>`)

|    % | Samples | Caller                    | Location                                               |
| ---: | ------: | ------------------------- | ------------------------------------------------------ |
| 3.8% |       2 | `instantiateTypeWorker`   | `./node_modules/typescript/lib/typescript.js:66283:33` |
| 3.8% |       2 | `checkExpressionWorker`   | `./node_modules/typescript/lib/typescript.js:82811:33` |
| 3.8% |       2 | `structuredTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:68467:37` |
| 3.8% |       2 | `checkTypeRelatedTo`      | `./node_modules/typescript/lib/typescript.js:67445:30` |
| 3.8% |       2 | `chooseOverload`          | `./node_modules/typescript/lib/typescript.js:78765:28` |

##### `StoreIC_Megamorphic` (`<unknown>`)

|     % | Samples | Caller                              | Location                                               |
| ----: | ------: | ----------------------------------- | ------------------------------------------------------ |
| 12.5% |       5 | `bindEach`                          | `./node_modules/typescript/lib/typescript.js:46419:20` |
| 10.0% |       4 | `bind`                              | `./node_modules/typescript/lib/typescript.js:47793:16` |
|  5.0% |       2 | `parsePropertyAccessExpressionRest` | `./node_modules/typescript/lib/typescript.js:36157:45` |
|  5.0% |       2 | `setParentRecursive`                | `./node_modules/typescript/lib/typescript.js:22701:28` |
|  5.0% |       2 | `parsePrimaryExpression`            | `./node_modules/typescript/lib/typescript.js:36337:34` |

##### `CallFunction_ReceiverIsNullOrUndefined` (`<unknown>`)

|    % | Samples | Caller                      | Location                                               |
| ---: | ------: | --------------------------- | ------------------------------------------------------ |
| 9.1% |       3 | `structuredTypeRelatedTo`   | `./node_modules/typescript/lib/typescript.js:68467:37` |
| 6.1% |       2 | `resolveSignature`          | `./node_modules/typescript/lib/typescript.js:79450:28` |
| 6.1% |       2 | `chooseOverload`            | `./node_modules/typescript/lib/typescript.js:78765:28` |
| 3.0% |       1 | `nextJSDocCommentTextToken` | `./node_modules/typescript/lib/typescript.js:33024:37` |
| 3.0% |       1 | `wrappedFn`                 | `node:internal/errors:535:21`                          |

##### `BaselineOutOfLinePrologue` (`<unknown>`)

|    % | Samples | Caller                                         | Location                                               |
| ---: | ------: | ---------------------------------------------- | ------------------------------------------------------ |
| 9.4% |       3 | `checkPropertyAccessExpressionOrQualifiedName` | `./node_modules/typescript/lib/typescript.js:77201:56` |
| 9.4% |       3 | `some`                                         | `./node_modules/typescript/lib/typescript.js:2794:14`  |
| 6.3% |       2 | `getIndexedAccessTypeOrUndefined`              | `./node_modules/typescript/lib/typescript.js:65149:43` |
| 3.1% |       1 | `parseTagComments`                             | `./node_modules/typescript/lib/typescript.js:38564:32` |
| 3.1% |       1 | `createIdentifier`                             | `./node_modules/typescript/lib/typescript.js:33338:28` |

##### `MapPrototypeGet` (`<unknown>`)

|     % | Samples | Caller                                                   | Location                                               |
| ----: | ------: | -------------------------------------------------------- | ------------------------------------------------------ |
| 18.5% |       5 | `getIntersectionType`                                    | `./node_modules/typescript/lib/typescript.js:64367:31` |
| 11.1% |       3 | `getObjectTypeInstantiation`                             | `./node_modules/typescript/lib/typescript.js:66040:38` |
| 11.1% |       3 | `recursiveTypeRelatedTo`                                 | `./node_modules/typescript/lib/typescript.js:68323:36` |
|  7.4% |       2 | `getPropertyOfType`                                      | `./node_modules/typescript/lib/typescript.js:61994:29` |
|  7.4% |       2 | `getSignatureInstantiationWithoutFillingInTypeArguments` | `./node_modules/typescript/lib/typescript.js:62552:66` |

##### `StringAdd_CheckNone` (`<unknown>`)

|     % | Samples | Caller                       | Location                                               |
| ----: | ------: | ---------------------------- | ------------------------------------------------------ |
| 34.6% |       9 | `instantiateTypeWorker`      | `./node_modules/typescript/lib/typescript.js:66283:33` |
| 15.4% |       4 | `invokeOnce`                 | `./node_modules/typescript/lib/typescript.js:71374:24` |
| 11.5% |       3 | `isRelatedTo`                | `./node_modules/typescript/lib/typescript.js:67753:25` |
|  7.7% |       2 | `getTypeListId`              | `./node_modules/typescript/lib/typescript.js:62753:25` |
|  7.7% |       2 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66040:38` |

##### `Call_ReceiverIsNullOrUndefined` (`<unknown>`)

|    % | Samples | Caller                                  | Location                                               |
| ---: | ------: | --------------------------------------- | ------------------------------------------------------ |
| 8.0% |       2 | `forEachChildInUnionOrIntersectionType` | `./node_modules/typescript/lib/typescript.js:32237:47` |
| 4.0% |       1 | `parseObjectLiteralExpression`          | `./node_modules/typescript/lib/typescript.js:36477:40` |
| 4.0% |       1 | `loader`                                | `./node_modules/typescript/lib/typescript.js:45558:18` |
| 4.0% |       1 | `isTypeRelatedTo`                       | `./node_modules/typescript/lib/typescript.js:67361:27` |
| 4.0% |       1 | `isInAmbientOrTypeNode`                 | `./node_modules/typescript/lib/typescript.js:71925:33` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `AsyncFunctionAwaitResolveClosure` (`<unknown>`)

|     % | Samples | Callee                  | Location                                      |
| ----: | ------: | ----------------------- | --------------------------------------------- |
| 99.7% |   4,670 | `run`                   | `node:internal/modules/esm/module_job:332:12` |
|  0.2% |      11 | `getModuleJobForImport` | `node:internal/modules/esm/loader:319:30`     |
| <0.1% |       1 | `_link`                 | `node:internal/modules/esm/module_job:161:14` |

##### `CallApiCallbackGeneric` (`<unknown>`)

|     % | Samples | Callee                   | Location    |
| ----: | ------: | ------------------------ | ----------- |
| 99.8% |   4,670 | `GeneratorPrototypeNext` | `<unknown>` |
|  0.2% |       9 | `(unknown)`              | `<unknown>` |

##### `GeneratorPrototypeNext` (`<unknown>`)

|     % | Samples | Callee                   | Location                                               |
| ----: | ------: | ------------------------ | ------------------------------------------------------ |
| 99.9% |   4,670 | `(anonymous)`            | `./tsc-run.mjs:1:1`                                    |
|  1.0% |      45 | `getUnmatchedProperties` | `./node_modules/typescript/lib/typescript.js:70992:35` |
|  0.1% |       5 | `LoadIC_Megamorphic`     | `<unknown>`                                            |
| <0.1% |       2 | `(compiler)`             | `<unknown>`                                            |
| <0.1% |       2 | `LoadIC`                 | `<unknown>`                                            |

##### `typeCheckProject` (`./tsc-workload.mjs:3:33`)

|     % | Samples | Callee                             | Location                                                |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------- |
| 68.0% |   3,175 | `getSemanticDiagnostics`           | `./node_modules/typescript/lib/typescript.js:124909:34` |
| 30.5% |   1,423 | `createProgram`                    | `./node_modules/typescript/lib/typescript.js:123840:23` |
|  1.0% |      45 | `(unknown)`                        | `<unknown>`                                             |
|  0.6% |      27 | `getParsedCommandLineOfConfigFile` | `./node_modules/typescript/lib/typescript.js:41625:42`  |
| <0.1% |       1 | `findConfigFile`                   | `./node_modules/typescript/lib/typescript.js:123025:24` |

##### `(anonymous)` (`./tsc-run.mjs:1:1`)

|      % | Samples | Callee             | Location                  |
| -----: | ------: | ------------------ | ------------------------- |
| 100.0% |   4,671 | `typeCheckProject` | `./tsc-workload.mjs:3:33` |

##### `run` (`node:internal/modules/esm/module_job:332:12`)

|      % | Samples | Callee                   | Location    |
| -----: | ------: | ------------------------ | ----------- |
| 100.0% |   4,670 | `CallApiCallbackGeneric` | `<unknown>` |

##### `forEach` (`./node_modules/typescript/lib/typescript.js:2378:17`)

|     % | Samples | Callee               | Location                                                |
| ----: | ------: | -------------------- | ------------------------------------------------------- |
| 67.6% |   2,467 | `checkSourceElement` | `./node_modules/typescript/lib/typescript.js:88199:30`  |
| 23.5% |     858 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:124028:24` |
|  9.2% |     335 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:125932:42` |
|  7.7% |     281 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:124077:30` |
|  6.8% |     247 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:125782:35` |

##### `flatMap` (`./node_modules/typescript/lib/typescript.js:2625:17`)

|      % | Samples | Callee        | Location                                                |
| -----: | ------: | ------------- | ------------------------------------------------------- |
| 100.0% |   3,176 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:124899:76` |
|  <0.1% |       1 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:22094:25`  |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:124967:37`)

|     % | Samples | Callee                             | Location                                                |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------- |
| 92.4% |   2,935 | `getDiagnostics2`                  | `./node_modules/typescript/lib/typescript.js:88635:27`  |
|  7.6% |     240 | `getTypeChecker`                   | `./node_modules/typescript/lib/typescript.js:124848:26` |
| <0.1% |       1 | `getMergedBindAndCheckDiagnostics` | `./node_modules/typescript/lib/typescript.js:124987:44` |

##### `runWithCancellationToken` (`./node_modules/typescript/lib/typescript.js:124947:36`)

|      % | Samples | Callee        | Location                                                |
| -----: | ------: | ------------- | ------------------------------------------------------- |
| 100.0% |   3,176 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:124967:37` |

##### `getSemanticDiagnosticsForFile` (`./node_modules/typescript/lib/typescript.js:124957:41`)

|      % | Samples | Callee                              | Location                                                |
| -----: | ------: | ----------------------------------- | ------------------------------------------------------- |
| 100.0% |   3,175 | `getBindAndCheckDiagnosticsForFile` | `./node_modules/typescript/lib/typescript.js:124963:45` |
|  <0.1% |       1 | `skipTypeChecking`                  | `./node_modules/typescript/lib/typescript.js:22519:26`  |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:124899:76`)

|      % | Samples | Callee                          | Location                                                |
| -----: | ------: | ------------------------------- | ------------------------------------------------------- |
| 100.0% |   3,176 | `getSemanticDiagnosticsForFile` | `./node_modules/typescript/lib/typescript.js:124957:41` |

##### `getBindAndCheckDiagnosticsForFileNoCache` (`./node_modules/typescript/lib/typescript.js:124966:52`)

|      % | Samples | Callee                     | Location                                                |
| -----: | ------: | -------------------------- | ------------------------------------------------------- |
| 100.0% |   3,175 | `runWithCancellationToken` | `./node_modules/typescript/lib/typescript.js:124947:36` |

##### `getAndCacheDiagnostics` (`./node_modules/typescript/lib/typescript.js:125252:34`)

|      % | Samples | Callee                                     | Location                                                |
| -----: | ------: | ------------------------------------------ | ------------------------------------------------------- |
| 100.0% |   3,175 | `getBindAndCheckDiagnosticsForFileNoCache` | `./node_modules/typescript/lib/typescript.js:124966:52` |

##### `getBindAndCheckDiagnosticsForFile` (`./node_modules/typescript/lib/typescript.js:124963:45`)

|      % | Samples | Callee                   | Location                                                |
| -----: | ------: | ------------------------ | ------------------------------------------------------- |
| 100.0% |   3,175 | `getAndCacheDiagnostics` | `./node_modules/typescript/lib/typescript.js:125252:34` |

##### `getDiagnosticsHelper` (`./node_modules/typescript/lib/typescript.js:124895:32`)

|      % | Samples | Callee    | Location                                              |
| -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% |   3,175 | `flatMap` | `./node_modules/typescript/lib/typescript.js:2625:17` |

##### `getSemanticDiagnostics` (`./node_modules/typescript/lib/typescript.js:124909:34`)

|      % | Samples | Callee                 | Location                                                |
| -----: | ------: | ---------------------- | ------------------------------------------------------- |
| 100.0% |   3,175 | `getDiagnosticsHelper` | `./node_modules/typescript/lib/typescript.js:124895:32` |

##### `getDiagnosticsWorker` (`./node_modules/typescript/lib/typescript.js:88656:32`)

|      % | Samples | Callee                                | Location                                               |
| -----: | ------: | ------------------------------------- | ------------------------------------------------------ |
| 100.0% |   2,935 | `checkSourceFileWithEagerDiagnostics` | `./node_modules/typescript/lib/typescript.js:88649:47` |
|  <0.1% |       1 | `ensurePendingDiagnosticWorkComplete` | `./node_modules/typescript/lib/typescript.js:88643:47` |

##### `getDiagnostics2` (`./node_modules/typescript/lib/typescript.js:88635:27`)

|      % | Samples | Callee                 | Location                                               |
| -----: | ------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |   2,936 | `getDiagnosticsWorker` | `./node_modules/typescript/lib/typescript.js:88656:32` |

##### `checkSourceFileWorker` (`./node_modules/typescript/lib/typescript.js:88583:33`)

|     % | Samples | Callee                       | Location                                               |
| ----: | ------: | ---------------------------- | ------------------------------------------------------ |
| 57.6% |   1,691 | `checkDeferredNodes`         | `./node_modules/typescript/lib/typescript.js:88492:30` |
| 42.1% |   1,237 | `forEach`                    | `./node_modules/typescript/lib/typescript.js:2378:17`  |
|  0.2% |       5 | `addLazyDiagnostic`          | `./node_modules/typescript/lib/typescript.js:88652:25` |
|  0.1% |       3 | `checkExternalModuleExports` | `./node_modules/typescript/lib/typescript.js:88158:38` |

##### `checkSourceFile` (`./node_modules/typescript/lib/typescript.js:88552:27`)

|      % | Samples | Callee                  | Location                                               |
| -----: | ------: | ----------------------- | ------------------------------------------------------ |
| 100.0% |   2,936 | `checkSourceFileWorker` | `./node_modules/typescript/lib/typescript.js:88583:33` |

##### `checkSourceFileWithEagerDiagnostics` (`./node_modules/typescript/lib/typescript.js:88649:47`)

|      % | Samples | Callee            | Location                                               |
| -----: | ------: | ----------------- | ------------------------------------------------------ |
| 100.0% |   2,935 | `checkSourceFile` | `./node_modules/typescript/lib/typescript.js:88552:27` |

##### `checkSourceElementWorker` (`./node_modules/typescript/lib/typescript.js:88208:36`)

|     % | Samples | Callee                     | Location                                               |
| ----: | ------: | -------------------------- | ------------------------------------------------------ |
| 76.3% |   2,214 | `checkBlock`               | `./node_modules/typescript/lib/typescript.js:85011:22` |
| 41.5% |   1,205 | `checkVariableDeclaration` | `./node_modules/typescript/lib/typescript.js:85396:36` |
| 41.3% |   1,198 | `checkVariableStatement`   | `./node_modules/typescript/lib/typescript.js:85414:34` |
| 26.7% |     776 | `checkExpressionStatement` | `./node_modules/typescript/lib/typescript.js:85419:36` |
| 17.6% |     511 | `checkClassDeclaration`    | `./node_modules/typescript/lib/typescript.js:86712:33` |

##### `checkSourceElement` (`./node_modules/typescript/lib/typescript.js:88199:30`)

|      % | Samples | Callee                     | Location                                               |
| -----: | ------: | -------------------------- | ------------------------------------------------------ |
| 100.0% |   2,903 | `checkSourceElementWorker` | `./node_modules/typescript/lib/typescript.js:88208:36` |
|  <0.1% |       1 | `checkExpressionStatement` | `./node_modules/typescript/lib/typescript.js:85419:36` |
|  <0.1% |       1 | `checkPropertySignature`   | `./node_modules/typescript/lib/typescript.js:83312:34` |
|  <0.1% |       1 | `(compiler)`               | `<unknown>`                                            |
|  <0.1% |       1 | `checkVariableDeclaration` | `./node_modules/typescript/lib/typescript.js:85396:36` |

##### `checkExpressionWorker` (`./node_modules/typescript/lib/typescript.js:82811:33`)

|     % | Samples | Callee                  | Location                                               |
| ----: | ------: | ----------------------- | ------------------------------------------------------ |
| 90.7% |   2,042 | `checkCallExpression`   | `./node_modules/typescript/lib/typescript.js:79584:31` |
| 28.5% |     641 | `checkObjectLiteral`    | `./node_modules/typescript/lib/typescript.js:76097:30` |
| 18.6% |     418 | `checkExpressionWorker` | `./node_modules/typescript/lib/typescript.js:82811:33` |
| 15.7% |     353 | `checkArrayLiteral`     | `./node_modules/typescript/lib/typescript.js:75934:29` |
| 11.3% |     255 | `checkIdentifier`       | `./node_modules/typescript/lib/typescript.js:74242:27` |

##### `checkBlock` (`./node_modules/typescript/lib/typescript.js:85011:22`)

|     % | Samples | Callee               | Location                                               |
| ----: | ------: | -------------------- | ------------------------------------------------------ |
| 73.6% |   1,629 | `forEach`            | `./node_modules/typescript/lib/typescript.js:2378:17`  |
| 26.3% |     583 | `checkSourceElement` | `./node_modules/typescript/lib/typescript.js:88199:30` |
| <0.1% |       1 | `isModuleBlock`      | `./node_modules/typescript/lib/typescript.js:30374:23` |

##### `SetPrototypeForEach` (`<unknown>`)

|     % | Samples | Callee                 | Location                                               |
| ----: | ------: | ---------------------- | ------------------------------------------------------ |
| 99.9% |   1,689 | `checkDeferredNode`    | `./node_modules/typescript/lib/typescript.js:88499:29` |
|  0.1% |       1 | `StrictEqual_Baseline` | `<unknown>`                                            |

##### `MapPrototypeSet` (`<unknown>`)

|     % | Samples | Callee              | Location    |
| ----: | ------: | ------------------- | ----------- |
| 50.0% |      49 | `node`              | `<unknown>` |
|  5.1% |       5 | `RecordWriteSaveFP` | `<unknown>` |
|  4.1% |       4 | `(compiler)`        | `<unknown>` |
|  4.1% |       4 | `libc.so.6`         | `<unknown>` |

##### `StoreIC_Megamorphic` (`<unknown>`)

|    % | Samples | Callee      | Location    |
| ---: | ------: | ----------- | ----------- |
| 2.5% |       1 | `libc.so.6` | `<unknown>` |
| 2.5% |       1 | `node`      | `<unknown>` |

##### `MapPrototypeGet` (`<unknown>`)

|     % | Samples | Callee                    | Location    |
| ----: | ------: | ------------------------- | ----------- |
| 48.1% |      13 | `FindOrderedHashMapEntry` | `<unknown>` |
| 14.8% |       4 | `(compiler)`              | `<unknown>` |
| 11.1% |       3 | `node`                    | `<unknown>` |
|  7.4% |       2 | `libstdc++.so.6.0.30`     | `<unknown>` |
|  3.7% |       1 | `libc.so.6`               | `<unknown>` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `typeCheckProject` (`./tsc-workload.mjs:3:33`) ← `(anonymous)` (`./tsc-run.mjs:1:1`) ← `GeneratorPrototypeNext` ← `CallApiCallbackGeneric` ← `run` (`node:internal/modules/esm/module_job:332:12`) ← `AsyncFunctionAwaitResolveClosure`

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.5% |      26 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 0.5% |      25 | `libc.so.6` ← `tryFileLookup` (`./node_modules/typescript/lib/typescript.js:44668:23`) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `nodeLoadModuleByRelativeName` (44523:38) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 0.4% |      22 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 0.4% |      22 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8631:22`) ← `fileSystemEntryExists` (8847:35) ← `fileExists` (8869:24) ← `fileExists` (123139:17) ← `tryFileLookup` (44668:23) ← `tryFile` (44659:17) ← `tryExtension` (44654:24) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `nodeLoadModuleByRelativeName` (44523:38) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 0.4% |      21 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 0.4% |      20 | `(compiler)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.3% |      18 | `libc.so.6` ← `closeSync` (`node:fs:516:19`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 0.3% |      18 | `libc.so.6` ← `readSync` (`node:fs:695:18`) ← `tryReadSync` (412:21) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 0.3% |      17 | `libc.so.6` ← `readSync` (`node:fs:695:18`) ← `tryReadSync` (412:21) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 0.3% |      16 | `libc.so.6` ← `closeSync` (`node:fs:516:19`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 0.3% |      16 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8631:22`) ← `fileSystemEntryExists` (8847:35) ← `directoryExists` (8872:29) ← `directoryExists` (123142:22) ← `directoryProbablyExists` (20949:33) ← `loadNodeModuleFromDirectoryWorker` (44923:43) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 0.3% |      15 | `libc.so.6` ← `readSync` (`node:fs:695:18`) ← `tryReadSync` (412:21) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.2% |      13 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8631:22`) ← `fileSystemEntryExists` (8847:35) ← `directoryExists` (8872:29) ← `directoryExists` (123142:22) ← `directoryProbablyExists` (20949:33) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 0.2% |      13 | `libc.so.6` ← `tryFileLookup` (`./node_modules/typescript/lib/typescript.js:44668:23`) ← `tryFile` (44659:17) ← `tryExtension` (44654:24) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.2% |      12 | `libc.so.6` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)` ← `(unknown)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 0.2% |      12 | `libc.so.6` ← `closeSync` (`node:fs:516:19`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 0.2% |      11 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8631:22`) ← `fileSystemEntryExists` (8847:35) ← `fileExists` (8869:24) ← `fileExists` (123139:17) ← `tryFileLookup` (44668:23) ← `tryFile` (44659:17) ← `tryExtension` (44654:24) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0.2% |      11 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `readJsonOrUndefined` (20932:29) ← `readJson` (20939:18) ← `getAutomaticTypeDirectiveNames` (43686:40) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 0.2% |      11 | `checkTypeRelatedTo` (`./node_modules/typescript/lib/typescript.js:67445:30`) ← `isTypeOrBaseIdenticalTo` (71779:35) ← `inferFromMatchingTypes` (71402:36) ← `inferFromTypes` (71184:28) ← `inferFromContravariantTypes` (71429:41) ← `inferFromContravariantTypesIfStrictFunctionTypes` (71434:62) ← `inferFromSignatures` (71727:33) ← `inferFromObjectTypes` (71615:34) ← `invokeOnce` (71374:24) ← `inferFromTypes` (71184:28) ← `inferFromProperties` (71715:33) ← `inferFromObjectTypes` (71615:34) ← `invokeOnce` (71374:24) ← `inferFromTypes` (71184:28) ← `inferTypes` (71175:22) ← `inferTypeArguments` (77951:30) ← `chooseOverload` (78765:28) ← `resolveCall` (78594:23) ← `resolveCallExpression` (78984:33) ← `resolveSignature` (79450:28) ← `getResolvedSignature` (79468:32) ← `checkCallExpression` (79584:31) ← `checkExpressionWorker` (82811:33) ← `checkExpression` (82771:27) ← `checkExpressionForMutableLocation` (82534:45) ← `checkPropertyAssignment` (82547:35) ← `checkObjectLiteral` (76097:30) ← `checkExpressionWorker` (82811:33) ← `checkExpression` (82771:27) ← `checkExpressionWithContextualType` (82417:45) ← `inferTypeArguments` (77951:30) ← `chooseOverload` (78765:28) ← `resolveCall` (78594:23) ← `resolveCallExpression` (78984:33) ← `resolveSignature` (79450:28) ← `getResolvedSignature` (79468:32) ← `checkCallExpression` (79584:31) ← `checkExpressionWorker` (82811:33) ← `checkExpression` (82771:27) ← `checkExpressionCached` (82440:33) ← `checkDeclarationInitializer` (82464:39) ← `getTypeForVariableLikeDeclaration` (58745:45) ← `getWidenedTypeForVariableLikeDeclaration` (59264:52) ← `getTypeOfVariableOrParameterOrPropertyWorker` (59354:56) ← `getTypeOfSymbol` (59663:27) ← `checkVariableLikeDeclaration` (85202:40) ← `checkVariableDeclaration` (85396:36) ← `checkSourceElementWorker` (88208:36) ← `checkSourceElement` (88199:30) ← `forEach` (2378:17) ← `checkVariableDeclarationList` (85407:40) ← `checkVariableStatement` (85414:34) ← `checkSourceElementWorker` (88208:36) ← `checkSourceElement` (88199:30) ← `forEach` (2378:17) ← `checkBlock` (85011:22) ← `checkSourceElementWorker` (88208:36) ← `checkSourceElement` (88199:30) ← `checkFunctionExpressionOrObjectLiteralMethodDeferred` (81135:64) ← `checkDeferredNode` (88499:29) ← `SetPrototypeForEach` ← `checkDeferredNodes` (`./node_modules/typescript/lib/typescript.js:88492:30`) ← `checkSourceFileWorker` (88583:33) ← `checkSourceFile` (88552:27) ← `checkSourceFileWithEagerDiagnostics` (88649:47) ← `getDiagnosticsWorker` (88656:32) ← `getDiagnostics2` (88635:27) ← `(anonymous)` (124967:37) ← `runWithCancellationToken` (124947:36) ← `getBindAndCheckDiagnosticsForFileNoCache` (124966:52) ← `getAndCacheDiagnostics` (125252:34) ← `getBindAndCheckDiagnosticsForFile` (124963:45) ← `getSemanticDiagnosticsForFile` (124957:41) ← `(anonymous)` (124899:76) ← `flatMap` (2625:17) ← `getDiagnosticsHelper` (124895:32) ← `getSemanticDiagnostics` (124909:34) |
| 0.2% |      10 | `libc.so.6` ← `tryStatSync` (`node:fs:389:21`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

# Trace

Recorded 17,386 events over 31.23s.

| Category                 |     % |    Time |  Count |
| ------------------------ | ----: | ------: | -----: |
| Script                   | 93.5% |  29.21s |     20 |
| Compilation              | 52.5% |  16.40s | 16,914 |
| Garbage collection pause |  0.9% | 270.7ms |    449 |
| Other                    | <0.1% |   9.4ms |      3 |

Threads run concurrently, so percentages can sum to more than 100%.

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

Thread spans with the most time, excluding child spans.

|     % |    Time | Count |   Mean |     Max | Span                                                                  |
| ----: | ------: | ----: | -----: | ------: | --------------------------------------------------------------------- |
| 93.5% |  29.21s |    10 |  2.92s |  29.19s | `V8.ExecuteMicroSeconds`                                              |
| 47.0% |  14.69s | 2,084 |  7.1ms | 217.7ms | `V8.RecompileConcurrent`                                              |
|  3.4% |   1.07s | 5,696 |  0.2ms |  31.9ms | `V8.RecompileSynchronous`                                             |
|  1.2% | 371.6ms | 4,394 |  0.1ms |  80.9ms | `V8.CompileCode`                                                      |
|  0.8% | 242.3ms |     3 | 80.8ms | 215.5ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground` |
|  0.6% | 174.0ms | 2,868 |  0.1ms |  14.1ms | `V8.OptimizeCode`                                                     |
|  0.1% |  40.9ms | 1,574 | 26.0µs |   2.1ms | `V8.DeoptimizeCode`                                                   |
|  0.1% |  23.2ms |    76 |  0.3ms |  14.7ms | `V8.CompileScriptMicroSeconds`                                        |
|  0.1% |  19.0ms |   440 | 43.3µs |   4.1ms | `V8.GCIncrementalMarking`                                             |
|  0.1% |  16.5ms |    74 |  0.2ms |   9.5ms | `V8.CompileEvalMicroSeconds`                                          |
| <0.1% |   9.4ms |     3 |  3.1ms |   6.0ms | `V8.GCIncrementalMarkingStart`                                        |
| <0.1% |   6.4ms |    73 |  0.1ms |   1.1ms | `V8.CompileSerializeMicroSeconds`                                     |
| <0.1% |   3.7ms |     1 |  3.7ms |   3.7ms | `V8.SnapshotDeserializeContextMicroSeconds`                           |
| <0.1% |   3.0ms |     1 |  3.0ms |   3.0ms | `V8.SnapshotDeserializeRoSpaceMicroSeconds`                           |
| <0.1% |   2.7ms |     1 |  2.7ms |   2.7ms | `V8.SnapshotDeserializeIsolateMicroSeconds`                           |
| <0.1% |   1.6ms |    73 | 22.0µs |   0.7ms | `V8.CompileDeserializeMicroSeconds`                                   |
| <0.1% |   0.1ms |    10 |  8.1µs |  19.0µs | `V8.Execute`                                                          |
| <0.1% |   0.1ms |     3 | 17.3µs |  31.0µs | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`            |
| <0.1% |  48.0µs |     2 | 24.0µs |  25.0µs | `V8.CompileMicroSeconds`                                              |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|     % |   Time | Count |  Mean |    Max | Span                     |
| ----: | -----: | ----: | ----: | -----: | ------------------------ |
| 93.5% | 29.21s |    10 | 2.92s | 29.19s | `V8.ExecuteMicroSeconds` |
| <0.1% |  0.1ms |    10 | 8.1µs | 19.0µs | `V8.Execute`             |

##### Compilation

|     % |    Time | Count |   Mean |     Max | Span                                |
| ----: | ------: | ----: | -----: | ------: | ----------------------------------- |
| 47.0% |  14.69s | 2,084 |  7.1ms | 217.7ms | `V8.RecompileConcurrent`            |
|  3.4% |   1.07s | 5,696 |  0.2ms |  31.9ms | `V8.RecompileSynchronous`           |
|  1.2% | 371.6ms | 4,394 |  0.1ms |  80.9ms | `V8.CompileCode`                    |
|  0.6% | 174.0ms | 2,868 |  0.1ms |  14.1ms | `V8.OptimizeCode`                   |
|  0.1% |  40.9ms | 1,574 | 26.0µs |   2.1ms | `V8.DeoptimizeCode`                 |
|  0.1% |  23.2ms |    76 |  0.3ms |  14.7ms | `V8.CompileScriptMicroSeconds`      |
|  0.1% |  16.5ms |    74 |  0.2ms |   9.5ms | `V8.CompileEvalMicroSeconds`        |
| <0.1% |   6.4ms |    73 |  0.1ms |   1.1ms | `V8.CompileSerializeMicroSeconds`   |
| <0.1% |   1.6ms |    73 | 22.0µs |   0.7ms | `V8.CompileDeserializeMicroSeconds` |
| <0.1% |  48.0µs |     2 | 24.0µs |  25.0µs | `V8.CompileMicroSeconds`            |

#### Parents

Parent spans with the largest contribution to each span's self time.

##### `V8.ExecuteMicroSeconds`

|      % |   Time | Count |  Mean |    Max | Parent       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 29.21s |    10 | 2.92s | 29.19s | `V8.Execute` |

##### `V8.RecompileSynchronous`

|     % |    Time | Count |  Mean |    Max | Parent                   |
| ----: | ------: | ----: | ----: | -----: | ------------------------ |
| 63.9% | 683.5ms | 2,848 | 0.2ms | 31.9ms | `V8.ExecuteMicroSeconds` |
| 36.1% | 386.5ms | 2,848 | 0.1ms | 16.4ms | `V8.OptimizeCode`        |

##### `V8.CompileCode`

|     % |    Time | Count |  Mean |    Max | Parent                         |
| ----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 71.2% | 264.7ms | 4,292 | 0.1ms | 15.3ms | `V8.ExecuteMicroSeconds`       |
| 28.3% | 105.2ms |    76 | 1.4ms | 80.9ms | `V8.CompileScriptMicroSeconds` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground`

|      % |    Time | Count |   Mean |     Max | Parent                                                     |
| -----: | ------: | ----: | -----: | ------: | ---------------------------------------------------------- |
| 100.0% | 242.3ms |     3 | 80.8ms | 215.5ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular` |

##### `V8.OptimizeCode`

|      % |    Time | Count |  Mean |    Max | Parent                   |
| -----: | ------: | ----: | ----: | -----: | ------------------------ |
| 100.0% | 174.0ms | 2,868 | 0.1ms | 14.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.DeoptimizeCode`

|     % |   Time | Count |   Mean |   Max | Parent                   |
| ----: | -----: | ----: | -----: | ----: | ------------------------ |
| 54.3% | 22.2ms |   678 | 32.8µs | 2.1ms | `V8.DeoptimizeCode`      |
| 45.7% | 18.7ms |   896 | 20.9µs | 0.9ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileScriptMicroSeconds`

|     % |   Time | Count |  Mean |    Max | Parent                   |
| ----: | -----: | ----: | ----: | -----: | ------------------------ |
| 98.9% | 23.0ms |    68 | 0.3ms | 14.7ms | `V8.ExecuteMicroSeconds` |

##### `V8.GCIncrementalMarking`

|      % |   Time | Count |   Mean |   Max | Parent                   |
| -----: | -----: | ----: | -----: | ----: | ------------------------ |
| 100.0% | 19.0ms |   440 | 43.3µs | 4.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileEvalMicroSeconds`

|      % |   Time | Count |  Mean |   Max | Parent           |
| -----: | -----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 16.5ms |    74 | 0.2ms | 9.5ms | `V8.CompileCode` |

##### `V8.GCIncrementalMarkingStart`

|      % |  Time | Count |  Mean |   Max | Parent                   |
| -----: | ----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 9.4ms |     3 | 3.1ms | 6.0ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileSerializeMicroSeconds`

|     % |  Time | Count |  Mean |   Max | Parent                   |
| ----: | ----: | ----: | ----: | ----: | ------------------------ |
| 94.0% | 6.0ms |    67 | 0.1ms | 1.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileDeserializeMicroSeconds`

|      % |  Time | Count |   Mean |   Max | Parent                         |
| -----: | ----: | ----: | -----: | ----: | ------------------------------ |
| 100.0% | 1.6ms |    73 | 22.0µs | 0.7ms | `V8.CompileScriptMicroSeconds` |

##### `V8.Execute`

|     % |   Time | Count |  Mean |   Max | Parent                   |
| ----: | -----: | ----: | ----: | ----: | ------------------------ |
| 19.8% | 16.0µs |     3 | 5.3µs | 6.0µs | `V8.ExecuteMicroSeconds` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`

|      % |  Time | Count |   Mean |    Max | Parent                   |
| -----: | ----: | ----: | -----: | -----: | ------------------------ |
| 100.0% | 0.1ms |     3 | 17.3µs | 31.0µs | `V8.ExecuteMicroSeconds` |

##### `V8.CompileMicroSeconds`

|      % |   Time | Count |   Mean |    Max | Parent           |
| -----: | -----: | ----: | -----: | -----: | ---------------- |
| 100.0% | 48.0µs |     2 | 24.0µs | 25.0µs | `V8.CompileCode` |

### Total time

Thread spans with the most time, including child spans.

|     % |    Time | Count |   Mean |     Max | Span                                                                  |
| ----: | ------: | ----: | -----: | ------: | --------------------------------------------------------------------- |
| 99.8% |  31.18s |    10 |  3.12s |  31.12s | `V8.Execute`                                                          |
| 99.8% |  31.18s |    10 |  3.12s |  31.12s | `V8.ExecuteMicroSeconds`                                              |
| 47.0% |  14.69s | 2,084 |  7.1ms | 217.7ms | `V8.RecompileConcurrent`                                              |
|  3.4% |   1.07s | 5,696 |  0.2ms |  31.9ms | `V8.RecompileSynchronous`                                             |
|  1.8% | 560.5ms | 2,868 |  0.2ms |  19.9ms | `V8.OptimizeCode`                                                     |
|  1.2% | 388.2ms | 4,394 |  0.1ms |  90.5ms | `V8.CompileCode`                                                      |
|  0.8% | 242.3ms |     3 | 80.8ms | 215.6ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`            |
|  0.8% | 242.3ms |     3 | 80.8ms | 215.5ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground` |
|  0.5% | 146.6ms |    76 |  1.9ms | 105.1ms | `V8.CompileScriptMicroSeconds`                                        |
|  0.1% |  40.9ms | 1,574 | 26.0µs |   2.1ms | `V8.DeoptimizeCode`                                                   |
|  0.1% |  19.0ms |   440 | 43.3µs |   4.1ms | `V8.GCIncrementalMarking`                                             |
|  0.1% |  16.5ms |    74 |  0.2ms |   9.5ms | `V8.CompileEvalMicroSeconds`                                          |
| <0.1% |   9.4ms |     3 |  3.1ms |   6.0ms | `V8.GCIncrementalMarkingStart`                                        |
| <0.1% |   6.4ms |    73 |  0.1ms |   1.1ms | `V8.CompileSerializeMicroSeconds`                                     |
| <0.1% |   3.7ms |     1 |  3.7ms |   3.7ms | `V8.SnapshotDeserializeContextMicroSeconds`                           |
| <0.1% |   3.0ms |     1 |  3.0ms |   3.0ms | `V8.SnapshotDeserializeRoSpaceMicroSeconds`                           |
| <0.1% |   2.7ms |     1 |  2.7ms |   2.7ms | `V8.SnapshotDeserializeIsolateMicroSeconds`                           |
| <0.1% |   1.6ms |    73 | 22.0µs |   0.7ms | `V8.CompileDeserializeMicroSeconds`                                   |
| <0.1% |  48.0µs |     2 | 24.0µs |  25.0µs | `V8.CompileMicroSeconds`                                              |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Script

|     % |   Time | Count |  Mean |    Max | Span                     |
| ----: | -----: | ----: | ----: | -----: | ------------------------ |
| 99.8% | 31.18s |    10 | 3.12s | 31.12s | `V8.Execute`             |
| 99.8% | 31.18s |    10 | 3.12s | 31.12s | `V8.ExecuteMicroSeconds` |

##### Compilation

|     % |    Time | Count |   Mean |     Max | Span                                |
| ----: | ------: | ----: | -----: | ------: | ----------------------------------- |
| 47.0% |  14.69s | 2,084 |  7.1ms | 217.7ms | `V8.RecompileConcurrent`            |
|  3.4% |   1.07s | 5,696 |  0.2ms |  31.9ms | `V8.RecompileSynchronous`           |
|  1.8% | 560.5ms | 2,868 |  0.2ms |  19.9ms | `V8.OptimizeCode`                   |
|  1.2% | 388.2ms | 4,394 |  0.1ms |  90.5ms | `V8.CompileCode`                    |
|  0.5% | 146.6ms |    76 |  1.9ms | 105.1ms | `V8.CompileScriptMicroSeconds`      |
|  0.1% |  40.9ms | 1,574 | 26.0µs |   2.1ms | `V8.DeoptimizeCode`                 |
|  0.1% |  16.5ms |    74 |  0.2ms |   9.5ms | `V8.CompileEvalMicroSeconds`        |
| <0.1% |   6.4ms |    73 |  0.1ms |   1.1ms | `V8.CompileSerializeMicroSeconds`   |
| <0.1% |   1.6ms |    73 | 22.0µs |   0.7ms | `V8.CompileDeserializeMicroSeconds` |
| <0.1% |  48.0µs |     2 | 24.0µs |  25.0µs | `V8.CompileMicroSeconds`            |

#### Parents

Parent spans with the largest contribution to each span's total time.

##### `V8.Execute`

|    % |   Time | Count |   Mean |    Max | Parent                   |
| ---: | -----: | ----: | -----: | -----: | ------------------------ |
| 0.1% | 42.6ms |     3 | 14.2ms | 42.4ms | `V8.ExecuteMicroSeconds` |

##### `V8.ExecuteMicroSeconds`

|      % |   Time | Count |  Mean |    Max | Parent       |
| -----: | -----: | ----: | ----: | -----: | ------------ |
| 100.0% | 31.18s |    10 | 3.12s | 31.12s | `V8.Execute` |

##### `V8.RecompileSynchronous`

|     % |    Time | Count |  Mean |    Max | Parent                   |
| ----: | ------: | ----: | ----: | -----: | ------------------------ |
| 63.9% | 683.5ms | 2,848 | 0.2ms | 31.9ms | `V8.ExecuteMicroSeconds` |
| 36.1% | 386.5ms | 2,848 | 0.1ms | 16.4ms | `V8.OptimizeCode`        |

##### `V8.OptimizeCode`

|      % |    Time | Count |  Mean |    Max | Parent                   |
| -----: | ------: | ----: | ----: | -----: | ------------------------ |
| 100.0% | 560.5ms | 2,868 | 0.2ms | 19.9ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileCode`

|     % |    Time | Count |  Mean |    Max | Parent                         |
| ----: | ------: | ----: | ----: | -----: | ------------------------------ |
| 68.2% | 264.7ms | 4,292 | 0.1ms | 15.3ms | `V8.ExecuteMicroSeconds`       |
| 31.4% | 121.7ms |    76 | 1.6ms | 90.5ms | `V8.CompileScriptMicroSeconds` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`

|      % |    Time | Count |   Mean |     Max | Parent                   |
| -----: | ------: | ----: | -----: | ------: | ------------------------ |
| 100.0% | 242.3ms |     3 | 80.8ms | 215.6ms | `V8.ExecuteMicroSeconds` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground`

|      % |    Time | Count |   Mean |     Max | Parent                                                     |
| -----: | ------: | ----: | -----: | ------: | ---------------------------------------------------------- |
| 100.0% | 242.3ms |     3 | 80.8ms | 215.5ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular` |

##### `V8.CompileScriptMicroSeconds`

|     % |    Time | Count |  Mean |     Max | Parent                   |
| ----: | ------: | ----: | ----: | ------: | ------------------------ |
| 98.2% | 144.0ms |    68 | 2.1ms | 105.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.DeoptimizeCode`

|      % |   Time | Count |   Mean |   Max | Parent                   |
| -----: | -----: | ----: | -----: | ----: | ------------------------ |
| 100.0% | 40.9ms |   896 | 45.7µs | 2.1ms | `V8.ExecuteMicroSeconds` |
|  54.3% | 22.2ms |   678 | 32.8µs | 2.1ms | `V8.DeoptimizeCode`      |

##### `V8.GCIncrementalMarking`

|      % |   Time | Count |   Mean |   Max | Parent                   |
| -----: | -----: | ----: | -----: | ----: | ------------------------ |
| 100.0% | 19.0ms |   440 | 43.3µs | 4.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileEvalMicroSeconds`

|      % |   Time | Count |  Mean |   Max | Parent           |
| -----: | -----: | ----: | ----: | ----: | ---------------- |
| 100.0% | 16.5ms |    74 | 0.2ms | 9.5ms | `V8.CompileCode` |

##### `V8.GCIncrementalMarkingStart`

|      % |  Time | Count |  Mean |   Max | Parent                   |
| -----: | ----: | ----: | ----: | ----: | ------------------------ |
| 100.0% | 9.4ms |     3 | 3.1ms | 6.0ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileSerializeMicroSeconds`

|     % |  Time | Count |  Mean |   Max | Parent                   |
| ----: | ----: | ----: | ----: | ----: | ------------------------ |
| 94.0% | 6.0ms |    67 | 0.1ms | 1.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileDeserializeMicroSeconds`

|      % |  Time | Count |   Mean |   Max | Parent                         |
| -----: | ----: | ----: | -----: | ----: | ------------------------------ |
| 100.0% | 1.6ms |    73 | 22.0µs | 0.7ms | `V8.CompileScriptMicroSeconds` |

##### `V8.CompileMicroSeconds`

|      % |   Time | Count |   Mean |    Max | Parent           |
| -----: | -----: | ----: | -----: | -----: | ---------------- |
| 100.0% | 48.0µs |     2 | 24.0µs | 25.0µs | `V8.CompileCode` |

#### Children

Child spans with the largest contribution to each span's total time.

##### `V8.Execute`

|      % |   Time | Count |  Mean |    Max | Child                    |
| -----: | -----: | ----: | ----: | -----: | ------------------------ |
| 100.0% | 31.18s |    10 | 3.12s | 31.12s | `V8.ExecuteMicroSeconds` |

##### `V8.ExecuteMicroSeconds`

|    % |    Time | Count |   Mean |     Max | Child                                                      |
| ---: | ------: | ----: | -----: | ------: | ---------------------------------------------------------- |
| 2.2% | 683.5ms | 2,848 |  0.2ms |  31.9ms | `V8.RecompileSynchronous`                                  |
| 1.8% | 560.5ms | 2,868 |  0.2ms |  19.9ms | `V8.OptimizeCode`                                          |
| 0.8% | 264.7ms | 4,292 |  0.1ms |  15.3ms | `V8.CompileCode`                                           |
| 0.8% | 242.3ms |     3 | 80.8ms | 215.6ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular` |
| 0.5% | 144.0ms |    68 |  2.1ms | 105.1ms | `V8.CompileScriptMicroSeconds`                             |

##### `V8.OptimizeCode`

|     % |    Time | Count |  Mean |    Max | Child                     |
| ----: | ------: | ----: | ----: | -----: | ------------------------- |
| 69.0% | 386.5ms | 2,848 | 0.1ms | 16.4ms | `V8.RecompileSynchronous` |

##### `V8.CompileCode`

|     % |   Time | Count |   Mean |    Max | Child                        |
| ----: | -----: | ----: | -----: | -----: | ---------------------------- |
|  4.3% | 16.5ms |    74 |  0.2ms |  9.5ms | `V8.CompileEvalMicroSeconds` |
| <0.1% | 48.0µs |     2 | 24.0µs | 25.0µs | `V8.CompileMicroSeconds`     |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`

|      % |    Time | Count |   Mean |     Max | Child                                                                 |
| -----: | ------: | ----: | -----: | ------: | --------------------------------------------------------------------- |
| 100.0% | 242.3ms |     3 | 80.8ms | 215.5ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground` |

##### `V8.CompileScriptMicroSeconds`

|     % |    Time | Count |   Mean |    Max | Child                               |
| ----: | ------: | ----: | -----: | -----: | ----------------------------------- |
| 83.1% | 121.7ms |    76 |  1.6ms | 90.5ms | `V8.CompileCode`                    |
|  1.1% |   1.6ms |    73 | 22.0µs |  0.7ms | `V8.CompileDeserializeMicroSeconds` |

##### `V8.DeoptimizeCode`

|     % |   Time | Count |   Mean |   Max | Child               |
| ----: | -----: | ----: | -----: | ----: | ------------------- |
| 54.3% | 22.2ms |   678 | 32.8µs | 2.1ms | `V8.DeoptimizeCode` |

#### Longest instances

Instances of each span with the most time.

##### `V8.Execute`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 99.8% | 31.12s | 109.3ms |
|  0.1% | 42.4ms |  65.0ms |
|  0.1% | 42.4ms |  65.0ms |
|  0.1% | 19.8ms |  33.3ms |
| <0.1% |  0.9ms |  31.23s |

##### `V8.ExecuteMicroSeconds`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 99.8% | 31.12s | 109.3ms |
|  0.1% | 42.4ms |  65.0ms |
|  0.1% | 42.4ms |  65.0ms |
|  0.1% | 19.8ms |  33.3ms |
| <0.1% |  0.9ms |  31.23s |

##### `V8.RecompileConcurrent`

|    % |    Time |  Start |
| ---: | ------: | -----: |
| 1.5% | 217.7ms | 22.66s |
| 1.2% | 181.1ms | 18.23s |
| 1.2% | 171.4ms |  6.63s |
| 1.0% | 141.7ms |  4.91s |
| 0.9% | 127.8ms |  8.80s |

##### `V8.RecompileSynchronous`

|    % |   Time |  Start |
| ---: | -----: | -----: |
| 3.0% | 31.9ms | 27.94s |
| 2.6% | 28.1ms | 14.00s |
| 1.5% | 16.4ms | 14.13s |
| 1.4% | 15.1ms |  5.32s |
| 1.1% | 11.4ms |  9.81s |

##### `V8.OptimizeCode`

|    % |   Time |  Start |
| ---: | -----: | -----: |
| 3.6% | 19.9ms |  8.24s |
| 2.9% | 16.4ms | 14.13s |
| 2.6% | 14.4ms |  5.36s |
| 2.5% | 14.2ms | 11.98s |
| 1.9% | 10.7ms |  7.60s |

##### `V8.CompileCode`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 23.3% | 90.5ms | 189.1ms |
|  3.9% | 15.3ms |   4.23s |
|  2.8% | 10.8ms | 438.4ms |
|  1.8% |  7.2ms |   5.01s |
|  1.3% |  5.1ms |   4.21s |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`

|     % |    Time |  Start |
| ----: | ------: | -----: |
| 89.0% | 215.6ms | 22.66s |
|  9.5% |  23.1ms |  7.96s |
|  1.5% |   3.7ms |  1.40s |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground`

|     % |    Time |  Start |
| ----: | ------: | -----: |
| 89.0% | 215.5ms | 22.66s |
|  9.5% |  23.1ms |  7.96s |
|  1.5% |   3.7ms |  1.40s |

##### `V8.CompileScriptMicroSeconds`

|     % |    Time |   Start |
| ----: | ------: | ------: |
| 71.7% | 105.1ms | 174.5ms |
|  2.3% |   3.4ms |  70.9ms |
|  2.3% |   3.4ms |  90.8ms |
|  1.7% |   2.5ms |  44.0ms |
|  1.7% |   2.4ms |  82.5ms |

##### `V8.DeoptimizeCode`

|    % |  Time | Start |
| ---: | ----: | ----: |
| 5.2% | 2.1ms | 8.85s |
| 5.1% | 2.1ms | 8.85s |
| 4.9% | 2.0ms | 6.01s |
| 4.8% | 2.0ms | 6.01s |
| 2.3% | 0.9ms | 5.75s |

##### `V8.GCIncrementalMarking`

|     % |  Time |  Start |
| ----: | ----: | -----: |
| 21.3% | 4.1ms | 22.54s |
| 10.1% | 1.9ms |  7.87s |
|  7.5% | 1.4ms |  7.91s |
|  4.7% | 0.9ms |  7.88s |
|  3.2% | 0.6ms | 22.51s |

##### `V8.CompileEvalMicroSeconds`

|     % |  Time |   Start |
| ----: | ----: | ------: |
| 57.8% | 9.5ms | 270.0ms |
|  3.1% | 0.5ms |  87.7ms |
|  2.3% | 0.4ms |  77.5ms |
|  2.3% | 0.4ms |  94.9ms |
|  2.2% | 0.4ms |  54.3ms |

##### `V8.GCIncrementalMarkingStart`

|     % |  Time |  Start |
| ----: | ----: | -----: |
| 63.8% | 6.0ms | 22.51s |
| 30.4% | 2.8ms |  7.85s |
|  5.7% | 0.5ms |  1.39s |

##### `V8.CompileSerializeMicroSeconds`

|     % |  Time |  Start |
| ----: | ----: | -----: |
| 17.1% | 1.1ms | 46.5ms |
|  8.2% | 0.5ms | 48.9ms |
|  6.7% | 0.4ms | 75.0ms |
|  6.1% | 0.4ms | 84.9ms |
|  3.9% | 0.2ms | 77.9ms |

##### `V8.SnapshotDeserializeContextMicroSeconds`

|      % |  Time |  Start |
| -----: | ----: | -----: |
| 100.0% | 3.7ms | 28.8ms |

##### `V8.SnapshotDeserializeRoSpaceMicroSeconds`

|      % |  Time | Start |
| -----: | ----: | ----: |
| 100.0% | 3.0ms | 3.2ms |

##### `V8.SnapshotDeserializeIsolateMicroSeconds`

|      % |  Time | Start |
| -----: | ----: | ----: |
| 100.0% | 2.7ms | 7.3ms |

##### `V8.CompileDeserializeMicroSeconds`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 40.9% |  0.7ms |  90.8ms |
| 12.3% |  0.2ms | 100.8ms |
|  7.6% |  0.1ms | 287.4ms |
|  2.8% | 45.0µs |  95.8ms |
|  2.0% | 32.0µs |  44.0ms |

##### `V8.CompileMicroSeconds`

|     % |   Time |   Start |
| ----: | -----: | ------: |
| 52.1% | 25.0µs | 108.4ms |
| 47.9% | 23.0µs |  59.9ms |

### Count

Thread spans with the most occurrences recorded.

|     % | Count | Span                                                                  |
| ----: | ----: | --------------------------------------------------------------------- |
| 32.8% | 5,696 | `V8.RecompileSynchronous`                                             |
| 25.3% | 4,394 | `V8.CompileCode`                                                      |
| 16.5% | 2,868 | `V8.OptimizeCode`                                                     |
| 12.0% | 2,084 | `V8.RecompileConcurrent`                                              |
|  9.1% | 1,574 | `V8.DeoptimizeCode`                                                   |
|  2.5% |   440 | `V8.GCIncrementalMarking`                                             |
|  0.4% |    76 | `V8.CompileScriptMicroSeconds`                                        |
|  0.4% |    74 | `V8.CompileEvalMicroSeconds`                                          |
|  0.4% |    73 | `V8.CompileDeserializeMicroSeconds`                                   |
|  0.4% |    73 | `V8.CompileSerializeMicroSeconds`                                     |
|  0.1% |    10 | `V8.Execute`                                                          |
|  0.1% |    10 | `V8.ExecuteMicroSeconds`                                              |
| <0.1% |     3 | `V8.GCIncrementalMarkingStart`                                        |
| <0.1% |     3 | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`            |
| <0.1% |     3 | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground` |
| <0.1% |     2 | `V8.CompileMicroSeconds`                                              |
| <0.1% |     1 | `V8.SnapshotDeserializeRoSpaceMicroSeconds`                           |
| <0.1% |     1 | `V8.SnapshotDeserializeIsolateMicroSeconds`                           |
| <0.1% |     1 | `V8.SnapshotDeserializeContextMicroSeconds`                           |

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
| 32.8% | 5,696 | `V8.RecompileSynchronous`           |
| 25.3% | 4,394 | `V8.CompileCode`                    |
| 16.5% | 2,868 | `V8.OptimizeCode`                   |
| 12.0% | 2,084 | `V8.RecompileConcurrent`            |
|  9.1% | 1,574 | `V8.DeoptimizeCode`                 |
|  0.4% |    76 | `V8.CompileScriptMicroSeconds`      |
|  0.4% |    74 | `V8.CompileEvalMicroSeconds`        |
|  0.4% |    73 | `V8.CompileDeserializeMicroSeconds` |
|  0.4% |    73 | `V8.CompileSerializeMicroSeconds`   |
| <0.1% |     2 | `V8.CompileMicroSeconds`            |
