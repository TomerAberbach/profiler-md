# Heap snapshot diff

Held 1.47 MiB → 1.88 MiB (+421.522 KiB, +28.1%) over 16,720 → 23,643 nodes and 45,506 → 59,611 edges, including 41.6 KiB → 40 KiB from 108 → 93 unreachable nodes.

| Category           | Change |       Delta |             % |              Size |          Nodes |
| ------------------ | -----: | ----------: | ------------: | ----------------: | -------------: |
| Code               |   0.0% |         0 B | 43.0% → 33.5% |           645 KiB |          2,779 |
| String             | +89.1% | +317.37 KiB | 23.7% → 35.0% | 356 KiB → 673 KiB | 6,254 → 10,863 |
| Object shape       |   0.0% |         0 B | 13.7% → 10.7% |           205 KiB |          1,878 |
| Object             | +76.2% | +87.746 KiB |  7.7% → 10.5% | 115 KiB → 203 KiB |  1,494 → 2,758 |
| Internal           |   0.0% |         0 B |   6.3% → 5.0% |          95.3 KiB |          1,302 |
| Function           |   0.0% |         0 B |   4.3% → 3.4% |          65.2 KiB |          1,816 |
| Array              | +91.2% | +16.406 KiB |   1.2% → 1.8% | 18 KiB → 34.4 KiB |  1,114 → 2,164 |
| Symbol             |   0.0% |         0 B |          0.1% |           1.2 KiB |             77 |
| Regular expression |   0.0% |         0 B |         <0.1% |             352 B |              4 |
| Native             |   0.0% |         0 B |         <0.1% |              59 B |              2 |

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

#### Regressions

Constructors with the largest increase in instance bytes, excluding referenced nodes. Categories account for at least 1.0% of self size on the base or the current side.

| Change |       Delta |           % |                Size |     Instances | Constructor |
| -----: | ----------: | ----------: | ------------------: | ------------: | ----------- |
| +90.5% | +87.746 KiB | 6.5% → 9.6% |    97 KiB → 185 KiB | 1,373 → 2,637 | `Object`    |
| +97.0% | +16.406 KiB | 1.1% → 1.7% | 16.9 KiB → 33.3 KiB | 1,079 → 2,129 | `Array`     |

##### Object

| Change |       Delta |           % |             Size |     Instances | Constructor |
| -----: | ----------: | ----------: | ---------------: | ------------: | ----------- |
| +90.5% | +87.746 KiB | 6.5% → 9.6% | 97 KiB → 185 KiB | 1,373 → 2,637 | `Object`    |

##### Array

| Change |       Delta |           % |                Size |     Instances | Constructor |
| -----: | ----------: | ----------: | ------------------: | ------------: | ----------- |
| +97.0% | +16.406 KiB | 1.1% → 1.7% | 16.9 KiB → 33.3 KiB | 1,079 → 2,129 | `Array`     |

#### Retainer paths

Retainer paths with the largest change in contribution to each constructor's self size.

##### `Object`

|   Change |  Delta |            % |                Size |   Nodes | Path                                                                                                                                                     |
| -------: | -----: | -----------: | ------------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +1939.3% | +543 B | <0.1% → 0.3% |        28 B → 571 B |   1 → 4 | `Object ←(several paths)– (GC root)`                                                                                                                     |
|   -18.5% | -543 B |  3.0% → 1.3% | 2.86 KiB → 2.33 KiB | 26 → 23 | `Object ←(several paths)– GlobalObject ← (GC root)`                                                                                                      |
|      new |  +98 B |  0.0% → 0.1% |          0 B → 98 B |   0 → 1 | `Object ←.user– Object ←[0]– Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                            |
|      new |  +98 B |  0.0% → 0.1% |          0 B → 98 B |   0 → 1 | `Object ←.user– Object ←[1]– Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                            |
|      new |  +98 B |  0.0% → 0.1% |          0 B → 98 B |   0 → 1 | `Object ←.user– Object ←.retweeted_status– Object ←[1]– Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |

##### `Array`

|  Change | Delta |            % |       Size | Nodes | Path                                                                                                                                                                                 |
| ------: | ----: | -----------: | ---------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| removed | -66 B |  0.4% → 0.0% | 66 B → 0 B | 1 → 0 | `Array ← GlobalObject ← (GC root)`                                                                                                                                                   |
|     new | +66 B |  0.0% → 0.2% | 0 B → 66 B | 0 → 1 | `Array ←(several paths)– (GC root)`                                                                                                                                                  |
|     new | +16 B | 0.0% → <0.1% | 0 B → 16 B | 0 → 1 | `Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                                                    |
|     new | +16 B | 0.0% → <0.1% | 0 B → 16 B | 0 → 1 | `Array ←.urls– Object ←.description– Object ←.entities– Object ←.user– Object ←[0]– Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
|     new | +16 B | 0.0% → <0.1% | 0 B → 16 B | 0 → 1 | `Array ←.hashtags– Object ←.entities– Object ←[0]– Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                  |

### Retained size

#### Regressions

Constructors with the largest increase in instance bytes, including nodes only the instances keep alive. Categories account for at least 1.0% of self size on the base or the current side.

| Change |        Delta |             % |                Size |     Instances | Constructor          |
| -----: | -----------: | ------------: | ------------------: | ------------: | -------------------- |
| +65.1% | +426.894 KiB | 43.7% → 56.3% |  656 KiB → 1.06 MiB | 1,373 → 2,637 | `Object`             |
| +93.9% | +421.522 KiB | 29.9% → 45.3% |   449 KiB → 871 KiB | 1,079 → 2,129 | `Array`              |
| +25.5% | +340.317 KiB | 88.8% → 87.1% |  1.3 MiB → 1.64 MiB |             1 | `GlobalObject`       |
| +12.2% |   +2.031 KiB |   1.1% → 1.0% | 16.7 KiB → 18.7 KiB |             2 | `WriteStream`        |
|  +0.2% |   +1.562 KiB | 44.2% → 34.6% |   663 KiB → 665 KiB |         1,737 | `Function`           |
|  +0.3% |   +1.562 KiB | 37.1% → 29.0% |   557 KiB → 558 KiB |           934 | `FunctionExecutable` |
|  +3.6% |       +768 B |   1.4% → 1.1% | 20.8 KiB → 21.5 KiB |           105 | `StructureRareData`  |
|  +0.1% |       +144 B | 16.0% → 12.5% |             240 KiB |         1,878 | `Structure`          |
|    ~0% |         +3 B |   1.3% → 1.0% |            18.9 KiB |             1 | `Process`            |

##### Code

| Change |      Delta |             % |              Size | Instances | Constructor          |
| -----: | ---------: | ------------: | ----------------: | --------: | -------------------- |
|  +0.3% | +1.562 KiB | 37.1% → 29.0% | 557 KiB → 558 KiB |       934 | `FunctionExecutable` |

##### Object shape

| Change |  Delta |             % |    Size | Instances | Constructor |
| -----: | -----: | ------------: | ------: | --------: | ----------- |
|  +0.1% | +144 B | 16.0% → 12.5% | 240 KiB |     1,878 | `Structure` |

##### Object

| Change |        Delta |             % |                Size |     Instances | Constructor    |
| -----: | -----------: | ------------: | ------------------: | ------------: | -------------- |
| +65.1% | +426.894 KiB | 43.7% → 56.3% |  656 KiB → 1.06 MiB | 1,373 → 2,637 | `Object`       |
| +25.5% | +340.317 KiB | 88.8% → 87.1% |  1.3 MiB → 1.64 MiB |             1 | `GlobalObject` |
| +12.2% |   +2.031 KiB |   1.1% → 1.0% | 16.7 KiB → 18.7 KiB |             2 | `WriteStream`  |
|    ~0% |         +3 B |   1.3% → 1.0% |            18.9 KiB |             1 | `Process`      |

##### Internal

| Change |  Delta |           % |                Size | Instances | Constructor         |
| -----: | -----: | ----------: | ------------------: | --------: | ------------------- |
|  +3.6% | +768 B | 1.4% → 1.1% | 20.8 KiB → 21.5 KiB |       105 | `StructureRareData` |

##### Function

| Change |      Delta |             % |              Size | Instances | Constructor |
| -----: | ---------: | ------------: | ----------------: | --------: | ----------- |
|  +0.2% | +1.562 KiB | 44.2% → 34.6% | 663 KiB → 665 KiB |     1,737 | `Function`  |

##### Array

| Change |        Delta |             % |              Size |     Instances | Constructor |
| -----: | -----------: | ------------: | ----------------: | ------------: | ----------- |
| +93.9% | +421.522 KiB | 29.9% → 45.3% | 449 KiB → 871 KiB | 1,079 → 2,129 | `Array`     |

#### Retainer paths

Retainer paths with the largest change in contribution to each constructor's retained size.

##### `Object`

|   Change |        Delta |             % |                Size |   Nodes | Path                                                                            |
| -------: | -----------: | ------------: | ------------------: | ------: | ------------------------------------------------------------------------------- |
|      new | +422.866 KiB |  0.0% → 39.0% |       0 B → 423 KiB |   0 → 1 | `Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
|   +92.0% | +421.519 KiB | 69.9% → 81.2% |   458 KiB → 880 KiB |       1 | `Object ←.__retained– GlobalObject ← (GC root)`                                 |
|    -4.2% |    -18.7 KiB | 67.3% → 39.0% |   442 KiB → 423 KiB |       1 | `Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
| +1024.3% |  +12.673 KiB |   0.2% → 1.3% | 1.24 KiB → 13.9 KiB |   1 → 4 | `Object ←(several paths)– (GC root)`                                            |
|   -17.1% |  -12.673 KiB |  11.3% → 5.7% | 74.3 KiB → 61.6 KiB | 26 → 23 | `Object ←(several paths)– GlobalObject ← (GC root)`                             |

##### `Array`

|  Change |        Delta |             % |              Size | Nodes | Path                                                                                              |
| ------: | -----------: | ------------: | ----------------: | ----: | ------------------------------------------------------------------------------------------------- |
|     new | +422.389 KiB |  0.0% → 48.5% |     0 B → 422 KiB | 0 → 1 | `Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
|  +95.4% | +421.369 KiB | 98.3% → 99.1% | 442 KiB → 863 KiB |     1 | `Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                |
|   -4.0% |  -17.399 KiB | 97.9% → 48.5% | 440 KiB → 422 KiB |     1 | `Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
| removed |   -5.275 KiB |   1.2% → 0.0% |    5.28 KiB → 0 B | 1 → 0 | `Array ← GlobalObject ← (GC root)`                                                                |
|     new |   +5.275 KiB |   0.0% → 0.6% |    0 B → 5.28 KiB | 0 → 1 | `Array ←(several paths)– (GC root)`                                                               |

##### `GlobalObject`

| Change |        Delta |      % |               Size | Nodes | Path                       |
| -----: | -----------: | -----: | -----------------: | ----: | -------------------------- |
| +25.5% | +340.317 KiB | 100.0% | 1.3 MiB → 1.64 MiB |     1 | `GlobalObject ← (GC root)` |

##### `Function`

|  Change |       Delta |            % |                Size |     Nodes | Path                                                                             |
| ------: | ----------: | -----------: | ------------------: | --------: | -------------------------------------------------------------------------------- |
|  -76.9% | -54.767 KiB | 10.7% → 2.5% | 71.2 KiB → 16.5 KiB |  264 → 56 | `Function ← GlobalObject ← (GC root)`                                            |
| +110.1% |  +8.166 KiB |  1.1% → 2.3% | 7.42 KiB → 15.6 KiB |   19 → 51 | `Function ←(several paths)– (GC root)`                                           |
| removed |  -4.488 KiB |  0.7% → 0.0% |      4.49 KiB → 0 B |     1 → 0 | `Function ←.requestInstantiate– ModuleLoader ← GlobalObject ← (GC root)`         |
|     new |  +4.488 KiB |  0.0% → 0.7% |      0 B → 4.49 KiB |     0 → 1 | `Function ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject ← (GC root)` |
|   -7.3% |  -4.083 KiB |  8.4% → 7.8% | 55.7 KiB → 51.6 KiB | 261 → 240 | `Function ←(several paths)– GlobalObject ← (GC root)`                            |

##### `FunctionExecutable`

|  Change |       Delta |             % |                Size |     Nodes | Path                                                                                                  |
| ------: | ----------: | ------------: | ------------------: | --------: | ----------------------------------------------------------------------------------------------------- |
|  -79.0% | -37.273 KiB |   8.5% → 1.8% | 47.2 KiB → 9.88 KiB |  204 → 31 | `FunctionExecutable ← Function ← GlobalObject ← (GC root)`                                            |
|  +57.0% | +33.587 KiB | 10.6% → 16.6% | 58.9 KiB → 92.5 KiB |  89 → 143 | `FunctionExecutable ←(several paths)– (GC root)`                                                      |
|  -11.5% | -33.587 KiB | 52.5% → 46.4% |   293 KiB → 259 KiB | 456 → 402 | `FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                       |
| removed |  -4.457 KiB |   0.8% → 0.0% |      4.46 KiB → 0 B |     1 → 0 | `FunctionExecutable ← Function ←.requestInstantiate– ModuleLoader ← GlobalObject ← (GC root)`         |
|     new |  +4.457 KiB |   0.0% → 0.8% |      0 B → 4.46 KiB |     0 → 1 | `FunctionExecutable ← Function ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject ← (GC root)` |

##### `StructureRareData`

| Change |      Delta |             % |                Size | Nodes | Path                                                                                                                                                                                                       |
| -----: | ---------: | ------------: | ------------------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| -81.8% | -1.546 KiB |   9.1% → 1.6% |    1.89 KiB → 352 B | 7 → 1 | `StructureRareData ← Structure ← Function ← GlobalObject ← (GC root)`                                                                                                                                      |
| +41.2% | +1.421 KiB | 16.6% → 22.6% | 3.45 KiB → 4.88 KiB | 4 → 3 | `StructureRareData ← Structure ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                                                                                 |
| +48.1% | +1.406 KiB | 14.1% → 20.1% | 2.92 KiB → 4.33 KiB | 1 → 2 | `StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                                                 |
| +45.0% | +1.203 KiB | 12.9% → 18.0% | 2.67 KiB → 3.88 KiB | 1 → 2 | `StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                 |
| +41.3% |     +1 KiB | 11.7% → 15.9% | 2.42 KiB → 3.42 KiB | 1 → 2 | `StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)` |

##### `Structure`

|  Change |       Delta |           % |                Size |   Nodes | Path                                                                                                                                      |
| ------: | ----------: | ----------: | ------------------: | ------: | ----------------------------------------------------------------------------------------------------------------------------------------- |
|     new | +17.203 KiB | 0.0% → 7.2% |      0 B → 17.2 KiB |  0 → 32 | `Structure ←(several paths)– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                            |
| removed | -14.296 KiB | 5.9% → 0.0% |      14.3 KiB → 0 B |  26 → 0 | `Structure ←(several paths)– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`             |
|     new | +12.578 KiB | 0.0% → 5.2% |      0 B → 12.6 KiB |  0 → 24 | `Structure ← Structure ←(several paths)– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                |
| removed | -10.609 KiB | 4.4% → 0.0% |      10.6 KiB → 0 B |  18 → 0 | `Structure ← Structure ←(several paths)– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
| +238.0% | +10.093 KiB | 1.8% → 6.0% | 4.24 KiB → 14.3 KiB | 23 → 75 | `Structure ←(several paths)– (GC root)`                                                                                                   |

##### `Process`

| Change | Delta |      % |     Size | Nodes | Path                                 |
| -----: | ----: | -----: | -------: | ----: | ------------------------------------ |
|    ~0% |  +3 B | 100.0% | 18.9 KiB |     1 | `Process ← GlobalObject ← (GC root)` |

## Largest strings

### Regressions

Strings with the largest increase in bytes. Categories account for at least 1.0% of self size on the base or the current side.

#### String

|  Change |       Delta |           % |                Size | Instances |     Paths | Example path                                                                                                                                                                                          |
| ------: | ----------: | ----------: | ------------------: | --------: | --------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +100.0% | +24.884 KiB | 1.7% → 2.6% | 24.9 KiB → 49.8 KiB | 100 → 200 | 100 → 200 | `string ←.text– Object ←[0]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                                         |
| +100.0% | +19.488 KiB | 1.3% → 2.0% |   19.5 KiB → 39 KiB |  73 → 146 |  73 → 146 | `string ←.text– Object ←.retweeted_status– Object ←[1]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                              |
| +100.0% | +16.791 KiB | 1.1% → 1.7% | 16.8 KiB → 33.6 KiB | 100 → 200 | 100 → 200 | `string ←.profile_image_url_https– Object ←.user– Object ←[0]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                       |
| +100.0% | +16.595 KiB | 1.1% → 1.7% | 16.6 KiB → 33.2 KiB | 100 → 200 | 100 → 200 | `string ←.profile_image_url– Object ←.user– Object ←[0]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                             |
| +100.0% | +15.761 KiB | 1.0% → 1.6% | 15.8 KiB → 31.5 KiB | 100 → 200 | 100 → 200 | `string ←.source– Object ←[0]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                                       |
|  +99.9% | +15.523 KiB | 1.0% → 1.6% | 15.5 KiB → 31.1 KiB |  96 → 192 |  96 → 192 | `string ←.description– Object ←.user– Object ←[0]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                   |
|  +99.9% | +12.597 KiB | 0.8% → 1.3% | 12.6 KiB → 25.2 KiB |  73 → 146 |  73 → 146 | `string ←.description– Object ←.user– Object ←.retweeted_status– Object ←[1]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                        |
| +100.0% | +12.019 KiB | 0.8% → 1.2% |     12 KiB → 24 KiB |  73 → 146 |  73 → 146 | `string ←.profile_image_url_https– Object ←.user– Object ←.retweeted_status– Object ←[1]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`            |
| +100.0% | +11.876 KiB | 0.8% → 1.2% | 11.9 KiB → 23.8 KiB |  73 → 146 |  73 → 146 | `string ←.profile_image_url– Object ←.user– Object ←.retweeted_status– Object ←[1]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                  |
| +100.0% | +11.808 KiB | 0.8% → 1.2% | 11.8 KiB → 23.6 KiB | 100 → 200 | 100 → 200 | `string ←.profile_background_image_url_https– Object ←.user– Object ←[0]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                            |
| +100.0% | +11.613 KiB | 0.8% → 1.2% | 11.6 KiB → 23.2 KiB | 100 → 200 | 100 → 200 | `string ←.profile_background_image_url– Object ←.user– Object ←[0]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                  |
| +100.0% | +11.462 KiB | 0.8% → 1.2% | 11.5 KiB → 22.9 KiB |  73 → 146 |  73 → 146 | `string ←.source– Object ←.retweeted_status– Object ←[1]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                            |
| +100.0% | +11.234 KiB | 0.7% → 1.2% | 11.2 KiB → 22.5 KiB |  86 → 172 |  86 → 172 | `string ←.profile_banner_url– Object ←.user– Object ←[0]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                            |
| +100.0% |  +9.273 KiB | 0.6% → 1.0% | 9.27 KiB → 18.5 KiB |  71 → 142 |  71 → 142 | `string ←.profile_banner_url– Object ←.user– Object ←.retweeted_status– Object ←[1]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                 |
| +100.0% |  +8.435 KiB | 0.6% → 0.9% | 8.44 KiB → 16.9 KiB |  73 → 146 |  73 → 146 | `string ←.profile_background_image_url_https– Object ←.user– Object ←.retweeted_status– Object ←[1]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
| +100.0% |  +8.292 KiB | 0.6% → 0.9% | 8.29 KiB → 16.6 KiB |  73 → 146 |  73 → 146 | `string ←.profile_background_image_url– Object ←.user– Object ←.retweeted_status– Object ←[1]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`       |
| +100.0% |  +7.421 KiB | 0.5% → 0.8% | 7.42 KiB → 14.8 KiB | 100 → 200 | 100 → 200 | `string ←.created_at– Object ←[0]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                                   |
| +100.0% |  +7.421 KiB | 0.5% → 0.8% | 7.42 KiB → 14.8 KiB | 100 → 200 | 100 → 200 | `string ←.created_at– Object ←.user– Object ←[0]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                    |
| +100.0% |  +5.417 KiB | 0.4% → 0.6% | 5.42 KiB → 10.8 KiB |  73 → 146 |  73 → 146 | `string ←.created_at– Object ←.retweeted_status– Object ←[1]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                        |
| +100.0% |  +5.417 KiB | 0.4% → 0.6% | 5.42 KiB → 10.8 KiB |  73 → 146 |  73 → 146 | `string ←.created_at– Object ←.user– Object ←.retweeted_status– Object ←[1]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                         |

### Improvements

Strings with the largest decrease in bytes. Categories account for at least 1.0% of self size on the base or the current side.

#### String

|  Change |  Delta |            % |                Size | Instances | Paths | Example path                                                                                                                                                                                                                                    |
| ------: | -----: | -----------: | ------------------: | --------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -49.3% | -499 B | 0.1% → <0.1% |     1,012 B → 513 B |   42 → 20 |     1 | `string ←.name– Function ← GlobalObject ← (GC root)`                                                                                                                                                                                            |
|   -8.2% | -458 B |  0.4% → 0.3% |    5.44 KiB → 5 KiB | 170 → 153 |     1 | `string ←(several paths)– FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                                                                                                                                        |
|  -85.4% | -315 B |        <0.1% |        369 B → 54 B |    15 → 2 |     1 | `string ← Function ← GlobalObject ← (GC root)`                                                                                                                                                                                                  |
|   -7.0% | -303 B |  0.3% → 0.2% |   4.2 KiB → 3.9 KiB | 207 → 196 |     1 | `string ←(several paths)– GlobalObject ← (GC root)`                                                                                                                                                                                             |
|  -15.8% | -285 B |         0.1% | 1.76 KiB → 1.48 KiB |   99 → 84 |     1 | `string ←.name– Function ←(several paths)– GlobalObject ← (GC root)`                                                                                                                                                                            |
|  -63.1% | -246 B |        <0.1% |       390 B → 144 B |    15 → 4 |     1 | `string ←.name– Function ← GetterSetter ← GlobalObject ← (GC root)`                                                                                                                                                                             |
| removed |  -36 B | <0.1% → 0.0% |          36 B → 0 B |     1 → 0 | 1 → 0 | `string ←.name– Function ← GetterSetter ←.Symbol.species– Function ← GlobalObject ← (GC root)`                                                                                                                                                  |
| removed |  -36 B | <0.1% → 0.0% |          36 B → 0 B |     1 → 0 | 1 → 0 | `string ←.name– Function ←.FinalizationRegistry– GlobalObject ← (GC root)`                                                                                                                                                                      |
| removed |  -35 B | <0.1% → 0.0% |          35 B → 0 B |     1 → 0 | 1 → 0 | `string ←.name– Function ←.getEventListenersForEventTarget– JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)`                                                                                                                    |
| removed |  -34 B | <0.1% → 0.0% |          34 B → 0 B |     2 → 0 | 1 → 0 | `string ←.name– Function ←.shift– Array ← GlobalObject ← (GC root)`                                                                                                                                                                             |
| removed |  -34 B | <0.1% → 0.0% |          34 B → 0 B |     2 → 0 | 1 → 0 | `string ←.name– Function ←.isView– Function ← GlobalObject ← (GC root)`                                                                                                                                                                         |
| removed |  -34 B | <0.1% → 0.0% |          34 B → 0 B |     1 → 0 | 1 → 0 | `string ←.name– Function ←.jsEventTargetGetEventListenersCount– JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)`                                                                                                                |
| removed |  -33 B | <0.1% → 0.0% |          33 B → 0 B |     1 → 0 | 1 → 0 | `string ← GeneratorFunction ←.constructor– GeneratorFunction ← GlobalObject ← (GC root)`                                                                                                                                                        |
| removed |  -33 B | <0.1% → 0.0% |          33 B → 0 B |     1 → 0 | 1 → 0 | `string ←.name– Function ←.Symbol.iterator– Object ←.prototype– Function ←.SafeIterator– JSLexicalEnvironment ← Function ←.entries– Object ←.prototype– Function ←.SafeMap– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`         |
| removed |  -33 B | <0.1% → 0.0% |          33 B → 0 B |     1 → 0 | 1 → 0 | `string ←.name– Function ←.Symbol.iterator– Object ←.prototype– Function ←.SafeIterator– JSLexicalEnvironment ← Function ←.keys– Object ←.prototype– Function ←.SafeMap– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`            |
| removed |  -33 B | <0.1% → 0.0% |          33 B → 0 B |     1 → 0 | 1 → 0 | `string ←.name– Function ←.Symbol.iterator– Object ←.prototype– Function ←.SafeIterator– JSLexicalEnvironment ← Function ←.values– Object ←.prototype– Function ←.SafeMap– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`          |
| removed |  -33 B | <0.1% → 0.0% |          33 B → 0 B |     1 → 0 | 1 → 0 | `string ←.name– Function ←.Symbol.iterator– Object ←.prototype– Function ←.SafeIterator– JSLexicalEnvironment ← Function ←.Symbol.iterator– Object ←.prototype– Function ←.SafeMap– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |
| removed |  -33 B | <0.1% → 0.0% |          33 B → 0 B |     1 → 0 | 1 → 0 | `string ←.name– Function ←.Symbol.iterator– Object ←.prototype– Function ←.SafeIterator– JSLexicalEnvironment ← Function ←.entries– Object ←.homeObject– Function ←(several paths)– GlobalObject ← (GC root)`                                   |
| removed |  -33 B | <0.1% → 0.0% |          33 B → 0 B |     1 → 0 | 1 → 0 | `string ←.name– Function ←.Symbol.iterator– Object ←.prototype– Function ←.SafeIterator– JSLexicalEnvironment ← Function ←.keys– Object ←.homeObject– Function ←(several paths)– GlobalObject ← (GC root)`                                      |
| removed |  -33 B | <0.1% → 0.0% |          33 B → 0 B |     1 → 0 | 1 → 0 | `string ←.name– Function ←.Symbol.iterator– Object ←.prototype– Function ←.SafeIterator– JSLexicalEnvironment ← Function ←.values– Object ←.homeObject– Function ←(several paths)– GlobalObject ← (GC root)`                                    |
