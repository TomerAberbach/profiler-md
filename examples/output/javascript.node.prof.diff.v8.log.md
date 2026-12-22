# Sampling profile diff

Collected 4,366 → 5,442 samples (+1,076 samples, +24.6%) in a 27.95s → 31.23s recording.

| Category           | Change | Delta |             % |       Samples |
| ------------------ | -----: | ----: | ------------: | ------------: |
| Native             | +20.2% |  +499 | 56.7% → 54.7% | 2,476 → 2,975 |
| Third-party        | +47.3% |  +419 | 20.3% → 24.0% |   885 → 1,304 |
| Garbage collector  | +23.7% |  +133 |         12.8% |     561 → 694 |
| Compiler           |  +6.2% |   +27 |  10.0% → 8.5% |     437 → 464 |
| Regular expression | -50.0% |    -2 |  0.1% → <0.1% |         4 → 2 |
| Standard library   | -50.0% |    -1 |         <0.1% |         2 → 1 |
| Idle               |   0.0% |     0 |         <0.1% |             1 |
| Unknown            |    new |    +1 |  0.0% → <0.1% |         0 → 1 |

Paths starting with `./` or `../` are relative to `/zod/`.

Call stacks missing their outermost callers account for 1.0% of the samples collected.

`…` stands for omitted frames. `truncated` stands for missing outermost callers.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 3,754 → 4,682 samples (86.0%) AsyncFunctionAwaitResolveClosure
│   ├── … 3,745 → 4,670 samples (85.8%) GeneratorPrototypeNext
│   │   ├── 3,697 → 4,611 samples (84.7%) (anonymous) at ./tsc-run.mjs:1:1
│   │   │   └── 3,697 → 4,611 samples (84.7%) typeCheckProject at ./tsc-workload.mjs:3:33
│   │   │       ├── … 2,296 → 3,114 samples (52.6% → 57.2%) (anonymous) at ./node_modules/typescript/lib/typescript.js:123385:37 → 124967:37
│   │   │       │   ├── … 2,101 → 2,872 samples (48.1% → 52.8%) checkSourceFileWorker at ./node_modules/typescript/lib/typescript.js:87270:33 → 88583:33
│   │   │       │   │   ├── … 1,169 → 1,660 samples (26.8% → 30.5%) checkDeferredNode at ./node_modules/typescript/lib/typescript.js:87186:29 → 88499:29
│   │   │       │   │   │   ├── 335 → 540 samples (7.7% → 9.9%) checkSourceElementWorker at 86895:36 → 88208:36
│   │   │       │   │   │   │   ├── … 165 → 271 samples (3.8% → 5.0%) checkVariableDeclaration at ./node_modules/typescript/lib/typescript.js:84101:36 → 85396:36
│   │   │       │   │   │   │   │   └── 164 → 269 samples (3.8% → 4.9%) checkVariableLikeDeclaration at 83907:40 → 85202:40
│   │   │       │   │   │   │   │       ├── … 110 → 187 samples (2.5% → 3.4%) checkExpressionWorker at ./node_modules/typescript/lib/typescript.js:81516:33 → 82811:33
│   │   │       │   │   │   │   │       │   ├── … 82 → 125 samples (1.9% → 2.3%) chooseOverload at ./node_modules/typescript/lib/typescript.js:77470:28 → 78765:28
│   │   │       │   │   │   │   │       │   │   └── 78 → 118 samples (1.8% → 2.2%) inferTypeArguments at 76656:30 → 77951:30
│   │   │       │   │   │   │   │       │   │       ├── 38 → 55 samples (0.9% → 1.0%) inferTypes at 69892:22 → 71175:22
│   │   │       │   │   │   │   │       │   │       │   └── 38 → 55 samples (0.9% → 1.0%) inferFromTypes at 69901:28 → 71184:28
│   │   │       │   │   │   │   │       │   │       │       ├── … 0 → 5 samples (0.0% → 0.1%, self 9.4% → 10.8% globally) LoadIC_Megamorphic
│   │   │       │   │   │   │   │       │   │       │       └── 27 → 34 samples (0.6%) 9 more callees, led by (0.5%) inferFromMatchingTypes at ./node_modules/typescript/lib/typescript.js:70119:36 → 71402:36
│   │   │       │   │   │   │   │       │   │       └── 39 → 63 samples (0.9% → 1.2%) 7 more callees, led by (0.9% → 1.1%) getInferredType at 70533:27 → 71816:27
│   │   │       │   │   │   │   │       │   └── 14 → 35 samples (0.3% → 0.6%) 12 more callees, led by (0.1%) checkPropertyAccessExpressionOrQualifiedName at 75918:56 → 77201:56
│   │   │       │   │   │   │   │       └── 53 → 78 samples (1.2% → 1.4%) 6 more callees, led by (0.6% → 0.8%) checkExpressionCached at 81145:33 → 82440:33
│   │   │       │   │   │   │   └── 170 → 269 samples (3.9% → 4.9%) 16 more callees, led by (2.5% → 3.0%) checkExpressionStatement at ./node_modules/typescript/lib/typescript.js:84124:36 → 85419:36
│   │   │       │   │   │   └── 834 → 1,120 samples (19.1% → 20.6%) 9 more callees, led by (18.9% → 20.4%) checkFunctionExpressionOrObjectLiteralMethodDeferred at 79840:64 → 81135:64
│   │   │       │   │   └── 931 → 1,202 samples (21.3% → 22.1%) forEach at 2365:17 → 2378:17
│   │   │       │   │       ├── … 898 → 1,169 samples (20.6% → 21.5%) checkSourceElement at ./node_modules/typescript/lib/typescript.js:86886:30 → 88199:30
│   │   │       │   │       │   └── … 894 → 1,167 samples (20.5% → 21.4%) checkSourceElementWorker at ./node_modules/typescript/lib/typescript.js:86895:36 → 88208:36
│   │   │       │   │       │       └── 894 → 1,167 samples (20.5% → 21.4%) 37 more callees, led by (6.2% → 6.5%) checkVariableDeclaration at 84101:36 → 85396:36
│   │   │       │   │       └── … 17 → 18 samples (0.4% → 0.3%) checkParameter at ./node_modules/typescript/lib/typescript.js:81674:26 → 82969:26
│   │   │       │   └── … 186 → 234 samples (4.3%) bind at ./node_modules/typescript/lib/typescript.js:46600:16 → 47793:16
│   │   │       │       ├── … 1 → 4 samples (<0.1% → 0.1%, self 0.8% → 0.7% globally) StoreIC_Megamorphic
│   │   │       │       └── 177 → 221 samples (4.1%) 20 more callees, led by (1.8% → 1.9%) bindWorker at ./node_modules/typescript/lib/typescript.js:46663:22 → 47856:22
│   │   │       ├── 1,332 → 1,423 samples (30.5% → 26.1%) createProgram at ./node_modules/typescript/lib/typescript.js:122262:23 → 123840:23
│   │   │       │   ├── 1,101 → 1,139 samples (25.2% → 20.9%) forEach at 2365:17 → 2378:17
│   │   │       │   │   └── 1,101 → 1,139 samples (25.2% → 20.9%) 5 more callees, led by (11.8% → 8.8%) (anonymous) at 122449:24 → 124028:24
│   │   │       │   └── 231 → 284 samples (5.3% → 5.2%) 6 more callees, led by (4.4% → 4.2%) processTypeReferenceDirective at 124232:41 → 125814:41
│   │   │       └── 67 → 73 samples (1.5% → 1.3%) 4 more callees, led by (1.0% → 0.8%) (unknown)
│   │   └── 48 → 57 samples (1.1% → 1.0%) 16 more callees, led by (0.9% → 0.8%) getUnmatchedProperties at ./node_modules/typescript/lib/typescript.js:69709:35 → 70992:35
│   └── … 1 → 5 samples (<0.1% → 0.1%, self 10.0% → 8.5% globally) (compiler)
├── 561 → 694 samples (12.8%) (garbage collector)
├── 1 → 4 samples (<0.1% → 0.1%, self 4.8% → 5.1% globally) node
└── 50 → 62 samples (1.1%) 5 more root frames, led by (1.0%) truncated
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |     Samples | Function                                          | Location                                                          |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------- | ----------------------------------------------------------------- |
|  +43.4% |  +178 |  9.4% → 10.8% |   410 → 588 | `LoadIC_Megamorphic`                              | `<unknown>`                                                       |
|  +23.7% |  +133 |         12.8% |   561 → 694 | `(garbage collector)`                             | `<unknown>`                                                       |
|  +32.9% |   +69 |   4.8% → 5.1% |   210 → 279 | `node`                                            | `<unknown>`                                                       |
|   +5.2% |   +51 | 22.4% → 18.9% | 980 → 1,031 | `libc.so.6`                                       | `<unknown>`                                                       |
| +168.4% |   +32 |   0.4% → 0.9% |     19 → 51 | `checkTypeRelatedTo`                              | `./node_modules/typescript/lib/typescript.js:66185:30 → 67445:30` |
|   +6.2% |   +27 |  10.0% → 8.5% |   437 → 464 | `(compiler)`                                      | `<unknown>`                                                       |
|  +26.5% |   +22 |          1.9% |    83 → 105 | `LoadIC`                                          | `<unknown>`                                                       |
|  +51.3% |   +20 |   0.9% → 1.1% |     39 → 59 | `StrictEqual_Baseline`                            | `<unknown>`                                                       |
| +105.6% |   +19 |   0.4% → 0.7% |     18 → 37 | `getObjectTypeInstantiation`                      | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
|  +51.4% |   +18 |   0.8% → 1.0% |     35 → 53 | `Call_ReceiverIsNullOrUndefined_Baseline_Compact` | `<unknown>`                                                       |
| +750.0% |   +15 |  <0.1% → 0.3% |      2 → 17 | `getMappedType`                                   | `./node_modules/typescript/lib/typescript.js:64652:25 → 65907:25` |
|  +63.6% |   +14 |   0.5% → 0.7% |     22 → 36 | `MapPrototypeSet`                                 | `<unknown>`                                                       |
|  +60.0% |   +12 |   0.5% → 0.6% |     20 → 32 | `BaselineOutOfLinePrologue`                       | `<unknown>`                                                       |
| +133.3% |   +12 |   0.2% → 0.4% |      9 → 21 | `StoreIC`                                         | `<unknown>`                                                       |
| +500.0% |   +10 |  <0.1% → 0.2% |      2 → 12 | `some`                                            | `./node_modules/typescript/lib/typescript.js:2781:14 → 2794:14`   |
|  +56.3% |    +9 |   0.4% → 0.5% |     16 → 25 | `Call_ReceiverIsNullOrUndefined`                  | `<unknown>`                                                       |
|  +44.4% |    +8 |   0.4% → 0.5% |     18 → 26 | `StringAdd_CheckNone`                             | `<unknown>`                                                       |
| +400.0% |    +8 |  <0.1% → 0.2% |      2 → 10 | `propertiesRelatedTo`                             | `./node_modules/typescript/lib/typescript.js:68073:33 → 69333:33` |
| +233.3% |    +7 |   0.1% → 0.2% |      3 → 10 | `StringSubstring`                                 | `<unknown>`                                                       |
|  +13.5% |    +7 |   1.2% → 1.1% |     52 → 59 | `ToBooleanForBaselineJump`                        | `<unknown>`                                                       |

##### Native

|  Change | Delta |             % |     Samples | Function                                          | Location    |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------- | ----------- |
|  +43.4% |  +178 |  9.4% → 10.8% |   410 → 588 | `LoadIC_Megamorphic`                              | `<unknown>` |
|  +32.9% |   +69 |   4.8% → 5.1% |   210 → 279 | `node`                                            | `<unknown>` |
|   +5.2% |   +51 | 22.4% → 18.9% | 980 → 1,031 | `libc.so.6`                                       | `<unknown>` |
|  +26.5% |   +22 |          1.9% |    83 → 105 | `LoadIC`                                          | `<unknown>` |
|  +51.3% |   +20 |   0.9% → 1.1% |     39 → 59 | `StrictEqual_Baseline`                            | `<unknown>` |
|  +51.4% |   +18 |   0.8% → 1.0% |     35 → 53 | `Call_ReceiverIsNullOrUndefined_Baseline_Compact` | `<unknown>` |
|  +63.6% |   +14 |   0.5% → 0.7% |     22 → 36 | `MapPrototypeSet`                                 | `<unknown>` |
|  +60.0% |   +12 |   0.5% → 0.6% |     20 → 32 | `BaselineOutOfLinePrologue`                       | `<unknown>` |
| +133.3% |   +12 |   0.2% → 0.4% |      9 → 21 | `StoreIC`                                         | `<unknown>` |
|  +56.3% |    +9 |   0.4% → 0.5% |     16 → 25 | `Call_ReceiverIsNullOrUndefined`                  | `<unknown>` |
|  +44.4% |    +8 |   0.4% → 0.5% |     18 → 26 | `StringAdd_CheckNone`                             | `<unknown>` |
| +233.3% |    +7 |   0.1% → 0.2% |      3 → 10 | `StringSubstring`                                 | `<unknown>` |
|  +13.5% |    +7 |   1.2% → 1.1% |     52 → 59 | `ToBooleanForBaselineJump`                        | `<unknown>` |
|   +6.0% |    +6 |   2.3% → 1.9% |   100 → 106 | `FindOrderedHashMapEntry`                         | `<unknown>` |
| +600.0% |    +6 |  <0.1% → 0.1% |       1 → 7 | `StoreFastElementIC_NoTransitionGrowAndHandleCOW` | `<unknown>` |
|  +15.2% |    +5 |   0.8% → 0.7% |     33 → 38 | `StoreIC_Megamorphic`                             | `<unknown>` |
|  +33.3% |    +5 |   0.3% → 0.4% |     15 → 20 | `LoadICBaseline`                                  | `<unknown>` |
|  +17.9% |    +5 |          0.6% |     28 → 33 | `CallFunction_ReceiverIsNullOrUndefined`          | `<unknown>` |
|  +62.5% |    +5 |          0.2% |      8 → 13 | `RecordWriteSaveFP`                               | `<unknown>` |
|  +55.6% |    +5 |   0.2% → 0.3% |      9 → 14 | `BitwiseAndSmi_Baseline`                          | `<unknown>` |

##### Third-party

|  Change | Delta |            % | Samples | Function                        | Location                                                          |
| ------: | ----: | -----------: | ------: | ------------------------------- | ----------------------------------------------------------------- |
| +168.4% |   +32 |  0.4% → 0.9% | 19 → 51 | `checkTypeRelatedTo`            | `./node_modules/typescript/lib/typescript.js:66185:30 → 67445:30` |
| +105.6% |   +19 |  0.4% → 0.7% | 18 → 37 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
| +750.0% |   +15 | <0.1% → 0.3% |  2 → 17 | `getMappedType`                 | `./node_modules/typescript/lib/typescript.js:64652:25 → 65907:25` |
| +500.0% |   +10 | <0.1% → 0.2% |  2 → 12 | `some`                          | `./node_modules/typescript/lib/typescript.js:2781:14 → 2794:14`   |
| +400.0% |    +8 | <0.1% → 0.2% |  2 → 10 | `propertiesRelatedTo`           | `./node_modules/typescript/lib/typescript.js:68073:33 → 69333:33` |
| +150.0% |    +6 |  0.1% → 0.2% |  4 → 10 | `structuredTypeRelatedToWorker` | `./node_modules/typescript/lib/typescript.js:67277:43 → 68537:43` |
| +600.0% |    +6 | <0.1% → 0.1% |   1 → 7 | `getTypeAtFlowNode`             | `./node_modules/typescript/lib/typescript.js:71660:31 → 72943:31` |
| +300.0% |    +6 | <0.1% → 0.1% |   2 → 8 | `instantiateSignature`          | `./node_modules/typescript/lib/typescript.js:64733:32 → 65988:32` |
| +200.0% |    +6 |  0.1% → 0.2% |   3 → 9 | `isDeeplyNestedType`            | `./node_modules/typescript/lib/typescript.js:68771:30 → 70031:30` |
| +600.0% |    +6 | <0.1% → 0.1% |   1 → 7 | `getReducedApparentType`        | `./node_modules/typescript/lib/typescript.js:60495:34 → 61750:34` |
|     new |    +6 |  0.0% → 0.1% |   0 → 6 | `getTypeWithThisArgument`       | `./node_modules/typescript/lib/typescript.js:59199:35 → 60454:35` |
|  +20.8% |    +5 |         0.5% | 24 → 29 | `scan`                          | `./node_modules/typescript/lib/typescript.js:12765:16 → 12895:16` |
| +500.0% |    +5 | <0.1% → 0.1% |   1 → 6 | `scanJsDocToken`                | `./node_modules/typescript/lib/typescript.js:13497:26 → 14455:26` |
| +250.0% |    +5 | <0.1% → 0.1% |   2 → 7 | `getReturnTypeOfSignature`      | `./node_modules/typescript/lib/typescript.js:61207:36 → 62462:36` |
| +250.0% |    +5 | <0.1% → 0.1% |   2 → 7 | `isTypeOrBaseIdenticalTo`       | `./node_modules/typescript/lib/typescript.js:70496:35 → 71779:35` |
| +500.0% |    +5 | <0.1% → 0.1% |   1 → 6 | `getMinTypeArgumentCount`       | `./node_modules/typescript/lib/typescript.js:60926:35 → 62181:35` |
| +400.0% |    +4 | <0.1% → 0.1% |   1 → 5 | `createNodeArray`               | `./node_modules/typescript/lib/typescript.js:32232:27 → 33287:27` |
|     new |    +4 |  0.0% → 0.1% |   0 → 4 | `mapDefined`                    | `./node_modules/typescript/lib/typescript.js:2683:20 → 2696:20`   |
| +133.3% |    +4 |         0.1% |   3 → 7 | `bindContainer`                 | `./node_modules/typescript/lib/typescript.js:45136:25 → 46329:25` |
| +400.0% |    +4 | <0.1% → 0.1% |   1 → 5 | `structuredTypeRelatedTo`       | `./node_modules/typescript/lib/typescript.js:67207:37 → 68467:37` |

##### Garbage collector

| Change | Delta |     % |   Samples | Function              | Location    |
| -----: | ----: | ----: | --------: | --------------------- | ----------- |
| +23.7% |  +133 | 12.8% | 561 → 694 | `(garbage collector)` | `<unknown>` |

##### Compiler

| Change | Delta |            % |   Samples | Function     | Location    |
| -----: | ----: | -----------: | --------: | ------------ | ----------- |
|  +6.2% |   +27 | 10.0% → 8.5% | 437 → 464 | `(compiler)` | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % | Samples | Function                     | Location                                                          |
| ------: | ----: | -----------: | ------: | ---------------------------- | ----------------------------------------------------------------- |
|  -37.5% |    -9 |  0.5% → 0.3% | 24 → 15 | `CompileLazy`                | `<unknown>`                                                       |
|  -38.5% |    -5 |  0.3% → 0.1% |  13 → 8 | `(anonymous)`                | `./node_modules/typescript/lib/typescript.js:52487:21 → 53728:21` |
|  -41.7% |    -5 |  0.3% → 0.1% |  12 → 7 | `StringAddConvertRight`      | `<unknown>`                                                       |
|  -29.4% |    -5 |  0.4% → 0.2% | 17 → 12 | `KeyedLoadIC_Megamorphic`    | `<unknown>`                                                       |
|  -80.0% |    -4 | 0.1% → <0.1% |   5 → 1 | `bindChildren`               | `./node_modules/typescript/lib/typescript.js:45235:24 → 46428:24` |
|  -80.0% |    -4 | 0.1% → <0.1% |   5 → 1 | `getTypeFromTypeNodeWorker`  | `./node_modules/typescript/lib/typescript.js:64527:37 → 65782:37` |
| removed |    -4 |  0.1% → 0.0% |   4 → 0 | `getTypeOfParameter`         | `./node_modules/typescript/lib/typescript.js:78772:30 → 80067:30` |
|  -75.0% |    -3 | 0.1% → <0.1% |   4 → 1 | `InterpreterEntryTrampoline` | `<unknown>`                                                       |
|  -75.0% |    -3 | 0.1% → <0.1% |   4 → 1 | `parseDelimitedList`         | `./node_modules/typescript/lib/typescript.js:32875:30 → 33930:30` |
|  -17.6% |    -3 |  0.4% → 0.3% | 17 → 14 | `BaselineLeaveFrame`         | `<unknown>`                                                       |
| removed |    -3 |  0.1% → 0.0% |   3 → 0 | `finishNode`                 | `./node_modules/typescript/lib/typescript.js:32237:22 → 33292:22` |
|  -33.3% |    -3 |  0.2% → 0.1% |   9 → 6 | `StringEqual`                | `<unknown>`                                                       |
|  -37.5% |    -3 |  0.2% → 0.1% |   8 → 5 | `canHaveJSDoc`               | `./node_modules/typescript/lib/typescript.js:17852:22 → 18835:22` |
| removed |    -3 |  0.1% → 0.0% |   3 → 0 | `resolveCallExpression`      | `./node_modules/typescript/lib/typescript.js:77689:33 → 78984:33` |
| removed |    -3 |  0.1% → 0.0% |   3 → 0 | `getMappedTypeModifiers`     | `./node_modules/typescript/lib/typescript.js:60049:34`            |
|  -50.0% |    -2 | 0.1% → <0.1% |   4 → 2 | `(anonymous)`                | `./node_modules/typescript/lib/typescript.js:50503:23 → 51744:23` |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `scanString`                 | `./node_modules/typescript/lib/typescript.js:12396:22 → 12523:22` |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `lastOrUndefined`            | `./node_modules/typescript/lib/typescript.js:3064:25 → 3077:25`   |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `tryAddingExtensions`        | `./node_modules/typescript/lib/typescript.js:43432:29 → 44625:29` |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `createBaseIdentifierNode`   | `./node_modules/typescript/lib/typescript.js:31395:31 → 32447:31` |

##### Native

|  Change | Delta |            % | Samples | Function                      | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------- | ----------- |
|  -37.5% |    -9 |  0.5% → 0.3% | 24 → 15 | `CompileLazy`                 | `<unknown>` |
|  -41.7% |    -5 |  0.3% → 0.1% |  12 → 7 | `StringAddConvertRight`       | `<unknown>` |
|  -29.4% |    -5 |  0.4% → 0.2% | 17 → 12 | `KeyedLoadIC_Megamorphic`     | `<unknown>` |
|  -75.0% |    -3 | 0.1% → <0.1% |   4 → 1 | `InterpreterEntryTrampoline`  | `<unknown>` |
|  -17.6% |    -3 |  0.4% → 0.3% | 17 → 14 | `BaselineLeaveFrame`          | `<unknown>` |
|  -33.3% |    -3 |  0.2% → 0.1% |   9 → 6 | `StringEqual`                 | `<unknown>` |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `GreaterThanOrEqual_Baseline` | `<unknown>` |
|  -50.0% |    -2 | 0.1% → <0.1% |   4 → 2 | `SetPrototypeAdd`             | `<unknown>` |
|  -28.6% |    -2 |  0.2% → 0.1% |   7 → 5 | `ArrayPrototypePush`          | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `LessThanOrEqual_Baseline`    | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `MapPrototypeHas`             | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `CreateTypedArray`            | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `libgcc_s.so.1`               | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `CallApiCallbackGeneric`      | `<unknown>` |
|  -50.0% |    -1 |        <0.1% |   2 → 1 | `ArrayPrototypeSlice`         | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `RegExpPrototypeExec`         | `<unknown>` |
|  -50.0% |    -1 |        <0.1% |   2 → 1 | `StringPrototypeCharCodeAt`   | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `FastNewRestArguments`        | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Subtract_Baseline`           | `<unknown>` |
|  -50.0% |    -1 |        <0.1% |   2 → 1 | `LoadGlobalICBaseline`        | `<unknown>` |

##### Third-party

|  Change | Delta |            % | Samples | Function                          | Location                                                          |
| ------: | ----: | -----------: | ------: | --------------------------------- | ----------------------------------------------------------------- |
|  -38.5% |    -5 |  0.3% → 0.1% |  13 → 8 | `(anonymous)`                     | `./node_modules/typescript/lib/typescript.js:52487:21 → 53728:21` |
|  -80.0% |    -4 | 0.1% → <0.1% |   5 → 1 | `bindChildren`                    | `./node_modules/typescript/lib/typescript.js:45235:24 → 46428:24` |
|  -80.0% |    -4 | 0.1% → <0.1% |   5 → 1 | `getTypeFromTypeNodeWorker`       | `./node_modules/typescript/lib/typescript.js:64527:37 → 65782:37` |
| removed |    -4 |  0.1% → 0.0% |   4 → 0 | `getTypeOfParameter`              | `./node_modules/typescript/lib/typescript.js:78772:30 → 80067:30` |
|  -75.0% |    -3 | 0.1% → <0.1% |   4 → 1 | `parseDelimitedList`              | `./node_modules/typescript/lib/typescript.js:32875:30 → 33930:30` |
| removed |    -3 |  0.1% → 0.0% |   3 → 0 | `finishNode`                      | `./node_modules/typescript/lib/typescript.js:32237:22 → 33292:22` |
|  -37.5% |    -3 |  0.2% → 0.1% |   8 → 5 | `canHaveJSDoc`                    | `./node_modules/typescript/lib/typescript.js:17852:22 → 18835:22` |
| removed |    -3 |  0.1% → 0.0% |   3 → 0 | `resolveCallExpression`           | `./node_modules/typescript/lib/typescript.js:77689:33 → 78984:33` |
| removed |    -3 |  0.1% → 0.0% |   3 → 0 | `getMappedTypeModifiers`          | `./node_modules/typescript/lib/typescript.js:60049:34`            |
|  -50.0% |    -2 | 0.1% → <0.1% |   4 → 2 | `(anonymous)`                     | `./node_modules/typescript/lib/typescript.js:50503:23 → 51744:23` |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `scanString`                      | `./node_modules/typescript/lib/typescript.js:12396:22 → 12523:22` |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `lastOrUndefined`                 | `./node_modules/typescript/lib/typescript.js:3064:25 → 3077:25`   |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `tryAddingExtensions`             | `./node_modules/typescript/lib/typescript.js:43432:29 → 44625:29` |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `createBaseIdentifierNode`        | `./node_modules/typescript/lib/typescript.js:31395:31 → 32447:31` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `forEachChildInPropertySignature` | `./node_modules/typescript/lib/typescript.js:30776:74 → 31828:74` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `isExportSpecifier`               | `./node_modules/typescript/lib/typescript.js:29378:27`            |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `bindFunctionOrConstructorType`   | `./node_modules/typescript/lib/typescript.js:46308:41 → 47501:41` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `checkSourceElement`              | `./node_modules/typescript/lib/typescript.js:86886:30 → 88199:30` |
|  -20.0% |    -2 |  0.2% → 0.1% |  10 → 8 | `getConditionalTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:64979:43 → 66239:43` |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `getImmediateBaseConstraint`      | `./node_modules/typescript/lib/typescript.js:60333:40 → 61588:40` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `LoadIC_Megamorphic` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location                                                          |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------------------------------------------------------------- |
|  +51.9% |   +27 | 12.7% → 13.4% | 52 → 79 | `isRelatedTo`                            | `./node_modules/typescript/lib/typescript.js:66493:25 → 67753:25` |
|  +83.3% |   +10 |   2.9% → 3.7% | 12 → 22 | `recursiveTypeRelatedTo`                 | `./node_modules/typescript/lib/typescript.js:67063:36 → 68323:36` |
|  +47.6% |   +10 |   5.1% → 5.3% | 21 → 31 | `instantiateTypeWorker`                  | `./node_modules/typescript/lib/typescript.js:65023:33 → 66283:33` |
| +100.0% |    +9 |   2.2% → 3.1% |  9 → 18 | `inferFromObjectTypes`                   | `./node_modules/typescript/lib/typescript.js:70332:34 → 71615:34` |
| +160.0% |    +8 |   1.2% → 2.2% |  5 → 13 | `getPropertiesOfUnionOrIntersectionType` | `./node_modules/typescript/lib/typescript.js:60131:50 → 61386:50` |

##### `node` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                       | Location                                                          |
| ------: | ----: | ----------: | ------: | ---------------------------- | ----------------------------------------------------------------- |
| +100.0% |   +10 | 4.8% → 7.2% | 10 → 20 | `(unknown)`                  | `<unknown>`                                                       |
| +300.0% |    +9 | 1.4% → 4.3% |  3 → 12 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
| +175.0% |    +7 | 1.9% → 3.9% |  4 → 11 | `recursiveTypeRelatedTo`     | `./node_modules/typescript/lib/typescript.js:67063:36 → 68323:36` |
| +100.0% |    +6 | 2.9% → 4.3% |  6 → 12 | `slice`                      | `node:buffer:640:12`                                              |
| removed |    -4 | 1.9% → 0.0% |   4 → 0 | `parseJSDocCommentWorker`    | `./node_modules/typescript/lib/typescript.js:37231:37`            |

##### `libc.so.6` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                  | Location                                                        |
| ------: | ----: | ------------: | --------: | ----------------------- | --------------------------------------------------------------- |
|  -43.8% |  -128 | 29.8% → 15.9% | 292 → 164 | `fileSystemEntryExists` | `./node_modules/typescript/lib/typescript.js:8818:35 → 8847:35` |
|     new |  +111 |  0.0% → 10.8% |   0 → 111 | `tryFileLookup`         | `./node_modules/typescript/lib/typescript.js:44668:23`          |
|  +42.0% |   +34 |  8.3% → 11.2% |  81 → 115 | `closeSync`             | `node:fs:516:19`                                                |
|  +30.5% |   +32 | 10.7% → 13.3% | 105 → 137 | `readSync`              | `node:fs:695:18`                                                |
| +100.0% |   +20 |   2.0% → 3.9% |   20 → 40 | `directoryExists`       | `./node_modules/typescript/lib/typescript.js:8843:29 → 8872:29` |

##### `checkTypeRelatedTo` (`./node_modules/typescript/lib/typescript.js:67445:30`)

|  Change | Delta |             % | Samples | Caller                    | Location                                                          |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------------------------------------------------------------- |
| +192.3% |   +25 | 68.4% → 74.5% | 13 → 38 | `isTypeOrBaseIdenticalTo` | `./node_modules/typescript/lib/typescript.js:70496:35 → 71779:35` |
| +150.0% |    +3 |  10.5% → 9.8% |   2 → 5 | `isTypeRelatedTo`         | `./node_modules/typescript/lib/typescript.js:66101:27 → 67361:27` |
|     new |    +1 |   0.0% → 2.0% |   0 → 1 | `checkTypeAssignableTo`   | `./node_modules/typescript/lib/typescript.js:65233:33 → 66493:33` |
| removed |    -1 |   5.3% → 0.0% |   1 → 0 | `areTypesComparable`      | `./node_modules/typescript/lib/typescript.js:65230:30`            |
|  +33.3% |    +1 |  15.8% → 7.8% |   3 → 4 | `isTypeAssignableTo`      | `./node_modules/typescript/lib/typescript.js:65221:30 → 66481:30` |

##### `(compiler)` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                     | Location                                                          |
| ------: | ----: | ----------: | ------: | -------------------------- | ----------------------------------------------------------------- |
|     new |    +7 | 0.0% → 1.5% |   0 → 7 | `checkIdentifier`          | `./node_modules/typescript/lib/typescript.js:74242:27`            |
|  -55.6% |    -5 | 2.1% → 0.9% |   9 → 4 | `isRelatedTo`              | `./node_modules/typescript/lib/typescript.js:66493:25 → 67753:25` |
| +500.0% |    +5 | 0.2% → 1.3% |   1 → 6 | `getTypeOfSymbol`          | `./node_modules/typescript/lib/typescript.js:58408:27 → 59663:27` |
|     new |    +5 | 0.0% → 1.1% |   0 → 5 | `createBaseIdentifierNode` | `./node_modules/typescript/lib/typescript.js:32447:31`            |
|  -80.0% |    -4 | 1.1% → 0.2% |   5 → 1 | `assert`                   | `./node_modules/typescript/lib/typescript.js:4033:18 → 4046:18`   |

##### `LoadIC` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                                         | Location                                                          |
| ------: | ----: | ----------: | ------: | ---------------------------------------------- | ----------------------------------------------------------------- |
| +300.0% |    +3 | 1.2% → 3.8% |   1 → 4 | `compareSignaturesRelated`                     | `./node_modules/typescript/lib/typescript.js:65804:36 → 67064:36` |
|     new |    +3 | 0.0% → 2.9% |   0 → 3 | `instantiateAnonymousType`                     | `./node_modules/typescript/lib/typescript.js:66215:36`            |
|     new |    +3 | 0.0% → 2.9% |   0 → 3 | `inferFromSignatures`                          | `./node_modules/typescript/lib/typescript.js:71727:33`            |
|  -66.7% |    -2 | 3.6% → 1.0% |   3 → 1 | `structuredTypeRelatedToWorker`                | `./node_modules/typescript/lib/typescript.js:67277:43 → 68537:43` |
| +200.0% |    +2 | 1.2% → 2.9% |   1 → 3 | `checkPropertyAccessExpressionOrQualifiedName` | `./node_modules/typescript/lib/typescript.js:75918:56 → 77201:56` |

##### `StrictEqual_Baseline` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                  | Location                                                          |
| ------: | ----: | ----------: | ------: | ----------------------- | ----------------------------------------------------------------- |
| +150.0% |    +3 | 5.1% → 8.5% |   2 → 5 | `nextToken`             | `./node_modules/typescript/lib/typescript.js:31960:21 → 33015:21` |
| removed |    -2 | 5.1% → 0.0% |   2 → 0 | `propertyRelatedTo`     | `./node_modules/typescript/lib/typescript.js:67970:31`            |
|     new |    +2 | 0.0% → 3.4% |   0 → 2 | `inferFromSignatures`   | `./node_modules/typescript/lib/typescript.js:71727:33`            |
|     new |    +2 | 0.0% → 3.4% |   0 → 2 | `signatureRelatedTo`    | `./node_modules/typescript/lib/typescript.js:69635:32`            |
| +100.0% |    +1 | 2.6% → 3.4% |   1 → 2 | `nextTokenWithoutCheck` | `./node_modules/typescript/lib/typescript.js:31953:33 → 33008:33` |

##### `getObjectTypeInstantiation` (`./node_modules/typescript/lib/typescript.js:66040:38`)

|  Change | Delta |              % | Samples | Caller                        | Location                                                          |
| ------: | ----: | -------------: | ------: | ----------------------------- | ----------------------------------------------------------------- |
| +117.6% |   +20 | 94.4% → 100.0% | 17 → 37 | `instantiateTypeWorker`       | `./node_modules/typescript/lib/typescript.js:65023:33 → 66283:33` |
| removed |    -1 |    5.6% → 0.0% |   1 → 0 | `getTypeOfInstantiatedSymbol` | `./node_modules/typescript/lib/typescript.js:58351:39`            |

##### `Call_ReceiverIsNullOrUndefined_Baseline_Compact` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                           | Location                                               |
| ------: | ----: | ----------: | ------: | -------------------------------- | ------------------------------------------------------ |
| removed |    -2 | 5.7% → 0.0% |   2 → 0 | `getSignatureApplicabilityError` | `./node_modules/typescript/lib/typescript.js:76912:42` |
|     new |    +2 | 0.0% → 3.8% |   0 → 2 | `instantiateTypeWorker`          | `./node_modules/typescript/lib/typescript.js:66283:33` |
|     new |    +2 | 0.0% → 3.8% |   0 → 2 | `checkTypeRelatedTo`             | `./node_modules/typescript/lib/typescript.js:67445:30` |
|     new |    +2 | 0.0% → 3.8% |   0 → 2 | `chooseOverload`                 | `./node_modules/typescript/lib/typescript.js:78765:28` |
| removed |    -1 | 2.9% → 0.0% |   1 → 0 | `parsePropertyName`              | `./node_modules/typescript/lib/typescript.js:32353:29` |

##### `getMappedType` (`./node_modules/typescript/lib/typescript.js:65907:25`)

|  Change | Delta |             % | Samples | Caller                            | Location                                                          |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------------------------------------------------------------- |
| +700.0% |    +7 | 50.0% → 47.1% |   1 → 8 | `getMappedType`                   | `./node_modules/typescript/lib/typescript.js:64652:25 → 65907:25` |
|     new |    +4 |  0.0% → 23.5% |   0 → 4 | `instantiateTypeWorker`           | `./node_modules/typescript/lib/typescript.js:65023:33 → 66283:33` |
|     new |    +3 |  0.0% → 17.6% |   0 → 3 | `getConditionalTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66239:43`            |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `getObjectTypeInstantiation`      | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
|     new |    +1 |   0.0% → 5.9% |   0 → 1 | `instantiateType`                 | `./node_modules/typescript/lib/typescript.js:66256:27`            |

##### `MapPrototypeSet` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                          | Location                                                          |
| ------: | ----: | -----------: | ------: | ------------------------------- | ----------------------------------------------------------------- |
|     new |    +3 |  0.0% → 8.3% |   0 → 3 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
|     new |    +2 |  0.0% → 5.6% |   0 → 2 | `createNormalizedTypeReference` | `./node_modules/typescript/lib/typescript.js:62541:41 → 63796:41` |
| +100.0% |    +2 | 9.1% → 11.1% |   2 → 4 | `resetMaybeStack`               | `./node_modules/typescript/lib/typescript.js:67196:31 → 68456:31` |
| removed |    -2 |  9.1% → 0.0% |   2 → 0 | `inferFromTypes`                | `./node_modules/typescript/lib/typescript.js:69901:28`            |
|     new |    +2 |  0.0% → 5.6% |   0 → 2 | `invokeOnce`                    | `./node_modules/typescript/lib/typescript.js:70091:24 → 71374:24` |

##### `BaselineOutOfLinePrologue` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                                         | Location                                               |
| ------: | ----: | ----------: | ------: | ---------------------------------------------- | ------------------------------------------------------ |
|     new |    +3 | 0.0% → 9.4% |   0 → 3 | `checkPropertyAccessExpressionOrQualifiedName` | `./node_modules/typescript/lib/typescript.js:77201:56` |
|     new |    +3 | 0.0% → 9.4% |   0 → 3 | `some`                                         | `./node_modules/typescript/lib/typescript.js:2794:14`  |
| removed |    -1 | 5.0% → 0.0% |   1 → 0 | `(anonymous)`                                  | `./node_modules/typescript/lib/typescript.js:31696:71` |
| removed |    -1 | 5.0% → 0.0% |   1 → 0 | `bind`                                         | `./node_modules/typescript/lib/typescript.js:46600:16` |
| removed |    -1 | 5.0% → 0.0% |   1 → 0 | `instantiateSignatures`                        | `./node_modules/typescript/lib/typescript.js:64643:33` |

##### `StoreIC` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location                                                          |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------------------------------------------------------------- |
| +200.0% |    +2 | 11.1% → 14.3% |   1 → 3 | `checkExpressionWorker`         | `./node_modules/typescript/lib/typescript.js:81516:33 → 82811:33` |
|     new |    +2 |   0.0% → 9.5% |   0 → 2 | `parseSourceFile`               | `./node_modules/typescript/lib/typescript.js:32523:27`            |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `parseVariableStatement`        | `./node_modules/typescript/lib/typescript.js:36261:34`            |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `parseMemberExpressionOrHigher` | `./node_modules/typescript/lib/typescript.js:34739:41`            |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `fileExists`                    | `./node_modules/typescript/lib/typescript.js:8840:24`             |

##### `some` (`./node_modules/typescript/lib/typescript.js:2794:14`)

|  Change | Delta |            % | Samples | Caller                          | Location                                                          |
| ------: | ----: | -----------: | ------: | ------------------------------- | ----------------------------------------------------------------- |
|     new |    +2 | 0.0% → 16.7% |   0 → 2 | `isConstTypeVariable`           | `./node_modules/typescript/lib/typescript.js:60206:31 → 61461:31` |
|     new |    +2 | 0.0% → 16.7% |   0 → 2 | `compareSignaturesRelated`      | `./node_modules/typescript/lib/typescript.js:67064:36`            |
|     new |    +1 |  0.0% → 8.3% |   0 → 1 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `inferFromProperties`           | `./node_modules/typescript/lib/typescript.js:70432:33 → 71715:33` |
|     new |    +1 |  0.0% → 8.3% |   0 → 1 | `hasContextSensitiveParameters` | `./node_modules/typescript/lib/typescript.js:22824:39`            |

##### `Call_ReceiverIsNullOrUndefined` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                                  | Location                                               |
| ------: | ----: | ----------: | ------: | --------------------------------------- | ------------------------------------------------------ |
|     new |    +2 | 0.0% → 8.0% |   0 → 2 | `forEachChildInUnionOrIntersectionType` | `./node_modules/typescript/lib/typescript.js:32237:47` |
| removed |    -1 | 6.3% → 0.0% |   1 → 0 | `parseUnionTypeOrHigher`                | `./node_modules/typescript/lib/typescript.js:34017:34` |
| removed |    -1 | 6.3% → 0.0% |   1 → 0 | `parseReturnType`                       | `./node_modules/typescript/lib/typescript.js:33393:27` |
| removed |    -1 | 6.3% → 0.0% |   1 → 0 | `forEachChildInPropertySignature`       | `./node_modules/typescript/lib/typescript.js:30776:74` |
| removed |    -1 | 6.3% → 0.0% |   1 → 0 | `bindEachFunctionsFirst`                | `./node_modules/typescript/lib/typescript.js:45222:34` |

##### `StringAdd_CheckNone` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location                                                          |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------------------------------------------------------------- |
| +200.0% |    +6 | 16.7% → 34.6% |   3 → 9 | `instantiateTypeWorker`      | `./node_modules/typescript/lib/typescript.js:65023:33 → 66283:33` |
|  -40.0% |    -2 | 27.8% → 11.5% |   5 → 3 | `isRelatedTo`                | `./node_modules/typescript/lib/typescript.js:66493:25 → 67753:25` |
| +100.0% |    +2 | 11.1% → 15.4% |   2 → 4 | `invokeOnce`                 | `./node_modules/typescript/lib/typescript.js:70091:24 → 71374:24` |
|     new |    +2 |   0.0% → 7.7% |   0 → 2 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66040:38`            |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `parseTag`                   | `./node_modules/typescript/lib/typescript.js:37411:24`            |

##### `propertiesRelatedTo` (`./node_modules/typescript/lib/typescript.js:69333:33`)

|  Change | Delta |              % | Samples | Caller                          | Location                                                          |
| ------: | ----: | -------------: | ------: | ------------------------------- | ----------------------------------------------------------------- |
|     new |    +4 |   0.0% → 40.0% |   0 → 4 | `structuredTypeRelatedTo`       | `./node_modules/typescript/lib/typescript.js:67207:37 → 68467:37` |
| +150.0% |    +3 | 100.0% → 50.0% |   2 → 5 | `structuredTypeRelatedToWorker` | `./node_modules/typescript/lib/typescript.js:67277:43 → 68537:43` |
|     new |    +1 |   0.0% → 10.0% |   0 → 1 | `recursiveTypeRelatedTo`        | `./node_modules/typescript/lib/typescript.js:68323:36`            |

##### `StringSubstring` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                    | Location                                               |
| ------: | ----: | -----------: | ------: | ------------------------- | ------------------------------------------------------ |
|     new |    +2 | 0.0% → 20.0% |   0 → 2 | `parseOptional`           | `./node_modules/typescript/lib/typescript.js:33216:25` |
|     new |    +2 | 0.0% → 20.0% |   0 → 2 | `parseJSDocCommentWorker` | `./node_modules/typescript/lib/typescript.js:38286:37` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `parseParameters`         | `./node_modules/typescript/lib/typescript.js:33421:27` |
|     new |    +1 | 0.0% → 10.0% |   0 → 1 | `scanRange`               | `./node_modules/typescript/lib/typescript.js:14560:21` |
|     new |    +1 | 0.0% → 10.0% |   0 → 1 | `parseSemicolon`          | `./node_modules/typescript/lib/typescript.js:33284:26` |

##### `ToBooleanForBaselineJump` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                                       | Location                                                          |
| ------: | ----: | ----------: | ------: | -------------------------------------------- | ----------------------------------------------------------------- |
| removed |    -2 | 3.8% → 0.0% |   2 → 0 | `setParentRecursive`                         | `./node_modules/typescript/lib/typescript.js:21708:28`            |
|  -66.7% |    -2 | 5.8% → 1.7% |   3 → 1 | `isRelatedTo`                                | `./node_modules/typescript/lib/typescript.js:66493:25 → 67753:25` |
| removed |    -2 | 3.8% → 0.0% |   2 → 0 | `getPropertyOfUnionOrIntersectionType`       | `./node_modules/typescript/lib/typescript.js:60674:48`            |
|     new |    +2 | 0.0% → 3.4% |   0 → 2 | `instantiateTypeWorker`                      | `./node_modules/typescript/lib/typescript.js:66283:33`            |
|     new |    +2 | 0.0% → 3.4% |   0 → 2 | `loadModuleFromSpecificNodeModulesDirectory` | `./node_modules/typescript/lib/typescript.js:45536:52`            |

##### `FindOrderedHashMapEntry` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                          | Location                                                          |
| ------: | ----: | -----------: | ------: | ------------------------------- | ----------------------------------------------------------------- |
| +225.0% |    +9 | 4.0% → 12.3% |  4 → 13 | `MapPrototypeGet`               | `<unknown>`                                                       |
|  +88.9% |    +8 | 9.0% → 16.0% |  9 → 17 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
|  -57.1% |    -4 |  7.0% → 2.8% |   7 → 3 | `createNormalizedTypeReference` | `./node_modules/typescript/lib/typescript.js:62541:41 → 63796:41` |
|  -50.0% |    -3 |  6.0% → 2.8% |   6 → 3 | `parseIdentifierName`           | `./node_modules/typescript/lib/typescript.js:32324:31 → 33379:31` |
| removed |    -3 |  3.0% → 0.0% |   3 → 0 | `parseEntityName`               | `./node_modules/typescript/lib/typescript.js:32946:27`            |

##### `StoreFastElementIC_NoTransitionGrowAndHandleCOW` (`<unknown>`)

| Change | Delta |            % | Samples | Caller                                         | Location                                               |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | ------------------------------------------------------ |
|    new |    +2 | 0.0% → 28.6% |   0 → 2 | `checkPropertyAccessExpressionOrQualifiedName` | `./node_modules/typescript/lib/typescript.js:77201:56` |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `checkExpressionWithContextualType`            | `./node_modules/typescript/lib/typescript.js:82417:45` |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `checkExpressionWorker`                        | `./node_modules/typescript/lib/typescript.js:82811:33` |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `getResolvedSignature`                         | `./node_modules/typescript/lib/typescript.js:79468:32` |
|    new |    +1 | 0.0% → 14.3% |   0 → 1 | `isRelatedTo`                                  | `./node_modules/typescript/lib/typescript.js:67753:25` |

##### `StoreIC_Megamorphic` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                            | Location                                                          |
| ------: | ----: | -----------: | ------: | --------------------------------- | ----------------------------------------------------------------- |
| removed |    -4 | 12.1% → 0.0% |   4 → 0 | `resolveAnonymousTypeMembers`     | `./node_modules/typescript/lib/typescript.js:59723:39`            |
| removed |    -3 |  9.1% → 0.0% |   3 → 0 | `parseIntersectionTypeOrHigher`   | `./node_modules/typescript/lib/typescript.js:34014:41`            |
|  -66.7% |    -2 |  9.1% → 2.6% |   3 → 1 | `forEachChildInTypeReference`     | `./node_modules/typescript/lib/typescript.js:30826:66 → 31878:66` |
| removed |    -2 |  6.1% → 0.0% |   2 → 0 | `forEachChildInPropertySignature` | `./node_modules/typescript/lib/typescript.js:30776:74`            |
| +200.0% |    +2 |  3.0% → 7.9% |   1 → 3 | `bind`                            | `./node_modules/typescript/lib/typescript.js:46600:16 → 47793:16` |

##### `LoadICBaseline` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                           | Location                                               |
| ------: | ----: | ----------: | ------: | -------------------------------- | ------------------------------------------------------ |
| removed |    -1 | 6.7% → 0.0% |   1 → 0 | `combinePaths`                   | `./node_modules/typescript/lib/typescript.js:9111:22`  |
| removed |    -1 | 6.7% → 0.0% |   1 → 0 | `bindBlockScopedDeclaration`     | `./node_modules/typescript/lib/typescript.js:46333:38` |
| removed |    -1 | 6.7% → 0.0% |   1 → 0 | `bindPropertyOrMethodOrAccessor` | `./node_modules/typescript/lib/typescript.js:47428:42` |
| removed |    -1 | 6.7% → 0.0% |   1 → 0 | `pushIfUnique`                   | `./node_modules/typescript/lib/typescript.js:2993:22`  |
| removed |    -1 | 6.7% → 0.0% |   1 → 0 | `some`                           | `./node_modules/typescript/lib/typescript.js:2781:14`  |

##### `CallFunction_ReceiverIsNullOrUndefined` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                     | Location                                                          |
| ------: | ----: | -----------: | ------: | -------------------------- | ----------------------------------------------------------------- |
|     new |    +3 |  0.0% → 9.1% |   0 → 3 | `structuredTypeRelatedTo`  | `./node_modules/typescript/lib/typescript.js:68467:37`            |
| removed |    -2 |  7.1% → 0.0% |   2 → 0 | `getReturnTypeOfSignature` | `./node_modules/typescript/lib/typescript.js:61207:36`            |
|  -66.7% |    -2 | 10.7% → 3.0% |   3 → 1 | `inferFromTypes`           | `./node_modules/typescript/lib/typescript.js:69901:28 → 71184:28` |
| removed |    -2 |  7.1% → 0.0% |   2 → 0 | `parseDeclaration`         | `./node_modules/typescript/lib/typescript.js:36040:28`            |
|     new |    +2 |  0.0% → 6.1% |   0 → 2 | `resolveSignature`         | `./node_modules/typescript/lib/typescript.js:79450:28`            |

##### `RecordWriteSaveFP` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                     | Location                                               |
| ------: | ----: | ------------: | ------: | -------------------------- | ------------------------------------------------------ |
| removed |    -3 |  37.5% → 0.0% |   3 → 0 | `getReturnTypeOfSignature` | `./node_modules/typescript/lib/typescript.js:61207:36` |
|  +66.7% |    +2 | 37.5% → 38.5% |   3 → 5 | `MapPrototypeSet`          | `<unknown>`                                            |
|     new |    +2 |  0.0% → 15.4% |   0 → 2 | `parseExpected`            | `./node_modules/typescript/lib/typescript.js:33091:25` |
|     new |    +2 |  0.0% → 15.4% |   0 → 2 | `createTypeMapper`         | `./node_modules/typescript/lib/typescript.js:65904:28` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `lookAhead`                | `./node_modules/typescript/lib/typescript.js:32012:21` |

##### `BitwiseAndSmi_Baseline` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                           | Location                                               |
| ------: | ----: | -----------: | ------: | -------------------------------- | ------------------------------------------------------ |
| removed |    -2 | 22.2% → 0.0% |   2 → 0 | `isRelatedTo`                    | `./node_modules/typescript/lib/typescript.js:66493:25` |
|     new |    +2 | 0.0% → 14.3% |   0 → 2 | `checkTypeRelatedTo`             | `./node_modules/typescript/lib/typescript.js:67445:30` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `getUnionOrIntersectionProperty` | `./node_modules/typescript/lib/typescript.js:60637:42` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `areTypesComparable`             | `./node_modules/typescript/lib/typescript.js:65230:30` |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `inferFromIndexTypes`            | `./node_modules/typescript/lib/typescript.js:70466:33` |

##### `structuredTypeRelatedToWorker` (`./node_modules/typescript/lib/typescript.js:68537:43`)

|  Change | Delta |             % | Samples | Caller                    | Location                                                          |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------------------------------------------------------------- |
| +200.0% |    +6 | 75.0% → 90.0% |   3 → 9 | `structuredTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:67207:37 → 68467:37` |

##### `getTypeAtFlowNode` (`./node_modules/typescript/lib/typescript.js:72943:31`)

|  Change | Delta |              % | Samples | Caller                   | Location                                                          |
| ------: | ----: | -------------: | ------: | ------------------------ | ----------------------------------------------------------------- |
| +500.0% |    +5 | 100.0% → 85.7% |   1 → 6 | `getFlowTypeOfReference` | `./node_modules/typescript/lib/typescript.js:71634:34 → 72917:34` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `checkIdentifier`        | `./node_modules/typescript/lib/typescript.js:74242:27`            |

##### `instantiateSignature` (`./node_modules/typescript/lib/typescript.js:65988:32`)

|  Change | Delta |             % | Samples | Caller                         | Location                                                          |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------------------------------------------------------------- |
| +200.0% |    +2 | 50.0% → 37.5% |   1 → 3 | `instantiateList`              | `./node_modules/typescript/lib/typescript.js:64623:27 → 65878:27` |
|     new |    +2 |  0.0% → 25.0% |   0 → 2 | `createErasedSignature`        | `./node_modules/typescript/lib/typescript.js:62575:33`            |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `getPropertiesOfObjectType`    | `./node_modules/typescript/lib/typescript.js:60116:37`            |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `getSignatureInstantiation`    | `./node_modules/typescript/lib/typescript.js:61283:37 → 62538:37` |
|     new |    +1 |  0.0% → 12.5% |   0 → 1 | `createSignatureInstantiation` | `./node_modules/typescript/lib/typescript.js:62561:40`            |

##### `isDeeplyNestedType` (`./node_modules/typescript/lib/typescript.js:70031:30`)

|  Change | Delta |             % | Samples | Caller                   | Location                                                          |
| ------: | ----: | ------------: | ------: | ------------------------ | ----------------------------------------------------------------- |
| +300.0% |    +3 | 33.3% → 44.4% |   1 → 4 | `invokeOnce`             | `./node_modules/typescript/lib/typescript.js:70091:24 → 71374:24` |
|     new |    +2 |  0.0% → 22.2% |   0 → 2 | `isRelatedTo`            | `./node_modules/typescript/lib/typescript.js:67753:25`            |
|  +50.0% |    +1 | 66.7% → 33.3% |   2 → 3 | `recursiveTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:67063:36 → 68323:36` |

##### `getReducedApparentType` (`./node_modules/typescript/lib/typescript.js:61750:34`)

|  Change | Delta |              % | Samples | Caller                              | Location                                                          |
| ------: | ----: | -------------: | ------: | ----------------------------------- | ----------------------------------------------------------------- |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `createUnionOrIntersectionProperty` | `./node_modules/typescript/lib/typescript.js:60498:45 → 61753:45` |
| +100.0% |    +1 | 100.0% → 28.6% |   1 → 2 | `resolveAnonymousTypeMembers`       | `./node_modules/typescript/lib/typescript.js:59723:39 → 60978:39` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `getUnmatchedProperties`            | `./node_modules/typescript/lib/typescript.js:70992:35`            |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `getSignaturesOfType`               | `./node_modules/typescript/lib/typescript.js:62044:31`            |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `getPropertiesOfObjectType`         | `./node_modules/typescript/lib/typescript.js:61371:37`            |

##### `getTypeWithThisArgument` (`./node_modules/typescript/lib/typescript.js:60454:35`)

| Change | Delta |            % | Samples | Caller                                         | Location                                                          |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | ----------------------------------------------------------------- |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `checkPropertyAccessExpressionOrQualifiedName` | `./node_modules/typescript/lib/typescript.js:75918:56 → 77201:56` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `getInferredType`                              | `./node_modules/typescript/lib/typescript.js:70533:27 → 71816:27` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `getReducedApparentType`                       | `./node_modules/typescript/lib/typescript.js:61750:34`            |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `resolveTypeReferenceMembers`                  | `./node_modules/typescript/lib/typescript.js:60519:39`            |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `(anonymous)`                                  | `./node_modules/typescript/lib/typescript.js:70790:49`            |

##### `scan` (`./node_modules/typescript/lib/typescript.js:12895:16`)

|  Change | Delta |             % | Samples | Caller                  | Location                                                          |
| ------: | ----: | ------------: | ------: | ----------------------- | ----------------------------------------------------------------- |
|     new |    +4 |  0.0% → 13.8% |   0 → 4 | `parseDelimitedList`    | `./node_modules/typescript/lib/typescript.js:32875:30 → 33930:30` |
|  -42.9% |    -3 | 29.2% → 13.8% |   7 → 4 | `nextToken`             | `./node_modules/typescript/lib/typescript.js:31960:21 → 33015:21` |
|     new |    +3 |  0.0% → 10.3% |   0 → 3 | `parseTypeAnnotation`   | `./node_modules/typescript/lib/typescript.js:34117:31 → 35172:31` |
| +200.0% |    +2 |  4.2% → 10.3% |   1 → 3 | `parseSemicolon`        | `./node_modules/typescript/lib/typescript.js:32229:26 → 33284:26` |
| removed |    -1 |   4.2% → 0.0% |   1 → 0 | `nextTokenWithoutCheck` | `./node_modules/typescript/lib/typescript.js:31953:33 → 33008:33` |

##### `scanJsDocToken` (`./node_modules/typescript/lib/typescript.js:14455:26`)

|  Change | Delta |             % | Samples | Caller                              | Location                                                          |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------------------------------------------------------------- |
|     new |    +3 |  0.0% → 50.0% |   0 → 3 | `parseTagComments`                  | `./node_modules/typescript/lib/typescript.js:38564:32`            |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `doJSDocScan`                       | `./node_modules/typescript/lib/typescript.js:37253:27 → 38308:27` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `isNextNonwhitespaceTokenEndOfFile` | `./node_modules/typescript/lib/typescript.js:37368:49`            |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `skipWhitespaceOrAsterisk`          | `./node_modules/typescript/lib/typescript.js:38444:40`            |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `parseJSDocCommentWorker`           | `./node_modules/typescript/lib/typescript.js:38286:37`            |

##### `getReturnTypeOfSignature` (`./node_modules/typescript/lib/typescript.js:62462:36`)

|  Change | Delta |            % | Samples | Caller                     | Location                                                          |
| ------: | ----: | -----------: | ------: | -------------------------- | ----------------------------------------------------------------- |
|     new |    +3 | 0.0% → 42.9% |   0 → 3 | `compareSignaturesRelated` | `./node_modules/typescript/lib/typescript.js:65804:36 → 67064:36` |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `checkCallExpression`      | `./node_modules/typescript/lib/typescript.js:78289:31 → 79584:31` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `inferFromObjectTypes`     | `./node_modules/typescript/lib/typescript.js:70332:34`            |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `checkExpressionWorker`    | `./node_modules/typescript/lib/typescript.js:81516:33`            |
|     new |    +1 | 0.0% → 14.3% |   0 → 1 | `applyToReturnTypes`       | `./node_modules/typescript/lib/typescript.js:69498:30 → 70758:30` |

##### `isTypeOrBaseIdenticalTo` (`./node_modules/typescript/lib/typescript.js:71779:35`)

| Change | Delta |              % | Samples | Caller                   | Location                                                          |
| -----: | ----: | -------------: | ------: | ------------------------ | ----------------------------------------------------------------- |
|    new |    +4 |   0.0% → 57.1% |   0 → 4 | `inferFromMatchingTypes` | `./node_modules/typescript/lib/typescript.js:70119:36 → 71402:36` |
| +50.0% |    +1 | 100.0% → 42.9% |   2 → 3 | `inferFromTypes`         | `./node_modules/typescript/lib/typescript.js:69901:28 → 71184:28` |

##### `getMinTypeArgumentCount` (`./node_modules/typescript/lib/typescript.js:62181:35`)

|  Change | Delta |             % | Samples | Caller                                 | Location                                               |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ------------------------------------------------------ |
|     new |    +2 |  0.0% → 33.3% |   0 → 2 | `hasCorrectTypeArgumentArity`          | `./node_modules/typescript/lib/typescript.js:77879:39` |
|     new |    +2 |  0.0% → 33.3% |   0 → 2 | `getEffectiveTypeArguments2`           | `./node_modules/typescript/lib/typescript.js:83478:38` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getTypeFromClassOrInterfaceReference` | `./node_modules/typescript/lib/typescript.js:61596:48` |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `inferFromTypes`                       | `./node_modules/typescript/lib/typescript.js:71184:28` |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `inferFromSignature`                   | `./node_modules/typescript/lib/typescript.js:71739:32` |

##### `createNodeArray` (`./node_modules/typescript/lib/typescript.js:33287:27`)

|  Change | Delta |             % | Samples | Caller               | Location                                                          |
| ------: | ----: | ------------: | ------: | -------------------- | ----------------------------------------------------------------- |
|     new |    +2 |  0.0% → 40.0% |   0 → 2 | `parseList`          | `./node_modules/typescript/lib/typescript.js:32618:21 → 33673:21` |
|     new |    +2 |  0.0% → 40.0% |   0 → 2 | `parseDelimitedList` | `./node_modules/typescript/lib/typescript.js:32875:30 → 33930:30` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `parseType`          | `./node_modules/typescript/lib/typescript.js:34098:21`            |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `parseModifiers`     | `./node_modules/typescript/lib/typescript.js:37553:26`            |

##### `mapDefined` (`./node_modules/typescript/lib/typescript.js:2696:20`)

| Change | Delta |            % | Samples | Caller                           | Location                                                          |
| -----: | ----: | -----------: | ------: | -------------------------------- | ----------------------------------------------------------------- |
|    new |    +3 | 0.0% → 75.0% |   0 → 3 | `parsePropertyOrMethodSignature` | `./node_modules/typescript/lib/typescript.js:33493:42 → 34548:42` |
|    new |    +1 | 0.0% → 25.0% |   0 → 1 | `getConstraintFromTypeParameter` | `./node_modules/typescript/lib/typescript.js:62728:42`            |

##### `bindContainer` (`./node_modules/typescript/lib/typescript.js:46329:25`)

|  Change | Delta |      % | Samples | Caller | Location                                                          |
| ------: | ----: | -----: | ------: | ------ | ----------------------------------------------------------------- |
| +133.3% |    +4 | 100.0% |   3 → 7 | `bind` | `./node_modules/typescript/lib/typescript.js:46600:16 → 47793:16` |

##### `structuredTypeRelatedTo` (`./node_modules/typescript/lib/typescript.js:68467:37`)

|  Change | Delta |              % | Samples | Caller                   | Location                                                          |
| ------: | ----: | -------------: | ------: | ------------------------ | ----------------------------------------------------------------- |
| +200.0% |    +2 | 100.0% → 60.0% |   1 → 3 | `recursiveTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:67063:36 → 68323:36` |
|     new |    +2 |   0.0% → 40.0% |   0 → 2 | `isRelatedTo`            | `./node_modules/typescript/lib/typescript.js:67753:25`            |

##### `CompileLazy` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                         | Location                                                          |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------------------------------------------------------------- |
| removed |    -3 | 12.5% → 0.0% |   3 → 0 | `isRelatedTo`                  | `./node_modules/typescript/lib/typescript.js:66493:25`            |
|  -75.0% |    -3 | 16.7% → 6.7% |   4 → 1 | `isTypeOrBaseIdenticalTo`      | `./node_modules/typescript/lib/typescript.js:70496:35 → 71779:35` |
| removed |    -2 |  8.3% → 0.0% |   2 → 0 | `invokeOnce`                   | `./node_modules/typescript/lib/typescript.js:70091:24`            |
| removed |    -2 |  8.3% → 0.0% |   2 → 0 | `structuredTypeRelatedTo`      | `./node_modules/typescript/lib/typescript.js:67207:37`            |
|     new |    +2 | 0.0% → 13.3% |   0 → 2 | `onSuccessfullyResolvedSymbol` | `./node_modules/typescript/lib/typescript.js:51743:40`            |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:53728:21`)

| Change | Delta |             % | Samples | Caller                | Location    |
| -----: | ----: | ------------: | ------: | --------------------- | ----------- |
| -55.6% |    -5 | 69.2% → 50.0% |   9 → 4 | `MapPrototypeForEach` | `<unknown>` |

##### `StringAddConvertRight` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location                                                          |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------------------------------------------------------------- |
| removed |    -4 |  33.3% → 0.0% |   4 → 0 | `createNormalizedTypeReference`   | `./node_modules/typescript/lib/typescript.js:62541:41`            |
|     new |    +2 |  0.0% → 28.6% |   0 → 2 | `createTypeReference`             | `./node_modules/typescript/lib/typescript.js:62794:31`            |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `getIndexedAccessTypeOrUndefined` | `./node_modules/typescript/lib/typescript.js:63894:43`            |
|  -50.0% |    -1 | 16.7% → 14.3% |   2 → 1 | `getObjectTypeInstantiation`      | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `getIntersectionType`             | `./node_modules/typescript/lib/typescript.js:63112:31`            |

##### `KeyedLoadIC_Megamorphic` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                 | Location                                                          |
| ------: | ----: | -----------: | ------: | -------------------------------------- | ----------------------------------------------------------------- |
|  -66.7% |    -2 | 17.6% → 8.3% |   3 → 1 | `getNormalizedUnionOrIntersectionType` | `./node_modules/typescript/lib/typescript.js:66156:48 → 67416:48` |
| +200.0% |    +2 | 5.9% → 25.0% |   1 → 3 | `shouldNormalizeIntersection`          | `./node_modules/typescript/lib/typescript.js:66169:39 → 67429:39` |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `getExportsOfSymbol`                   | `./node_modules/typescript/lib/typescript.js:52167:30`            |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `getObjectTypeInstantiation`           | `./node_modules/typescript/lib/typescript.js:64785:38`            |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `instantiateSymbol`                    | `./node_modules/typescript/lib/typescript.js:64758:29`            |

##### `bindChildren` (`./node_modules/typescript/lib/typescript.js:46428:24`)

|  Change | Delta |              % | Samples | Caller          | Location                                                          |
| ------: | ----: | -------------: | ------: | --------------- | ----------------------------------------------------------------- |
|  -75.0% |    -3 | 80.0% → 100.0% |   4 → 1 | `bind`          | `./node_modules/typescript/lib/typescript.js:46600:16 → 47793:16` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `bindContainer` | `./node_modules/typescript/lib/typescript.js:45136:25 → 46329:25` |

##### `getTypeFromTypeNodeWorker` (`./node_modules/typescript/lib/typescript.js:65782:37`)

|  Change | Delta |             % | Samples | Caller                        | Location                                                          |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------------------------------------------------------------- |
| removed |    -2 |  40.0% → 0.0% |   2 → 0 | `getTypeFromTypeNode`         | `./node_modules/typescript/lib/typescript.js:64524:31 → 65779:31` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `getReturnTypeFromAnnotation` | `./node_modules/typescript/lib/typescript.js:61239:39 → 62494:39` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `checkSourceElementWorker`    | `./node_modules/typescript/lib/typescript.js:86895:36`            |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `getConditionalType`          | `./node_modules/typescript/lib/typescript.js:63974:30 → 65229:30` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `getImpliedConstraint`        | `./node_modules/typescript/lib/typescript.js:63076:32`            |

##### `getTypeOfParameter` (`./node_modules/typescript/lib/typescript.js:80067:30`)

|  Change | Delta |            % | Samples | Caller                           | Location                                                          |
| ------: | ----: | -----------: | ------: | -------------------------------- | ----------------------------------------------------------------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `getSignatureApplicabilityError` | `./node_modules/typescript/lib/typescript.js:76912:42 → 78207:42` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `chooseOverload`                 | `./node_modules/typescript/lib/typescript.js:77470:28`            |

##### `InterpreterEntryTrampoline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location                                               |
| ------: | ----: | ------------: | ------: | --------------------------------- | ------------------------------------------------------ |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `(anonymous)`                     | `./node_modules/typescript/lib/typescript.js:16:15`    |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `getModuleInstanceState`          | `./node_modules/typescript/lib/typescript.js:44660:32` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `bindChildren`                    | `./node_modules/typescript/lib/typescript.js:45235:24` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `getContextualType2`              | `./node_modules/typescript/lib/typescript.js:74247:30` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `getIterationTypesOfIterableFast` | `./node_modules/typescript/lib/typescript.js:85949:43` |

##### `parseDelimitedList` (`./node_modules/typescript/lib/typescript.js:33930:30`)

|  Change | Delta |             % | Samples | Caller                  | Location                                                          |
| ------: | ----: | ------------: | ------: | ----------------------- | ----------------------------------------------------------------- |
| removed |    -2 |  50.0% → 0.0% |   2 → 0 | `parseParameters`       | `./node_modules/typescript/lib/typescript.js:33421:27 → 34476:27` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `parseArgumentList`     | `./node_modules/typescript/lib/typescript.js:35247:29 → 36302:29` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `parseBracketedList`    | `./node_modules/typescript/lib/typescript.js:32938:30 → 33993:30` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `parseUpdateExpression` | `./node_modules/typescript/lib/typescript.js:35755:33`            |

##### `BaselineLeaveFrame` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                       | Location                                               |
| ------: | ----: | ----------: | ------: | ---------------------------- | ------------------------------------------------------ |
| removed |    -1 | 5.9% → 0.0% |   1 → 0 | `parsePrefixUnaryExpression` | `./node_modules/typescript/lib/typescript.js:34597:38` |
| removed |    -1 | 5.9% → 0.0% |   1 → 0 | `bindPropertyWorker`         | `./node_modules/typescript/lib/typescript.js:46892:30` |
| removed |    -1 | 5.9% → 0.0% |   1 → 0 | `setParentRecursive`         | `./node_modules/typescript/lib/typescript.js:21708:28` |
| removed |    -1 | 5.9% → 0.0% |   1 → 0 | `every`                      | `./node_modules/typescript/lib/typescript.js:2439:15`  |
| removed |    -1 | 5.9% → 0.0% |   1 → 0 | `compareValues`              | `./node_modules/typescript/lib/typescript.js:3583:23`  |

##### `finishNode` (`./node_modules/typescript/lib/typescript.js:33292:22`)

|  Change | Delta |            % | Samples | Caller                          | Location                                               |
| ------: | ----: | -----------: | ------: | ------------------------------- | ------------------------------------------------------ |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `parseIdentifierName`           | `./node_modules/typescript/lib/typescript.js:32324:31` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `parseIntersectionTypeOrHigher` | `./node_modules/typescript/lib/typescript.js:34014:41` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `parsePropertyDeclaration`      | `./node_modules/typescript/lib/typescript.js:36348:36` |

##### `StringEqual` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location                                                          |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------------------------------------------------------------- |
|  -85.7% |    -6 | 77.8% → 16.7% |   7 → 1 | `recursiveTypeRelatedTo`     | `./node_modules/typescript/lib/typescript.js:67063:36 → 68323:36` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `parseTag`                   | `./node_modules/typescript/lib/typescript.js:37411:24`            |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `invokeOnce`                 | `./node_modules/typescript/lib/typescript.js:70091:24`            |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66040:38`            |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `declareSymbol`              | `./node_modules/typescript/lib/typescript.js:46190:25`            |

##### `canHaveJSDoc` (`./node_modules/typescript/lib/typescript.js:18835:22`)

|  Change | Delta |             % | Samples | Caller                        | Location                                                          |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------------------------------------------------------------- |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `bindJSDoc`                   | `./node_modules/typescript/lib/typescript.js:46628:21`            |
| +100.0% |    +1 | 12.5% → 40.0% |   1 → 2 | `bind`                        | `./node_modules/typescript/lib/typescript.js:46600:16 → 47793:16` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `checkSourceElement`          | `./node_modules/typescript/lib/typescript.js:86886:30`            |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `forEachChildInTypeReference` | `./node_modules/typescript/lib/typescript.js:30826:66`            |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `checkSourceElementWorker`    | `./node_modules/typescript/lib/typescript.js:86895:36`            |

##### `resolveCallExpression` (`./node_modules/typescript/lib/typescript.js:78984:33`)

|  Change | Delta |             % | Samples | Caller                | Location                                                          |
| ------: | ----: | ------------: | ------: | --------------------- | ----------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `checkCallExpression` | `./node_modules/typescript/lib/typescript.js:78289:31 → 79584:31` |

##### `getMappedTypeModifiers` (`./node_modules/typescript/lib/typescript.js:60049:34`)

|  Change | Delta |            % | Samples | Caller                          | Location                                               |
| ------: | ----: | -----------: | ------: | ------------------------------- | ------------------------------------------------------ |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `getTemplateTypeFromMappedType` | `./node_modules/typescript/lib/typescript.js:60021:41` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `resolveMappedTypeMembers`      | `./node_modules/typescript/lib/typescript.js:59922:36` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `resolveStructuredTypeMembers`  | `./node_modules/typescript/lib/typescript.js:60090:40` |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:51744:23`)

| Change | Delta |              % | Samples | Caller                         | Location                                                          |
| -----: | ----: | -------------: | ------: | ------------------------------ | ----------------------------------------------------------------- |
| -75.0% |    -3 | 100.0% → 50.0% |   4 → 1 | `addLazyDiagnostic`            | `./node_modules/typescript/lib/typescript.js:87339:25 → 88652:25` |
|    new |    +1 |   0.0% → 50.0% |   0 → 1 | `onSuccessfullyResolvedSymbol` | `./node_modules/typescript/lib/typescript.js:51743:40`            |

##### `scanString` (`./node_modules/typescript/lib/typescript.js:12523:22`)

| Change | Delta |      % | Samples | Caller | Location                                                          |
| -----: | ----: | -----: | ------: | ------ | ----------------------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `scan` | `./node_modules/typescript/lib/typescript.js:12765:16 → 12895:16` |

##### `lastOrUndefined` (`./node_modules/typescript/lib/typescript.js:3077:25`)

|  Change | Delta |              % | Samples | Caller                        | Location                                                          |
| ------: | ----: | -------------: | ------: | ----------------------------- | ----------------------------------------------------------------- |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `getPathComponents`           | `./node_modules/typescript/lib/typescript.js:9075:27`             |
|  -50.0% |    -1 | 66.7% → 100.0% |   2 → 1 | `resolveTypeReferenceMembers` | `./node_modules/typescript/lib/typescript.js:59264:39 → 60519:39` |

##### `tryAddingExtensions` (`./node_modules/typescript/lib/typescript.js:44625:29`)

|  Change | Delta |             % | Samples | Caller   | Location                                               |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `loader` | `./node_modules/typescript/lib/typescript.js:44365:18` |

##### `createBaseIdentifierNode` (`./node_modules/typescript/lib/typescript.js:32447:31`)

|  Change | Delta |             % | Samples | Caller                   | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------------ | ------------------------------------------------------ |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `parseBindingIdentifier` | `./node_modules/typescript/lib/typescript.js:32313:34` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `parseParameter`         | `./node_modules/typescript/lib/typescript.js:33329:26` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `createIdentifier`       | `./node_modules/typescript/lib/typescript.js:23941:28` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `parseIdentifier`        | `./node_modules/typescript/lib/typescript.js:33376:27` |

##### `GreaterThanOrEqual_Baseline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location                                               |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ------------------------------------------------------ |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `scanMinimumNumberOfHexDigits`         | `./node_modules/typescript/lib/typescript.js:12350:40` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `checkSignatureDeclarationDiagnostics` | `./node_modules/typescript/lib/typescript.js:81817:50` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `isConstContext`                       | `./node_modules/typescript/lib/typescript.js:81235:26` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `getAnyExtensionFromPathWorker`        | `./node_modules/typescript/lib/typescript.js:9075:39`  |

##### `SetPrototypeAdd` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                   | Location                                                          |
| ------: | ----: | -----------: | ------: | ------------------------ | ----------------------------------------------------------------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `declareSymbol`          | `./node_modules/typescript/lib/typescript.js:44997:25`            |
|  -50.0% |    -1 |        50.0% |   2 → 1 | `recursiveTypeRelatedTo` | `./node_modules/typescript/lib/typescript.js:67063:36 → 68323:36` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `(anonymous)`            | `./node_modules/typescript/lib/typescript.js:52218:32`            |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `isRelatedTo`            | `./node_modules/typescript/lib/typescript.js:67753:25`            |

##### `ArrayPrototypePush` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                              | Location                                                |
| ------: | ----: | -----------: | ------: | ----------------------------------- | ------------------------------------------------------- |
| removed |    -2 | 28.6% → 0.0% |   2 → 0 | `computeBaseConstraint`             | `./node_modules/typescript/lib/typescript.js:60369:35`  |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `createUnionOrIntersectionProperty` | `./node_modules/typescript/lib/typescript.js:60498:45`  |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `getSignaturesOfSymbol`             | `./node_modules/typescript/lib/typescript.js:61114:33`  |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `resolveAnonymousTypeMembers`       | `./node_modules/typescript/lib/typescript.js:59723:39`  |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `findSourceFileWorker`              | `./node_modules/typescript/lib/typescript.js:123984:32` |

##### `LessThanOrEqual_Baseline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location                                               |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `isRelatedTo` | `./node_modules/typescript/lib/typescript.js:66493:25` |

##### `MapPrototypeHas` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller              | Location                                               |
| ------: | ----: | -----------: | ------: | ------------------- | ------------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `filter`            | `./node_modules/typescript/lib/typescript.js:2533:16`  |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `inferToMappedType` | `./node_modules/typescript/lib/typescript.js:70233:31` |

##### `CreateTypedArray` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller       | Location                     |
| ------: | ----: | ------------: | ------: | ------------ | ---------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `FastBuffer` | `node:internal/buffer:956:1` |

##### `CallApiCallbackGeneric` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller     | Location         |
| ------: | ----: | ------------: | ------: | ---------- | ---------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `readSync` | `node:fs:695:18` |

##### `ArrayPrototypeSlice` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location                                                          |
| ------: | ----: | ------------: | ------: | ------------------ | ----------------------------------------------------------------- |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `filter`           | `./node_modules/typescript/lib/typescript.js:2533:16 → 2546:16`   |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `instantiateTypes` | `./node_modules/typescript/lib/typescript.js:64640:28 → 65895:28` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `addRange`         | `./node_modules/typescript/lib/typescript.js:2979:18`             |

##### `RegExpPrototypeExec` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getDirectiveFromComment` | `./node_modules/typescript/lib/typescript.js:13343:35` |

##### `StringPrototypeCharCodeAt` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location                                                |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ------------------------------------------------------- |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `getEmitModuleFormatOfFile2`        | `./node_modules/typescript/lib/typescript.js:125236:38` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `combinePaths`                      | `./node_modules/typescript/lib/typescript.js:9111:22`   |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `getRedirectReferenceForResolution` | `./node_modules/typescript/lib/typescript.js:124324:45` |

##### `FastNewRestArguments` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location                        |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `(anonymous)` | `node:internal/fs/utils:730:42` |

##### `Subtract_Baseline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller       | Location                                              |
| ------: | ----: | ------------: | ------: | ------------ | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `mapDefined` | `./node_modules/typescript/lib/typescript.js:2683:20` |

##### `LoadGlobalICBaseline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------------- | ------------------------------------------------------ |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `forEachChildRecursively` | `./node_modules/typescript/lib/typescript.js:31244:33` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `signatureRelatedTo`      | `./node_modules/typescript/lib/typescript.js:68375:32` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `signaturesRelatedTo`     | `./node_modules/typescript/lib/typescript.js:69505:33` |

##### `forEachChildInPropertySignature` (`./node_modules/typescript/lib/typescript.js:31828:74`)

|  Change | Delta |            % | Samples | Caller                   | Location                                               |
| ------: | ----: | -----------: | ------: | ------------------------ | ------------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `bind`                   | `./node_modules/typescript/lib/typescript.js:46600:16` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `getModuleInstanceState` | `./node_modules/typescript/lib/typescript.js:44660:32` |

##### `isExportSpecifier` (`./node_modules/typescript/lib/typescript.js:29378:27`)

|  Change | Delta |            % | Samples | Caller                             | Location                                               |
| ------: | ----: | -----------: | ------: | ---------------------------------- | ------------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `declareSymbolAndAddToSymbolTable` | `./node_modules/typescript/lib/typescript.js:46199:44` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `getSymbolAtLocation`              | `./node_modules/typescript/lib/typescript.js:87755:31` |

##### `bindFunctionOrConstructorType` (`./node_modules/typescript/lib/typescript.js:47501:41`)

|  Change | Delta |             % | Samples | Caller       | Location                                                          |
| ------: | ----: | ------------: | ------: | ------------ | ----------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `bindWorker` | `./node_modules/typescript/lib/typescript.js:46663:22 → 47856:22` |

##### `checkSourceElement` (`./node_modules/typescript/lib/typescript.js:88199:30`)

|  Change | Delta |             % | Samples | Caller                     | Location                                                          |
| ------: | ----: | ------------: | ------: | -------------------------- | ----------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `checkSourceElementWorker` | `./node_modules/typescript/lib/typescript.js:86895:36 → 88208:36` |

##### `getConditionalTypeInstantiation` (`./node_modules/typescript/lib/typescript.js:66239:43`)

| Change | Delta |              % | Samples | Caller                     | Location                                                          |
| -----: | ----: | -------------: | ------: | -------------------------- | ----------------------------------------------------------------- |
| -30.0% |    -3 | 100.0% → 87.5% |  10 → 7 | `instantiateTypeWorker`    | `./node_modules/typescript/lib/typescript.js:65023:33 → 66283:33` |
|    new |    +1 |   0.0% → 12.5% |   0 → 1 | `getReturnTypeOfSignature` | `./node_modules/typescript/lib/typescript.js:62462:36`            |

##### `getImmediateBaseConstraint` (`./node_modules/typescript/lib/typescript.js:61588:40`)

|  Change | Delta |             % | Samples | Caller                            | Location                                                          |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------------------------------------------------------------- |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `getConstraintOfTypeParameter`    | `./node_modules/typescript/lib/typescript.js:60199:40 → 61454:40` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `getBaseConstraintOfType`         | `./node_modules/typescript/lib/typescript.js:60314:35 → 61569:35` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `getConstraintTypeFromMappedType` | `./node_modules/typescript/lib/typescript.js:60015:43`            |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `checkExpressionWorker`           | `./node_modules/typescript/lib/typescript.js:82811:33`            |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |       Samples | Function                                   | Location                                                            |
| -----: | ----: | ------------: | ------------: | ------------------------------------------ | ------------------------------------------------------------------- |
| +24.8% |  +929 | 85.9% → 86.0% | 3,750 → 4,679 | `CallApiCallbackGeneric`                   | `<unknown>`                                                         |
| +24.7% |  +928 |         86.0% | 3,754 → 4,682 | `AsyncFunctionAwaitResolveClosure`         | `<unknown>`                                                         |
| +24.7% |  +926 | 85.8% → 85.9% | 3,748 → 4,674 | `GeneratorPrototypeNext`                   | `<unknown>`                                                         |
| +24.7% |  +924 |         85.8% | 3,747 → 4,671 | `(anonymous)`                              | `./tsc-run.mjs:1:1`                                                 |
| +24.7% |  +924 |         85.8% | 3,746 → 4,670 | `run`                                      | `node:internal/modules/esm/module_job:332:12`                       |
| +24.6% |  +923 |         85.8% | 3,748 → 4,671 | `typeCheckProject`                         | `./tsc-workload.mjs:3:33`                                           |
| +35.1% |  +826 | 53.8% → 58.4% | 2,351 → 3,177 | `flatMap`                                  | `./node_modules/typescript/lib/typescript.js:2612:17 → 2625:17`     |
| +35.2% |  +826 | 53.8% → 58.3% | 2,349 → 3,175 | `getSemanticDiagnostics`                   | `./node_modules/typescript/lib/typescript.js:123327:34 → 124909:34` |
| +35.1% |  +825 | 53.8% → 58.4% | 2,351 → 3,176 | `(anonymous)`                              | `./node_modules/typescript/lib/typescript.js:123385:37 → 124967:37` |
| +35.1% |  +825 | 53.8% → 58.4% | 2,351 → 3,176 | `runWithCancellationToken`                 | `./node_modules/typescript/lib/typescript.js:123365:36 → 124947:36` |
| +35.1% |  +825 | 53.8% → 58.3% | 2,350 → 3,175 | `getDiagnosticsHelper`                     | `./node_modules/typescript/lib/typescript.js:123313:32 → 124895:32` |
| +35.0% |  +824 | 53.9% → 58.4% | 2,352 → 3,176 | `(anonymous)`                              | `./node_modules/typescript/lib/typescript.js:123317:76 → 124899:76` |
| +35.0% |  +824 | 53.8% → 58.3% | 2,351 → 3,175 | `getBindAndCheckDiagnosticsForFileNoCache` | `./node_modules/typescript/lib/typescript.js:123384:52 → 124966:52` |
| +35.0% |  +824 | 53.8% → 58.3% | 2,351 → 3,175 | `getAndCacheDiagnostics`                   | `./node_modules/typescript/lib/typescript.js:123670:34 → 125252:34` |
| +35.0% |  +824 | 53.8% → 58.3% | 2,351 → 3,175 | `getBindAndCheckDiagnosticsForFile`        | `./node_modules/typescript/lib/typescript.js:123381:45 → 124963:45` |
| +35.0% |  +824 | 53.9% → 58.4% | 2,352 → 3,176 | `getSemanticDiagnosticsForFile`            | `./node_modules/typescript/lib/typescript.js:123375:41 → 124957:41` |
| +36.2% |  +780 | 49.4% → 54.0% | 2,156 → 2,936 | `getDiagnostics2`                          | `./node_modules/typescript/lib/typescript.js:87322:27 → 88635:27`   |
| +36.1% |  +778 | 49.4% → 54.0% | 2,158 → 2,936 | `getDiagnosticsWorker`                     | `./node_modules/typescript/lib/typescript.js:87343:32 → 88656:32`   |
| +36.0% |  +777 | 49.5% → 54.0% | 2,159 → 2,936 | `checkSourceFileWorker`                    | `./node_modules/typescript/lib/typescript.js:87270:33 → 88583:33`   |
| +36.0% |  +777 | 49.5% → 54.0% | 2,159 → 2,936 | `checkSourceFile`                          | `./node_modules/typescript/lib/typescript.js:87239:27 → 88552:27`   |

##### Native

|  Change | Delta |             % |       Samples | Function                                          | Location    |
| ------: | ----: | ------------: | ------------: | ------------------------------------------------- | ----------- |
|  +24.8% |  +929 | 85.9% → 86.0% | 3,750 → 4,679 | `CallApiCallbackGeneric`                          | `<unknown>` |
|  +24.7% |  +928 |         86.0% | 3,754 → 4,682 | `AsyncFunctionAwaitResolveClosure`                | `<unknown>` |
|  +24.7% |  +926 | 85.8% → 85.9% | 3,748 → 4,674 | `GeneratorPrototypeNext`                          | `<unknown>` |
|  +41.5% |  +496 | 27.3% → 31.1% | 1,194 → 1,690 | `SetPrototypeForEach`                             | `<unknown>` |
|  +43.4% |  +178 |  9.4% → 10.8% |     410 → 588 | `LoadIC_Megamorphic`                              | `<unknown>` |
|  +32.9% |   +69 |   4.8% → 5.1% |     210 → 279 | `node`                                            | `<unknown>` |
|   +5.2% |   +51 | 22.4% → 18.9% |   980 → 1,031 | `libc.so.6`                                       | `<unknown>` |
|  +26.5% |   +22 |          1.9% |      83 → 105 | `LoadIC`                                          | `<unknown>` |
|  +27.3% |   +21 |          1.8% |       77 → 98 | `MapPrototypeSet`                                 | `<unknown>` |
|  +51.3% |   +20 |   0.9% → 1.1% |       39 → 59 | `StrictEqual_Baseline`                            | `<unknown>` |
|  +51.4% |   +18 |   0.8% → 1.0% |       35 → 53 | `Call_ReceiverIsNullOrUndefined_Baseline_Compact` | `<unknown>` |
| +107.7% |   +14 |   0.3% → 0.5% |       13 → 27 | `MapPrototypeGet`                                 | `<unknown>` |
|  +60.0% |   +12 |   0.5% → 0.6% |       20 → 32 | `BaselineOutOfLinePrologue`                       | `<unknown>` |
| +133.3% |   +12 |   0.2% → 0.4% |        9 → 21 | `StoreIC`                                         | `<unknown>` |
|  +56.3% |    +9 |   0.4% → 0.5% |       16 → 25 | `Call_ReceiverIsNullOrUndefined`                  | `<unknown>` |
|  +44.4% |    +8 |   0.4% → 0.5% |       18 → 26 | `StringAdd_CheckNone`                             | `<unknown>` |
| +233.3% |    +7 |   0.1% → 0.2% |        3 → 10 | `StringSubstring`                                 | `<unknown>` |
|  +13.5% |    +7 |   1.2% → 1.1% |       52 → 59 | `ToBooleanForBaselineJump`                        | `<unknown>` |
|   +6.0% |    +6 |   2.3% → 1.9% |     100 → 106 | `FindOrderedHashMapEntry`                         | `<unknown>` |
|  +17.6% |    +6 |   0.8% → 0.7% |       34 → 40 | `StoreIC_Megamorphic`                             | `<unknown>` |

##### Third-party

| Change | Delta |             % |       Samples | Function                                   | Location                                                            |
| -----: | ----: | ------------: | ------------: | ------------------------------------------ | ------------------------------------------------------------------- |
| +35.1% |  +826 | 53.8% → 58.4% | 2,351 → 3,177 | `flatMap`                                  | `./node_modules/typescript/lib/typescript.js:2612:17 → 2625:17`     |
| +35.2% |  +826 | 53.8% → 58.3% | 2,349 → 3,175 | `getSemanticDiagnostics`                   | `./node_modules/typescript/lib/typescript.js:123327:34 → 124909:34` |
| +35.1% |  +825 | 53.8% → 58.4% | 2,351 → 3,176 | `(anonymous)`                              | `./node_modules/typescript/lib/typescript.js:123385:37 → 124967:37` |
| +35.1% |  +825 | 53.8% → 58.4% | 2,351 → 3,176 | `runWithCancellationToken`                 | `./node_modules/typescript/lib/typescript.js:123365:36 → 124947:36` |
| +35.1% |  +825 | 53.8% → 58.3% | 2,350 → 3,175 | `getDiagnosticsHelper`                     | `./node_modules/typescript/lib/typescript.js:123313:32 → 124895:32` |
| +35.0% |  +824 | 53.9% → 58.4% | 2,352 → 3,176 | `(anonymous)`                              | `./node_modules/typescript/lib/typescript.js:123317:76 → 124899:76` |
| +35.0% |  +824 | 53.8% → 58.3% | 2,351 → 3,175 | `getBindAndCheckDiagnosticsForFileNoCache` | `./node_modules/typescript/lib/typescript.js:123384:52 → 124966:52` |
| +35.0% |  +824 | 53.8% → 58.3% | 2,351 → 3,175 | `getAndCacheDiagnostics`                   | `./node_modules/typescript/lib/typescript.js:123670:34 → 125252:34` |
| +35.0% |  +824 | 53.8% → 58.3% | 2,351 → 3,175 | `getBindAndCheckDiagnosticsForFile`        | `./node_modules/typescript/lib/typescript.js:123381:45 → 124963:45` |
| +35.0% |  +824 | 53.9% → 58.4% | 2,352 → 3,176 | `getSemanticDiagnosticsForFile`            | `./node_modules/typescript/lib/typescript.js:123375:41 → 124957:41` |
| +36.2% |  +780 | 49.4% → 54.0% | 2,156 → 2,936 | `getDiagnostics2`                          | `./node_modules/typescript/lib/typescript.js:87322:27 → 88635:27`   |
| +36.1% |  +778 | 49.4% → 54.0% | 2,158 → 2,936 | `getDiagnosticsWorker`                     | `./node_modules/typescript/lib/typescript.js:87343:32 → 88656:32`   |
| +36.0% |  +777 | 49.5% → 54.0% | 2,159 → 2,936 | `checkSourceFileWorker`                    | `./node_modules/typescript/lib/typescript.js:87270:33 → 88583:33`   |
| +36.0% |  +777 | 49.5% → 54.0% | 2,159 → 2,936 | `checkSourceFile`                          | `./node_modules/typescript/lib/typescript.js:87239:27 → 88552:27`   |
| +36.0% |  +777 | 49.4% → 53.9% | 2,158 → 2,935 | `checkSourceFileWithEagerDiagnostics`      | `./node_modules/typescript/lib/typescript.js:87336:47 → 88649:47`   |
| +35.8% |  +765 | 49.0% → 53.3% | 2,138 → 2,903 | `checkSourceElement`                       | `./node_modules/typescript/lib/typescript.js:86886:30 → 88199:30`   |
| +35.7% |  +763 | 49.0% → 53.3% | 2,140 → 2,903 | `checkSourceElementWorker`                 | `./node_modules/typescript/lib/typescript.js:86895:36 → 88208:36`   |
| +21.4% |  +643 | 68.8% → 67.0% | 3,004 → 3,647 | `forEach`                                  | `./node_modules/typescript/lib/typescript.js:2365:17 → 2378:17`     |
| +39.0% |  +632 | 37.1% → 41.4% | 1,619 → 2,251 | `checkExpressionWorker`                    | `./node_modules/typescript/lib/typescript.js:81516:33 → 82811:33`   |
| +37.9% |  +608 | 36.8% → 40.7% | 1,606 → 2,214 | `checkBlock`                               | `./node_modules/typescript/lib/typescript.js:83716:22 → 85011:22`   |

##### Garbage collector

| Change | Delta |     % |   Samples | Function              | Location    |
| -----: | ----: | ----: | --------: | --------------------- | ----------- |
| +23.7% |  +133 | 12.8% | 561 → 694 | `(garbage collector)` | `<unknown>` |

##### Compiler

| Change | Delta |            % |   Samples | Function     | Location    |
| -----: | ----: | -----------: | --------: | ------------ | ----------- |
|  +6.2% |   +27 | 10.0% → 8.5% | 437 → 464 | `(compiler)` | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % |   Samples | Function                            | Location                                                            |
| -----: | ----: | ------------: | --------: | ----------------------------------- | ------------------------------------------------------------------- |
| -26.8% |  -137 |  11.7% → 6.9% | 512 → 375 | `fileSystemEntryExists`             | `./node_modules/typescript/lib/typescript.js:8818:35 → 8847:35`     |
| -46.1% |   -77 |   3.8% → 1.7% |  167 → 90 | `fileExists`                        | `./node_modules/typescript/lib/typescript.js:8840:24 → 8869:24`     |
| -45.1% |   -74 |   3.8% → 1.7% |  164 → 90 | `fileExists`                        | `./node_modules/typescript/lib/typescript.js:121561:17 → 123139:17` |
| -10.1% |   -42 |   9.5% → 6.9% | 415 → 373 | `resolve`                           | `./node_modules/typescript/lib/typescript.js:121935:14 → 123513:14` |
| -10.1% |   -42 |   9.5% → 6.9% | 416 → 374 | `actualResolveModuleNamesWorker`    | `./node_modules/typescript/lib/typescript.js:122336:38 → 123915:38` |
|  -9.8% |   -41 |   9.6% → 6.9% | 417 → 376 | `resolveModuleNamesReusingOldState` | `./node_modules/typescript/lib/typescript.js:122817:45 → 124396:45` |
|  -9.6% |   -40 |   9.5% → 6.9% | 415 → 375 | `resolveModuleNamesWorker`          | `./node_modules/typescript/lib/typescript.js:122716:36 → 124295:36` |
| -22.9% |   -32 |   3.2% → 2.0% | 140 → 108 | `tryExtension`                      | `./node_modules/typescript/lib/typescript.js:43461:24 → 44654:24`   |
|  -6.9% |   -30 |   9.9% → 7.4% | 433 → 403 | `loadWithModeAwareCache`            | `./node_modules/typescript/lib/typescript.js:121967:32 → 123545:32` |
|  -2.2% |   -19 | 20.1% → 15.8% | 877 → 858 | `(anonymous)`                       | `./node_modules/typescript/lib/typescript.js:122449:24 → 124028:24` |
| -16.4% |   -18 |   2.5% → 1.7% |  110 → 92 | `tryFile`                           | `./node_modules/typescript/lib/typescript.js:43466:17 → 44659:17`   |
|  -9.8% |   -17 |   4.0% → 2.9% | 173 → 156 | `openSync`                          | `node:fs:559:18`                                                    |
|  -8.6% |   -15 |   4.0% → 2.9% | 175 → 160 | `getPackageJsonInfo`                | `./node_modules/typescript/lib/typescript.js:43688:28 → 44881:28`   |
|  -5.5% |   -12 |   5.0% → 3.8% | 218 → 206 | `statSync`                          | `./node_modules/typescript/lib/typescript.js:8602:22 → 8631:22`     |
| -38.7% |   -12 |   0.7% → 0.3% |   31 → 19 | `getPackageScopeForPath`            | `./node_modules/typescript/lib/typescript.js:43629:32 → 44822:32`   |
| -38.7% |   -12 |   0.7% → 0.3% |   31 → 19 | `lookupFromPackageJson`             | `./node_modules/typescript/lib/typescript.js:122140:33 → 123718:33` |
| -38.7% |   -12 |   0.7% → 0.3% |   31 → 19 | `getImpliedNodeFormatForFileWorker` | `./node_modules/typescript/lib/typescript.js:122138:43 → 123716:43` |
| -35.3% |   -12 |   0.8% → 0.4% |   34 → 22 | `getCreateSourceFileOptions`        | `./node_modules/typescript/lib/typescript.js:123978:38 → 125560:38` |
|  -5.7% |   -12 |   4.8% → 3.7% | 211 → 199 | `statSync`                          | `node:fs:1745:18`                                                   |
| -21.2% |   -11 |   1.2% → 0.8% |   52 → 41 | `narrowType`                        | `./node_modules/typescript/lib/typescript.js:72632:24 → 73915:24`   |

##### Native

|  Change | Delta |            % | Samples | Function                      | Location    |
| ------: | ----: | -----------: | ------: | ----------------------------- | ----------- |
|  -37.5% |    -9 |  0.5% → 0.3% | 24 → 15 | `CompileLazy`                 | `<unknown>` |
|  -30.0% |    -9 |  0.7% → 0.4% | 30 → 21 | `MapPrototypeForEach`         | `<unknown>` |
|  -41.7% |    -5 |  0.3% → 0.1% |  12 → 7 | `StringAddConvertRight`       | `<unknown>` |
|  -29.4% |    -5 |  0.4% → 0.2% | 17 → 12 | `KeyedLoadIC_Megamorphic`     | `<unknown>` |
|  -80.0% |    -4 | 0.1% → <0.1% |   5 → 1 | `RegExpPrototypeExec`         | `<unknown>` |
|  -75.0% |    -3 | 0.1% → <0.1% |   4 → 1 | `InterpreterEntryTrampoline`  | `<unknown>` |
|  -33.3% |    -3 |  0.2% → 0.1% |   9 → 6 | `StringEqual`                 | `<unknown>` |
|  -30.0% |    -3 |  0.2% → 0.1% |  10 → 7 | `SetPrototypeAdd`             | `<unknown>` |
|  -11.8% |    -2 |  0.4% → 0.3% | 17 → 15 | `BaselineLeaveFrame`          | `<unknown>` |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `StringPrototypeCharCodeAt`   | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `TypedArrayPrototypeLength`   | `<unknown>` |
|  -66.7% |    -2 | 0.1% → <0.1% |   3 → 1 | `GreaterThanOrEqual_Baseline` | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `LessThanOrEqual_Baseline`    | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `RegExpPrototypeTest`         | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |   2 → 0 | `CreateTypedArray`            | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `libgcc_s.so.1`               | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `ArrayFilter`                 | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `FastNewRestArguments`        | `<unknown>` |
| removed |    -1 | <0.1% → 0.0% |   1 → 0 | `Subtract_Baseline`           | `<unknown>` |
|  -50.0% |    -1 |        <0.1% |   2 → 1 | `LoadGlobalICBaseline`        | `<unknown>` |

##### Third-party

| Change | Delta |             % |   Samples | Function                            | Location                                                            |
| -----: | ----: | ------------: | --------: | ----------------------------------- | ------------------------------------------------------------------- |
| -26.8% |  -137 |  11.7% → 6.9% | 512 → 375 | `fileSystemEntryExists`             | `./node_modules/typescript/lib/typescript.js:8818:35 → 8847:35`     |
| -46.1% |   -77 |   3.8% → 1.7% |  167 → 90 | `fileExists`                        | `./node_modules/typescript/lib/typescript.js:8840:24 → 8869:24`     |
| -45.1% |   -74 |   3.8% → 1.7% |  164 → 90 | `fileExists`                        | `./node_modules/typescript/lib/typescript.js:121561:17 → 123139:17` |
| -10.1% |   -42 |   9.5% → 6.9% | 415 → 373 | `resolve`                           | `./node_modules/typescript/lib/typescript.js:121935:14 → 123513:14` |
| -10.1% |   -42 |   9.5% → 6.9% | 416 → 374 | `actualResolveModuleNamesWorker`    | `./node_modules/typescript/lib/typescript.js:122336:38 → 123915:38` |
|  -9.8% |   -41 |   9.6% → 6.9% | 417 → 376 | `resolveModuleNamesReusingOldState` | `./node_modules/typescript/lib/typescript.js:122817:45 → 124396:45` |
|  -9.6% |   -40 |   9.5% → 6.9% | 415 → 375 | `resolveModuleNamesWorker`          | `./node_modules/typescript/lib/typescript.js:122716:36 → 124295:36` |
| -22.9% |   -32 |   3.2% → 2.0% | 140 → 108 | `tryExtension`                      | `./node_modules/typescript/lib/typescript.js:43461:24 → 44654:24`   |
|  -6.9% |   -30 |   9.9% → 7.4% | 433 → 403 | `loadWithModeAwareCache`            | `./node_modules/typescript/lib/typescript.js:121967:32 → 123545:32` |
|  -2.2% |   -19 | 20.1% → 15.8% | 877 → 858 | `(anonymous)`                       | `./node_modules/typescript/lib/typescript.js:122449:24 → 124028:24` |
| -16.4% |   -18 |   2.5% → 1.7% |  110 → 92 | `tryFile`                           | `./node_modules/typescript/lib/typescript.js:43466:17 → 44659:17`   |
|  -8.6% |   -15 |   4.0% → 2.9% | 175 → 160 | `getPackageJsonInfo`                | `./node_modules/typescript/lib/typescript.js:43688:28 → 44881:28`   |
|  -5.5% |   -12 |   5.0% → 3.8% | 218 → 206 | `statSync`                          | `./node_modules/typescript/lib/typescript.js:8602:22 → 8631:22`     |
| -38.7% |   -12 |   0.7% → 0.3% |   31 → 19 | `getPackageScopeForPath`            | `./node_modules/typescript/lib/typescript.js:43629:32 → 44822:32`   |
| -38.7% |   -12 |   0.7% → 0.3% |   31 → 19 | `lookupFromPackageJson`             | `./node_modules/typescript/lib/typescript.js:122140:33 → 123718:33` |
| -38.7% |   -12 |   0.7% → 0.3% |   31 → 19 | `getImpliedNodeFormatForFileWorker` | `./node_modules/typescript/lib/typescript.js:122138:43 → 123716:43` |
| -35.3% |   -12 |   0.8% → 0.4% |   34 → 22 | `getCreateSourceFileOptions`        | `./node_modules/typescript/lib/typescript.js:123978:38 → 125560:38` |
| -21.2% |   -11 |   1.2% → 0.8% |   52 → 41 | `narrowType`                        | `./node_modules/typescript/lib/typescript.js:72632:24 → 73915:24`   |
| -83.3% |   -10 |  0.3% → <0.1% |    12 → 2 | `parseEntityName`                   | `./node_modules/typescript/lib/typescript.js:32946:27 → 34001:27`   |
| -66.7% |   -10 |   0.3% → 0.1% |    15 → 5 | `parseFunctionOrConstructorType`    | `./node_modules/typescript/lib/typescript.js:33704:42 → 34759:42`   |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `CallApiCallbackGeneric` (`<unknown>`)

|  Change | Delta |             % |       Samples | Caller      | Location                                      |
| ------: | ----: | ------------: | ------------: | ----------- | --------------------------------------------- |
|  +24.7% |  +924 | 99.9% → 99.8% | 3,746 → 4,670 | `run`       | `node:internal/modules/esm/module_job:332:12` |
| +125.0% |    +5 |   0.1% → 0.2% |         4 → 9 | `(unknown)` | `<unknown>`                                   |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `readSync`  | `node:fs:695:18`                              |

##### `GeneratorPrototypeNext` (`<unknown>`)

|  Change | Delta |           % |       Samples | Caller                     | Location                                                          |
| ------: | ----: | ----------: | ------------: | -------------------------- | ----------------------------------------------------------------- |
|  +24.7% |  +924 |       99.9% | 3,746 → 4,670 | `CallApiCallbackGeneric`   | `<unknown>`                                                       |
|  +22.9% |    +8 |        0.9% |       35 → 43 | `getUnmatchedProperty`     | `./node_modules/typescript/lib/typescript.js:69731:32 → 71014:32` |
|  +37.5% |    +3 |        0.2% |        8 → 11 | `firstOrUndefinedIterator` | `./node_modules/typescript/lib/typescript.js:3046:34 → 3059:34`   |
|  +16.7% |    +1 | 0.2% → 0.1% |         6 → 7 | `inferFromObjectTypes`     | `./node_modules/typescript/lib/typescript.js:70332:34 → 71615:34` |
| +100.0% |    +1 |       <0.1% |         1 → 2 | `typesDefinitelyUnrelated` | `./node_modules/typescript/lib/typescript.js:69737:36 → 71020:36` |

##### `(anonymous)` (`./tsc-run.mjs:1:1`)

| Change | Delta |      % |       Samples | Caller                   | Location    |
| -----: | ----: | -----: | ------------: | ------------------------ | ----------- |
| +24.7% |  +924 | 100.0% | 3,746 → 4,670 | `GeneratorPrototypeNext` | `<unknown>` |

##### `run` (`node:internal/modules/esm/module_job:332:12`)

| Change | Delta |      % |       Samples | Caller                             | Location    |
| -----: | ----: | -----: | ------------: | ---------------------------------- | ----------- |
| +24.7% |  +924 | 100.0% | 3,746 → 4,670 | `AsyncFunctionAwaitResolveClosure` | `<unknown>` |

##### `typeCheckProject` (`./tsc-workload.mjs:3:33`)

| Change | Delta |      % |       Samples | Caller        | Location            |
| -----: | ----: | -----: | ------------: | ------------- | ------------------- |
| +24.7% |  +924 | 100.0% | 3,747 → 4,671 | `(anonymous)` | `./tsc-run.mjs:1:1` |

##### `flatMap` (`./node_modules/typescript/lib/typescript.js:2625:17`)

| Change | Delta |              % |       Samples | Caller                              | Location                                                            |
| -----: | ----: | -------------: | ------------: | ----------------------------------- | ------------------------------------------------------------------- |
| +35.1% |  +825 | 100.0% → 99.9% | 2,350 → 3,175 | `getDiagnosticsHelper`              | `./node_modules/typescript/lib/typescript.js:123313:32 → 124895:32` |
|    new |    +1 |   0.0% → <0.1% |         0 → 1 | `getRegularExpressionsForWildcards` | `./node_modules/typescript/lib/typescript.js:22090:43`              |

##### `getSemanticDiagnostics` (`./node_modules/typescript/lib/typescript.js:124909:34`)

| Change | Delta |      % |       Samples | Caller             | Location                  |
| -----: | ----: | -----: | ------------: | ------------------ | ------------------------- |
| +35.2% |  +827 | 100.0% | 2,348 → 3,175 | `typeCheckProject` | `./tsc-workload.mjs:3:33` |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:124967:37`)

| Change | Delta |      % |       Samples | Caller                     | Location                                                            |
| -----: | ----: | -----: | ------------: | -------------------------- | ------------------------------------------------------------------- |
| +35.1% |  +825 | 100.0% | 2,351 → 3,176 | `runWithCancellationToken` | `./node_modules/typescript/lib/typescript.js:123365:36 → 124947:36` |

##### `runWithCancellationToken` (`./node_modules/typescript/lib/typescript.js:124947:36`)

| Change | Delta |      % |       Samples | Caller                                     | Location                                                            |
| -----: | ----: | -----: | ------------: | ------------------------------------------ | ------------------------------------------------------------------- |
| +35.0% |  +824 | 100.0% | 2,351 → 3,175 | `getBindAndCheckDiagnosticsForFileNoCache` | `./node_modules/typescript/lib/typescript.js:123384:52 → 124966:52` |

##### `getDiagnosticsHelper` (`./node_modules/typescript/lib/typescript.js:124895:32`)

| Change | Delta |      % |       Samples | Caller                   | Location                                                            |
| -----: | ----: | -----: | ------------: | ------------------------ | ------------------------------------------------------------------- |
| +35.2% |  +826 | 100.0% | 2,349 → 3,175 | `getSemanticDiagnostics` | `./node_modules/typescript/lib/typescript.js:123327:34 → 124909:34` |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:124899:76`)

| Change | Delta |      % |       Samples | Caller    | Location                                                        |
| -----: | ----: | -----: | ------------: | --------- | --------------------------------------------------------------- |
| +35.1% |  +825 | 100.0% | 2,351 → 3,176 | `flatMap` | `./node_modules/typescript/lib/typescript.js:2612:17 → 2625:17` |

##### `getBindAndCheckDiagnosticsForFileNoCache` (`./node_modules/typescript/lib/typescript.js:124966:52`)

| Change | Delta |      % |       Samples | Caller                   | Location                                                            |
| -----: | ----: | -----: | ------------: | ------------------------ | ------------------------------------------------------------------- |
| +35.0% |  +824 | 100.0% | 2,351 → 3,175 | `getAndCacheDiagnostics` | `./node_modules/typescript/lib/typescript.js:123670:34 → 125252:34` |

##### `getAndCacheDiagnostics` (`./node_modules/typescript/lib/typescript.js:125252:34`)

| Change | Delta |      % |       Samples | Caller                              | Location                                                            |
| -----: | ----: | -----: | ------------: | ----------------------------------- | ------------------------------------------------------------------- |
| +35.0% |  +824 | 100.0% | 2,351 → 3,175 | `getBindAndCheckDiagnosticsForFile` | `./node_modules/typescript/lib/typescript.js:123381:45 → 124963:45` |

##### `getBindAndCheckDiagnosticsForFile` (`./node_modules/typescript/lib/typescript.js:124963:45`)

| Change | Delta |      % |       Samples | Caller                          | Location                                                            |
| -----: | ----: | -----: | ------------: | ------------------------------- | ------------------------------------------------------------------- |
| +35.1% |  +825 | 100.0% | 2,350 → 3,175 | `getSemanticDiagnosticsForFile` | `./node_modules/typescript/lib/typescript.js:123375:41 → 124957:41` |

##### `getSemanticDiagnosticsForFile` (`./node_modules/typescript/lib/typescript.js:124957:41`)

| Change | Delta |      % |       Samples | Caller        | Location                                                            |
| -----: | ----: | -----: | ------------: | ------------- | ------------------------------------------------------------------- |
| +35.0% |  +824 | 100.0% | 2,352 → 3,176 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:123317:76 → 124899:76` |

##### `getDiagnostics2` (`./node_modules/typescript/lib/typescript.js:88635:27`)

| Change | Delta |      % |       Samples | Caller        | Location                                                            |
| -----: | ----: | -----: | ------------: | ------------- | ------------------------------------------------------------------- |
| +36.1% |  +779 | 100.0% | 2,156 → 2,935 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:123385:37 → 124967:37` |

##### `getDiagnosticsWorker` (`./node_modules/typescript/lib/typescript.js:88656:32`)

| Change | Delta |              % |       Samples | Caller            | Location                                                          |
| -----: | ----: | -------------: | ------------: | ----------------- | ----------------------------------------------------------------- |
| +36.2% |  +780 | 99.9% → 100.0% | 2,156 → 2,936 | `getDiagnostics2` | `./node_modules/typescript/lib/typescript.js:87322:27 → 88635:27` |

##### `checkSourceFileWorker` (`./node_modules/typescript/lib/typescript.js:88583:33`)

| Change | Delta |      % |       Samples | Caller            | Location                                                          |
| -----: | ----: | -----: | ------------: | ----------------- | ----------------------------------------------------------------- |
| +36.0% |  +777 | 100.0% | 2,159 → 2,936 | `checkSourceFile` | `./node_modules/typescript/lib/typescript.js:87239:27 → 88552:27` |

##### `checkSourceFile` (`./node_modules/typescript/lib/typescript.js:88552:27`)

| Change | Delta |      % |       Samples | Caller                                | Location                                                          |
| -----: | ----: | -----: | ------------: | ------------------------------------- | ----------------------------------------------------------------- |
| +36.0% |  +777 | 100.0% | 2,158 → 2,935 | `checkSourceFileWithEagerDiagnostics` | `./node_modules/typescript/lib/typescript.js:87336:47 → 88649:47` |

##### `SetPrototypeForEach` (`<unknown>`)

| Change | Delta |      % |       Samples | Caller               | Location                                                          |
| -----: | ----: | -----: | ------------: | -------------------- | ----------------------------------------------------------------- |
| +41.5% |  +496 | 100.0% | 1,194 → 1,690 | `checkDeferredNodes` | `./node_modules/typescript/lib/typescript.js:87179:30 → 88492:30` |

##### `LoadIC_Megamorphic` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location                                                          |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------------------------------------------------------------- |
|  +51.9% |   +27 | 12.7% → 13.4% | 52 → 79 | `isRelatedTo`                            | `./node_modules/typescript/lib/typescript.js:66493:25 → 67753:25` |
|  +83.3% |   +10 |   2.9% → 3.7% | 12 → 22 | `recursiveTypeRelatedTo`                 | `./node_modules/typescript/lib/typescript.js:67063:36 → 68323:36` |
|  +47.6% |   +10 |   5.1% → 5.3% | 21 → 31 | `instantiateTypeWorker`                  | `./node_modules/typescript/lib/typescript.js:65023:33 → 66283:33` |
| +100.0% |    +9 |   2.2% → 3.1% |  9 → 18 | `inferFromObjectTypes`                   | `./node_modules/typescript/lib/typescript.js:70332:34 → 71615:34` |
| +160.0% |    +8 |   1.2% → 2.2% |  5 → 13 | `getPropertiesOfUnionOrIntersectionType` | `./node_modules/typescript/lib/typescript.js:60131:50 → 61386:50` |

##### `node` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                       | Location                                                          |
| ------: | ----: | ----------: | ------: | ---------------------------- | ----------------------------------------------------------------- |
| +100.0% |   +10 | 4.8% → 7.2% | 10 → 20 | `(unknown)`                  | `<unknown>`                                                       |
| +300.0% |    +9 | 1.4% → 4.3% |  3 → 12 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
| +175.0% |    +7 | 1.9% → 3.9% |  4 → 11 | `recursiveTypeRelatedTo`     | `./node_modules/typescript/lib/typescript.js:67063:36 → 68323:36` |
| +100.0% |    +6 | 2.9% → 4.3% |  6 → 12 | `slice`                      | `node:buffer:640:12`                                              |
| removed |    -4 | 1.9% → 0.0% |   4 → 0 | `parseJSDocCommentWorker`    | `./node_modules/typescript/lib/typescript.js:37231:37`            |

##### `libc.so.6` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                  | Location                                                        |
| ------: | ----: | ------------: | --------: | ----------------------- | --------------------------------------------------------------- |
|  -43.8% |  -128 | 29.8% → 15.9% | 292 → 164 | `fileSystemEntryExists` | `./node_modules/typescript/lib/typescript.js:8818:35 → 8847:35` |
|     new |  +111 |  0.0% → 10.8% |   0 → 111 | `tryFileLookup`         | `./node_modules/typescript/lib/typescript.js:44668:23`          |
|  +42.0% |   +34 |  8.3% → 11.2% |  81 → 115 | `closeSync`             | `node:fs:516:19`                                                |
|  +30.5% |   +32 | 10.7% → 13.3% | 105 → 137 | `readSync`              | `node:fs:695:18`                                                |
| +100.0% |   +20 |   2.0% → 3.9% |   20 → 40 | `directoryExists`       | `./node_modules/typescript/lib/typescript.js:8843:29 → 8872:29` |

##### `LoadIC` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                                         | Location                                                          |
| ------: | ----: | ----------: | ------: | ---------------------------------------------- | ----------------------------------------------------------------- |
| +300.0% |    +3 | 1.2% → 3.8% |   1 → 4 | `compareSignaturesRelated`                     | `./node_modules/typescript/lib/typescript.js:65804:36 → 67064:36` |
|     new |    +3 | 0.0% → 2.9% |   0 → 3 | `instantiateAnonymousType`                     | `./node_modules/typescript/lib/typescript.js:66215:36`            |
|     new |    +3 | 0.0% → 2.9% |   0 → 3 | `inferFromSignatures`                          | `./node_modules/typescript/lib/typescript.js:71727:33`            |
|  -66.7% |    -2 | 3.6% → 1.0% |   3 → 1 | `structuredTypeRelatedToWorker`                | `./node_modules/typescript/lib/typescript.js:67277:43 → 68537:43` |
| +200.0% |    +2 | 1.2% → 2.9% |   1 → 3 | `checkPropertyAccessExpressionOrQualifiedName` | `./node_modules/typescript/lib/typescript.js:75918:56 → 77201:56` |

##### `MapPrototypeSet` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                   | Location                                                          |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ----------------------------------------------------------------- |
|  +50.0% |    +6 | 15.6% → 18.4% | 12 → 18 | `resetMaybeStack`                        | `./node_modules/typescript/lib/typescript.js:67196:31 → 68456:31` |
| +150.0% |    +3 |   2.6% → 5.1% |   2 → 5 | `recursiveTypeRelatedTo`                 | `./node_modules/typescript/lib/typescript.js:67063:36 → 68323:36` |
|  +30.0% |    +3 | 13.0% → 13.3% | 10 → 13 | `createNormalizedTypeReference`          | `./node_modules/typescript/lib/typescript.js:62541:41 → 63796:41` |
| +300.0% |    +3 |   1.3% → 4.1% |   1 → 4 | `getPropertiesOfUnionOrIntersectionType` | `./node_modules/typescript/lib/typescript.js:60131:50 → 61386:50` |
|  -50.0% |    -3 |   7.8% → 3.1% |   6 → 3 | `getConditionalTypeInstantiation`        | `./node_modules/typescript/lib/typescript.js:64979:43 → 66239:43` |

##### `StrictEqual_Baseline` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                  | Location                                                          |
| ------: | ----: | ----------: | ------: | ----------------------- | ----------------------------------------------------------------- |
| +150.0% |    +3 | 5.1% → 8.5% |   2 → 5 | `nextToken`             | `./node_modules/typescript/lib/typescript.js:31960:21 → 33015:21` |
| removed |    -2 | 5.1% → 0.0% |   2 → 0 | `propertyRelatedTo`     | `./node_modules/typescript/lib/typescript.js:67970:31`            |
|     new |    +2 | 0.0% → 3.4% |   0 → 2 | `inferFromSignatures`   | `./node_modules/typescript/lib/typescript.js:71727:33`            |
|     new |    +2 | 0.0% → 3.4% |   0 → 2 | `signatureRelatedTo`    | `./node_modules/typescript/lib/typescript.js:69635:32`            |
| +100.0% |    +1 | 2.6% → 3.4% |   1 → 2 | `nextTokenWithoutCheck` | `./node_modules/typescript/lib/typescript.js:31953:33 → 33008:33` |

##### `Call_ReceiverIsNullOrUndefined_Baseline_Compact` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                           | Location                                               |
| ------: | ----: | ----------: | ------: | -------------------------------- | ------------------------------------------------------ |
| removed |    -2 | 5.7% → 0.0% |   2 → 0 | `getSignatureApplicabilityError` | `./node_modules/typescript/lib/typescript.js:76912:42` |
|     new |    +2 | 0.0% → 3.8% |   0 → 2 | `instantiateTypeWorker`          | `./node_modules/typescript/lib/typescript.js:66283:33` |
|     new |    +2 | 0.0% → 3.8% |   0 → 2 | `checkTypeRelatedTo`             | `./node_modules/typescript/lib/typescript.js:67445:30` |
|     new |    +2 | 0.0% → 3.8% |   0 → 2 | `chooseOverload`                 | `./node_modules/typescript/lib/typescript.js:78765:28` |
| removed |    -1 | 2.9% → 0.0% |   1 → 0 | `parsePropertyName`              | `./node_modules/typescript/lib/typescript.js:32353:29` |

##### `MapPrototypeGet` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                   | Location                                                          |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- | ----------------------------------------------------------------- |
| +150.0% |    +3 | 15.4% → 18.5% |   2 → 5 | `getIntersectionType`                                    | `./node_modules/typescript/lib/typescript.js:63112:31 → 64367:31` |
| +200.0% |    +2 |  7.7% → 11.1% |   1 → 3 | `getObjectTypeInstantiation`                             | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
|     new |    +2 |   0.0% → 7.4% |   0 → 2 | `getPropertyOfType`                                      | `./node_modules/typescript/lib/typescript.js:61994:29`            |
|     new |    +2 |   0.0% → 7.4% |   0 → 2 | `getSignatureInstantiationWithoutFillingInTypeArguments` | `./node_modules/typescript/lib/typescript.js:62552:66`            |
|     new |    +2 |   0.0% → 7.4% |   0 → 2 | `getFromDirectoryCache`                                  | `./node_modules/typescript/lib/typescript.js:43865:33`            |

##### `BaselineOutOfLinePrologue` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                                         | Location                                               |
| ------: | ----: | ----------: | ------: | ---------------------------------------------- | ------------------------------------------------------ |
|     new |    +3 | 0.0% → 9.4% |   0 → 3 | `checkPropertyAccessExpressionOrQualifiedName` | `./node_modules/typescript/lib/typescript.js:77201:56` |
|     new |    +3 | 0.0% → 9.4% |   0 → 3 | `some`                                         | `./node_modules/typescript/lib/typescript.js:2794:14`  |
| removed |    -1 | 5.0% → 0.0% |   1 → 0 | `(anonymous)`                                  | `./node_modules/typescript/lib/typescript.js:31696:71` |
| removed |    -1 | 5.0% → 0.0% |   1 → 0 | `bind`                                         | `./node_modules/typescript/lib/typescript.js:46600:16` |
| removed |    -1 | 5.0% → 0.0% |   1 → 0 | `instantiateSignatures`                        | `./node_modules/typescript/lib/typescript.js:64643:33` |

##### `StoreIC` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                          | Location                                                          |
| ------: | ----: | ------------: | ------: | ------------------------------- | ----------------------------------------------------------------- |
| +200.0% |    +2 | 11.1% → 14.3% |   1 → 3 | `checkExpressionWorker`         | `./node_modules/typescript/lib/typescript.js:81516:33 → 82811:33` |
|     new |    +2 |   0.0% → 9.5% |   0 → 2 | `parseSourceFile`               | `./node_modules/typescript/lib/typescript.js:32523:27`            |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `parseVariableStatement`        | `./node_modules/typescript/lib/typescript.js:36261:34`            |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `parseMemberExpressionOrHigher` | `./node_modules/typescript/lib/typescript.js:34739:41`            |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `fileExists`                    | `./node_modules/typescript/lib/typescript.js:8840:24`             |

##### `Call_ReceiverIsNullOrUndefined` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                                  | Location                                               |
| ------: | ----: | ----------: | ------: | --------------------------------------- | ------------------------------------------------------ |
|     new |    +2 | 0.0% → 8.0% |   0 → 2 | `forEachChildInUnionOrIntersectionType` | `./node_modules/typescript/lib/typescript.js:32237:47` |
| removed |    -1 | 6.3% → 0.0% |   1 → 0 | `parseUnionTypeOrHigher`                | `./node_modules/typescript/lib/typescript.js:34017:34` |
| removed |    -1 | 6.3% → 0.0% |   1 → 0 | `parseReturnType`                       | `./node_modules/typescript/lib/typescript.js:33393:27` |
| removed |    -1 | 6.3% → 0.0% |   1 → 0 | `forEachChildInPropertySignature`       | `./node_modules/typescript/lib/typescript.js:30776:74` |
| removed |    -1 | 6.3% → 0.0% |   1 → 0 | `bindEachFunctionsFirst`                | `./node_modules/typescript/lib/typescript.js:45222:34` |

##### `StringAdd_CheckNone` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location                                                          |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------------------------------------------------------------- |
| +200.0% |    +6 | 16.7% → 34.6% |   3 → 9 | `instantiateTypeWorker`      | `./node_modules/typescript/lib/typescript.js:65023:33 → 66283:33` |
|  -40.0% |    -2 | 27.8% → 11.5% |   5 → 3 | `isRelatedTo`                | `./node_modules/typescript/lib/typescript.js:66493:25 → 67753:25` |
| +100.0% |    +2 | 11.1% → 15.4% |   2 → 4 | `invokeOnce`                 | `./node_modules/typescript/lib/typescript.js:70091:24 → 71374:24` |
|     new |    +2 |   0.0% → 7.7% |   0 → 2 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66040:38`            |
| removed |    -1 |   5.6% → 0.0% |   1 → 0 | `parseTag`                   | `./node_modules/typescript/lib/typescript.js:37411:24`            |

##### `StringSubstring` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                    | Location                                               |
| ------: | ----: | -----------: | ------: | ------------------------- | ------------------------------------------------------ |
|     new |    +2 | 0.0% → 20.0% |   0 → 2 | `parseOptional`           | `./node_modules/typescript/lib/typescript.js:33216:25` |
|     new |    +2 | 0.0% → 20.0% |   0 → 2 | `parseJSDocCommentWorker` | `./node_modules/typescript/lib/typescript.js:38286:37` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `parseParameters`         | `./node_modules/typescript/lib/typescript.js:33421:27` |
|     new |    +1 | 0.0% → 10.0% |   0 → 1 | `scanRange`               | `./node_modules/typescript/lib/typescript.js:14560:21` |
|     new |    +1 | 0.0% → 10.0% |   0 → 1 | `parseSemicolon`          | `./node_modules/typescript/lib/typescript.js:33284:26` |

##### `ToBooleanForBaselineJump` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                                       | Location                                                          |
| ------: | ----: | ----------: | ------: | -------------------------------------------- | ----------------------------------------------------------------- |
| removed |    -2 | 3.8% → 0.0% |   2 → 0 | `setParentRecursive`                         | `./node_modules/typescript/lib/typescript.js:21708:28`            |
|  -66.7% |    -2 | 5.8% → 1.7% |   3 → 1 | `isRelatedTo`                                | `./node_modules/typescript/lib/typescript.js:66493:25 → 67753:25` |
| removed |    -2 | 3.8% → 0.0% |   2 → 0 | `getPropertyOfUnionOrIntersectionType`       | `./node_modules/typescript/lib/typescript.js:60674:48`            |
|     new |    +2 | 0.0% → 3.4% |   0 → 2 | `instantiateTypeWorker`                      | `./node_modules/typescript/lib/typescript.js:66283:33`            |
|     new |    +2 | 0.0% → 3.4% |   0 → 2 | `loadModuleFromSpecificNodeModulesDirectory` | `./node_modules/typescript/lib/typescript.js:45536:52`            |

##### `FindOrderedHashMapEntry` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                          | Location                                                          |
| ------: | ----: | -----------: | ------: | ------------------------------- | ----------------------------------------------------------------- |
| +225.0% |    +9 | 4.0% → 12.3% |  4 → 13 | `MapPrototypeGet`               | `<unknown>`                                                       |
|  +88.9% |    +8 | 9.0% → 16.0% |  9 → 17 | `getObjectTypeInstantiation`    | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
|  -57.1% |    -4 |  7.0% → 2.8% |   7 → 3 | `createNormalizedTypeReference` | `./node_modules/typescript/lib/typescript.js:62541:41 → 63796:41` |
|  -50.0% |    -3 |  6.0% → 2.8% |   6 → 3 | `parseIdentifierName`           | `./node_modules/typescript/lib/typescript.js:32324:31 → 33379:31` |
| removed |    -3 |  3.0% → 0.0% |   3 → 0 | `parseEntityName`               | `./node_modules/typescript/lib/typescript.js:32946:27`            |

##### `StoreIC_Megamorphic` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                            | Location                                                          |
| ------: | ----: | -----------: | ------: | --------------------------------- | ----------------------------------------------------------------- |
| removed |    -4 | 11.8% → 0.0% |   4 → 0 | `resolveAnonymousTypeMembers`     | `./node_modules/typescript/lib/typescript.js:59723:39`            |
| removed |    -3 |  8.8% → 0.0% |   3 → 0 | `parseIntersectionTypeOrHigher`   | `./node_modules/typescript/lib/typescript.js:34014:41`            |
| +300.0% |    +3 | 2.9% → 10.0% |   1 → 4 | `bind`                            | `./node_modules/typescript/lib/typescript.js:46600:16 → 47793:16` |
|  -66.7% |    -2 |  8.8% → 2.5% |   3 → 1 | `forEachChildInTypeReference`     | `./node_modules/typescript/lib/typescript.js:30826:66 → 31878:66` |
| removed |    -2 |  5.9% → 0.0% |   2 → 0 | `forEachChildInPropertySignature` | `./node_modules/typescript/lib/typescript.js:30776:74`            |

##### `checkSourceFileWithEagerDiagnostics` (`./node_modules/typescript/lib/typescript.js:88649:47`)

| Change | Delta |      % |       Samples | Caller                 | Location                                                          |
| -----: | ----: | -----: | ------------: | ---------------------- | ----------------------------------------------------------------- |
| +36.0% |  +777 | 100.0% | 2,158 → 2,935 | `getDiagnosticsWorker` | `./node_modules/typescript/lib/typescript.js:87343:32 → 88656:32` |

##### `checkSourceElement` (`./node_modules/typescript/lib/typescript.js:88199:30`)

| Change | Delta |             % |       Samples | Caller                                                 | Location                                                          |
| -----: | ----: | ------------: | ------------: | ------------------------------------------------------ | ----------------------------------------------------------------- |
| +32.1% |  +600 | 87.3% → 85.0% | 1,867 → 2,467 | `forEach`                                              | `./node_modules/typescript/lib/typescript.js:2365:17 → 2378:17`   |
| +35.0% |  +288 | 38.4% → 38.2% |   822 → 1,110 | `checkFunctionExpressionOrObjectLiteralMethodDeferred` | `./node_modules/typescript/lib/typescript.js:79840:64 → 81135:64` |
| +52.6% |  +201 | 17.9% → 20.1% |     382 → 583 | `checkBlock`                                           | `./node_modules/typescript/lib/typescript.js:83716:22 → 85011:22` |
| +65.1% |  +121 |  8.7% → 10.6% |     186 → 307 | `checkVariableStatement`                               | `./node_modules/typescript/lib/typescript.js:84119:34 → 85414:34` |
| +44.8% |  +112 | 11.7% → 12.5% |     250 → 362 | `checkTypeAliasDeclaration`                            | `./node_modules/typescript/lib/typescript.js:85990:37 → 87285:37` |

##### `checkSourceElementWorker` (`./node_modules/typescript/lib/typescript.js:88208:36`)

|  Change | Delta |              % |       Samples | Caller                         | Location                                                          |
| ------: | ----: | -------------: | ------------: | ------------------------------ | ----------------------------------------------------------------- |
|  +35.8% |  +766 | 99.9% → 100.0% | 2,137 → 2,903 | `checkSourceElement`           | `./node_modules/typescript/lib/typescript.js:86886:30 → 88199:30` |
|  +59.2% |  +203 |  16.0% → 18.8% |     343 → 546 | `checkDeferredNode`            | `./node_modules/typescript/lib/typescript.js:87186:29 → 88499:29` |
|  +80.0% |    +4 |    0.2% → 0.3% |         5 → 9 | `checkSignatureDeclaration`    | `./node_modules/typescript/lib/typescript.js:81792:37 → 83087:37` |
| +150.0% |    +3 |    0.1% → 0.2% |         2 → 5 | `checkVariableLikeDeclaration` | `./node_modules/typescript/lib/typescript.js:83907:40 → 85202:40` |
|     new |    +1 |   0.0% → <0.1% |         0 → 1 | `checkParameter`               | `./node_modules/typescript/lib/typescript.js:82969:26`            |

##### `forEach` (`./node_modules/typescript/lib/typescript.js:2378:17`)

| Change | Delta |             % |       Samples | Caller                          | Location                                                            |
| -----: | ----: | ------------: | ------------: | ------------------------------- | ------------------------------------------------------------------- |
| +33.3% |  +407 | 40.7% → 44.7% | 1,222 → 1,629 | `checkBlock`                    | `./node_modules/typescript/lib/typescript.js:83716:22 → 85011:22`   |
| +28.3% |  +273 | 32.1% → 33.9% |   964 → 1,237 | `checkSourceFileWorker`         | `./node_modules/typescript/lib/typescript.js:87270:33 → 88583:33`   |
| +25.1% |  +176 | 23.3% → 24.0% |     701 → 877 | `checkVariableDeclarationList`  | `./node_modules/typescript/lib/typescript.js:84112:40 → 85407:40`   |
| +31.9% |   +81 |   8.5% → 9.2% |     254 → 335 | `processLibReferenceDirectives` | `./node_modules/typescript/lib/typescript.js:124349:41 → 125931:41` |
| +19.1% |   +63 | 11.0% → 10.7% |     329 → 392 | `checkClassDeclaration`         | `./node_modules/typescript/lib/typescript.js:85417:33 → 86712:33`   |

##### `checkExpressionWorker` (`./node_modules/typescript/lib/typescript.js:82811:33`)

| Change | Delta |             % |       Samples | Caller                              | Location                                                          |
| -----: | ----: | ------------: | ------------: | ----------------------------------- | ----------------------------------------------------------------- |
| +46.2% |  +569 | 76.0% → 80.0% | 1,231 → 1,800 | `checkExpression`                   | `./node_modules/typescript/lib/typescript.js:81476:27 → 82771:27` |
| +37.2% |  +207 | 34.3% → 33.9% |     556 → 763 | `checkExpressionWithContextualType` | `./node_modules/typescript/lib/typescript.js:81122:45 → 82417:45` |
| +65.2% |  +165 | 15.6% → 18.6% |     253 → 418 | `checkExpressionWorker`             | `./node_modules/typescript/lib/typescript.js:81516:33 → 82811:33` |
| +29.1% |   +97 | 20.6% → 19.1% |     333 → 430 | `checkExpressionCached`             | `./node_modules/typescript/lib/typescript.js:81145:33 → 82440:33` |
| +32.6% |   +93 | 17.6% → 16.8% |     285 → 378 | `checkExpressionStatement`          | `./node_modules/typescript/lib/typescript.js:84124:36 → 85419:36` |

##### `checkBlock` (`./node_modules/typescript/lib/typescript.js:85011:22`)

| Change | Delta |           % |       Samples | Caller                     | Location                                                          |
| -----: | ----: | ----------: | ------------: | -------------------------- | ----------------------------------------------------------------- |
| +37.9% |  +608 |      100.0% | 1,606 → 2,214 | `checkSourceElementWorker` | `./node_modules/typescript/lib/typescript.js:86895:36 → 88208:36` |
| +11.3% |    +7 | 3.9% → 3.1% |       62 → 69 | `checkTryStatement`        | `./node_modules/typescript/lib/typescript.js:85102:29 → 86397:29` |

##### `(compiler)` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                     | Location                                                          |
| ------: | ----: | ----------: | ------: | -------------------------- | ----------------------------------------------------------------- |
|     new |    +7 | 0.0% → 1.5% |   0 → 7 | `checkIdentifier`          | `./node_modules/typescript/lib/typescript.js:74242:27`            |
|  -55.6% |    -5 | 2.1% → 0.9% |   9 → 4 | `isRelatedTo`              | `./node_modules/typescript/lib/typescript.js:66493:25 → 67753:25` |
| +500.0% |    +5 | 0.2% → 1.3% |   1 → 6 | `getTypeOfSymbol`          | `./node_modules/typescript/lib/typescript.js:58408:27 → 59663:27` |
|     new |    +5 | 0.0% → 1.1% |   0 → 5 | `createBaseIdentifierNode` | `./node_modules/typescript/lib/typescript.js:32447:31`            |
|  -80.0% |    -4 | 1.1% → 0.2% |   5 → 1 | `assert`                   | `./node_modules/typescript/lib/typescript.js:4033:18 → 4046:18`   |

##### `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8847:35`)

|  Change | Delta |             % |   Samples | Caller                    | Location                                                          |
| ------: | ----: | ------------: | --------: | ------------------------- | ----------------------------------------------------------------- |
|  -45.5% |   -75 | 32.2% → 24.0% |  165 → 90 | `fileExists`              | `./node_modules/typescript/lib/typescript.js:8840:24 → 8869:24`   |
| removed |   -61 |  11.9% → 0.0% |    61 → 0 | `tryExtension`            | `./node_modules/typescript/lib/typescript.js:43461:24`            |
|  +21.9% |   +21 | 18.8% → 31.2% |  96 → 117 | `directoryProbablyExists` | `./node_modules/typescript/lib/typescript.js:19966:33 → 20949:33` |
| removed |   -15 |   2.9% → 0.0% |    15 → 0 | `tryAddingExtensions`     | `./node_modules/typescript/lib/typescript.js:43432:29`            |
|   -2.9% |    -5 | 33.8% → 44.8% | 173 → 168 | `directoryExists`         | `./node_modules/typescript/lib/typescript.js:8843:29 → 8872:29`   |

##### `fileExists` (`./node_modules/typescript/lib/typescript.js:8869:24`)

|  Change | Delta |             % |  Samples | Caller                 | Location                                                            |
| ------: | ----: | ------------: | -------: | ---------------------- | ------------------------------------------------------------------- |
|  -45.7% |   -75 | 98.2% → 98.9% | 164 → 89 | `fileExists`           | `./node_modules/typescript/lib/typescript.js:121561:17 → 123139:17` |
|  -50.0% |    -1 |   1.2% → 1.1% |    2 → 1 | `(anonymous)`          | `./node_modules/typescript/lib/typescript.js:121448:47 → 123026:47` |
| removed |    -1 |   0.6% → 0.0% |    1 → 0 | `getExtendsConfigPath` | `./node_modules/typescript/lib/typescript.js:41514:30`              |

##### `fileExists` (`./node_modules/typescript/lib/typescript.js:123139:17`)

|  Change | Delta |             % |  Samples | Caller                           | Location                                                          |
| ------: | ----: | ------------: | -------: | -------------------------------- | ----------------------------------------------------------------- |
|  -34.5% |   -38 | 67.1% → 80.0% | 110 → 72 | `tryFileLookup`                  | `./node_modules/typescript/lib/typescript.js:43475:23 → 44668:23` |
|  -54.8% |   -17 | 18.9% → 15.6% |  31 → 14 | `getPackageJsonInfo`             | `./node_modules/typescript/lib/typescript.js:43688:28 → 44881:28` |
| removed |   -15 |   9.1% → 0.0% |   15 → 0 | `tryAddingExtensions`            | `./node_modules/typescript/lib/typescript.js:43432:29`            |
|  -62.5% |    -5 |   4.9% → 3.3% |    8 → 3 | `getAutomaticTypeDirectiveNames` | `./node_modules/typescript/lib/typescript.js:42493:40 → 43686:40` |
|     new |    +1 |   0.0% → 1.1% |    0 → 1 | `tryFile`                        | `./node_modules/typescript/lib/typescript.js:44659:17`            |

##### `resolve` (`./node_modules/typescript/lib/typescript.js:123513:14`)

| Change | Delta |      % |   Samples | Caller                   | Location                                                            |
| -----: | ----: | -----: | --------: | ------------------------ | ------------------------------------------------------------------- |
| -10.1% |   -42 | 100.0% | 415 → 373 | `loadWithModeAwareCache` | `./node_modules/typescript/lib/typescript.js:121967:32 → 123545:32` |

##### `actualResolveModuleNamesWorker` (`./node_modules/typescript/lib/typescript.js:123915:38`)

|  Change | Delta |              % |   Samples | Caller                              | Location                                                            |
| ------: | ----: | -------------: | --------: | ----------------------------------- | ------------------------------------------------------------------- |
|   -9.9% |   -41 | 99.8% → 100.0% | 415 → 374 | `resolveModuleNamesWorker`          | `./node_modules/typescript/lib/typescript.js:122716:36 → 124295:36` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `resolveModuleNamesReusingOldState` | `./node_modules/typescript/lib/typescript.js:122817:45`             |

##### `resolveModuleNamesReusingOldState` (`./node_modules/typescript/lib/typescript.js:124396:45`)

|  Change | Delta |              % |   Samples | Caller                   | Location                                                            |
| ------: | ----: | -------------: | --------: | ------------------------ | ------------------------------------------------------------------- |
|   -9.6% |   -40 | 99.8% → 100.0% | 416 → 376 | `processImportedModules` | `./node_modules/typescript/lib/typescript.js:124378:34 → 125960:34` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `findSourceFileWorker`   | `./node_modules/typescript/lib/typescript.js:123984:32`             |

##### `resolveModuleNamesWorker` (`./node_modules/typescript/lib/typescript.js:124295:36`)

| Change | Delta |      % |   Samples | Caller                              | Location                                                            |
| -----: | ----: | -----: | --------: | ----------------------------------- | ------------------------------------------------------------------- |
|  -9.6% |   -40 | 100.0% | 415 → 375 | `resolveModuleNamesReusingOldState` | `./node_modules/typescript/lib/typescript.js:122817:45 → 124396:45` |

##### `tryExtension` (`./node_modules/typescript/lib/typescript.js:44654:24`)

| Change | Delta |              % |   Samples | Caller                | Location                                                          |
| -----: | ----: | -------------: | --------: | --------------------- | ----------------------------------------------------------------- |
| -23.6% |   -33 | 100.0% → 99.1% | 140 → 107 | `tryAddingExtensions` | `./node_modules/typescript/lib/typescript.js:43432:29 → 44625:29` |
|    new |    +1 |    0.0% → 0.9% |     0 → 1 | `loadModuleFromFile`  | `./node_modules/typescript/lib/typescript.js:44587:28`            |

##### `loadWithModeAwareCache` (`./node_modules/typescript/lib/typescript.js:123545:32`)

| Change | Delta |             % |   Samples | Caller                                           | Location                                                            |
| -----: | ----: | ------------: | --------: | ------------------------------------------------ | ------------------------------------------------------------------- |
|  -9.9% |   -41 | 95.8% → 92.8% | 415 → 374 | `actualResolveModuleNamesWorker`                 | `./node_modules/typescript/lib/typescript.js:122336:38 → 123915:38` |
| +61.1% |   +11 |   4.2% → 7.2% |   18 → 29 | `actualResolveTypeReferenceDirectiveNamesWorker` | `./node_modules/typescript/lib/typescript.js:122367:54 → 123946:54` |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:124028:24`)

| Change | Delta |      % |   Samples | Caller    | Location                                                        |
| -----: | ----: | -----: | --------: | --------- | --------------------------------------------------------------- |
|  -2.2% |   -19 | 100.0% | 877 → 858 | `forEach` | `./node_modules/typescript/lib/typescript.js:2365:17 → 2378:17` |

##### `tryFile` (`./node_modules/typescript/lib/typescript.js:44659:17`)

| Change | Delta |             % | Samples | Caller                             | Location                                                          |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ----------------------------------------------------------------- |
| -93.3% |   -14 |  13.6% → 1.1% |  15 → 1 | `tryAddingExtensions`              | `./node_modules/typescript/lib/typescript.js:43432:29 → 44625:29` |
| -37.5% |    -6 | 14.5% → 10.9% | 16 → 10 | `loadFileNameFromPackageJsonField` | `./node_modules/typescript/lib/typescript.js:43421:42 → 44614:42` |
|  +1.3% |    +1 | 71.8% → 87.0% | 79 → 80 | `tryExtension`                     | `./node_modules/typescript/lib/typescript.js:43461:24 → 44654:24` |
|    new |    +1 |   0.0% → 1.1% |   0 → 1 | `(anonymous)`                      | `./node_modules/typescript/lib/typescript.js:45613:57`            |

##### `openSync` (`node:fs:559:18`)

| Change | Delta |      % |   Samples | Caller         | Location         |
| -----: | ----: | -----: | --------: | -------------- | ---------------- |
|  -9.8% |   -17 | 100.0% | 173 → 156 | `readFileSync` | `node:fs:433:22` |

##### `getPackageJsonInfo` (`./node_modules/typescript/lib/typescript.js:44881:28`)

| Change | Delta |             % |   Samples | Caller                                       | Location                                                          |
| -----: | ----: | ------------: | --------: | -------------------------------------------- | ----------------------------------------------------------------- |
|  -8.0% |   -11 | 78.3% → 78.8% | 137 → 126 | `loadModuleFromSpecificNodeModulesDirectory` | `./node_modules/typescript/lib/typescript.js:44343:52 → 45536:52` |
| -33.3% |    -9 | 15.4% → 11.3% |   27 → 18 | `getPackageScopeForPath`                     | `./node_modules/typescript/lib/typescript.js:43629:32 → 44822:32` |
| +45.5% |    +5 |  6.3% → 10.0% |   11 → 16 | `loadNodeModuleFromDirectory`                | `./node_modules/typescript/lib/typescript.js:43492:37 → 44685:37` |

##### `statSync` (`./node_modules/typescript/lib/typescript.js:8631:22`)

| Change | Delta |      % |   Samples | Caller                  | Location                                                        |
| -----: | ----: | -----: | --------: | ----------------------- | --------------------------------------------------------------- |
|  -5.5% |   -12 | 100.0% | 218 → 206 | `fileSystemEntryExists` | `./node_modules/typescript/lib/typescript.js:8818:35 → 8847:35` |

##### `getPackageScopeForPath` (`./node_modules/typescript/lib/typescript.js:44822:32`)

| Change | Delta |      % | Samples | Caller                  | Location                                                            |
| -----: | ----: | -----: | ------: | ----------------------- | ------------------------------------------------------------------- |
| -38.7% |   -12 | 100.0% | 31 → 19 | `lookupFromPackageJson` | `./node_modules/typescript/lib/typescript.js:122140:33 → 123718:33` |

##### `lookupFromPackageJson` (`./node_modules/typescript/lib/typescript.js:123718:33`)

| Change | Delta |      % | Samples | Caller                              | Location                                                            |
| -----: | ----: | -----: | ------: | ----------------------------------- | ------------------------------------------------------------------- |
| -38.7% |   -12 | 100.0% | 31 → 19 | `getImpliedNodeFormatForFileWorker` | `./node_modules/typescript/lib/typescript.js:122138:43 → 123716:43` |

##### `getImpliedNodeFormatForFileWorker` (`./node_modules/typescript/lib/typescript.js:123716:43`)

| Change | Delta |      % | Samples | Caller                       | Location                                                            |
| -----: | ----: | -----: | ------: | ---------------------------- | ------------------------------------------------------------------- |
| -38.7% |   -12 | 100.0% | 31 → 19 | `getCreateSourceFileOptions` | `./node_modules/typescript/lib/typescript.js:123978:38 → 125560:38` |

##### `getCreateSourceFileOptions` (`./node_modules/typescript/lib/typescript.js:125560:38`)

| Change | Delta |      % | Samples | Caller                 | Location                                                            |
| -----: | ----: | -----: | ------: | ---------------------- | ------------------------------------------------------------------- |
| -35.3% |   -12 | 100.0% | 34 → 22 | `findSourceFileWorker` | `./node_modules/typescript/lib/typescript.js:123984:32 → 125566:32` |

##### `statSync` (`node:fs:1745:18`)

| Change | Delta |      % |   Samples | Caller     | Location                                                        |
| -----: | ----: | -----: | --------: | ---------- | --------------------------------------------------------------- |
|  -5.7% |   -12 | 100.0% | 211 → 199 | `statSync` | `./node_modules/typescript/lib/typescript.js:8602:22 → 8631:22` |

##### `narrowType` (`./node_modules/typescript/lib/typescript.js:73915:24`)

| Change | Delta |             % | Samples | Caller                   | Location                                                          |
| -----: | ----: | ------------: | ------: | ------------------------ | ----------------------------------------------------------------- |
| -20.0% |    -8 | 76.9% → 78.0% | 40 → 32 | `getTypeAtFlowNode`      | `./node_modules/typescript/lib/typescript.js:71660:31 → 72943:31` |
| -80.0% |    -4 |   9.6% → 2.4% |   5 → 1 | `narrowType`             | `./node_modules/typescript/lib/typescript.js:72632:24 → 73915:24` |
| -25.0% |    -3 | 23.1% → 22.0% |  12 → 9 | `getTypeAtFlowCondition` | `./node_modules/typescript/lib/typescript.js:71854:36 → 73137:36` |

##### `CompileLazy` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                         | Location                                                          |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------------------------------------------------------------- |
| removed |    -3 | 12.5% → 0.0% |   3 → 0 | `isRelatedTo`                  | `./node_modules/typescript/lib/typescript.js:66493:25`            |
|  -75.0% |    -3 | 16.7% → 6.7% |   4 → 1 | `isTypeOrBaseIdenticalTo`      | `./node_modules/typescript/lib/typescript.js:70496:35 → 71779:35` |
| removed |    -2 |  8.3% → 0.0% |   2 → 0 | `invokeOnce`                   | `./node_modules/typescript/lib/typescript.js:70091:24`            |
| removed |    -2 |  8.3% → 0.0% |   2 → 0 | `structuredTypeRelatedTo`      | `./node_modules/typescript/lib/typescript.js:67207:37`            |
|     new |    +2 | 0.0% → 13.3% |   0 → 2 | `onSuccessfullyResolvedSymbol` | `./node_modules/typescript/lib/typescript.js:51743:40`            |

##### `MapPrototypeForEach` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                        | Location                                                          |
| ------: | ----: | ------------: | ------: | ----------------------------- | ----------------------------------------------------------------- |
|  -60.0% |    -6 | 33.3% → 19.0% |  10 → 4 | `resolveObjectTypeMembers`    | `./node_modules/typescript/lib/typescript.js:59210:36 → 60465:36` |
|  -55.6% |    -5 | 30.0% → 19.0% |   9 → 4 | `setStructuredTypeMembers`    | `./node_modules/typescript/lib/typescript.js:52502:36 → 53743:36` |
| removed |    -1 |   3.3% → 0.0% |   1 → 0 | `initializeTypeChecker`       | `./node_modules/typescript/lib/typescript.js:88776:33`            |
|  -50.0% |    -1 |   6.7% → 4.8% |   2 → 1 | `mergeSymbolTable`            | `./node_modules/typescript/lib/typescript.js:50183:28 → 51424:28` |
| +100.0% |    +1 |   3.3% → 9.5% |   1 → 2 | `resolveAnonymousTypeMembers` | `./node_modules/typescript/lib/typescript.js:59723:39 → 60978:39` |

##### `StringAddConvertRight` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location                                                          |
| ------: | ----: | ------------: | ------: | --------------------------------- | ----------------------------------------------------------------- |
| removed |    -4 |  33.3% → 0.0% |   4 → 0 | `createNormalizedTypeReference`   | `./node_modules/typescript/lib/typescript.js:62541:41`            |
|     new |    +2 |  0.0% → 28.6% |   0 → 2 | `createTypeReference`             | `./node_modules/typescript/lib/typescript.js:62794:31`            |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `getIndexedAccessTypeOrUndefined` | `./node_modules/typescript/lib/typescript.js:63894:43`            |
|  -50.0% |    -1 | 16.7% → 14.3% |   2 → 1 | `getObjectTypeInstantiation`      | `./node_modules/typescript/lib/typescript.js:64785:38 → 66040:38` |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `getIntersectionType`             | `./node_modules/typescript/lib/typescript.js:63112:31`            |

##### `KeyedLoadIC_Megamorphic` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller                                 | Location                                                          |
| ------: | ----: | -----------: | ------: | -------------------------------------- | ----------------------------------------------------------------- |
|  -66.7% |    -2 | 17.6% → 8.3% |   3 → 1 | `getNormalizedUnionOrIntersectionType` | `./node_modules/typescript/lib/typescript.js:66156:48 → 67416:48` |
| +200.0% |    +2 | 5.9% → 25.0% |   1 → 3 | `shouldNormalizeIntersection`          | `./node_modules/typescript/lib/typescript.js:66169:39 → 67429:39` |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `getExportsOfSymbol`                   | `./node_modules/typescript/lib/typescript.js:52167:30`            |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `getObjectTypeInstantiation`           | `./node_modules/typescript/lib/typescript.js:64785:38`            |
| removed |    -1 |  5.9% → 0.0% |   1 → 0 | `instantiateSymbol`                    | `./node_modules/typescript/lib/typescript.js:64758:29`            |

##### `RegExpPrototypeExec` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                            | Location                                                |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ------------------------------------------------------- |
| removed |    -2 |  40.0% → 0.0% |   2 → 0 | `getDirectiveFromComment`                         | `./node_modules/typescript/lib/typescript.js:13343:35`  |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `extractPragmas`                                  | `./node_modules/typescript/lib/typescript.js:38669:24`  |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `collectDynamicImportOrRequireOrJsDocImportCalls` | `./node_modules/typescript/lib/typescript.js:123812:61` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `appendIfCommentDirective`                        | `./node_modules/typescript/lib/typescript.js:13330:36`  |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `getShebang`                                      | `./node_modules/typescript/lib/typescript.js:12214:20`  |

##### `InterpreterEntryTrampoline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                            | Location                                               |
| ------: | ----: | ------------: | ------: | --------------------------------- | ------------------------------------------------------ |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `(anonymous)`                     | `./node_modules/typescript/lib/typescript.js:16:15`    |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `getModuleInstanceState`          | `./node_modules/typescript/lib/typescript.js:44660:32` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `bindChildren`                    | `./node_modules/typescript/lib/typescript.js:45235:24` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `getContextualType2`              | `./node_modules/typescript/lib/typescript.js:74247:30` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `getIterationTypesOfIterableFast` | `./node_modules/typescript/lib/typescript.js:85949:43` |

##### `StringEqual` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                       | Location                                                          |
| ------: | ----: | ------------: | ------: | ---------------------------- | ----------------------------------------------------------------- |
|  -85.7% |    -6 | 77.8% → 16.7% |   7 → 1 | `recursiveTypeRelatedTo`     | `./node_modules/typescript/lib/typescript.js:67063:36 → 68323:36` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `parseTag`                   | `./node_modules/typescript/lib/typescript.js:37411:24`            |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `invokeOnce`                 | `./node_modules/typescript/lib/typescript.js:70091:24`            |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `getObjectTypeInstantiation` | `./node_modules/typescript/lib/typescript.js:66040:38`            |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `declareSymbol`              | `./node_modules/typescript/lib/typescript.js:46190:25`            |

##### `SetPrototypeAdd` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller              | Location                                                          |
| ------: | ----: | ------------: | ------: | ------------------- | ----------------------------------------------------------------- |
| removed |    -2 |  20.0% → 0.0% |   2 → 0 | `declareSymbol`     | `./node_modules/typescript/lib/typescript.js:44997:25`            |
|  -50.0% |    -1 | 20.0% → 14.3% |   2 → 1 | `checkNodeDeferred` | `./node_modules/typescript/lib/typescript.js:87169:29 → 88482:29` |
| removed |    -1 |  10.0% → 0.0% |   1 → 0 | `(anonymous)`       | `./node_modules/typescript/lib/typescript.js:52218:32`            |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `isRelatedTo`       | `./node_modules/typescript/lib/typescript.js:67753:25`            |

##### `BaselineLeaveFrame` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                       | Location                                               |
| ------: | ----: | ----------: | ------: | ---------------------------- | ------------------------------------------------------ |
| removed |    -1 | 5.9% → 0.0% |   1 → 0 | `parsePrefixUnaryExpression` | `./node_modules/typescript/lib/typescript.js:34597:38` |
| removed |    -1 | 5.9% → 0.0% |   1 → 0 | `bindPropertyWorker`         | `./node_modules/typescript/lib/typescript.js:46892:30` |
| removed |    -1 | 5.9% → 0.0% |   1 → 0 | `setParentRecursive`         | `./node_modules/typescript/lib/typescript.js:21708:28` |
| removed |    -1 | 5.9% → 0.0% |   1 → 0 | `every`                      | `./node_modules/typescript/lib/typescript.js:2439:15`  |
| removed |    -1 | 5.9% → 0.0% |   1 → 0 | `compareValues`              | `./node_modules/typescript/lib/typescript.js:3583:23`  |

##### `StringPrototypeCharCodeAt` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                              | Location                                                |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ------------------------------------------------------- |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `iterateCommentRanges`              | `./node_modules/typescript/lib/typescript.js:11916:30`  |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `getEmitModuleFormatOfFile2`        | `./node_modules/typescript/lib/typescript.js:125236:38` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `combinePaths`                      | `./node_modules/typescript/lib/typescript.js:9111:22`   |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `getRedirectReferenceForResolution` | `./node_modules/typescript/lib/typescript.js:124324:45` |

##### `TypedArrayPrototypeLength` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location                                              |
| ------: | ----: | ------------: | ------: | ---------------- | ----------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `readFileWorker` | `./node_modules/typescript/lib/typescript.js:8722:28` |

##### `GreaterThanOrEqual_Baseline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                 | Location                                               |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ------------------------------------------------------ |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `scanMinimumNumberOfHexDigits`         | `./node_modules/typescript/lib/typescript.js:12350:40` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `checkSignatureDeclarationDiagnostics` | `./node_modules/typescript/lib/typescript.js:81817:50` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `isConstContext`                       | `./node_modules/typescript/lib/typescript.js:81235:26` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `getAnyExtensionFromPathWorker`        | `./node_modules/typescript/lib/typescript.js:9075:39`  |

##### `LessThanOrEqual_Baseline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location                                               |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `isRelatedTo` | `./node_modules/typescript/lib/typescript.js:66493:25` |

##### `RegExpPrototypeTest` (`<unknown>`)

|  Change | Delta |            % | Samples | Caller            | Location                                               |
| ------: | ----: | -----------: | ------: | ----------------- | ------------------------------------------------------ |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `visitDirectory`  | `./node_modules/typescript/lib/typescript.js:21192:26` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `initializeState` | `./node_modules/typescript/lib/typescript.js:31601:27` |

##### `CreateTypedArray` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller       | Location                     |
| ------: | ----: | ------------: | ------: | ------------ | ---------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `FastBuffer` | `node:internal/buffer:956:1` |

##### `ArrayFilter` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location                                            |
| ------: | ----: | ------------: | ------: | ------------- | --------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:16:15` |

##### `FastNewRestArguments` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location                        |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `(anonymous)` | `node:internal/fs/utils:730:42` |

##### `Subtract_Baseline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller       | Location                                              |
| ------: | ----: | ------------: | ------: | ------------ | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `mapDefined` | `./node_modules/typescript/lib/typescript.js:2683:20` |

##### `LoadGlobalICBaseline` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                    | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------------- | ------------------------------------------------------ |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `forEachChildRecursively` | `./node_modules/typescript/lib/typescript.js:31244:33` |
| removed |    -1 |  50.0% → 0.0% |   1 → 0 | `signatureRelatedTo`      | `./node_modules/typescript/lib/typescript.js:68375:32` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `signaturesRelatedTo`     | `./node_modules/typescript/lib/typescript.js:69505:33` |

##### `parseEntityName` (`./node_modules/typescript/lib/typescript.js:34001:27`)

|  Change | Delta |            % | Samples | Caller                           | Location                                               |
| ------: | ----: | -----------: | ------: | -------------------------------- | ------------------------------------------------------ |
| removed |   -10 | 83.3% → 0.0% |  10 → 0 | `parseNonArrayType`              | `./node_modules/typescript/lib/typescript.js:33781:29` |
| removed |    -1 |  8.3% → 0.0% |   1 → 0 | `parseJSDocNameReference`        | `./node_modules/typescript/lib/typescript.js:37162:37` |
|     new |    +1 | 0.0% → 50.0% |   0 → 1 | `parseEntityNameOfTypeReference` | `./node_modules/typescript/lib/typescript.js:34175:42` |

##### `parseFunctionOrConstructorType` (`./node_modules/typescript/lib/typescript.js:34759:42`)

| Change | Delta |      % | Samples | Caller      | Location                                                          |
| -----: | ----: | -----: | ------: | ----------- | ----------------------------------------------------------------- |
| -66.7% |   -10 | 100.0% |  15 → 5 | `parseType` | `./node_modules/typescript/lib/typescript.js:34098:21 → 35153:21` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `CallApiCallbackGeneric` (`<unknown>`)

|  Change | Delta |             % |       Samples | Callee                   | Location    |
| ------: | ----: | ------------: | ------------: | ------------------------ | ----------- |
|  +24.7% |  +924 | 99.9% → 99.8% | 3,746 → 4,670 | `GeneratorPrototypeNext` | `<unknown>` |
| +125.0% |    +5 |   0.1% → 0.2% |         4 → 9 | `(unknown)`              | `<unknown>` |

##### `AsyncFunctionAwaitResolveClosure` (`<unknown>`)

|  Change | Delta |             % |       Samples | Callee                            | Location                                      |
| ------: | ----: | ------------: | ------------: | --------------------------------- | --------------------------------------------- |
|  +24.7% |  +924 | 99.8% → 99.7% | 3,746 → 4,670 | `run`                             | `node:internal/modules/esm/module_job:332:12` |
|  +83.3% |    +5 |          0.2% |        6 → 11 | `getModuleJobForImport`           | `node:internal/modules/esm/loader:319:30`     |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `onImport.tracePromise.__proto__` | `node:internal/modules/esm/loader:679:34`     |

##### `GeneratorPrototypeNext` (`<unknown>`)

|  Change | Delta |            % |       Samples | Callee                   | Location                                                          |
| ------: | ----: | -----------: | ------------: | ------------------------ | ----------------------------------------------------------------- |
|  +24.7% |  +924 |        99.9% | 3,746 → 4,670 | `(anonymous)`            | `./tsc-run.mjs:1:1`                                               |
|   +9.8% |    +4 |  1.1% → 1.0% |       41 → 45 | `getUnmatchedProperties` | `./node_modules/typescript/lib/typescript.js:69709:35 → 70992:35` |
| +150.0% |    +3 |         0.1% |         2 → 5 | `LoadIC_Megamorphic`     | `<unknown>`                                                       |
|     new |    +2 | 0.0% → <0.1% |         0 → 2 | `(compiler)`             | `<unknown>`                                                       |
|     new |    +2 | 0.0% → <0.1% |         0 → 2 | `LoadIC`                 | `<unknown>`                                                       |

##### `(anonymous)` (`./tsc-run.mjs:1:1`)

| Change | Delta |      % |       Samples | Callee             | Location                  |
| -----: | ----: | -----: | ------------: | ------------------ | ------------------------- |
| +24.7% |  +924 | 100.0% | 3,747 → 4,671 | `typeCheckProject` | `./tsc-workload.mjs:3:33` |

##### `run` (`node:internal/modules/esm/module_job:332:12`)

| Change | Delta |      % |       Samples | Callee                   | Location    |
| -----: | ----: | -----: | ------------: | ------------------------ | ----------- |
| +24.7% |  +924 | 100.0% | 3,746 → 4,670 | `CallApiCallbackGeneric` | `<unknown>` |

##### `typeCheckProject` (`./tsc-workload.mjs:3:33`)

|  Change | Delta |             % |       Samples | Callee                             | Location                                                            |
| ------: | ----: | ------------: | ------------: | ---------------------------------- | ------------------------------------------------------------------- |
|  +35.2% |  +827 | 62.6% → 68.0% | 2,348 → 3,175 | `getSemanticDiagnostics`           | `./node_modules/typescript/lib/typescript.js:123327:34 → 124909:34` |
|   +6.8% |   +90 | 35.6% → 30.5% | 1,333 → 1,423 | `createProgram`                    | `./node_modules/typescript/lib/typescript.js:122262:23 → 123840:23` |
|  +42.1% |    +8 |   0.5% → 0.6% |       19 → 27 | `getParsedCommandLineOfConfigFile` | `./node_modules/typescript/lib/typescript.js:40536:42 → 41625:42`   |
|  -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `findConfigFile`                   | `./node_modules/typescript/lib/typescript.js:121447:24 → 123025:24` |
| removed |    -1 |  <0.1% → 0.0% |         1 → 0 | `(compiler)`                       | `<unknown>`                                                         |

##### `flatMap` (`./node_modules/typescript/lib/typescript.js:2625:17`)

| Change | Delta |            % |       Samples | Callee        | Location                                                            |
| -----: | ----: | -----------: | ------------: | ------------- | ------------------------------------------------------------------- |
| +35.1% |  +825 |       100.0% | 2,351 → 3,176 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:123317:76 → 124899:76` |
|    new |    +1 | 0.0% → <0.1% |         0 → 1 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:22094:25`              |

##### `getSemanticDiagnostics` (`./node_modules/typescript/lib/typescript.js:124909:34`)

| Change | Delta |      % |       Samples | Callee                 | Location                                                            |
| -----: | ----: | -----: | ------------: | ---------------------- | ------------------------------------------------------------------- |
| +35.2% |  +826 | 100.0% | 2,349 → 3,175 | `getDiagnosticsHelper` | `./node_modules/typescript/lib/typescript.js:123313:32 → 124895:32` |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:124967:37`)

| Change | Delta |             % |       Samples | Callee            | Location                                                            |
| -----: | ----: | ------------: | ------------: | ----------------- | ------------------------------------------------------------------- |
| +36.1% |  +779 | 91.7% → 92.4% | 2,156 → 2,935 | `getDiagnostics2` | `./node_modules/typescript/lib/typescript.js:87322:27 → 88635:27`   |
| +23.7% |   +46 |   8.3% → 7.6% |     194 → 240 | `getTypeChecker`  | `./node_modules/typescript/lib/typescript.js:123266:26 → 124848:26` |

##### `runWithCancellationToken` (`./node_modules/typescript/lib/typescript.js:124947:36`)

| Change | Delta |      % |       Samples | Callee        | Location                                                            |
| -----: | ----: | -----: | ------------: | ------------- | ------------------------------------------------------------------- |
| +35.1% |  +825 | 100.0% | 2,351 → 3,176 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:123385:37 → 124967:37` |

##### `getDiagnosticsHelper` (`./node_modules/typescript/lib/typescript.js:124895:32`)

| Change | Delta |      % |       Samples | Callee    | Location                                                        |
| -----: | ----: | -----: | ------------: | --------- | --------------------------------------------------------------- |
| +35.1% |  +825 | 100.0% | 2,350 → 3,175 | `flatMap` | `./node_modules/typescript/lib/typescript.js:2612:17 → 2625:17` |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:124899:76`)

| Change | Delta |      % |       Samples | Callee                          | Location                                                            |
| -----: | ----: | -----: | ------------: | ------------------------------- | ------------------------------------------------------------------- |
| +35.0% |  +824 | 100.0% | 2,352 → 3,176 | `getSemanticDiagnosticsForFile` | `./node_modules/typescript/lib/typescript.js:123375:41 → 124957:41` |

##### `getBindAndCheckDiagnosticsForFileNoCache` (`./node_modules/typescript/lib/typescript.js:124966:52`)

| Change | Delta |      % |       Samples | Callee                     | Location                                                            |
| -----: | ----: | -----: | ------------: | -------------------------- | ------------------------------------------------------------------- |
| +35.0% |  +824 | 100.0% | 2,351 → 3,175 | `runWithCancellationToken` | `./node_modules/typescript/lib/typescript.js:123365:36 → 124947:36` |

##### `getAndCacheDiagnostics` (`./node_modules/typescript/lib/typescript.js:125252:34`)

| Change | Delta |      % |       Samples | Callee                                     | Location                                                            |
| -----: | ----: | -----: | ------------: | ------------------------------------------ | ------------------------------------------------------------------- |
| +35.0% |  +824 | 100.0% | 2,351 → 3,175 | `getBindAndCheckDiagnosticsForFileNoCache` | `./node_modules/typescript/lib/typescript.js:123384:52 → 124966:52` |

##### `getBindAndCheckDiagnosticsForFile` (`./node_modules/typescript/lib/typescript.js:124963:45`)

| Change | Delta |      % |       Samples | Callee                   | Location                                                            |
| -----: | ----: | -----: | ------------: | ------------------------ | ------------------------------------------------------------------- |
| +35.0% |  +824 | 100.0% | 2,351 → 3,175 | `getAndCacheDiagnostics` | `./node_modules/typescript/lib/typescript.js:123670:34 → 125252:34` |

##### `getSemanticDiagnosticsForFile` (`./node_modules/typescript/lib/typescript.js:124957:41`)

|  Change | Delta |              % |       Samples | Callee                              | Location                                                            |
| ------: | ----: | -------------: | ------------: | ----------------------------------- | ------------------------------------------------------------------- |
|  +35.1% |  +825 | 99.9% → 100.0% | 2,350 → 3,175 | `getBindAndCheckDiagnosticsForFile` | `./node_modules/typescript/lib/typescript.js:123381:45 → 124963:45` |
| removed |    -1 |   <0.1% → 0.0% |         1 → 0 | `getProgramDiagnostics`             | `./node_modules/typescript/lib/typescript.js:123337:33`             |
| removed |    -1 |   <0.1% → 0.0% |         1 → 0 | `getDiagnostics2`                   | `./node_modules/typescript/lib/typescript.js:18843:27`              |
|     new |    +1 |   0.0% → <0.1% |         0 → 1 | `skipTypeChecking`                  | `./node_modules/typescript/lib/typescript.js:22519:26`              |

##### `getDiagnostics2` (`./node_modules/typescript/lib/typescript.js:88635:27`)

| Change | Delta |      % |       Samples | Callee                 | Location                                                          |
| -----: | ----: | -----: | ------------: | ---------------------- | ----------------------------------------------------------------- |
| +36.2% |  +780 | 100.0% | 2,156 → 2,936 | `getDiagnosticsWorker` | `./node_modules/typescript/lib/typescript.js:87343:32 → 88656:32` |

##### `getDiagnosticsWorker` (`./node_modules/typescript/lib/typescript.js:88656:32`)

| Change | Delta |            % |       Samples | Callee                                | Location                                                          |
| -----: | ----: | -----------: | ------------: | ------------------------------------- | ----------------------------------------------------------------- |
| +36.0% |  +777 |       100.0% | 2,158 → 2,935 | `checkSourceFileWithEagerDiagnostics` | `./node_modules/typescript/lib/typescript.js:87336:47 → 88649:47` |
|    new |    +1 | 0.0% → <0.1% |         0 → 1 | `ensurePendingDiagnosticWorkComplete` | `./node_modules/typescript/lib/typescript.js:88643:47`            |

##### `checkSourceFileWorker` (`./node_modules/typescript/lib/typescript.js:88583:33`)

|  Change | Delta |             % |       Samples | Callee                       | Location                                                          |
| ------: | ----: | ------------: | ------------: | ---------------------------- | ----------------------------------------------------------------- |
|  +41.6% |  +497 | 55.3% → 57.6% | 1,194 → 1,691 | `checkDeferredNodes`         | `./node_modules/typescript/lib/typescript.js:87179:30 → 88492:30` |
|  +28.3% |  +273 | 44.7% → 42.1% |   964 → 1,237 | `forEach`                    | `./node_modules/typescript/lib/typescript.js:2365:17 → 2378:17`   |
|     new |    +5 |   0.0% → 0.2% |         0 → 5 | `addLazyDiagnostic`          | `./node_modules/typescript/lib/typescript.js:88652:25`            |
| +200.0% |    +2 |  <0.1% → 0.1% |         1 → 3 | `checkExternalModuleExports` | `./node_modules/typescript/lib/typescript.js:86845:38 → 88158:38` |

##### `checkSourceFile` (`./node_modules/typescript/lib/typescript.js:88552:27`)

| Change | Delta |      % |       Samples | Callee                  | Location                                                          |
| -----: | ----: | -----: | ------------: | ----------------------- | ----------------------------------------------------------------- |
| +36.0% |  +777 | 100.0% | 2,159 → 2,936 | `checkSourceFileWorker` | `./node_modules/typescript/lib/typescript.js:87270:33 → 88583:33` |

##### `SetPrototypeForEach` (`<unknown>`)

| Change | Delta |              % |       Samples | Callee                 | Location                                                          |
| -----: | ----: | -------------: | ------------: | ---------------------- | ----------------------------------------------------------------- |
| +41.5% |  +495 | 100.0% → 99.9% | 1,194 → 1,689 | `checkDeferredNode`    | `./node_modules/typescript/lib/typescript.js:87186:29 → 88499:29` |
|    new |    +1 |    0.0% → 0.1% |         0 → 1 | `StrictEqual_Baseline` | `<unknown>`                                                       |

##### `MapPrototypeSet` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee              | Location    |
| ------: | ----: | ------------: | ------: | ------------------- | ----------- |
|   +8.9% |    +4 | 58.4% → 50.0% | 45 → 49 | `node`              | `<unknown>` |
| +300.0% |    +3 |   1.3% → 4.1% |   1 → 4 | `libc.so.6`         | `<unknown>` |
|  +66.7% |    +2 |   3.9% → 5.1% |   3 → 5 | `RecordWriteSaveFP` | `<unknown>` |
|  -33.3% |    -2 |   7.8% → 4.1% |   6 → 4 | `(compiler)`        | `<unknown>` |

##### `MapPrototypeGet` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                    | Location    |
| ------: | ----: | ------------: | ------: | ------------------------- | ----------- |
| +225.0% |    +9 | 30.8% → 48.1% |  4 → 13 | `FindOrderedHashMapEntry` | `<unknown>` |
|  -50.0% |    -3 | 46.2% → 11.1% |   6 → 3 | `node`                    | `<unknown>` |
| +100.0% |    +2 | 15.4% → 14.8% |   2 → 4 | `(compiler)`              | `<unknown>` |
|     new |    +2 |   0.0% → 7.4% |   0 → 2 | `libstdc++.so.6.0.30`     | `<unknown>` |
|     new |    +1 |   0.0% → 3.7% |   0 → 1 | `libc.so.6`               | `<unknown>` |

##### `StoreIC_Megamorphic` (`<unknown>`)

| Change | Delta |           % | Samples | Callee      | Location    |
| -----: | ----: | ----------: | ------: | ----------- | ----------- |
|    new |    +1 | 0.0% → 2.5% |   0 → 1 | `libc.so.6` | `<unknown>` |

##### `checkSourceFileWithEagerDiagnostics` (`./node_modules/typescript/lib/typescript.js:88649:47`)

| Change | Delta |      % |       Samples | Callee            | Location                                                          |
| -----: | ----: | -----: | ------------: | ----------------- | ----------------------------------------------------------------- |
| +36.0% |  +777 | 100.0% | 2,158 → 2,935 | `checkSourceFile` | `./node_modules/typescript/lib/typescript.js:87239:27 → 88552:27` |

##### `checkSourceElement` (`./node_modules/typescript/lib/typescript.js:88199:30`)

|  Change | Delta |            % |       Samples | Callee                                            | Location                                                          |
| ------: | ----: | -----------: | ------------: | ------------------------------------------------- | ----------------------------------------------------------------- |
|  +35.8% |  +766 |       100.0% | 2,137 → 2,903 | `checkSourceElementWorker`                        | `./node_modules/typescript/lib/typescript.js:86895:36 → 88208:36` |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `canHaveJSDoc`                                    | `./node_modules/typescript/lib/typescript.js:17852:22`            |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `checkTypeLiteral`                                | `./node_modules/typescript/lib/typescript.js:82270:28`            |
| removed |    -1 | <0.1% → 0.0% |         1 → 0 | `Call_ReceiverIsNullOrUndefined_Baseline_Compact` | `<unknown>`                                                       |
|     new |    +1 | 0.0% → <0.1% |         0 → 1 | `checkExpressionStatement`                        | `./node_modules/typescript/lib/typescript.js:85419:36`            |

##### `checkSourceElementWorker` (`./node_modules/typescript/lib/typescript.js:88208:36`)

| Change | Delta |             % |       Samples | Callee                      | Location                                                          |
| -----: | ----: | ------------: | ------------: | --------------------------- | ----------------------------------------------------------------- |
| +37.9% |  +608 | 75.0% → 76.3% | 1,606 → 2,214 | `checkBlock`                | `./node_modules/typescript/lib/typescript.js:83716:22 → 85011:22` |
| +34.3% |  +308 | 41.9% → 41.5% |   897 → 1,205 | `checkVariableDeclaration`  | `./node_modules/typescript/lib/typescript.js:84101:36 → 85396:36` |
| +33.6% |  +301 | 41.9% → 41.3% |   897 → 1,198 | `checkVariableStatement`    | `./node_modules/typescript/lib/typescript.js:84119:34 → 85414:34` |
| +42.9% |  +233 | 25.4% → 26.7% |     543 → 776 | `checkExpressionStatement`  | `./node_modules/typescript/lib/typescript.js:84124:36 → 85419:36` |
| +42.4% |  +108 | 11.9% → 12.5% |     255 → 363 | `checkTypeAliasDeclaration` | `./node_modules/typescript/lib/typescript.js:85990:37 → 87285:37` |

##### `forEach` (`./node_modules/typescript/lib/typescript.js:2378:17`)

| Change | Delta |             % |       Samples | Callee               | Location                                                            |
| -----: | ----: | ------------: | ------------: | -------------------- | ------------------------------------------------------------------- |
| +32.1% |  +600 | 62.2% → 67.6% | 1,867 → 2,467 | `checkSourceElement` | `./node_modules/typescript/lib/typescript.js:86886:30 → 88199:30`   |
| +31.9% |   +81 |   8.5% → 9.2% |     254 → 335 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:124350:42 → 125932:42` |
| +24.9% |   +56 |   7.5% → 7.7% |     225 → 281 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:122498:30 → 124077:30` |
|  -2.2% |   -19 | 29.2% → 23.5% |     877 → 858 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:122449:24 → 124028:24` |
| +75.0% |    +9 |   0.4% → 0.6% |       12 → 21 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:85042:37 → 86337:37`   |

##### `checkExpressionWorker` (`./node_modules/typescript/lib/typescript.js:82811:33`)

| Change | Delta |             % |       Samples | Callee                  | Location                                                          |
| -----: | ----: | ------------: | ------------: | ----------------------- | ----------------------------------------------------------------- |
| +40.4% |  +588 | 89.8% → 90.7% | 1,454 → 2,042 | `checkCallExpression`   | `./node_modules/typescript/lib/typescript.js:78289:31 → 79584:31` |
| +40.9% |  +186 | 28.1% → 28.5% |     455 → 641 | `checkObjectLiteral`    | `./node_modules/typescript/lib/typescript.js:74814:30 → 76097:30` |
| +65.2% |  +165 | 15.6% → 18.6% |     253 → 418 | `checkExpressionWorker` | `./node_modules/typescript/lib/typescript.js:81516:33 → 82811:33` |
| +42.3% |  +105 | 15.3% → 15.7% |     248 → 353 | `checkArrayLiteral`     | `./node_modules/typescript/lib/typescript.js:74651:29 → 75934:29` |
| +49.1% |   +84 | 10.6% → 11.3% |     171 → 255 | `checkIdentifier`       | `./node_modules/typescript/lib/typescript.js:72959:27 → 74242:27` |

##### `checkBlock` (`./node_modules/typescript/lib/typescript.js:85011:22`)

|  Change | Delta |             % |       Samples | Callee                           | Location                                                          |
| ------: | ----: | ------------: | ------------: | -------------------------------- | ----------------------------------------------------------------- |
|  +33.3% |  +407 | 76.1% → 73.6% | 1,222 → 1,629 | `forEach`                        | `./node_modules/typescript/lib/typescript.js:2365:17 → 2378:17`   |
|  +52.6% |  +201 | 23.8% → 26.3% |     382 → 583 | `checkSourceElement`             | `./node_modules/typescript/lib/typescript.js:86886:30 → 88199:30` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `Call_ReceiverIsNullOrUndefined` | `<unknown>`                                                       |
|     new |    +1 |  0.0% → <0.1% |         0 → 1 | `isModuleBlock`                  | `./node_modules/typescript/lib/typescript.js:30374:23`            |

##### `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8847:35`)

| Change | Delta |             % |   Samples | Callee      | Location                                                        |
| -----: | ----: | ------------: | --------: | ----------- | --------------------------------------------------------------- |
| -43.8% |  -128 | 57.0% → 43.7% | 292 → 164 | `libc.so.6` | `<unknown>`                                                     |
|  -5.5% |   -12 | 42.6% → 54.9% | 218 → 206 | `statSync`  | `./node_modules/typescript/lib/typescript.js:8602:22 → 8631:22` |
|    new |    +4 |   0.0% → 1.1% |     0 → 4 | `node`      | `<unknown>`                                                     |

##### `fileExists` (`./node_modules/typescript/lib/typescript.js:8869:24`)

|  Change | Delta |              % |  Samples | Callee                  | Location                                                        |
| ------: | ----: | -------------: | -------: | ----------------------- | --------------------------------------------------------------- |
|  -45.5% |   -75 | 98.8% → 100.0% | 165 → 90 | `fileSystemEntryExists` | `./node_modules/typescript/lib/typescript.js:8818:35 → 8847:35` |
| removed |    -1 |    0.6% → 0.0% |    1 → 0 | `StoreIC`               | `<unknown>`                                                     |
| removed |    -1 |    0.6% → 0.0% |    1 → 0 | `(compiler)`            | `<unknown>`                                                     |

##### `fileExists` (`./node_modules/typescript/lib/typescript.js:123139:17`)

| Change | Delta |              % |  Samples | Callee       | Location                                                        |
| -----: | ----: | -------------: | -------: | ------------ | --------------------------------------------------------------- |
| -45.7% |   -75 | 100.0% → 98.9% | 164 → 89 | `fileExists` | `./node_modules/typescript/lib/typescript.js:8840:24 → 8869:24` |

##### `resolve` (`./node_modules/typescript/lib/typescript.js:123513:14`)

|  Change | Delta |              % |   Samples | Callee                         | Location                                                          |
| ------: | ----: | -------------: | --------: | ------------------------------ | ----------------------------------------------------------------- |
|   -9.9% |   -41 | 99.8% → 100.0% | 414 → 373 | `resolveModuleName`            | `./node_modules/typescript/lib/typescript.js:42868:27 → 44061:27` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `getOrCreateCacheForDirectory` | `./node_modules/typescript/lib/typescript.js:42668:40`            |

##### `actualResolveModuleNamesWorker` (`./node_modules/typescript/lib/typescript.js:123915:38`)

| Change | Delta |              % |   Samples | Callee                   | Location                                                            |
| -----: | ----: | -------------: | --------: | ------------------------ | ------------------------------------------------------------------- |
|  -9.9% |   -41 | 99.8% → 100.0% | 415 → 374 | `loadWithModeAwareCache` | `./node_modules/typescript/lib/typescript.js:121967:32 → 123545:32` |

##### `resolveModuleNamesReusingOldState` (`./node_modules/typescript/lib/typescript.js:124396:45`)

|  Change | Delta |             % |   Samples | Callee                                   | Location                                                            |
| ------: | ----: | ------------: | --------: | ---------------------------------------- | ------------------------------------------------------------------- |
|   -9.6% |   -40 | 99.5% → 99.7% | 415 → 375 | `resolveModuleNamesWorker`               | `./node_modules/typescript/lib/typescript.js:122716:36 → 124295:36` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `actualResolveModuleNamesWorker`         | `./node_modules/typescript/lib/typescript.js:122336:38`             |
|     new |    +1 |   0.0% → 0.3% |     0 → 1 | `CallFunction_ReceiverIsNullOrUndefined` | `<unknown>`                                                         |

##### `resolveModuleNamesWorker` (`./node_modules/typescript/lib/typescript.js:124295:36`)

| Change | Delta |              % |   Samples | Callee                           | Location                                                            |
| -----: | ----: | -------------: | --------: | -------------------------------- | ------------------------------------------------------------------- |
|  -9.9% |   -41 | 100.0% → 99.7% | 415 → 374 | `actualResolveModuleNamesWorker` | `./node_modules/typescript/lib/typescript.js:122336:38 → 123915:38` |
|    new |    +1 |    0.0% → 0.3% |     0 → 1 | `getNormalizedAbsolutePath`      | `./node_modules/typescript/lib/typescript.js:9161:35`               |

##### `tryExtension` (`./node_modules/typescript/lib/typescript.js:44654:24`)

|  Change | Delta |             % | Samples | Callee                  | Location                                                          |
| ------: | ----: | ------------: | ------: | ----------------------- | ----------------------------------------------------------------- |
| removed |   -61 |  43.6% → 0.0% |  61 → 0 | `fileSystemEntryExists` | `./node_modules/typescript/lib/typescript.js:8818:35`             |
|     new |   +27 |  0.0% → 25.0% |  0 → 27 | `tryFileLookup`         | `./node_modules/typescript/lib/typescript.js:44668:23`            |
|   +1.3% |    +1 | 56.4% → 74.1% | 79 → 80 | `tryFile`               | `./node_modules/typescript/lib/typescript.js:43466:17 → 44659:17` |

##### `loadWithModeAwareCache` (`./node_modules/typescript/lib/typescript.js:123545:32`)

| Change | Delta |             % |   Samples | Callee    | Location                                                            |
| -----: | ----: | ------------: | --------: | --------- | ------------------------------------------------------------------- |
| -10.1% |   -42 | 95.8% → 92.6% | 415 → 373 | `resolve` | `./node_modules/typescript/lib/typescript.js:121935:14 → 123513:14` |
| +61.1% |   +11 |   4.2% → 7.2% |   18 → 29 | `resolve` | `./node_modules/typescript/lib/typescript.js:121956:14 → 123534:14` |
|    new |    +1 |   0.0% → 0.2% |     0 → 1 | `getMode` | `./node_modules/typescript/lib/typescript.js:123508:12`             |

##### `(anonymous)` (`./node_modules/typescript/lib/typescript.js:124028:24`)

| Change | Delta |      % |   Samples | Callee            | Location                                                            |
| -----: | ----: | -----: | --------: | ----------------- | ------------------------------------------------------------------- |
|  -2.2% |   -19 | 100.0% | 877 → 858 | `processRootFile` | `./node_modules/typescript/lib/typescript.js:123708:27 → 125290:27` |

##### `tryFile` (`./node_modules/typescript/lib/typescript.js:44659:17`)

| Change | Delta |              % |  Samples | Callee          | Location                                                          |
| -----: | ----: | -------------: | -------: | --------------- | ----------------------------------------------------------------- |
| -19.1% |   -21 | 100.0% → 96.7% | 110 → 89 | `tryFileLookup` | `./node_modules/typescript/lib/typescript.js:43475:23 → 44668:23` |
|    new |    +1 |    0.0% → 1.1% |    0 → 1 | `fileExists`    | `./node_modules/typescript/lib/typescript.js:123139:17`           |
|    new |    +1 |    0.0% → 1.1% |    0 → 1 | `(compiler)`    | `<unknown>`                                                       |

##### `openSync` (`node:fs:559:18`)

| Change | Delta |             % |   Samples | Callee      | Location    |
| -----: | ----: | ------------: | --------: | ----------- | ----------- |
| -10.5% |   -18 | 98.8% → 98.1% | 171 → 153 | `libc.so.6` | `<unknown>` |
| +50.0% |    +1 |   1.2% → 1.9% |     2 → 3 | `node`      | `<unknown>` |

##### `getPackageJsonInfo` (`./node_modules/typescript/lib/typescript.js:44881:28`)

|  Change | Delta |             % | Samples | Callee                    | Location                                                            |
| ------: | ----: | ------------: | ------: | ------------------------- | ------------------------------------------------------------------- |
|  -54.8% |   -17 |  17.7% → 8.8% | 31 → 14 | `fileExists`              | `./node_modules/typescript/lib/typescript.js:121561:17 → 123139:17` |
| removed |    -3 |   1.7% → 0.0% |   3 → 0 | `setPackageJsonInfo`      | `./node_modules/typescript/lib/typescript.js:42634:30`              |
|   +2.5% |    +2 | 45.1% → 50.6% | 79 → 81 | `directoryProbablyExists` | `./node_modules/typescript/lib/typescript.js:19966:33 → 20949:33`   |
|     new |    +1 |   0.0% → 0.6% |   0 → 1 | `(compiler)`              | `<unknown>`                                                         |
|     new |    +1 |   0.0% → 0.6% |   0 → 1 | `ArrayPrototypePush`      | `<unknown>`                                                         |

##### `statSync` (`./node_modules/typescript/lib/typescript.js:8631:22`)

| Change | Delta |             % |   Samples | Callee      | Location          |
| -----: | ----: | ------------: | --------: | ----------- | ----------------- |
|  -5.7% |   -12 | 96.8% → 96.6% | 211 → 199 | `statSync`  | `node:fs:1745:18` |
| -50.0% |    -1 |   0.9% → 0.5% |     2 → 1 | `(unknown)` | `<unknown>`       |
| +20.0% |    +1 |   2.3% → 2.9% |     5 → 6 | `libc.so.6` | `<unknown>`       |

##### `getPackageScopeForPath` (`./node_modules/typescript/lib/typescript.js:44822:32`)

|  Change | Delta |             % | Samples | Callee                      | Location                                                          |
| ------: | ----: | ------------: | ------: | --------------------------- | ----------------------------------------------------------------- |
|  -33.3% |    -9 | 87.1% → 94.7% | 27 → 18 | `getPackageJsonInfo`        | `./node_modules/typescript/lib/typescript.js:43688:28 → 44881:28` |
| removed |    -1 |   3.2% → 0.0% |   1 → 0 | `getPathComponents`         | `./node_modules/typescript/lib/typescript.js:9075:27`             |
| removed |    -1 |   3.2% → 0.0% |   1 → 0 | `getPackageJsonInfo2`       | `./node_modules/typescript/lib/typescript.js:42631:31`            |
| removed |    -1 |   3.2% → 0.0% |   1 → 0 | `LoadIC`                    | `<unknown>`                                                       |
|     new |    +1 |   0.0% → 5.3% |   0 → 1 | `getPathFromPathComponents` | `./node_modules/typescript/lib/typescript.js:9108:35`             |

##### `lookupFromPackageJson` (`./node_modules/typescript/lib/typescript.js:123718:33`)

| Change | Delta |      % | Samples | Callee                   | Location                                                          |
| -----: | ----: | -----: | ------: | ------------------------ | ----------------------------------------------------------------- |
| -38.7% |   -12 | 100.0% | 31 → 19 | `getPackageScopeForPath` | `./node_modules/typescript/lib/typescript.js:43629:32 → 44822:32` |

##### `getImpliedNodeFormatForFileWorker` (`./node_modules/typescript/lib/typescript.js:123716:43`)

| Change | Delta |      % | Samples | Callee                  | Location                                                            |
| -----: | ----: | -----: | ------: | ----------------------- | ------------------------------------------------------------------- |
| -38.7% |   -12 | 100.0% | 31 → 19 | `lookupFromPackageJson` | `./node_modules/typescript/lib/typescript.js:122140:33 → 123718:33` |

##### `getCreateSourceFileOptions` (`./node_modules/typescript/lib/typescript.js:125560:38`)

|  Change | Delta |             % | Samples | Callee                                               | Location                                                            |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | ------------------------------------------------------------------- |
|  -38.7% |   -12 | 91.2% → 86.4% | 31 → 19 | `getImpliedNodeFormatForFileWorker`                  | `./node_modules/typescript/lib/typescript.js:122138:43 → 123716:43` |
| removed |    -3 |   8.8% → 0.0% |   3 → 0 | `getNormalizedAbsolutePath`                          | `./node_modules/typescript/lib/typescript.js:9132:35`               |
|     new |    +1 |   0.0% → 4.5% |   0 → 1 | `getPathFromPathComponents`                          | `./node_modules/typescript/lib/typescript.js:9108:35`               |
|     new |    +1 |   0.0% → 4.5% |   0 → 1 | `Call_ReceiverIsNotNullOrUndefined_Baseline_Compact` | `<unknown>`                                                         |
|     new |    +1 |   0.0% → 4.5% |   0 → 1 | `Call_ReceiverIsNullOrUndefined_Baseline_Compact`    | `<unknown>`                                                         |

##### `statSync` (`node:fs:1745:18`)

|  Change | Delta |             % |   Samples | Callee                | Location                        |
| ------: | ----: | ------------: | --------: | --------------------- | ------------------------------- |
|   -5.9% |   -12 | 96.7% → 96.5% | 204 → 192 | `libc.so.6`           | `<unknown>`                     |
| +100.0% |    +2 |   0.9% → 2.0% |     2 → 4 | `node`                | `<unknown>`                     |
|  -33.3% |    -1 |   1.4% → 1.0% |     3 → 2 | `wrappedFn`           | `node:internal/errors:535:21`   |
|  -50.0% |    -1 |   0.9% → 0.5% |     2 → 1 | `getStatsFromBinding` | `node:internal/fs/utils:552:29` |

##### `narrowType` (`./node_modules/typescript/lib/typescript.js:73915:24`)

|  Change | Delta |             % | Samples | Callee                         | Location                                                          |
| ------: | ----: | ------------: | ------: | ------------------------------ | ----------------------------------------------------------------- |
|  -80.0% |    -4 |   9.6% → 2.4% |   5 → 1 | `narrowType`                   | `./node_modules/typescript/lib/typescript.js:72632:24 → 73915:24` |
| removed |    -4 |   7.7% → 0.0% |   4 → 0 | `narrowTypeByOptionality`      | `./node_modules/typescript/lib/typescript.js:72670:37`            |
|  -75.0% |    -3 |   7.7% → 2.4% |   4 → 1 | `narrowTypeByTruthiness`       | `./node_modules/typescript/lib/typescript.js:72091:36 → 73374:36` |
| removed |    -2 |   3.8% → 0.0% |   2 → 0 | `narrowTypeByCallExpression`   | `./node_modules/typescript/lib/typescript.js:72583:40`            |
|   -3.1% |    -1 | 61.5% → 75.6% | 32 → 31 | `narrowTypeByBinaryExpression` | `./node_modules/typescript/lib/typescript.js:72131:42 → 73414:42` |

##### `MapPrototypeForEach` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee               | Location                                                          |
| ------: | ----: | ------------: | ------: | -------------------- | ----------------------------------------------------------------- |
|  -47.1% |    -8 | 56.7% → 42.9% |  17 → 9 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:52487:21 → 53728:21` |
|  -80.0% |    -4 |  16.7% → 4.8% |   5 → 1 | `LoadIC_Megamorphic` | `<unknown>`                                                       |
| removed |    -3 |  10.0% → 0.0% |   3 → 0 | `(compiler)`         | `<unknown>`                                                       |
| removed |    -2 |   6.7% → 0.0% |   2 → 0 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:50184:20`            |
|     new |    +2 |   0.0% → 9.5% |   0 → 2 | `(anonymous)`        | `./node_modules/typescript/lib/typescript.js:53423:20`            |

##### `RegExpPrototypeExec` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee                                                 | Location    |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------ | ----------- |
| removed |    -2 |  40.0% → 0.0% |   2 → 0 | `node`                                                 | `<unknown>` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `RegExp: import\|require`                              | `<unknown>` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `RegExp: ^(?:\/\|\*)*\s*@(ts-expect-error\|ts-ignore)` | `<unknown>` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `RegExp: ^#!.*`                                        | `<unknown>` |

##### `SetPrototypeAdd` (`<unknown>`)

| Change | Delta |             % | Samples | Callee       | Location    |
| -----: | ----: | ------------: | ------: | ------------ | ----------- |
| -33.3% |    -1 | 30.0% → 28.6% |   3 → 2 | `(compiler)` | `<unknown>` |

##### `BaselineLeaveFrame` (`<unknown>`)

| Change | Delta |           % | Samples | Callee | Location    |
| -----: | ----: | ----------: | ------: | ------ | ----------- |
|    new |    +1 | 0.0% → 6.7% |   0 → 1 | `node` | `<unknown>` |

##### `StringPrototypeCharCodeAt` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee       | Location    |
| ------: | ----: | -----------: | ------: | ------------ | ----------- |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `(compiler)` | `<unknown>` |

##### `TypedArrayPrototypeLength` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee       | Location    |
| ------: | ----: | ------------: | ------: | ------------ | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `(compiler)` | `<unknown>` |

##### `RegExpPrototypeTest` (`<unknown>`)

|  Change | Delta |            % | Samples | Callee | Location    |
| ------: | ----: | -----------: | ------: | ------ | ----------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `node` | `<unknown>` |

##### `ArrayFilter` (`<unknown>`)

|  Change | Delta |             % | Samples | Callee        | Location                                               |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `(anonymous)` | `./node_modules/typescript/lib/typescript.js:40180:68` |

##### `parseEntityName` (`./node_modules/typescript/lib/typescript.js:34001:27`)

|  Change | Delta |            % | Samples | Callee                    | Location                                               |
| ------: | ----: | -----------: | ------: | ------------------------- | ------------------------------------------------------ |
| removed |    -3 | 25.0% → 0.0% |   3 → 0 | `node`                    | `<unknown>`                                            |
| removed |    -3 | 25.0% → 0.0% |   3 → 0 | `FindOrderedHashMapEntry` | `<unknown>`                                            |
| removed |    -2 | 16.7% → 0.0% |   2 → 0 | `createQualifiedName`     | `./node_modules/typescript/lib/typescript.js:24157:31` |
| removed |    -1 |  8.3% → 0.0% |   1 → 0 | `parseOptional`           | `./node_modules/typescript/lib/typescript.js:32161:25` |
| removed |    -1 |  8.3% → 0.0% |   1 → 0 | `scan`                    | `./node_modules/typescript/lib/typescript.js:12765:16` |

##### `parseFunctionOrConstructorType` (`./node_modules/typescript/lib/typescript.js:34759:42`)

|  Change | Delta |            % | Samples | Callee                   | Location                                                          |
| ------: | ----: | -----------: | ------: | ------------------------ | ----------------------------------------------------------------- |
|  -66.7% |    -8 |        80.0% |  12 → 4 | `parseParameters`        | `./node_modules/typescript/lib/typescript.js:33421:27 → 34476:27` |
| removed |    -1 |  6.7% → 0.0% |   1 → 0 | `parseReturnType`        | `./node_modules/typescript/lib/typescript.js:33393:27`            |
| removed |    -1 |  6.7% → 0.0% |   1 → 0 | `(compiler)`             | `<unknown>`                                                       |
| removed |    -1 |  6.7% → 0.0% |   1 → 0 | `StoreIC_Megamorphic`    | `<unknown>`                                                       |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `createFunctionTypeNode` | `./node_modules/typescript/lib/typescript.js:25553:34`            |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `typeCheckProject` (`./tsc-workload.mjs:3:33`) ← `(anonymous)` (`./tsc-run.mjs:1:1`) ← `GeneratorPrototypeNext` ← `CallApiCallbackGeneric` ← `run` (`node:internal/modules/esm/module_job:332:12`) ← `AsyncFunctionAwaitResolveClosure`

|  Change | Delta |            % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     new |   +25 |  0.0% → 0.5% |  0 → 25 | `libc.so.6` ← `tryFileLookup` (`./node_modules/typescript/lib/typescript.js:44668:23`) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `nodeLoadModuleByRelativeName` (44523:38) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |   +13 |  0.0% → 0.2% |  0 → 13 | `libc.so.6` ← `tryFileLookup` (`./node_modules/typescript/lib/typescript.js:44668:23`) ← `tryFile` (44659:17) ← `tryExtension` (44654:24) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| +100.0% |   +11 |  0.3% → 0.4% | 11 → 22 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8631:22`) ← `fileSystemEntryExists` (8847:35) ← `fileExists` (8869:24) ← `fileExists` (123139:17) ← `tryFileLookup` (44668:23) ← `tryFile` (44659:17) ← `tryExtension` (44654:24) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `nodeLoadModuleByRelativeName` (44523:38) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|     new |   +11 |  0.0% → 0.2% |  0 → 11 | `checkTypeRelatedTo` (`./node_modules/typescript/lib/typescript.js:67445:30`) ← `isTypeOrBaseIdenticalTo` (71779:35) ← `inferFromMatchingTypes` (71402:36) ← `inferFromTypes` (71184:28) ← `inferFromContravariantTypes` (71429:41) ← `inferFromContravariantTypesIfStrictFunctionTypes` (71434:62) ← `inferFromSignatures` (71727:33) ← `inferFromObjectTypes` (71615:34) ← `invokeOnce` (71374:24) ← `inferFromTypes` (71184:28) ← `inferFromProperties` (71715:33) ← `inferFromObjectTypes` (71615:34) ← `invokeOnce` (71374:24) ← `inferFromTypes` (71184:28) ← `inferTypes` (71175:22) ← `inferTypeArguments` (77951:30) ← `chooseOverload` (78765:28) ← `resolveCall` (78594:23) ← `resolveCallExpression` (78984:33) ← `resolveSignature` (79450:28) ← `getResolvedSignature` (79468:32) ← `checkCallExpression` (79584:31) ← `checkExpressionWorker` (82811:33) ← `checkExpression` (82771:27) ← `checkExpressionForMutableLocation` (82534:45) ← `checkPropertyAssignment` (82547:35) ← `checkObjectLiteral` (76097:30) ← `checkExpressionWorker` (82811:33) ← `checkExpression` (82771:27) ← `checkExpressionWithContextualType` (82417:45) ← `inferTypeArguments` (77951:30) ← `chooseOverload` (78765:28) ← `resolveCall` (78594:23) ← `resolveCallExpression` (78984:33) ← `resolveSignature` (79450:28) ← `getResolvedSignature` (79468:32) ← `checkCallExpression` (79584:31) ← `checkExpressionWorker` (82811:33) ← `checkExpression` (82771:27) ← `checkExpressionCached` (82440:33) ← `checkDeclarationInitializer` (82464:39) ← `getTypeForVariableLikeDeclaration` (58745:45) ← `getWidenedTypeForVariableLikeDeclaration` (59264:52) ← `getTypeOfVariableOrParameterOrPropertyWorker` (59354:56) ← `getTypeOfSymbol` (59663:27) ← `checkVariableLikeDeclaration` (85202:40) ← `checkVariableDeclaration` (85396:36) ← `checkSourceElementWorker` (88208:36) ← `checkSourceElement` (88199:30) ← `forEach` (2378:17) ← `checkVariableDeclarationList` (85407:40) ← `checkVariableStatement` (85414:34) ← `checkSourceElementWorker` (88208:36) ← `checkSourceElement` (88199:30) ← `forEach` (2378:17) ← `checkBlock` (85011:22) ← `checkSourceElementWorker` (88208:36) ← `checkSourceElement` (88199:30) ← `checkFunctionExpressionOrObjectLiteralMethodDeferred` (81135:64) ← `checkDeferredNode` (88499:29) ← `SetPrototypeForEach` ← `checkDeferredNodes` (`./node_modules/typescript/lib/typescript.js:88492:30`) ← `checkSourceFileWorker` (88583:33) ← `checkSourceFile` (88552:27) ← `checkSourceFileWithEagerDiagnostics` (88649:47) ← `getDiagnosticsWorker` (88656:32) ← `getDiagnostics2` (88635:27) ← `(anonymous)` (124967:37) ← `runWithCancellationToken` (124947:36) ← `getBindAndCheckDiagnosticsForFileNoCache` (124966:52) ← `getAndCacheDiagnostics` (125252:34) ← `getBindAndCheckDiagnosticsForFile` (124963:45) ← `getSemanticDiagnosticsForFile` (124957:41) ← `(anonymous)` (124899:76) ← `flatMap` (2625:17) ← `getDiagnosticsHelper` (124895:32) ← `getSemanticDiagnostics` (124909:34) |
| +125.0% |   +10 |  0.2% → 0.3% |  8 → 18 | `libc.so.6` ← `readSync` (`node:fs:695:18`) ← `tryReadSync` (412:21) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| +450.0% |    +9 | <0.1% → 0.2% |  2 → 11 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `readJsonOrUndefined` (20932:29) ← `readJson` (20939:18) ← `getAutomaticTypeDirectiveNames` (43686:40) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  +61.5% |    +8 |  0.3% → 0.4% | 13 → 21 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  +77.8% |    +7 |  0.2% → 0.3% |  9 → 16 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8631:22`) ← `fileSystemEntryExists` (8847:35) ← `directoryExists` (8872:29) ← `directoryExists` (123142:22) ← `directoryProbablyExists` (20949:33) ← `loadNodeModuleFromDirectoryWorker` (44923:43) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| +350.0% |    +7 | <0.1% → 0.2% |   2 → 9 | `libc.so.6` ← `directoryExists` (`./node_modules/typescript/lib/typescript.js:8872:29`) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolveLibrary` (44048:24) ← `actualResolveLibrary` (123963:28) ← `pathForLibFileWorker` (125892:32) ← `pathForLibFile` (125884:26) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124077:30) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                  |
|     new |    +7 |  0.0% → 0.1% |   0 → 7 | `libc.so.6` ← `tryFileLookup` (`./node_modules/typescript/lib/typescript.js:44668:23`) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|     new |    +7 |  0.0% → 0.1% |   0 → 7 | `libc.so.6` ← `tryFileLookup` (`./node_modules/typescript/lib/typescript.js:44668:23`) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +200.0% |    +6 |  0.1% → 0.2% |   3 → 9 | `libc.so.6` ← `readSync` (`node:fs:695:18`) ← `tryReadSync` (412:21) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `readJsonOrUndefined` (20932:29) ← `readJson` (20939:18) ← `getAutomaticTypeDirectiveNames` (43686:40) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| +100.0% |    +6 |  0.1% → 0.2% |  6 → 12 | `libc.so.6` ← `closeSync` (`node:fs:516:19`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +200.0% |    +6 |  0.1% → 0.2% |   3 → 9 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8847:35`) ← `directoryProbablyExists` (20949:33) ← `loadNodeModuleFromDirectoryWorker` (44923:43) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolveLibrary` (44048:24) ← `actualResolveLibrary` (123963:28) ← `pathForLibFileWorker` (125892:32) ← `pathForLibFile` (125884:26) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124077:30) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +300.0% |    +6 | <0.1% → 0.1% |   2 → 8 | `libc.so.6` ← `readSync` (`node:fs:695:18`) ← `tryReadSync` (412:21) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| +300.0% |    +6 | <0.1% → 0.1% |   2 → 8 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8847:35`) ← `directoryProbablyExists` (20949:33) ← `loadNodeModuleFromDirectoryWorker` (44923:43) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|     new |    +6 |  0.0% → 0.1% |   0 → 6 | `libc.so.6` ← `tryFileLookup` (`./node_modules/typescript/lib/typescript.js:44668:23`) ← `tryExtension` (44654:24) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| +250.0% |    +5 | <0.1% → 0.1% |   2 → 7 | `libc.so.6` ← `(unknown)` ← `getAccessibleFileSystemEntries` (`./node_modules/typescript/lib/typescript.js:8805:44`) ← `visitDirectory` (22185:26) ← `visitDirectory` (22185:26) ← `visitDirectory` (22185:26) ← `matchFiles` (22171:20) ← `readDirectory` (8844:27) ← `getFileNamesFromConfigSpecs` (42891:37) ← `getFileNames` (42379:24) ← `parseJsonConfigFileContentWorker` (42261:42) ← `parseJsonSourceFileConfigFileContent` (42230:46) ← `getParsedCommandLineOfConfigFile` (41625:42)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| +250.0% |    +5 | <0.1% → 0.1% |   2 → 7 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8847:35`) ← `directoryProbablyExists` (20949:33) ← `loadNodeModuleFromDirectoryWorker` (44923:43) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolveLibrary` (44048:24) ← `actualResolveLibrary` (123963:28) ← `pathForLibFileWorker` (125892:32) ← `pathForLibFile` (125884:26) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124077:30) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                         |
| +500.0% |    +5 | <0.1% → 0.1% |   1 → 6 | `libc.so.6` ← `readSync` (`node:fs:695:18`) ← `tryReadSync` (412:21) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124077:30) ← `forEach` (2378:17) ← `createProgram` (123840:23)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `createProgram` (`./node_modules/typescript/lib/typescript.js:123840:23`) ← `typeCheckProject` (`./tsc-workload.mjs:3:33`) ← `(anonymous)` (`./tsc-run.mjs:1:1`) ← `GeneratorPrototypeNext` ← `CallApiCallbackGeneric` ← `run` (`node:internal/modules/esm/module_job:332:12`) ← `AsyncFunctionAwaitResolveClosure`

|  Change | Delta |            % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|  -40.5% |   -15 |  0.8% → 0.4% | 37 → 22 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  -27.8% |   -10 |  0.8% → 0.5% | 36 → 26 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -75.0% |    -9 |  0.3% → 0.1% |  12 → 3 | `libc.so.6` ← `tryStatSync` (`node:fs:389:21`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |    -9 |  0.2% → 0.0% |   9 → 0 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8818:35`) ← `tryExtension` (43461:24) ← `tryAddingExtensions` (43432:29) ← `loadModuleFromFile` (43394:28) ← `nodeLoadModuleByRelativeName` (43330:38) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -42.1% |    -8 |  0.4% → 0.2% | 19 → 11 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8631:22`) ← `fileSystemEntryExists` (8847:35) ← `fileExists` (8869:24) ← `fileExists` (123139:17) ← `tryFileLookup` (44668:23) ← `tryFile` (44659:17) ← `tryExtension` (44654:24) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17)                                                                                                                                                                                                                                                                                                                                                                         |
| removed |    -7 |  0.2% → 0.0% |   7 → 0 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8818:35`) ← `tryExtension` (43461:24) ← `tryAddingExtensions` (43432:29) ← `loadModuleFromFile` (43394:28) ← `loader` (44365:18) ← `loadModuleFromSpecificNodeModulesDirectory` (44343:52) ← `loadModuleFromImmediateNodeModulesDirectory` (44319:53) ← `(anonymous)` (44308:66) ← `forEachAncestorDirectory` (9318:34) ← `lookup` (44307:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (44293:57) ← `loadModuleFromNearestNodeModulesDirectory` (44267:51) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -7 |  0.2% → 0.0% |   7 → 0 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8818:35`) ← `fileExists` (8840:24) ← `fileExists` (121561:17) ← `getPackageJsonInfo` (43688:28) ← `loadModuleFromSpecificNodeModulesDirectory` (44343:52) ← `loadModuleFromImmediateNodeModulesDirectory` (44319:53) ← `(anonymous)` (44308:66) ← `forEachAncestorDirectory` (9318:34) ← `lookup` (44307:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (44293:57) ← `loadModuleFromNearestNodeModulesDirectory` (44267:51) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -7 |  0.2% → 0.0% |   7 → 0 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8818:35`) ← `tryExtension` (43461:24) ← `tryAddingExtensions` (43432:29) ← `loadModuleFromFile` (43394:28) ← `loader` (44365:18) ← `loadModuleFromSpecificNodeModulesDirectory` (44343:52) ← `loadModuleFromImmediateNodeModulesDirectory` (44319:53) ← `(anonymous)` (44308:66) ← `forEachAncestorDirectory` (9318:34) ← `lookup` (44307:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (44293:57) ← `loadModuleFromNearestNodeModulesDirectory` (44267:51) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -60.0% |    -6 |  0.2% → 0.1% |  10 → 4 | `libc.so.6` ← `openSync` (`node:fs:559:18`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -54.5% |    -6 |  0.3% → 0.1% |  11 → 5 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8847:35`) ← `directoryExists` (8872:29) ← `directoryExists` (123142:22) ← `directoryProbablyExists` (20949:33) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |    -6 |  0.1% → 0.0% |   6 → 0 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8818:35`) ← `tryExtension` (43461:24) ← `tryAddingExtensions` (43432:29) ← `loadModuleFromFile` (43394:28) ← `loader` (44365:18) ← `loadModuleFromSpecificNodeModulesDirectory` (44343:52) ← `loadModuleFromImmediateNodeModulesDirectory` (44319:53) ← `(anonymous)` (44308:66) ← `forEachAncestorDirectory` (9318:34) ← `lookup` (44307:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (44293:57) ← `loadModuleFromNearestNodeModulesDirectory` (44267:51) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `(anonymous)` (124200:35) ← `forEach` (2365:17) ← `processReferencedFiles` (124199:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41) ← `processTypeReferenceDirectives` (124212:42) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |    -6 |  0.1% → 0.0% |   6 → 0 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8818:35`) ← `fileExists` (8840:24) ← `fileExists` (121561:17) ← `tryFileLookup` (43475:23) ← `tryFile` (43466:17) ← `tryAddingExtensions` (43432:29) ← `loadModuleFromFile` (43394:28) ← `nodeLoadModuleByRelativeName` (43330:38) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |    -6 |  0.1% → 0.0% |   6 → 0 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8818:35`) ← `fileExists` (8840:24) ← `fileExists` (121561:17) ← `tryAddingExtensions` (43432:29) ← `loadModuleFromFile` (43394:28) ← `nodeLoadModuleByRelativeName` (43330:38) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processTypeReferenceDirectiveWorker` (124238:47) ← `processTypeReferenceDirective` (124232:41)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| removed |    -5 |  0.1% → 0.0% |   5 → 0 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8602:22`) ← `fileSystemEntryExists` (8818:35) ← `fileExists` (8840:24) ← `fileExists` (121561:17) ← `tryFileLookup` (43475:23) ← `tryFile` (43466:17) ← `tryExtension` (43461:24) ← `tryAddingExtensions` (43432:29) ← `loadModuleFromFile` (43394:28) ← `loader` (44365:18) ← `loadModuleFromSpecificNodeModulesDirectory` (44343:52) ← `loadModuleFromImmediateNodeModulesDirectory` (44319:53) ← `(anonymous)` (44308:66) ← `forEachAncestorDirectory` (9318:34) ← `lookup` (44307:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (44293:57) ← `loadModuleFromNearestNodeModulesDirectory` (44267:51) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  -22.7% |    -5 |  0.5% → 0.3% | 22 → 17 | `libc.so.6` ← `readSync` (`node:fs:695:18`) ← `tryReadSync` (412:21) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -5 |  0.1% → 0.0% |   5 → 0 | `libc.so.6` ← `fileSystemEntryExists` (`./node_modules/typescript/lib/typescript.js:8818:35`) ← `tryExtension` (43461:24) ← `tryAddingExtensions` (43432:29) ← `loadModuleFromFile` (43394:28) ← `loader` (44365:18) ← `loadModuleFromSpecificNodeModulesDirectory` (44343:52) ← `loadModuleFromImmediateNodeModulesDirectory` (44319:53) ← `(anonymous)` (44308:66) ← `forEachAncestorDirectory` (9318:34) ← `lookup` (44307:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (44293:57) ← `loadModuleFromNearestNodeModulesDirectory` (44267:51) ← `tryResolve` (43261:22) ← `nodeModuleNameResolverWorker` (43183:38) ← `nodeModuleNameResolver` (43152:32) ← `resolveModuleName` (42868:27) ← `resolve` (121935:14) ← `loadWithModeAwareCache` (121967:32) ← `actualResolveModuleNamesWorker` (122336:38) ← `resolveModuleNamesWorker` (122716:36) ← `resolveModuleNamesReusingOldState` (122817:45) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `processImportedModules` (124378:34) ← `findSourceFileWorker` (123984:32) ← `findSourceFile` (123967:26) ← `(anonymous)` (123923:7) ← `getSourceFileFromReferenceWorker` (123879:44) ← `processSourceFile` (123920:29) ← `processRootFile` (123708:27) ← `(anonymous)` (122449:24) ← `forEach` (2365:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -50.0% |    -4 |  0.2% → 0.1% |   8 → 4 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8631:22`) ← `fileSystemEntryExists` (8847:35) ← `directoryExists` (8872:29) ← `directoryExists` (123142:22) ← `directoryProbablyExists` (20949:33) ← `getPackageJsonInfo` (44881:28) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `(anonymous)` (125782:35) ← `forEach` (2378:17) ← `processReferencedFiles` (125781:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processTypeReferenceDirectiveWorker` (125820:47) ← `processTypeReferenceDirective` (125814:41) ← `processTypeReferenceDirectives` (125794:42) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -80.0% |    -4 | 0.1% → <0.1% |   5 → 1 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8631:22`) ← `fileSystemEntryExists` (8847:35) ← `fileExists` (8869:24) ← `fileExists` (123139:17) ← `tryFileLookup` (44668:23) ← `tryFile` (44659:17) ← `tryExtension` (44654:24) ← `tryAddingExtensions` (44625:29) ← `loadModuleFromFile` (44587:28) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolve` (123513:14) ← `loadWithModeAwareCache` (123545:32) ← `actualResolveModuleNamesWorker` (123915:38) ← `resolveModuleNamesWorker` (124295:36) ← `resolveModuleNamesReusingOldState` (124396:45) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `processImportedModules` (125960:34) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -18.2% |    -4 |  0.5% → 0.3% | 22 → 18 | `libc.so.6` ← `closeSync` (`node:fs:516:19`) ← `readFileSync` (433:22) ← `readFileWorker` (`./node_modules/typescript/lib/typescript.js:8751:28`) ← `readFile` (8776:22) ← `readFile` (123140:15) ← `(anonymous)` (123127:40) ← `(anonymous)` (123071:10) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124028:24) ← `forEach` (2378:17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -80.0% |    -4 | 0.1% → <0.1% |   5 → 1 | `libc.so.6` ← `statSync` (`node:fs:1745:18`) ← `statSync` (`./node_modules/typescript/lib/typescript.js:8631:22`) ← `fileSystemEntryExists` (8847:35) ← `directoryExists` (8872:29) ← `directoryExists` (123142:22) ← `directoryProbablyExists` (20949:33) ← `loadNodeModuleFromDirectoryWorker` (44923:43) ← `loader` (45558:18) ← `loadModuleFromSpecificNodeModulesDirectory` (45536:52) ← `loadModuleFromImmediateNodeModulesDirectory` (45512:53) ← `(anonymous)` (45501:66) ← `forEachAncestorDirectory` (9347:34) ← `lookup` (45500:18) ← `loadModuleFromNearestNodeModulesDirectoryWorker` (45486:57) ← `loadModuleFromNearestNodeModulesDirectory` (45460:51) ← `tryResolve` (44454:22) ← `nodeModuleNameResolverWorker` (44376:38) ← `nodeModuleNameResolver` (44345:32) ← `resolveModuleName` (44061:27) ← `resolveLibrary` (44048:24) ← `actualResolveLibrary` (123963:28) ← `pathForLibFileWorker` (125892:32) ← `pathForLibFile` (125884:26) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (125932:42) ← `forEach` (2378:17) ← `processLibReferenceDirectives` (125931:41) ← `findSourceFileWorker` (125566:32) ← `findSourceFile` (125549:26) ← `(anonymous)` (125505:7) ← `getSourceFileFromReferenceWorker` (125461:44) ← `processSourceFile` (125502:29) ← `processRootFile` (125290:27) ← `(anonymous)` (124077:30) ← `forEach` (2378:17) |

# Trace diff

Recorded 16,814 → 17,386 events (+572, +3.4%) over 27.95s → 31.23s (+3.280s, +11.7%).

| Category                 |  Change |     Delta |             % |             Time |           Count |
| ------------------------ | ------: | --------: | ------------: | ---------------: | --------------: |
| Script                   |  +10.9% |   +2.870s | 94.2% → 93.5% |  26.34s → 29.21s |              20 |
| Compilation              |   +7.8% |   +1.187s | 54.4% → 52.5% |  15.21s → 16.40s | 16,477 → 16,914 |
| Garbage collection pause | +534.1% | +228.02ms |   0.2% → 0.9% | 42.7ms → 270.7ms |       314 → 449 |
| Other                    |  -24.3% |   -3.01ms |         <0.1% |   12.4ms → 9.4ms |               3 |

Threads run concurrently, so percentages can sum to more than 100%.

## Longest thread spans

Spans recorded on one thread. A span's time includes time its thread spent waiting.

### Self time

#### Regressions

Thread spans with the largest increase in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |     Delta |             % |              Time |         Count |            Mean |               Max | Span                                                                  |
| -------: | --------: | ------------: | ----------------: | ------------: | --------------: | ----------------: | --------------------------------------------------------------------- |
|   +10.9% |   +2.870s | 94.2% → 93.5% |   26.34s → 29.21s |            10 |   2.63s → 2.92s |   26.33s → 29.19s | `V8.ExecuteMicroSeconds`                                              |
|    +7.2% | +992.14ms | 49.0% → 47.0% |   13.70s → 14.69s | 1,851 → 2,084 |   7.4ms → 7.1ms | 150.8ms → 217.7ms | `V8.RecompileConcurrent`                                              |
| +1319.5% | +225.21ms |   0.1% → 0.8% |  17.1ms → 242.3ms |         2 → 3 |  8.5ms → 80.8ms |  12.7ms → 215.5ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground` |
|   +22.8% | +198.82ms |   3.1% → 3.4% |   871.1ms → 1.07s | 5,554 → 5,696 |           0.2ms |   13.8ms → 31.9ms | `V8.RecompileSynchronous`                                             |
|   +23.4% |  +33.04ms |   0.5% → 0.6% | 141.0ms → 174.0ms | 2,823 → 2,868 |  49.9µs → 0.1ms |   14.7ms → 14.1ms | `V8.OptimizeCode`                                                     |
|  +288.7% |   +6.95ms |         <0.1% |     2.4ms → 9.4ms |         2 → 3 |   1.2ms → 3.1ms |     2.1ms → 6.0ms | `V8.GCIncrementalMarkingStart`                                        |
|   +26.5% |   +4.86ms |          0.1% |   18.4ms → 23.2ms |            76 |   0.2ms → 0.3ms |   12.9ms → 14.7ms | `V8.CompileScriptMicroSeconds`                                        |
|   +61.3% |   +2.43ms |         <0.1% |     4.0ms → 6.4ms |            73 |           0.1ms |     0.2ms → 1.1ms | `V8.CompileSerializeMicroSeconds`                                     |
|   +47.8% |   +0.97ms |         <0.1% |     2.0ms → 3.0ms |             1 |   2.0ms → 3.0ms |     2.0ms → 3.0ms | `V8.SnapshotDeserializeRoSpaceMicroSeconds`                           |
|   +16.3% |   +0.52ms |         <0.1% |     3.2ms → 3.7ms |             1 |   3.2ms → 3.7ms |     3.2ms → 3.7ms | `V8.SnapshotDeserializeContextMicroSeconds`                           |
|   +12.1% |   +0.17ms |         <0.1% |     1.4ms → 1.6ms |            73 | 19.6µs → 22.0µs |     0.6ms → 0.7ms | `V8.CompileDeserializeMicroSeconds`                                   |
|   +79.3% |  +23.00µs |         <0.1% |    29.0µs → 0.1ms |         2 → 3 | 14.5µs → 17.3µs |   17.0µs → 31.0µs | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`            |

##### Script

| Change |   Delta |             % |            Time | Count |          Mean |             Max | Span                     |
| -----: | ------: | ------------: | --------------: | ----: | ------------: | --------------: | ------------------------ |
| +10.9% | +2.870s | 94.2% → 93.5% | 26.34s → 29.21s |    10 | 2.63s → 2.92s | 26.33s → 29.19s | `V8.ExecuteMicroSeconds` |

##### Compilation

| Change |     Delta |             % |              Time |         Count |            Mean |               Max | Span                                |
| -----: | --------: | ------------: | ----------------: | ------------: | --------------: | ----------------: | ----------------------------------- |
|  +7.2% | +992.14ms | 49.0% → 47.0% |   13.70s → 14.69s | 1,851 → 2,084 |   7.4ms → 7.1ms | 150.8ms → 217.7ms | `V8.RecompileConcurrent`            |
| +22.8% | +198.82ms |   3.1% → 3.4% |   871.1ms → 1.07s | 5,554 → 5,696 |           0.2ms |   13.8ms → 31.9ms | `V8.RecompileSynchronous`           |
| +23.4% |  +33.04ms |   0.5% → 0.6% | 141.0ms → 174.0ms | 2,823 → 2,868 |  49.9µs → 0.1ms |   14.7ms → 14.1ms | `V8.OptimizeCode`                   |
| +26.5% |   +4.86ms |          0.1% |   18.4ms → 23.2ms |            76 |   0.2ms → 0.3ms |   12.9ms → 14.7ms | `V8.CompileScriptMicroSeconds`      |
| +61.3% |   +2.43ms |         <0.1% |     4.0ms → 6.4ms |            73 |           0.1ms |     0.2ms → 1.1ms | `V8.CompileSerializeMicroSeconds`   |
| +12.1% |   +0.17ms |         <0.1% |     1.4ms → 1.6ms |            73 | 19.6µs → 22.0µs |     0.6ms → 0.7ms | `V8.CompileDeserializeMicroSeconds` |

#### Improvements

Thread spans with the largest decrease in time, excluding child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |    Delta |           % |              Time |         Count |            Mean |              Max | Span                                        |
| -----: | -------: | ----------: | ----------------: | ------------: | --------------: | ---------------: | ------------------------------------------- |
|  -6.5% | -25.92ms | 1.4% → 1.2% | 397.5ms → 371.6ms | 4,365 → 4,394 |           0.1ms | 108.9ms → 80.9ms | `V8.CompileCode`                            |
| -22.8% | -12.12ms | 0.2% → 0.1% |   53.0ms → 40.9ms | 1,586 → 1,574 | 33.4µs → 26.0µs |    5.0ms → 2.1ms | `V8.DeoptimizeCode`                         |
| -27.4% |  -6.23ms |        0.1% |   22.7ms → 16.5ms |            74 |   0.3ms → 0.2ms |   17.1ms → 9.5ms | `V8.CompileEvalMicroSeconds`                |
| -62.6% |  -4.50ms |       <0.1% |     7.2ms → 2.7ms |             1 |   7.2ms → 2.7ms |    7.2ms → 2.7ms | `V8.SnapshotDeserializeIsolateMicroSeconds` |
| -17.9% |  -4.16ms |        0.1% |   23.2ms → 19.0ms |     308 → 440 |  0.1ms → 43.3µs |            4.1ms | `V8.GCIncrementalMarking`                   |
| -12.0% | -11.00µs |       <0.1% |             0.1ms |            10 |   9.2µs → 8.1µs |           19.0µs | `V8.Execute`                                |
| -14.3% |  -8.00µs |       <0.1% |    0.1ms → 48.0µs |             2 | 28.0µs → 24.0µs |  35.0µs → 25.0µs | `V8.CompileMicroSeconds`                    |

##### Script

| Change |    Delta |     % |  Time | Count |          Mean |    Max | Span         |
| -----: | -------: | ----: | ----: | ----: | ------------: | -----: | ------------ |
| -12.0% | -11.00µs | <0.1% | 0.1ms |    10 | 9.2µs → 8.1µs | 19.0µs | `V8.Execute` |

##### Compilation

| Change |    Delta |           % |              Time |         Count |            Mean |              Max | Span                         |
| -----: | -------: | ----------: | ----------------: | ------------: | --------------: | ---------------: | ---------------------------- |
|  -6.5% | -25.92ms | 1.4% → 1.2% | 397.5ms → 371.6ms | 4,365 → 4,394 |           0.1ms | 108.9ms → 80.9ms | `V8.CompileCode`             |
| -22.8% | -12.12ms | 0.2% → 0.1% |   53.0ms → 40.9ms | 1,586 → 1,574 | 33.4µs → 26.0µs |    5.0ms → 2.1ms | `V8.DeoptimizeCode`          |
| -27.4% |  -6.23ms |        0.1% |   22.7ms → 16.5ms |            74 |   0.3ms → 0.2ms |   17.1ms → 9.5ms | `V8.CompileEvalMicroSeconds` |
| -14.3% |  -8.00µs |       <0.1% |    0.1ms → 48.0µs |             2 | 28.0µs → 24.0µs |  35.0µs → 25.0µs | `V8.CompileMicroSeconds`     |

#### Parents

Parent spans with the largest change in contribution to each span's self time.

##### `V8.ExecuteMicroSeconds`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Parent       |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | ------------ |
| +10.9% | +2.870s | 100.0% | 26.34s → 29.21s |    10 | 2.63s → 2.92s | 26.33s → 29.19s | `V8.Execute` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground`

|   Change |     Delta |      % |             Time | Count |           Mean |              Max | Parent                                                     |
| -------: | --------: | -----: | ---------------: | ----: | -------------: | ---------------: | ---------------------------------------------------------- |
| +1319.5% | +225.21ms | 100.0% | 17.1ms → 242.3ms | 2 → 3 | 8.5ms → 80.8ms | 12.7ms → 215.5ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular` |

##### `V8.RecompileSynchronous`

| Change |     Delta |             % |              Time |         Count |  Mean |             Max | Parent                   |
| -----: | --------: | ------------: | ----------------: | ------------: | ----: | --------------: | ------------------------ |
| +31.8% | +164.89ms | 59.5% → 63.9% | 518.6ms → 683.5ms | 2,777 → 2,848 | 0.2ms | 13.8ms → 31.9ms | `V8.ExecuteMicroSeconds` |
|  +9.6% |  +33.92ms | 40.5% → 36.1% | 352.6ms → 386.5ms | 2,777 → 2,848 | 0.1ms |  9.8ms → 16.4ms | `V8.OptimizeCode`        |

##### `V8.OptimizeCode`

| Change |    Delta |      % |              Time |         Count |           Mean |             Max | Parent                   |
| -----: | -------: | -----: | ----------------: | ------------: | -------------: | --------------: | ------------------------ |
| +23.4% | +33.04ms | 100.0% | 141.0ms → 174.0ms | 2,823 → 2,868 | 49.9µs → 0.1ms | 14.7ms → 14.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.GCIncrementalMarkingStart`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                   |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------------ |
| +288.7% | +6.95ms | 100.0% | 2.4ms → 9.4ms | 2 → 3 | 1.2ms → 3.1ms | 2.1ms → 6.0ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileScriptMicroSeconds`

| Change |   Delta |             % |            Time | Count |  Mean |             Max | Parent                   |
| -----: | ------: | ------------: | --------------: | ----: | ----: | --------------: | ------------------------ |
| +27.5% | +4.95ms | 98.1% → 98.9% | 18.0ms → 23.0ms |    68 | 0.3ms | 12.9ms → 14.7ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileSerializeMicroSeconds`

| Change |   Delta |             % |          Time | Count |  Mean |           Max | Parent                   |
| -----: | ------: | ------------: | ------------: | ----: | ----: | ------------: | ------------------------ |
| +73.5% | +2.54ms | 87.4% → 94.0% | 3.5ms → 6.0ms |    67 | 0.1ms | 0.2ms → 1.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileDeserializeMicroSeconds`

| Change |   Delta |      % |          Time | Count |            Mean |           Max | Parent                         |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ------------: | ------------------------------ |
| +12.1% | +0.17ms | 100.0% | 1.4ms → 1.6ms |    73 | 19.6µs → 22.0µs | 0.6ms → 0.7ms | `V8.CompileScriptMicroSeconds` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`

| Change |    Delta |      % |           Time | Count |            Mean |             Max | Parent                   |
| -----: | -------: | -----: | -------------: | ----: | --------------: | --------------: | ------------------------ |
| +79.3% | +23.00µs | 100.0% | 29.0µs → 0.1ms | 2 → 3 | 14.5µs → 17.3µs | 17.0µs → 31.0µs | `V8.ExecuteMicroSeconds` |

##### `V8.CompileCode`

| Change |    Delta |             % |              Time |         Count |          Mean |              Max | Parent                         |
| -----: | -------: | ------------: | ----------------: | ------------: | ------------: | ---------------: | ------------------------------ |
| -13.5% | -16.40ms | 30.6% → 28.3% | 121.6ms → 105.2ms |            76 | 1.6ms → 1.4ms | 108.9ms → 80.9ms | `V8.CompileScriptMicroSeconds` |
|  -3.6% |  -9.76ms | 69.0% → 71.2% | 274.4ms → 264.7ms | 4,263 → 4,292 |         0.1ms |   7.8ms → 15.3ms | `V8.ExecuteMicroSeconds`       |

##### `V8.DeoptimizeCode`

| Change |   Delta |             % |            Time |     Count |            Mean |           Max | Parent                   |
| -----: | ------: | ------------: | --------------: | --------: | --------------: | ------------: | ------------------------ |
| -30.2% | -9.61ms | 60.0% → 54.3% | 31.8ms → 22.2ms | 686 → 678 | 46.4µs → 32.8µs | 5.0ms → 2.1ms | `V8.DeoptimizeCode`      |
| -11.8% | -2.51ms | 40.0% → 45.7% | 21.2ms → 18.7ms | 900 → 896 | 23.6µs → 20.9µs | 2.9ms → 0.9ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileEvalMicroSeconds`

| Change |   Delta |      % |            Time | Count |          Mean |            Max | Parent           |
| -----: | ------: | -----: | --------------: | ----: | ------------: | -------------: | ---------------- |
| -27.4% | -6.23ms | 100.0% | 22.7ms → 16.5ms |    74 | 0.3ms → 0.2ms | 17.1ms → 9.5ms | `V8.CompileCode` |

##### `V8.GCIncrementalMarking`

| Change |   Delta |      % |            Time |     Count |           Mean |   Max | Parent                   |
| -----: | ------: | -----: | --------------: | --------: | -------------: | ----: | ------------------------ |
| -17.9% | -4.16ms | 100.0% | 23.2ms → 19.0ms | 308 → 440 | 0.1ms → 43.3µs | 4.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.Execute`

| Change |    Delta |             % |            Time | Count |          Mean |            Max | Parent                   |
| -----: | -------: | ------------: | --------------: | ----: | ------------: | -------------: | ------------------------ |
| -40.7% | -11.00µs | 29.3% → 19.8% | 27.0µs → 16.0µs |     3 | 9.0µs → 5.3µs | 14.0µs → 6.0µs | `V8.ExecuteMicroSeconds` |

##### `V8.CompileMicroSeconds`

| Change |   Delta |      % |           Time | Count |            Mean |             Max | Parent           |
| -----: | ------: | -----: | -------------: | ----: | --------------: | --------------: | ---------------- |
| -14.3% | -8.00µs | 100.0% | 0.1ms → 48.0µs |     2 | 28.0µs → 24.0µs | 35.0µs → 25.0µs | `V8.CompileCode` |

### Total time

#### Regressions

Thread spans with the largest increase in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |     Delta |             % |              Time |         Count |            Mean |               Max | Span                                                                  |
| -------: | --------: | ------------: | ----------------: | ------------: | --------------: | ----------------: | --------------------------------------------------------------------- |
|   +11.8% |   +3.292s |         99.8% |   27.89s → 31.18s |            10 |   2.79s → 3.12s |   27.85s → 31.12s | `V8.Execute`                                                          |
|   +11.8% |   +3.292s |         99.8% |   27.89s → 31.18s |            10 |   2.79s → 3.12s |   27.85s → 31.12s | `V8.ExecuteMicroSeconds`                                              |
|    +7.2% | +992.14ms | 49.0% → 47.0% |   13.70s → 14.69s | 1,851 → 2,084 |   7.4ms → 7.1ms | 150.8ms → 217.7ms | `V8.RecompileConcurrent`                                              |
| +1317.4% | +225.23ms |   0.1% → 0.8% |  17.1ms → 242.3ms |         2 → 3 |  8.5ms → 80.8ms |  12.7ms → 215.6ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`            |
| +1319.5% | +225.21ms |   0.1% → 0.8% |  17.1ms → 242.3ms |         2 → 3 |  8.5ms → 80.8ms |  12.7ms → 215.5ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground` |
|   +22.8% | +198.82ms |   3.1% → 3.4% |   871.1ms → 1.07s | 5,554 → 5,696 |           0.2ms |   13.8ms → 31.9ms | `V8.RecompileSynchronous`                                             |
|   +13.6% |  +66.97ms |          1.8% | 493.6ms → 560.5ms | 2,823 → 2,868 |           0.2ms |   14.8ms → 19.9ms | `V8.OptimizeCode`                                                     |
|  +288.7% |   +6.95ms |         <0.1% |     2.4ms → 9.4ms |         2 → 3 |   1.2ms → 3.1ms |     2.1ms → 6.0ms | `V8.GCIncrementalMarkingStart`                                        |
|   +61.3% |   +2.43ms |         <0.1% |     4.0ms → 6.4ms |            73 |           0.1ms |     0.2ms → 1.1ms | `V8.CompileSerializeMicroSeconds`                                     |
|   +47.8% |   +0.97ms |         <0.1% |     2.0ms → 3.0ms |             1 |   2.0ms → 3.0ms |     2.0ms → 3.0ms | `V8.SnapshotDeserializeRoSpaceMicroSeconds`                           |
|   +16.3% |   +0.52ms |         <0.1% |     3.2ms → 3.7ms |             1 |   3.2ms → 3.7ms |     3.2ms → 3.7ms | `V8.SnapshotDeserializeContextMicroSeconds`                           |
|   +12.1% |   +0.17ms |         <0.1% |     1.4ms → 1.6ms |            73 | 19.6µs → 22.0µs |     0.6ms → 0.7ms | `V8.CompileDeserializeMicroSeconds`                                   |

##### Script

| Change |   Delta |     % |            Time | Count |          Mean |             Max | Span                     |
| -----: | ------: | ----: | --------------: | ----: | ------------: | --------------: | ------------------------ |
| +11.8% | +3.292s | 99.8% | 27.89s → 31.18s |    10 | 2.79s → 3.12s | 27.85s → 31.12s | `V8.Execute`             |
| +11.8% | +3.292s | 99.8% | 27.89s → 31.18s |    10 | 2.79s → 3.12s | 27.85s → 31.12s | `V8.ExecuteMicroSeconds` |

##### Compilation

| Change |     Delta |             % |              Time |         Count |            Mean |               Max | Span                                |
| -----: | --------: | ------------: | ----------------: | ------------: | --------------: | ----------------: | ----------------------------------- |
|  +7.2% | +992.14ms | 49.0% → 47.0% |   13.70s → 14.69s | 1,851 → 2,084 |   7.4ms → 7.1ms | 150.8ms → 217.7ms | `V8.RecompileConcurrent`            |
| +22.8% | +198.82ms |   3.1% → 3.4% |   871.1ms → 1.07s | 5,554 → 5,696 |           0.2ms |   13.8ms → 31.9ms | `V8.RecompileSynchronous`           |
| +13.6% |  +66.97ms |          1.8% | 493.6ms → 560.5ms | 2,823 → 2,868 |           0.2ms |   14.8ms → 19.9ms | `V8.OptimizeCode`                   |
| +61.3% |   +2.43ms |         <0.1% |     4.0ms → 6.4ms |            73 |           0.1ms |     0.2ms → 1.1ms | `V8.CompileSerializeMicroSeconds`   |
| +12.1% |   +0.17ms |         <0.1% |     1.4ms → 1.6ms |            73 | 19.6µs → 22.0µs |     0.6ms → 0.7ms | `V8.CompileDeserializeMicroSeconds` |

#### Improvements

Thread spans with the largest decrease in time, including child spans. Categories account for at least 1.0% of self time on the base or the current side.

| Change |    Delta |           % |              Time |         Count |            Mean |               Max | Span                                        |
| -----: | -------: | ----------: | ----------------: | ------------: | --------------: | ----------------: | ------------------------------------------- |
|  -7.7% | -32.16ms | 1.5% → 1.2% | 420.3ms → 388.2ms | 4,365 → 4,394 |           0.1ms |  126.0ms → 90.5ms | `V8.CompileCode`                            |
| -10.7% | -17.61ms | 0.6% → 0.5% | 164.2ms → 146.6ms |            76 |   2.2ms → 1.9ms | 138.9ms → 105.1ms | `V8.CompileScriptMicroSeconds`              |
| -22.8% | -12.12ms | 0.2% → 0.1% |   53.0ms → 40.9ms | 1,586 → 1,574 | 33.4µs → 26.0µs |     5.1ms → 2.1ms | `V8.DeoptimizeCode`                         |
| -27.4% |  -6.23ms |        0.1% |   22.7ms → 16.5ms |            74 |   0.3ms → 0.2ms |    17.1ms → 9.5ms | `V8.CompileEvalMicroSeconds`                |
| -62.6% |  -4.50ms |       <0.1% |     7.2ms → 2.7ms |             1 |   7.2ms → 2.7ms |     7.2ms → 2.7ms | `V8.SnapshotDeserializeIsolateMicroSeconds` |
| -17.9% |  -4.16ms |        0.1% |   23.2ms → 19.0ms |     308 → 440 |  0.1ms → 43.3µs |             4.1ms | `V8.GCIncrementalMarking`                   |
| -14.3% |  -8.00µs |       <0.1% |    0.1ms → 48.0µs |             2 | 28.0µs → 24.0µs |   35.0µs → 25.0µs | `V8.CompileMicroSeconds`                    |

##### Compilation

| Change |    Delta |           % |              Time |         Count |            Mean |               Max | Span                           |
| -----: | -------: | ----------: | ----------------: | ------------: | --------------: | ----------------: | ------------------------------ |
|  -7.7% | -32.16ms | 1.5% → 1.2% | 420.3ms → 388.2ms | 4,365 → 4,394 |           0.1ms |  126.0ms → 90.5ms | `V8.CompileCode`               |
| -10.7% | -17.61ms | 0.6% → 0.5% | 164.2ms → 146.6ms |            76 |   2.2ms → 1.9ms | 138.9ms → 105.1ms | `V8.CompileScriptMicroSeconds` |
| -22.8% | -12.12ms | 0.2% → 0.1% |   53.0ms → 40.9ms | 1,586 → 1,574 | 33.4µs → 26.0µs |     5.1ms → 2.1ms | `V8.DeoptimizeCode`            |
| -27.4% |  -6.23ms |        0.1% |   22.7ms → 16.5ms |            74 |   0.3ms → 0.2ms |    17.1ms → 9.5ms | `V8.CompileEvalMicroSeconds`   |
| -14.3% |  -8.00µs |       <0.1% |    0.1ms → 48.0µs |             2 | 28.0µs → 24.0µs |   35.0µs → 25.0µs | `V8.CompileMicroSeconds`       |

#### Parents

Parent spans with the largest change in contribution to each span's total time.

##### `V8.Execute`

| Change |    Delta |    % |            Time | Count |           Mean |             Max | Parent                   |
| -----: | -------: | ---: | --------------: | ----: | -------------: | --------------: | ------------------------ |
| +86.9% | +19.81ms | 0.1% | 22.8ms → 42.6ms |     3 | 7.6ms → 14.2ms | 22.2ms → 42.4ms | `V8.ExecuteMicroSeconds` |

##### `V8.ExecuteMicroSeconds`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Parent       |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | ------------ |
| +11.8% | +3.292s | 100.0% | 27.89s → 31.18s |    10 | 2.79s → 3.12s | 27.85s → 31.12s | `V8.Execute` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`

|   Change |     Delta |      % |             Time | Count |           Mean |              Max | Parent                   |
| -------: | --------: | -----: | ---------------: | ----: | -------------: | ---------------: | ------------------------ |
| +1317.4% | +225.23ms | 100.0% | 17.1ms → 242.3ms | 2 → 3 | 8.5ms → 80.8ms | 12.7ms → 215.6ms | `V8.ExecuteMicroSeconds` |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground`

|   Change |     Delta |      % |             Time | Count |           Mean |              Max | Parent                                                     |
| -------: | --------: | -----: | ---------------: | ----: | -------------: | ---------------: | ---------------------------------------------------------- |
| +1319.5% | +225.21ms | 100.0% | 17.1ms → 242.3ms | 2 → 3 | 8.5ms → 80.8ms | 12.7ms → 215.5ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular` |

##### `V8.RecompileSynchronous`

| Change |     Delta |             % |              Time |         Count |  Mean |             Max | Parent                   |
| -----: | --------: | ------------: | ----------------: | ------------: | ----: | --------------: | ------------------------ |
| +31.8% | +164.89ms | 59.5% → 63.9% | 518.6ms → 683.5ms | 2,777 → 2,848 | 0.2ms | 13.8ms → 31.9ms | `V8.ExecuteMicroSeconds` |
|  +9.6% |  +33.92ms | 40.5% → 36.1% | 352.6ms → 386.5ms | 2,777 → 2,848 | 0.1ms |  9.8ms → 16.4ms | `V8.OptimizeCode`        |

##### `V8.OptimizeCode`

| Change |    Delta |      % |              Time |         Count |  Mean |             Max | Parent                   |
| -----: | -------: | -----: | ----------------: | ------------: | ----: | --------------: | ------------------------ |
| +13.6% | +66.97ms | 100.0% | 493.6ms → 560.5ms | 2,823 → 2,868 | 0.2ms | 14.8ms → 19.9ms | `V8.ExecuteMicroSeconds` |

##### `V8.GCIncrementalMarkingStart`

|  Change |   Delta |      % |          Time | Count |          Mean |           Max | Parent                   |
| ------: | ------: | -----: | ------------: | ----: | ------------: | ------------: | ------------------------ |
| +288.7% | +6.95ms | 100.0% | 2.4ms → 9.4ms | 2 → 3 | 1.2ms → 3.1ms | 2.1ms → 6.0ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileSerializeMicroSeconds`

| Change |   Delta |             % |          Time | Count |  Mean |           Max | Parent                   |
| -----: | ------: | ------------: | ------------: | ----: | ----: | ------------: | ------------------------ |
| +73.5% | +2.54ms | 87.4% → 94.0% | 3.5ms → 6.0ms |    67 | 0.1ms | 0.2ms → 1.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileDeserializeMicroSeconds`

| Change |   Delta |      % |          Time | Count |            Mean |           Max | Parent                         |
| -----: | ------: | -----: | ------------: | ----: | --------------: | ------------: | ------------------------------ |
| +12.1% | +0.17ms | 100.0% | 1.4ms → 1.6ms |    73 | 19.6µs → 22.0µs | 0.6ms → 0.7ms | `V8.CompileScriptMicroSeconds` |

##### `V8.CompileCode`

| Change |    Delta |             % |              Time |         Count |          Mean |              Max | Parent                         |
| -----: | -------: | ------------: | ----------------: | ------------: | ------------: | ---------------: | ------------------------------ |
| -15.7% | -22.64ms | 34.3% → 31.4% | 144.4ms → 121.7ms |            76 | 1.9ms → 1.6ms | 126.0ms → 90.5ms | `V8.CompileScriptMicroSeconds` |
|  -3.6% |  -9.76ms | 65.3% → 68.2% | 274.4ms → 264.7ms | 4,263 → 4,292 |         0.1ms |   7.8ms → 15.3ms | `V8.ExecuteMicroSeconds`       |

##### `V8.CompileScriptMicroSeconds`

| Change |    Delta |             % |              Time | Count |          Mean |               Max | Parent                   |
| -----: | -------: | ------------: | ----------------: | ----: | ------------: | ----------------: | ------------------------ |
| -11.4% | -18.57ms | 99.0% → 98.2% | 162.6ms → 144.0ms |    68 | 2.4ms → 2.1ms | 138.9ms → 105.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.DeoptimizeCode`

| Change |    Delta |             % |            Time |     Count |            Mean |           Max | Parent                   |
| -----: | -------: | ------------: | --------------: | --------: | --------------: | ------------: | ------------------------ |
| -22.8% | -12.12ms |        100.0% | 53.0ms → 40.9ms | 900 → 896 |  0.1ms → 45.7µs | 5.1ms → 2.1ms | `V8.ExecuteMicroSeconds` |
| -30.2% |  -9.61ms | 60.0% → 54.3% | 31.8ms → 22.2ms | 686 → 678 | 46.4µs → 32.8µs | 5.0ms → 2.1ms | `V8.DeoptimizeCode`      |

##### `V8.CompileEvalMicroSeconds`

| Change |   Delta |      % |            Time | Count |          Mean |            Max | Parent           |
| -----: | ------: | -----: | --------------: | ----: | ------------: | -------------: | ---------------- |
| -27.4% | -6.23ms | 100.0% | 22.7ms → 16.5ms |    74 | 0.3ms → 0.2ms | 17.1ms → 9.5ms | `V8.CompileCode` |

##### `V8.GCIncrementalMarking`

| Change |   Delta |      % |            Time |     Count |           Mean |   Max | Parent                   |
| -----: | ------: | -----: | --------------: | --------: | -------------: | ----: | ------------------------ |
| -17.9% | -4.16ms | 100.0% | 23.2ms → 19.0ms | 308 → 440 | 0.1ms → 43.3µs | 4.1ms | `V8.ExecuteMicroSeconds` |

##### `V8.CompileMicroSeconds`

| Change |   Delta |      % |           Time | Count |            Mean |             Max | Parent           |
| -----: | ------: | -----: | -------------: | ----: | --------------: | --------------: | ---------------- |
| -14.3% | -8.00µs | 100.0% | 0.1ms → 48.0µs |     2 | 28.0µs → 24.0µs | 35.0µs → 25.0µs | `V8.CompileCode` |

#### Children

Child spans with the largest change in contribution to each span's total time.

##### `V8.Execute`

| Change |   Delta |      % |            Time | Count |          Mean |             Max | Child                    |
| -----: | ------: | -----: | --------------: | ----: | ------------: | --------------: | ------------------------ |
| +11.8% | +3.292s | 100.0% | 27.89s → 31.18s |    10 | 2.79s → 3.12s | 27.85s → 31.12s | `V8.ExecuteMicroSeconds` |

##### `V8.ExecuteMicroSeconds`

|   Change |     Delta |           % |              Time |         Count |           Mean |               Max | Child                                                      |
| -------: | --------: | ----------: | ----------------: | ------------: | -------------: | ----------------: | ---------------------------------------------------------- |
| +1317.4% | +225.23ms | 0.1% → 0.8% |  17.1ms → 242.3ms |         2 → 3 | 8.5ms → 80.8ms |  12.7ms → 215.6ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular` |
|   +31.8% | +164.89ms | 1.9% → 2.2% | 518.6ms → 683.5ms | 2,777 → 2,848 |          0.2ms |   13.8ms → 31.9ms | `V8.RecompileSynchronous`                                  |
|   +13.6% |  +66.97ms |        1.8% | 493.6ms → 560.5ms | 2,823 → 2,868 |          0.2ms |   14.8ms → 19.9ms | `V8.OptimizeCode`                                          |
|   +86.9% |  +19.81ms |        0.1% |   22.8ms → 42.6ms |             3 | 7.6ms → 14.2ms |   22.2ms → 42.4ms | `V8.Execute`                                               |
|   -11.4% |  -18.57ms | 0.6% → 0.5% | 162.6ms → 144.0ms |            68 |  2.4ms → 2.1ms | 138.9ms → 105.1ms | `V8.CompileScriptMicroSeconds`                             |

##### `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`

|   Change |     Delta |              % |             Time | Count |           Mean |              Max | Child                                                                 |
| -------: | --------: | -------------: | ---------------: | ----: | -------------: | ---------------: | --------------------------------------------------------------------- |
| +1319.5% | +225.21ms | 99.8% → 100.0% | 17.1ms → 242.3ms | 2 → 3 | 8.5ms → 80.8ms | 12.7ms → 215.5ms | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground` |

##### `V8.OptimizeCode`

| Change |    Delta |             % |              Time |         Count |  Mean |            Max | Child                     |
| -----: | -------: | ------------: | ----------------: | ------------: | ----: | -------------: | ------------------------- |
|  +9.6% | +33.92ms | 71.4% → 69.0% | 352.6ms → 386.5ms | 2,777 → 2,848 | 0.1ms | 9.8ms → 16.4ms | `V8.RecompileSynchronous` |

##### `V8.CompileCode`

| Change |   Delta |           % |            Time | Count |            Mean |             Max | Child                        |
| -----: | ------: | ----------: | --------------: | ----: | --------------: | --------------: | ---------------------------- |
| -27.4% | -6.23ms | 5.4% → 4.3% | 22.7ms → 16.5ms |    74 |   0.3ms → 0.2ms |  17.1ms → 9.5ms | `V8.CompileEvalMicroSeconds` |
| -14.3% | -8.00µs |       <0.1% |  0.1ms → 48.0µs |     2 | 28.0µs → 24.0µs | 35.0µs → 25.0µs | `V8.CompileMicroSeconds`     |

##### `V8.CompileScriptMicroSeconds`

| Change |    Delta |             % |              Time | Count |            Mean |              Max | Child                               |
| -----: | -------: | ------------: | ----------------: | ----: | --------------: | ---------------: | ----------------------------------- |
| -15.7% | -22.64ms | 87.9% → 83.1% | 144.4ms → 121.7ms |    76 |   1.9ms → 1.6ms | 126.0ms → 90.5ms | `V8.CompileCode`                    |
| +12.1% |  +0.17ms |   0.9% → 1.1% |     1.4ms → 1.6ms |    73 | 19.6µs → 22.0µs |    0.6ms → 0.7ms | `V8.CompileDeserializeMicroSeconds` |

##### `V8.DeoptimizeCode`

| Change |   Delta |             % |            Time |     Count |            Mean |           Max | Child               |
| -----: | ------: | ------------: | --------------: | --------: | --------------: | ------------: | ------------------- |
| -30.2% | -9.61ms | 60.0% → 54.3% | 31.8ms → 22.2ms | 686 → 678 | 46.4µs → 32.8µs | 5.0ms → 2.1ms | `V8.DeoptimizeCode` |

### Count

#### Regressions

Thread spans with the largest increase in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

| Change | Delta |             % |         Count | Span                                                                  |
| -----: | ----: | ------------: | ------------: | --------------------------------------------------------------------- |
| +12.6% |  +233 | 11.0% → 12.0% | 1,851 → 2,084 | `V8.RecompileConcurrent`                                              |
|  +2.6% |  +142 | 33.0% → 32.8% | 5,554 → 5,696 | `V8.RecompileSynchronous`                                             |
| +42.9% |  +132 |   1.8% → 2.5% |     308 → 440 | `V8.GCIncrementalMarking`                                             |
|  +1.6% |   +45 | 16.8% → 16.5% | 2,823 → 2,868 | `V8.OptimizeCode`                                                     |
|  +0.7% |   +29 | 26.0% → 25.3% | 4,365 → 4,394 | `V8.CompileCode`                                                      |
| +50.0% |    +1 |         <0.1% |         2 → 3 | `V8.GCIncrementalMarkingStart`                                        |
| +50.0% |    +1 |         <0.1% |         2 → 3 | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular`            |
| +50.0% |    +1 |         <0.1% |         2 → 3 | `V8.GC.Event.MainThread.Full.Finalize.Incremental.Regular.Foreground` |

##### Compilation

| Change | Delta |             % |         Count | Span                      |
| -----: | ----: | ------------: | ------------: | ------------------------- |
| +12.6% |  +233 | 11.0% → 12.0% | 1,851 → 2,084 | `V8.RecompileConcurrent`  |
|  +2.6% |  +142 | 33.0% → 32.8% | 5,554 → 5,696 | `V8.RecompileSynchronous` |
|  +1.6% |   +45 | 16.8% → 16.5% | 2,823 → 2,868 | `V8.OptimizeCode`         |
|  +0.7% |   +29 | 26.0% → 25.3% | 4,365 → 4,394 | `V8.CompileCode`          |

#### Improvements

Thread spans with the largest decrease in occurrences recorded. Categories account for at least 1.0% of self time on the base or the current side.

##### Compilation

| Change | Delta |           % |         Count | Span                |
| -----: | ----: | ----------: | ------------: | ------------------- |
|  -0.8% |   -12 | 9.4% → 9.1% | 1,586 → 1,574 | `V8.DeoptimizeCode` |
