# Heap snapshot

Held 3.03 MiB over 67,887 nodes and 264,933 edges.

| Category            |     % |     Size |  Nodes |
| ------------------- | ----: | -------: | -----: |
| Native              | 29.2% |  907 KiB |  6,014 |
| Code                | 23.6% |  732 KiB | 17,296 |
| Internal            | 12.7% |  393 KiB | 10,803 |
| Array               | 10.5% |  325 KiB |  6,702 |
| String              |  8.0% |  247 KiB | 13,110 |
| Object shape        |  7.2% |  223 KiB |  3,780 |
| Function            |  4.6% |  143 KiB |  4,936 |
| Object              |  3.6% |  112 KiB |  2,726 |
| Number              |  0.6% | 17.5 KiB |  2,170 |
| Concatenated string |  0.2% | 5.49 KiB |    281 |
| Regular expression  | <0.1% |    588 B |     21 |
| Symbol              | <0.1% |     16 B |     17 |
| Synthetic           |  0.0% |      0 B |     31 |

Paths starting with `./` or `../` are relative to `http://127.0.0.1:52789/`.

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

Constructors with the most instance bytes, excluding referenced nodes.

|     % |     Size | Instances | Constructor                   | Location    |
| ----: | -------: | --------: | ----------------------------- | ----------- |
| 17.8% |  554 KiB |        47 | `system / ExternalStringData` | `<unknown>` |
|  3.0% | 93.8 KiB |     1,500 | `SVGAnimatedLength`           | `<unknown>` |
|  2.5% | 78.5 KiB |     1,723 | `Object`                      | `<unknown>` |
|  1.9% |   58 KiB |     3,705 | `Array`                       | `<unknown>` |
|  1.2% | 38.6 KiB |       705 | `SVGAnimatedString`           | `<unknown>` |
|  1.2% | 37.8 KiB |       605 | `SVGAnimatedTransformList`    | `<unknown>` |
|  1.1% | 32.9 KiB |       203 | `SVGCircleElement`            | `<unknown>` |
|  0.8% | 24.3 KiB |       389 | `SVGAnimatedNumber`           | `<unknown>` |
|  0.7% | 23.3 KiB |       160 | `SVGGElement`                 | `<unknown>` |
|  0.6% | 19.6 KiB |       112 | `SVGRectElement`              | `<unknown>` |
|  0.5% | 14.7 KiB |       426 | `system / Context`            | `<unknown>` |
|  0.5% | 14.5 KiB |       232 | `SVGAnimatedLengthList`       | `<unknown>` |
|  0.4% | 13.3 KiB |       103 | `SVGTitleElement`             | `<unknown>` |
|  0.3% | 10.5 KiB |        61 | `SVGTextElement`              | `<unknown>` |
|  0.3% | 9.84 KiB |       126 | `Text`                        | `<unknown>` |
|  0.3% | 7.96 KiB |        49 | `SVGLineElement`              | `<unknown>` |
|  0.2% | 5.32 KiB |        37 | `SVGPathElement`              | `<unknown>` |
|  0.2% | 5.23 KiB |       103 | `Date`                        | `<unknown>` |
|  0.1% | 3.63 KiB |        58 | `SVGAnimatedNumberList`       | `<unknown>` |
|  0.1% | 3.47 KiB |         9 | `system / JSArrayBufferData`  | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |     Size | Instances | Constructor                   | Location    |
| ----: | -------: | --------: | ----------------------------- | ----------- |
| 17.8% |  554 KiB |        47 | `system / ExternalStringData` | `<unknown>` |
|  3.0% | 93.8 KiB |     1,500 | `SVGAnimatedLength`           | `<unknown>` |
|  1.2% | 38.6 KiB |       705 | `SVGAnimatedString`           | `<unknown>` |
|  1.2% | 37.8 KiB |       605 | `SVGAnimatedTransformList`    | `<unknown>` |
|  1.1% | 32.9 KiB |       203 | `SVGCircleElement`            | `<unknown>` |
|  0.8% | 24.3 KiB |       389 | `SVGAnimatedNumber`           | `<unknown>` |
|  0.7% | 23.3 KiB |       160 | `SVGGElement`                 | `<unknown>` |
|  0.6% | 19.6 KiB |       112 | `SVGRectElement`              | `<unknown>` |
|  0.5% | 14.5 KiB |       232 | `SVGAnimatedLengthList`       | `<unknown>` |
|  0.4% | 13.3 KiB |       103 | `SVGTitleElement`             | `<unknown>` |
|  0.3% | 10.5 KiB |        61 | `SVGTextElement`              | `<unknown>` |
|  0.3% | 9.84 KiB |       126 | `Text`                        | `<unknown>` |
|  0.3% | 7.96 KiB |        49 | `SVGLineElement`              | `<unknown>` |
|  0.2% | 5.32 KiB |        37 | `SVGPathElement`              | `<unknown>` |
|  0.1% | 3.63 KiB |        58 | `SVGAnimatedNumberList`       | `<unknown>` |
|  0.1% | 3.47 KiB |         9 | `system / JSArrayBufferData`  | `<unknown>` |
|  0.1% |  3.2 KiB |         3 | `HTMLDocument`                | `<unknown>` |
|  0.1% | 3.17 KiB |        58 | `SVGAnimatedEnumeration`      | `<unknown>` |
| <0.1% | 1.02 KiB |         4 | `Performance`                 | `<unknown>` |
| <0.1% |  1,016 B |        10 | `Window`                      | `<unknown>` |

##### Object

|     % |     Size | Instances | Constructor                | Location                                    |
| ----: | -------: | --------: | -------------------------- | ------------------------------------------- |
|  2.5% | 78.5 KiB |     1,723 | `Object`                   | `<unknown>`                                 |
|  0.5% | 14.7 KiB |       426 | `system / Context`         | `<unknown>`                                 |
|  0.2% | 5.23 KiB |       103 | `Date`                     | `<unknown>`                                 |
|  0.1% | 3.34 KiB |       107 | `Qd`                       | `./node_modules/d3/dist/d3.min.js:2:140522` |
| <0.1% |  1,020 B |        37 | `Error`                    | `<unknown>`                                 |
| <0.1% |  1,008 B |        36 | `TypedArray`               | `<unknown>`                                 |
| <0.1% |    784 B |        28 | `qe`                       | `./node_modules/d3/dist/d3.min.js:2:34624`  |
| <0.1% |    656 B |        14 | `ArrayBuffer`              | `<unknown>`                                 |
| <0.1% |    260 B |         5 | `T`                        | `./node_modules/d3/dist/d3.min.js:2:3159`   |
| <0.1% |    224 B |        12 | `Map`                      | `<unknown>`                                 |
| <0.1% |    144 B |         4 | `Ar`                       | `./node_modules/d3/dist/d3.min.js:2:40001`  |
| <0.1% |    140 B |         5 | `ye`                       | `./node_modules/d3/dist/d3.min.js:2:30261`  |
| <0.1% |    128 B |         6 | `Set`                      | `<unknown>`                                 |
| <0.1% |    104 B |         4 | `Promise`                  | `<unknown>`                                 |
| <0.1% |    100 B |         4 | `WeakMap`                  | `<unknown>`                                 |
| <0.1% |    100 B |         4 | `WeakSet`                  | `<unknown>`                                 |
| <0.1% |     96 B |         4 | `Generator`                | `<unknown>`                                 |
| <0.1% |     84 B |         3 | `Async-from-Sync Iterator` | `<unknown>`                                 |
| <0.1% |     84 B |         3 | `AsyncDisposableStack`     | `<unknown>`                                 |
| <0.1% |     84 B |         3 | `AsyncGenerator`           | `<unknown>`                                 |

##### Array

|     % |   Size | Instances | Constructor      | Location    |
| ----: | -----: | --------: | ---------------- | ----------- |
|  1.9% | 58 KiB |     3,705 | `Array`          | `<unknown>` |
| <0.1% |  600 B |        10 | `Float64Array`   | `<unknown>` |
| <0.1% |   84 B |         3 | `Array Iterator` | `<unknown>` |
| <0.1% |   60 B |         1 | `Uint32Array`    | `<unknown>` |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's self size.

##### `system / ExternalStringData` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------- |
| 98.5% |  546 KiB |     1 | `system / ExternalStringData ←.2 / backing_store– // https://d3js.org v7.9.0 Copyright 2010-2023 Mi… ←(several paths)– (GC root)`   |
|  1.3% | 7.04 KiB |     1 | `system / ExternalStringData ←.2 / backing_store– globalThis.buildAndRetainDom = (\n  data,\n  passes… ←(several paths)– (GC root)` |
| <0.1% |     65 B |     1 | `system / ExternalStringData ←.1 / backing_store– http://127.0.0.1:52789/node_modules/d3/dist/d3.mi… ←(several paths)– (GC root)`   |
| <0.1% |     47 B |     1 | `system / ExternalStringData ←.1 / backing_store– http://127.0.0.1:52789/workload.mjs ←(several paths)– (GC root)`                  |
| <0.1% |     44 B |     1 | `system / ExternalStringData ←.1 / backing_store– puppeteer___ariaQuerySelectorAll ←(several paths)– (GC root)`                     |

##### `SVGAnimatedLength` (`<unknown>`)

|    % |     Size | Nodes | Path                                                                                                                                                                                |
| ---: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[5]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[6]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[7]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[8]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[9]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `Object` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                      |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------- |
| 21.3% | 16.7 KiB |   100 | `Object ←.user– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                            |
| 17.3% | 13.6 KiB |   200 | `Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                                           |
| 15.6% | 12.3 KiB |    73 | `Object ←.user– Object ←.retweeted_status– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  9.5% | 7.45 KiB |    73 | `Object ←.retweeted_status– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                |
|  3.5% | 2.76 KiB |   100 | `Object ←.entities– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                        |

##### `Array` (`<unknown>`)

|    % |     Size | Nodes | Path                                                                                                                      |
| ---: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------- |
| 2.7% | 1.56 KiB |   100 | `Array ←.hashtags– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                         |
| 2.7% | 1.56 KiB |   100 | `Array ←.hashtags– Object ←.entities– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`      |
| 2.7% | 1.56 KiB |   100 | `Array ←.symbols– Object ←.entities– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`       |
| 2.7% | 1.56 KiB |   100 | `Array ←.urls– Object ←.entities– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`          |
| 2.7% | 1.56 KiB |   100 | `Array ←.user_mentions– Object ←.entities– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `SVGAnimatedString` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                          |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14.9% | 5.74 KiB |   105 | `SVGAnimatedString ←[13]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`          |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[6]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                         |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[10]– SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`        |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[10]– SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[5]– SVGTitleElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`   |

##### `SVGAnimatedTransformList` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 17.4% | 6.56 KiB |   105 | `SVGAnimatedTransformList ←[12]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`         |
| 16.2% | 6.13 KiB |    98 | `SVGAnimatedTransformList ←[5]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                        |
| 16.2% | 6.13 KiB |    98 | `SVGAnimatedTransformList ←[9]– SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`        |
| 16.2% | 6.13 KiB |    98 | `SVGAnimatedTransformList ←[9]– SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  7.1% | 2.69 KiB |    43 | `SVGAnimatedTransformList ←[5]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |

##### `SVGCircleElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                 |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 48.9% | 16.1 KiB |    98 | `SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`        |
| 48.9% | 16.1 KiB |    98 | `SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  0.5% |    168 B |     1 | `SVGCircleElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                    |
|  0.5% |    168 B |     1 | `SVGCircleElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                    |
|  0.5% |    168 B |     1 | `SVGCircleElement ←[7]– SVGGElement ←[3]– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |

##### `SVGAnimatedNumber` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                  |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 27.0% | 6.56 KiB |   105 | `SVGAnimatedNumber ←[11]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                  |
| 25.2% | 6.13 KiB |    98 | `SVGAnimatedNumber ←[8]– SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                 |
| 25.2% | 6.13 KiB |    98 | `SVGAnimatedNumber ←[8]– SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`          |
| 11.1% | 2.69 KiB |    43 | `SVGAnimatedNumber ←[9]– SVGLineElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  5.4% | 1.31 KiB |    21 | `SVGAnimatedNumber ←[6]– SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                              |

##### `SVGGElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                     |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 62.5% | 14.5 KiB |    98 | `SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`            |
| 27.4% | 6.38 KiB |    43 | `SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  5.4% | 1.26 KiB |     9 | `SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  1.9% |    456 B |     3 | `SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  0.6% |    152 B |     1 | `SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                          |

##### `SVGRectElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                        |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 96.0% | 18.9 KiB |   105 | `SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  1.8% |    368 B |     2 | `SVGRectElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.8% |    368 B |     2 | `SVGRectElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  0.1% |     28 B |     1 | `SVGRectElement ←(several paths)– (GC root)`                                                                                                                |
|  0.1% |     16 B |     1 | `SVGRectElement ←.524– array`                                                                                                                               |

##### `system / Context` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                          |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 34.4% | 5.06 KiB |    28 | `system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                                                                                                                                          |
|  2.8% |    416 B |    12 | `system / Context ←(several paths)– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                                                                                                                             |
|  1.3% |    192 B |     1 | `system / Context ←(several paths)– Object`                                                                                                                                                                                                                                                                   |
|  1.3% |    192 B |     3 | `system / Context ←.context– l (./node_modules/d3/dist/d3.min.js:2:155023) ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`        |
|  1.1% |    172 B |     3 | `system / Context ←(several paths)– l (./node_modules/d3/dist/d3.min.js:2:155023) ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `SVGAnimatedLengthList` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                      |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[5]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[6]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[7]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[8]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  3.4% |    512 B |     8 | `SVGAnimatedLengthList ←[5]– SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |

##### `SVGTitleElement` (`<unknown>`)

|     % |   Size | Nodes | Path                                                                                                                                                                |
| ----: | -----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 97.6% | 13 KiB |    98 | `SVGTitleElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  1.0% |  136 B |     1 | `SVGTitleElement ←[8]– SVGGElement ←[3]– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.0% |  136 B |     1 | `SVGTitleElement ←[8]– SVGGElement ←[4]– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  0.2% |   28 B |     1 | `SVGTitleElement ←(several paths)– (GC root)`                                                                                                                       |
|  0.1% |   16 B |     1 | `SVGTitleElement ←.505– array`                                                                                                                                      |

##### `SVGTextElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                          |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 73.7% | 7.73 KiB |    43 | `SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 13.7% | 1.44 KiB |     8 | `SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  5.1% |    552 B |     3 | `SVGTextElement ←[8]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.7% |    184 B |     1 | `SVGTextElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  1.7% |    184 B |     1 | `SVGTextElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

##### `Text` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                      |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 77.8% | 7.66 KiB |    98 | `Text ←[6]– SVGTitleElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`            |
|  8.7% |    880 B |    11 | `Text ←[14]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  6.3% |    640 B |     8 | `Text ←[14]– SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  2.4% |    240 B |     3 | `Text ←[14]– SVGTextElement ←[8]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  0.8% |     80 B |     1 | `Text ←[14]– SVGTextElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

##### `SVGLineElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                          |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 92.8% | 7.39 KiB |    43 | `SVGLineElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  6.5% |    528 B |     3 | `SVGLineElement ←[7]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  0.3% |     28 B |     1 | `SVGLineElement ←(several paths)– (GC root)`                                                                                                                                  |
|  0.2% |     16 B |     1 | `SVGLineElement ←.509– array`                                                                                                                                                 |
|  0.2% |     16 B |     1 | `SVGLineElement ←[8]– InternalNode ←[1]– InternalNode ←[1]– InternalNode ←(several paths)– (GC root)`                                                                         |

##### `SVGPathElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                        |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 61.6% | 3.28 KiB |    21 | `SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`            |
|  8.8% |    480 B |     3 | `SVGPathElement ←[7]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  8.8% |    480 B |     3 | `SVGPathElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  7.9% |    432 B |     3 | `SVGPathElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  2.9% |    160 B |     1 | `SVGPathElement ←[5]– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                        |

##### `Date` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                          |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 97.1% | 5.08 KiB |   100 | `Date ←.created– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                                                               |
|  1.0% |     52 B |     1 | `Date ←.Gg– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                               |
|  1.0% |     52 B |     1 | `Date ←.Xg– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                               |
|  1.0% |     52 B |     1 | `Date ←.__data__– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `SVGAnimatedNumberList` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                      |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 74.1% | 2.69 KiB |    43 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 13.8% |    512 B |     8 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  5.2% |    192 B |     3 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[8]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.7% |     64 B |     1 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  1.7% |     64 B |     1 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

##### `system / JSArrayBufferData` (`<unknown>`)

|     % |  Size | Nodes | Path                                                                                                                                                                                                               |
| ----: | ----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 57.7% | 2 KiB |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Uint32Array ←.Au– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                           |
|  7.2% | 256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.Gh– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  7.2% | 256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.as– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  7.2% | 256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.ih– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  7.2% | 256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.rh– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |

##### `Qd` (`./node_modules/d3/dist/d3.min.js:2:140522`)

|     % |     Size | Nodes | Path                                                                                                                                            |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 99.2% | 3.31 KiB |   106 | `Qd ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  0.8% |     28 B |     1 | `Qd ←.prototype– Up (./node_modules/d3/dist/d3.min.js:2:147093) ←.Up– system / Context ←(several paths)– Window / http://127.0.0.1:52789`       |

##### `HTMLDocument` (`<unknown>`)

|     % |     Size | Nodes | Path                                       |
| ----: | -------: | ----: | ------------------------------------------ |
| 99.5% | 3.18 KiB |     2 | `HTMLDocument ←(several paths)– (GC root)` |
|  0.5% |     16 B |     1 | `HTMLDocument ←.155– array`                |

##### `SVGAnimatedEnumeration` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                        |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 74.1% | 2.35 KiB |    43 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 13.8% |    448 B |     8 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  5.2% |    168 B |     3 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←[8]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.7% |     56 B |     1 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  1.7% |     56 B |     1 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

##### `Performance` (`<unknown>`)

|     % |    Size | Nodes | Path                                                                                               |
| ----: | ------: | ----: | -------------------------------------------------------------------------------------------------- |
| 96.9% | 1,012 B |     2 | `Performance ←(several paths)– (GC root)`                                                          |
|  1.5% |    16 B |     1 | `Performance ←.385– array`                                                                         |
|  1.5% |    16 B |     1 | `Performance ←[2]– InternalNode ←[1]– InternalNode ←[1]– InternalNode ←(several paths)– (GC root)` |

##### `Error` (`<unknown>`)

|    % | Size | Nodes | Path                                                            |
| ---: | ---: | ----: | --------------------------------------------------------------- |
| 8.2% | 84 B |     3 | `Error ←.prototype– AggregateError ←(several paths)– (GC root)` |
| 8.2% | 84 B |     3 | `Error ←.prototype– CompileError ←(several paths)– (GC root)`   |
| 8.2% | 84 B |     3 | `Error ←.prototype– EvalError ←(several paths)– (GC root)`      |
| 8.2% | 84 B |     3 | `Error ←.prototype– LinkError ←(several paths)– (GC root)`      |
| 8.2% | 84 B |     3 | `Error ←.prototype– RangeError ←(several paths)– (GC root)`     |

##### `Window` (`<unknown>`)

|     % |  Size | Nodes | Path                                 |
| ----: | ----: | ----: | ------------------------------------ |
| 90.6% | 920 B |     4 | `Window ←(several paths)– (GC root)` |
|  3.1% |  32 B |     2 | `Window ←(several paths)– array`     |
|  1.6% |  16 B |     1 | `Window ←.204– array`                |
|  1.6% |  16 B |     1 | `Window ←.205– array`                |
|  1.6% |  16 B |     1 | `Window ←.76– array`                 |

##### `TypedArray` (`<unknown>`)

|      % |    Size | Nodes | Path                                     |
| -----: | ------: | ----: | ---------------------------------------- |
| 100.0% | 1,008 B |    36 | `TypedArray ←(several paths)– (GC root)` |

##### `qe` (`./node_modules/d3/dist/d3.min.js:2:34624`)

|    % | Size | Nodes | Path                                                                                                                                                          |
| ---: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.6% | 28 B |     1 | `qe ←.cm– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                                 |
| 3.6% | 28 B |     1 | `qe ←.r– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateBlues– Object ←.d3– Window / http://127.0.0.1:52789` |
| 3.6% | 28 B |     1 | `qe ←.r– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateBrBG– Object ←.d3– Window / http://127.0.0.1:52789`  |
| 3.6% | 28 B |     1 | `qe ←.r– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateBuGn– Object ←.d3– Window / http://127.0.0.1:52789`  |
| 3.6% | 28 B |     1 | `qe ←.r– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateBuPu– Object ←.d3– Window / http://127.0.0.1:52789`  |

##### `ArrayBuffer` (`<unknown>`)

|     % | Size | Nodes | Path                                                                                                          |
| ----: | ---: | ----: | ------------------------------------------------------------------------------------------------------------- |
| 12.8% | 84 B |     3 | `ArrayBuffer ←(several paths)– (GC root)`                                                                     |
|  7.9% | 52 B |     1 | `ArrayBuffer ←.buffer– Uint32Array ←.Au– system / Context ←(several paths)– Window / http://127.0.0.1:52789`  |
|  7.9% | 52 B |     1 | `ArrayBuffer ←.buffer– Float64Array ←._u– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  7.9% | 52 B |     1 | `ArrayBuffer ←.buffer– Float64Array ←.bu– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  7.9% | 52 B |     1 | `ArrayBuffer ←.buffer– Float64Array ←.mu– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |

##### `Float64Array` (`<unknown>`)

|     % | Size | Nodes | Path                                                                                    |
| ----: | ---: | ----: | --------------------------------------------------------------------------------------- |
| 10.0% | 60 B |     1 | `Float64Array ←._u– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| 10.0% | 60 B |     1 | `Float64Array ←.bu– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| 10.0% | 60 B |     1 | `Float64Array ←.mu– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| 10.0% | 60 B |     1 | `Float64Array ←.wu– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| 10.0% | 60 B |     1 | `Float64Array ←.xu– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |

##### `T` (`./node_modules/d3/dist/d3.min.js:2:3159`)

|     % | Size | Nodes | Path                                                                         |
| ----: | ---: | ----: | ---------------------------------------------------------------------------- |
| 20.0% | 52 B |     1 | `T ←.Gh– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| 20.0% | 52 B |     1 | `T ←.as– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| 20.0% | 52 B |     1 | `T ←.ih– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| 20.0% | 52 B |     1 | `T ←.rh– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| 20.0% | 52 B |     1 | `T ←.us– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |

##### `Map` (`<unknown>`)

|     % | Size | Nodes | Path                                                                          |
| ----: | ---: | ----: | ----------------------------------------------------------------------------- |
| 37.5% | 84 B |     3 | `Map ←(several paths)– (GC root)`                                             |
|  7.1% | 16 B |     1 | `Map ←.#e– v ←.customQuerySelectors– Object`                                  |
|  7.1% | 16 B |     1 | `Map ←.L– system / Context ←(several paths)– Object`                          |
|  7.1% | 16 B |     1 | `Map ←._– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  7.1% | 16 B |     1 | `Map ←.h– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |

##### `Ar` (`./node_modules/d3/dist/d3.min.js:2:40001`)

|     % | Size | Nodes | Path                                                                                                                                                                     |
| ----: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 41.7% | 60 B |     1 | `Ar ←.n– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:46615) ←.interpolateCubehelixDefault– Object ←.d3– Window / http://127.0.0.1:52789` |
| 19.4% | 28 B |     1 | `Ar ←.um– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                                            |
| 19.4% | 28 B |     1 | `Ar ←.n– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:46615) ←.interpolateCool– Object ←.d3– Window / http://127.0.0.1:52789`             |
| 19.4% | 28 B |     1 | `Ar ←.n– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:46615) ←.interpolateWarm– Object ←.d3– Window / http://127.0.0.1:52789`             |

##### `ye` (`./node_modules/d3/dist/d3.min.js:2:30261`)

|      % |  Size | Nodes | Path                                                   |
| -----: | ----: | ----: | ------------------------------------------------------ |
| 100.0% | 140 B |     5 | `ye ←(several paths)– Window / http://127.0.0.1:52789` |

##### `Set` (`<unknown>`)

|     % | Size | Nodes | Path                                                                                                                     |
| ----: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------ |
| 65.6% | 84 B |     3 | `Set ←(several paths)– (GC root)`                                                                                        |
| 12.5% | 16 B |     1 | `Set ←.ne– system / Context ←(several paths)– Object`                                                                    |
| 12.5% | 16 B |     1 | `Set ←.re– system / Context ←(several paths)– Object`                                                                    |
|  9.4% | 12 B |     1 | `Set ←.prototype– InternSet (./node_modules/d3/dist/d3.min.js:2:3943) ←(several paths)– Window / http://127.0.0.1:52789` |

##### `Promise` (`<unknown>`)

|     % | Size | Nodes | Path                                  |
| ----: | ---: | ----: | ------------------------------------- |
| 80.8% | 84 B |     3 | `Promise ←(several paths)– (GC root)` |
| 19.2% | 20 B |     1 | `Promise ← (GC root)`                 |

##### `WeakMap` (`<unknown>`)

|     % | Size | Nodes | Path                                                       |
| ----: | ---: | ----: | ---------------------------------------------------------- |
| 56.0% | 56 B |     2 | `WeakMap ←.prototype– WeakMap ←(several paths)– (GC root)` |
| 28.0% | 28 B |     1 | `WeakMap ←(several paths)– (GC root)`                      |
| 16.0% | 16 B |     1 | `WeakMap ←.I– system / Context ←(several paths)– Object`   |

##### `WeakSet` (`<unknown>`)

|     % | Size | Nodes | Path                                                       |
| ----: | ---: | ----: | ---------------------------------------------------------- |
| 56.0% | 56 B |     2 | `WeakSet ←.prototype– WeakSet ←(several paths)– (GC root)` |
| 28.0% | 28 B |     1 | `WeakSet ←(several paths)– (GC root)`                      |
| 16.0% | 16 B |     1 | `WeakSet ←.W– system / Context ←(several paths)– Object`   |

##### `Generator` (`<unknown>`)

|     % | Size | Nodes | Path                                                    |
| ----: | ---: | ----: | ------------------------------------------------------- |
| 58.3% | 56 B |     2 | `Generator ← (GC root)`                                 |
| 29.2% | 28 B |     1 | `Generator ←(several paths)– (GC root)`                 |
| 12.5% | 12 B |     1 | `Generator ←.__proto__– Generator (./workload.mjs:1:1)` |

##### `Async-from-Sync Iterator` (`<unknown>`)

|      % | Size | Nodes | Path                                                 |
| -----: | ---: | ----: | ---------------------------------------------------- |
| 100.0% | 84 B |     3 | `Async-from-Sync Iterator ←.prototype– system / Map` |

##### `AsyncDisposableStack` (`<unknown>`)

|      % | Size | Nodes | Path                                                                                 |
| -----: | ---: | ----: | ------------------------------------------------------------------------------------ |
| 100.0% | 84 B |     3 | `AsyncDisposableStack ←.prototype– AsyncDisposableStack ←(several paths)– (GC root)` |

##### `AsyncGenerator` (`<unknown>`)

|     % | Size | Nodes | Path                                         |
| ----: | ---: | ----: | -------------------------------------------- |
| 66.7% | 56 B |     2 | `AsyncGenerator ← (GC root)`                 |
| 33.3% | 28 B |     1 | `AsyncGenerator ←(several paths)– (GC root)` |

##### `Array Iterator` (`<unknown>`)

|      % | Size | Nodes | Path                         |
| -----: | ---: | ----: | ---------------------------- |
| 100.0% | 84 B |     3 | `Array Iterator ← (GC root)` |

##### `Uint32Array` (`<unknown>`)

|      % | Size | Nodes | Path                                                                                   |
| -----: | ---: | ----: | -------------------------------------------------------------------------------------- |
| 100.0% | 60 B |     1 | `Uint32Array ←.Au– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |

### Retained size

Constructors with the most instance bytes, including nodes only the instances keep alive.

|     % |     Size | Instances | Constructor                       | Location                                    |
| ----: | -------: | --------: | --------------------------------- | ------------------------------------------- |
| 49.7% | 1.51 MiB |     1,723 | `Object`                          | `<unknown>`                                 |
| 49.4% |  1.5 MiB |         1 | `Window / http://127.0.0.1:52789` | `<unknown>`                                 |
| 21.9% |  679 KiB |     3,705 | `Array`                           | `<unknown>`                                 |
| 17.8% |  554 KiB |        47 | `system / ExternalStringData`     | `<unknown>`                                 |
| 15.5% |  483 KiB |         4 | `SVGSVGElement`                   | `<unknown>`                                 |
| 15.5% |  481 KiB |       160 | `SVGGElement`                     | `<unknown>`                                 |
| 12.9% |  399 KiB |       426 | `system / Context`                | `<unknown>`                                 |
|  8.7% |  271 KiB |        37 | `SVGPathElement`                  | `<unknown>`                                 |
|  3.9% |  121 KiB |       203 | `SVGCircleElement`                | `<unknown>`                                 |
|  3.2% |   99 KiB |       112 | `SVGRectElement`                  | `<unknown>`                                 |
|  3.0% | 93.8 KiB |     1,500 | `SVGAnimatedLength`               | `<unknown>`                                 |
|  2.4% | 74.2 KiB |        10 | `Window`                          | `<unknown>`                                 |
|  1.5% | 47.8 KiB |         1 | `Window / ://`                    | `<unknown>`                                 |
|  1.5% | 45.8 KiB |        61 | `SVGTextElement`                  | `<unknown>`                                 |
|  1.2% | 38.6 KiB |       705 | `SVGAnimatedString`               | `<unknown>`                                 |
|  1.2% | 37.8 KiB |       605 | `SVGAnimatedTransformList`        | `<unknown>`                                 |
|  0.9% | 28.9 KiB |        49 | `SVGLineElement`                  | `<unknown>`                                 |
|  0.9% | 28.8 KiB |       103 | `SVGTitleElement`                 | `<unknown>`                                 |
|  0.8% | 24.3 KiB |       389 | `SVGAnimatedNumber`               | `<unknown>`                                 |
|  0.5% | 15.2 KiB |       107 | `Qd`                              | `./node_modules/d3/dist/d3.min.js:2:140522` |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |     Size | Instances | Constructor                   | Location    |
| ----: | -------: | --------: | ----------------------------- | ----------- |
| 17.8% |  554 KiB |        47 | `system / ExternalStringData` | `<unknown>` |
| 15.5% |  483 KiB |         4 | `SVGSVGElement`               | `<unknown>` |
| 15.5% |  481 KiB |       160 | `SVGGElement`                 | `<unknown>` |
|  8.7% |  271 KiB |        37 | `SVGPathElement`              | `<unknown>` |
|  3.9% |  121 KiB |       203 | `SVGCircleElement`            | `<unknown>` |
|  3.2% |   99 KiB |       112 | `SVGRectElement`              | `<unknown>` |
|  3.0% | 93.8 KiB |     1,500 | `SVGAnimatedLength`           | `<unknown>` |
|  2.4% | 74.2 KiB |        10 | `Window`                      | `<unknown>` |
|  1.5% | 45.8 KiB |        61 | `SVGTextElement`              | `<unknown>` |
|  1.2% | 38.6 KiB |       705 | `SVGAnimatedString`           | `<unknown>` |
|  1.2% | 37.8 KiB |       605 | `SVGAnimatedTransformList`    | `<unknown>` |
|  0.9% | 28.9 KiB |        49 | `SVGLineElement`              | `<unknown>` |
|  0.9% | 28.8 KiB |       103 | `SVGTitleElement`             | `<unknown>` |
|  0.8% | 24.3 KiB |       389 | `SVGAnimatedNumber`           | `<unknown>` |
|  0.5% | 14.5 KiB |       232 | `SVGAnimatedLengthList`       | `<unknown>` |
|  0.3% | 9.84 KiB |       126 | `Text`                        | `<unknown>` |
|  0.2% | 5.31 KiB |         3 | `HTMLDocument`                | `<unknown>` |
|  0.1% | 3.63 KiB |        58 | `SVGAnimatedNumberList`       | `<unknown>` |
|  0.1% | 3.47 KiB |         9 | `system / JSArrayBufferData`  | `<unknown>` |
|  0.1% | 3.17 KiB |        58 | `SVGAnimatedEnumeration`      | `<unknown>` |

##### Object

|     % |     Size | Instances | Constructor                       | Location                                    |
| ----: | -------: | --------: | --------------------------------- | ------------------------------------------- |
| 49.7% | 1.51 MiB |     1,723 | `Object`                          | `<unknown>`                                 |
| 49.4% |  1.5 MiB |         1 | `Window / http://127.0.0.1:52789` | `<unknown>`                                 |
| 12.9% |  399 KiB |       426 | `system / Context`                | `<unknown>`                                 |
|  1.5% | 47.8 KiB |         1 | `Window / ://`                    | `<unknown>`                                 |
|  0.5% | 15.2 KiB |       107 | `Qd`                              | `./node_modules/d3/dist/d3.min.js:2:140522` |
|  0.2% | 6.45 KiB |         1 | `Object / `                       | `<unknown>`                                 |
|  0.2% | 5.91 KiB |        37 | `Error`                           | `<unknown>`                                 |
|  0.2% | 5.64 KiB |         1 | `Document`                        | `<unknown>`                                 |
|  0.2% |  5.6 KiB |        14 | `ArrayBuffer`                     | `<unknown>`                                 |
|  0.2% | 5.23 KiB |       103 | `Date`                            | `<unknown>`                                 |
|  0.2% | 5.23 KiB |        36 | `TypedArray`                      | `<unknown>`                                 |
|  0.2% | 5.13 KiB |        12 | `Map`                             | `<unknown>`                                 |
|  0.2% | 5.09 KiB |         3 | `Math`                            | `<unknown>`                                 |
|  0.2% | 4.79 KiB |         3 | `console`                         | `<unknown>`                                 |
|  0.1% | 4.64 KiB |         1 | `HTMLElement`                     | `<unknown>`                                 |
|  0.1% | 4.48 KiB |         3 | `Intl.Locale`                     | `<unknown>`                                 |
|  0.1% | 4.34 KiB |         3 | `String`                          | `<unknown>`                                 |
|  0.1% | 4.02 KiB |         3 | `DataView`                        | `<unknown>`                                 |
|  0.1% | 3.98 KiB |         5 | `ye`                              | `./node_modules/d3/dist/d3.min.js:2:30261`  |
|  0.1% | 3.42 KiB |         1 | `Element`                         | `<unknown>`                                 |

##### Array

|     % |     Size | Instances | Constructor      | Location    |
| ----: | -------: | --------: | ---------------- | ----------- |
| 21.9% |  679 KiB |     3,705 | `Array`          | `<unknown>` |
|  0.1% | 2.71 KiB |        10 | `Float64Array`   | `<unknown>` |
|  0.1% | 2.11 KiB |         1 | `Uint32Array`    | `<unknown>` |
| <0.1% |    528 B |         3 | `Array Iterator` | `<unknown>` |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's retained size.

##### `Object` (`<unknown>`)

|     % |    Size | Nodes | Path                                                                                                                                                                |
| ----: | ------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 38.9% | 600 KiB |     1 | `Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                              |
| 18.3% | 283 KiB |    27 | `system / Context ←(several Object paths)– Window / http://127.0.0.1:52789`                                                                                         |
| 16.9% | 261 KiB |     1 | `Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                      |
|  6.7% | 103 KiB |   200 | `Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                     |
|  5.2% |  80 KiB |    21 | `Object ←.__data__– SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `Window / http://127.0.0.1:52789` (`<unknown>`)

|      % |    Size | Nodes | Path                                          |
| -----: | ------: | ----: | --------------------------------------------- |
| 100.0% | 1.5 MiB |     1 | `Window / http://127.0.0.1:52789 ← (GC root)` |

##### `Array` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                             |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 71.0% |  482 KiB |     1 | `Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                         |
| 15.2% |  103 KiB |   200 | `Object ←(several Array paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                            |
| 11.7% | 79.3 KiB |    21 | `Array ←.coordinates– Object ←.__data__– SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                         |
| 11.4% | 77.4 KiB |    21 | `Array ←[0]– Array ←.coordinates– Object ←.__data__– SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
| 11.3% | 76.8 KiB |    21 | `Array ←[0]– Array ←[0]– Array ←.coordinates– Object ←.__data__– SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `system / ExternalStringData` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------- |
| 98.5% |  546 KiB |     1 | `system / ExternalStringData ←.2 / backing_store– // https://d3js.org v7.9.0 Copyright 2010-2023 Mi… ←(several paths)– (GC root)`   |
|  1.3% | 7.04 KiB |     1 | `system / ExternalStringData ←.2 / backing_store– globalThis.buildAndRetainDom = (\n  data,\n  passes… ←(several paths)– (GC root)` |
| <0.1% |     65 B |     1 | `system / ExternalStringData ←.1 / backing_store– http://127.0.0.1:52789/node_modules/d3/dist/d3.mi… ←(several paths)– (GC root)`   |
| <0.1% |     47 B |     1 | `system / ExternalStringData ←.1 / backing_store– http://127.0.0.1:52789/workload.mjs ←(several paths)– (GC root)`                  |
| <0.1% |     44 B |     1 | `system / ExternalStringData ←.1 / backing_store– puppeteer___ariaQuerySelectorAll ←(several paths)– (GC root)`                     |

##### `SVGSVGElement` (`<unknown>`)

|     % |    Size | Nodes | Path                                                                                                 |
| ----: | ------: | ----: | ---------------------------------------------------------------------------------------------------- |
| 99.8% | 482 KiB |     1 | `SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`         |
|  0.2% |   780 B |     1 | `SVGSVGElement ←(several paths)– (GC root)`                                                          |
| <0.1% |    16 B |     1 | `SVGSVGElement ←.491– array`                                                                         |
| <0.1% |    16 B |     1 | `SVGSVGElement ←[4]– InternalNode ←[1]– InternalNode ←[1]– InternalNode ←(several paths)– (GC root)` |

##### `SVGGElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                     |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 54.5% |  262 KiB |     9 | `SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
| 23.4% |  112 KiB |     1 | `SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                          |
| 22.8% |  110 KiB |    98 | `SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`            |
| 21.0% |  101 KiB |     1 | `SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                          |
| 14.9% | 71.9 KiB |    43 | `SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `system / Context` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                     |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 71.0% |  283 KiB |    28 | `system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                                     |
|  3.5% | 13.9 KiB |    34 | `(shared function info) ←(several system / Context paths)– Window / http://127.0.0.1:52789`                                                              |
|  1.8% | 7.14 KiB |     1 | `system / Context ←(several paths)– Object`                                                                                                              |
|  1.5% | 6.05 KiB |     1 | `system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:186206) ←.interpolateInferno– Object ←.d3– Window / http://127.0.0.1:52789` |
|  1.5% | 6.05 KiB |     1 | `system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:186206) ←.interpolateMagma– Object ←.d3– Window / http://127.0.0.1:52789`   |

##### `SVGPathElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                        |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 61.1% |  166 KiB |     4 | `SVGGElement ←(several SVGPathElement paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
| 32.2% | 87.5 KiB |    21 | `SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`            |
|  4.5% | 12.2 KiB |     1 | `SVGPathElement ←[5]– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                        |
|  0.5% | 1.35 KiB |     1 | `SVGPathElement ←[6]– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                        |
|  0.5% | 1.34 KiB |     3 | `SVGPathElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `SVGCircleElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                       |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 52.3% | 63.2 KiB |    98 | `SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`              |
| 44.7% |   54 KiB |    98 | `SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`       |
|  0.7% |    920 B |     1 | `system / Map ←(several SVGCircleElement paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  0.5% |    660 B |     1 | `SVGCircleElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                          |
|  0.5% |    660 B |     1 | `SVGCircleElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                          |

##### `SVGRectElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                     |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 81.0% | 80.2 KiB |   105 | `SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`              |
| 12.5% | 12.4 KiB |   106 | `Qd ←(several SVGRectElement paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`           |
|  1.7% | 1.65 KiB |    10 | `system / Map ←(several SVGRectElement paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  1.6% | 1.62 KiB |     2 | `SVGRectElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                          |
|  1.6% | 1.62 KiB |     2 | `SVGRectElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                          |

##### `SVGAnimatedLength` (`<unknown>`)

|    % |     Size | Nodes | Path                                                                                                                                                                                |
| ---: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[5]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[6]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[7]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[8]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[9]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `Window` (`<unknown>`)

|     % |     Size | Nodes | Path                                 |
| ----: | -------: | ----: | ------------------------------------ |
| 70.2% | 52.1 KiB |     2 | `Window ←(several paths)– array`     |
| 13.2% | 9.79 KiB |     1 | `Window ←.205– array`                |
| 13.2% | 9.79 KiB |     1 | `Window ←.77– array`                 |
|  3.3% | 2.45 KiB |     4 | `Window ←(several paths)– (GC root)` |
|  0.1% |     56 B |     1 | `Window ←.204– array`                |

##### `Window / ://` (`<unknown>`)

|      % |     Size | Nodes | Path                       |
| -----: | -------: | ----: | -------------------------- |
| 100.0% | 47.8 KiB |     1 | `Window / :// ← (GC root)` |

##### `SVGTextElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                          |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 72.0% | 32.9 KiB |    43 | `SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 14.5% | 6.63 KiB |     8 | `SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  5.4% | 2.47 KiB |     3 | `SVGTextElement ←[8]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.9% |    876 B |     1 | `SVGTextElement ←[6]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  1.8% |    844 B |     1 | `SVGTextElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

##### `SVGAnimatedString` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                          |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14.9% | 5.74 KiB |   105 | `SVGAnimatedString ←[13]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`          |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[6]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                         |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[10]– SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`        |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[10]– SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[5]– SVGTitleElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`   |

##### `SVGAnimatedTransformList` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 17.4% | 6.56 KiB |   105 | `SVGAnimatedTransformList ←[12]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`         |
| 16.2% | 6.13 KiB |    98 | `SVGAnimatedTransformList ←[5]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                        |
| 16.2% | 6.13 KiB |    98 | `SVGAnimatedTransformList ←[9]– SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`        |
| 16.2% | 6.13 KiB |    98 | `SVGAnimatedTransformList ←[9]– SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  7.1% | 2.69 KiB |    43 | `SVGAnimatedTransformList ←[5]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |

##### `SVGLineElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                          |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 92.4% | 26.7 KiB |    43 | `SVGLineElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  6.4% | 1.86 KiB |     3 | `SVGLineElement ←[7]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  0.8% |    244 B |     1 | `SVGLineElement ←(several paths)– (GC root)`                                                                                                                                  |
|  0.2% |     72 B |     1 | `system / Map ←(several SVGLineElement paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                    |
|  0.1% |     16 B |     1 | `SVGLineElement ←.509– array`                                                                                                                                                 |

##### `SVGTitleElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 97.2% | 27.9 KiB |    98 | `SVGTitleElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  1.0% |    292 B |     1 | `SVGTitleElement ←[8]– SVGGElement ←[3]– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.0% |    292 B |     1 | `SVGTitleElement ←[8]– SVGGElement ←[4]– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  0.5% |    148 B |     1 | `SVGTitleElement ←(several paths)– (GC root)`                                                                                                                       |
|  0.2% |     72 B |     1 | `system / Map ←(several SVGTitleElement paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`      |

##### `SVGAnimatedNumber` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                  |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 27.0% | 6.56 KiB |   105 | `SVGAnimatedNumber ←[11]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                  |
| 25.2% | 6.13 KiB |    98 | `SVGAnimatedNumber ←[8]– SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                 |
| 25.2% | 6.13 KiB |    98 | `SVGAnimatedNumber ←[8]– SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`          |
| 11.1% | 2.69 KiB |    43 | `SVGAnimatedNumber ←[9]– SVGLineElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  5.4% | 1.31 KiB |    21 | `SVGAnimatedNumber ←[6]– SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                              |

##### `Qd` (`./node_modules/d3/dist/d3.min.js:2:140522`)

|     % |     Size | Nodes | Path                                                                                                                                                                     |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 81.2% | 12.4 KiB |   106 | `Qd ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                          |
| 10.3% | 1.57 KiB |     9 | `system / Map ←(several Qd paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  5.7% |    892 B |     5 | `Object ←(several Qd paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  1.8% |    280 B |     2 | `system / DescriptorArray ←(several Qd paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  0.9% |    148 B |     1 | `Qd ←.prototype– Up (./node_modules/d3/dist/d3.min.js:2:147093) ←.Up– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                |

##### `SVGAnimatedLengthList` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                      |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[5]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[6]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[7]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[8]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  3.4% |    512 B |     8 | `SVGAnimatedLengthList ←[5]– SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |

##### `Text` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                      |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 77.8% | 7.66 KiB |    98 | `Text ←[6]– SVGTitleElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`            |
|  8.7% |    880 B |    11 | `Text ←[14]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  6.3% |    640 B |     8 | `Text ←[14]– SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  2.4% |    240 B |     3 | `Text ←[14]– SVGTextElement ←[8]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  0.8% |     80 B |     1 | `Text ←[14]– SVGTextElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

##### `Object / ` (`<unknown>`)

|      % |     Size | Nodes | Path                    |
| -----: | -------: | ----: | ----------------------- |
| 100.0% | 6.45 KiB |     1 | `Object /  ← (GC root)` |

##### `Error` (`<unknown>`)

|    % |  Size | Nodes | Path                                                            |
| ---: | ----: | ----: | --------------------------------------------------------------- |
| 7.9% | 480 B |     3 | `Error ←.prototype– AggregateError ←(several paths)– (GC root)` |
| 7.9% | 480 B |     3 | `Error ←.prototype– CompileError ←(several paths)– (GC root)`   |
| 7.9% | 480 B |     3 | `Error ←.prototype– EvalError ←(several paths)– (GC root)`      |
| 7.9% | 480 B |     3 | `Error ←.prototype– LinkError ←(several paths)– (GC root)`      |
| 7.9% | 480 B |     3 | `Error ←.prototype– RangeError ←(several paths)– (GC root)`     |

##### `Document` (`<unknown>`)

|      % |     Size | Nodes | Path                                   |
| -----: | -------: | ----: | -------------------------------------- |
| 100.0% | 5.64 KiB |     1 | `Document ←(several paths)– (GC root)` |

##### `ArrayBuffer` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                   |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 36.6% | 2.05 KiB |     1 | `ArrayBuffer ←.buffer– Uint32Array ←.Au– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                           |
| 28.1% | 1.57 KiB |     3 | `ArrayBuffer ←(several paths)– (GC root)`                                                                                                                              |
|  5.4% |    308 B |     1 | `ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.Gh– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  5.4% |    308 B |     1 | `ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.as– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  5.4% |    308 B |     1 | `ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.ih– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |

##### `HTMLDocument` (`<unknown>`)

|     % |     Size | Nodes | Path                                                    |
| ----: | -------: | ----: | ------------------------------------------------------- |
| 98.2% | 5.21 KiB |     2 | `HTMLDocument ←(several paths)– (GC root)`              |
|  1.3% |     72 B |     1 | `system / Map ←(several HTMLDocument paths)– (GC root)` |
|  0.3% |     16 B |     1 | `HTMLDocument ←.155– array`                             |

##### `Date` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                          |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 97.1% | 5.08 KiB |   100 | `Date ←.created– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                                                               |
|  1.0% |     52 B |     1 | `Date ←.Gg– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                               |
|  1.0% |     52 B |     1 | `Date ←.Xg– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                               |
|  1.0% |     52 B |     1 | `Date ←.__data__– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `TypedArray` (`<unknown>`)

|      % |     Size | Nodes | Path                                     |
| -----: | -------: | ----: | ---------------------------------------- |
| 100.0% | 5.23 KiB |    36 | `TypedArray ←(several paths)– (GC root)` |

##### `Map` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                          |
| ----: | -------: | ----: | ----------------------------------------------------------------------------- |
| 42.7% | 2.19 KiB |     1 | `Map ←(several paths)– Window / http://127.0.0.1:52789`                       |
| 12.1% |    636 B |     3 | `Map ←(several paths)– (GC root)`                                             |
|  9.8% |    512 B |     1 | `Map ←.L– system / Context ←(several paths)– Object`                          |
|  9.4% |    492 B |     1 | `Map ←.y– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  8.6% |    452 B |     1 | `Map ←._– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |

##### `Math` (`<unknown>`)

|     % |     Size | Nodes | Path                                           |
| ----: | -------: | ----: | ---------------------------------------------- |
| 35.7% | 1.82 KiB |     1 | `Math ←.Math– Object / `                       |
| 35.7% | 1.82 KiB |     1 | `Math ←.Math– Window / ://`                    |
| 28.6% | 1.46 KiB |     1 | `Math ←.Math– Window / http://127.0.0.1:52789` |
|  0.0% |      0 B |     1 | `acos ←(several Math paths)– (GC root)`        |
|  0.0% |      0 B |     1 | `acosh ←(several Math paths)– (GC root)`       |

##### `console` (`<unknown>`)

|      % |     Size | Nodes | Path                                          |
| -----: | -------: | ----: | --------------------------------------------- |
| 100.0% | 4.79 KiB |     3 | `console ←(several paths)– (GC root)`         |
|   0.0% |      0 B |     1 | `assert ←(several console paths)– (GC root)`  |
|   0.0% |      0 B |     1 | `clear ←(several console paths)– (GC root)`   |
|   0.0% |      0 B |     1 | `context ←(several console paths)– (GC root)` |
|   0.0% |      0 B |     1 | `count ←(several console paths)– (GC root)`   |

##### `HTMLElement` (`<unknown>`)

|      % |     Size | Nodes | Path                                      |
| -----: | -------: | ----: | ----------------------------------------- |
| 100.0% | 4.64 KiB |     1 | `HTMLElement ←(several paths)– (GC root)` |

##### `Intl.Locale` (`<unknown>`)

|      % |     Size | Nodes | Path                                                          |
| -----: | -------: | ----: | ------------------------------------------------------------- |
| 100.0% | 4.48 KiB |     3 | `Intl.Locale ←.prototype– Locale ←(several paths)– (GC root)` |
|   0.0% |      0 B |     1 | `get baseName ←(several Intl.Locale paths)– (GC root)`        |
|   0.0% |      0 B |     1 | `get calendar ←(several Intl.Locale paths)– (GC root)`        |
|   0.0% |      0 B |     1 | `get calendars ←(several Intl.Locale paths)– (GC root)`       |
|   0.0% |      0 B |     1 | `get caseFirst ←(several Intl.Locale paths)– (GC root)`       |

##### `String` (`<unknown>`)

|      % |     Size | Nodes | Path                                                   |
| -----: | -------: | ----: | ------------------------------------------------------ |
| 100.0% | 4.34 KiB |     3 | `String ←(several paths)– (GC root)`                   |
|   0.0% |      0 B |     1 | `[Symbol.iterator] ←(several String paths)– (GC root)` |
|   0.0% |      0 B |     1 | `anchor ←(several String paths)– (GC root)`            |
|   0.0% |      0 B |     1 | `at ←(several String paths)– (GC root)`                |
|   0.0% |      0 B |     1 | `big ←(several String paths)– (GC root)`               |

##### `DataView` (`<unknown>`)

|      % |     Size | Nodes | Path                                                  |
| -----: | -------: | ----: | ----------------------------------------------------- |
| 100.0% | 4.02 KiB |     3 | `DataView ←(several paths)– (GC root)`                |
|   0.0% |      0 B |     1 | `get buffer ←(several DataView paths)– (GC root)`     |
|   0.0% |      0 B |     1 | `get byteLength ←(several DataView paths)– (GC root)` |
|   0.0% |      0 B |     1 | `get byteOffset ←(several DataView paths)– (GC root)` |
|   0.0% |      0 B |     1 | `getBigInt64 ←(several DataView paths)– (GC root)`    |

##### `ye` (`./node_modules/d3/dist/d3.min.js:2:30261`)

|      % |     Size | Nodes | Path                                                   |
| -----: | -------: | ----: | ------------------------------------------------------ |
| 100.0% | 3.98 KiB |     5 | `ye ←(several paths)– Window / http://127.0.0.1:52789` |

##### `SVGAnimatedNumberList` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                      |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 74.1% | 2.69 KiB |    43 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 13.8% |    512 B |     8 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  5.2% |    192 B |     3 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[8]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.7% |     64 B |     1 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  1.7% |     64 B |     1 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

##### `system / JSArrayBufferData` (`<unknown>`)

|     % |  Size | Nodes | Path                                                                                                                                                                                                               |
| ----: | ----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 57.7% | 2 KiB |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Uint32Array ←.Au– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                           |
|  7.2% | 256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.Gh– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  7.2% | 256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.as– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  7.2% | 256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.ih– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  7.2% | 256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.rh– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |

##### `Element` (`<unknown>`)

|      % |     Size | Nodes | Path                                  |
| -----: | -------: | ----: | ------------------------------------- |
| 100.0% | 3.42 KiB |     1 | `Element ←(several paths)– (GC root)` |

##### `SVGAnimatedEnumeration` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                        |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 74.1% | 2.35 KiB |    43 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 13.8% |    448 B |     8 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  5.2% |    168 B |     3 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←[8]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.7% |     56 B |     1 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  1.7% |     56 B |     1 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

##### `Float64Array` (`<unknown>`)

|     % |  Size | Nodes | Path                                                                                                                                             |
| ----: | ----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 13.3% | 368 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.Gh– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| 13.3% | 368 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.as– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| 13.3% | 368 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.ih– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| 13.3% | 368 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.rh– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| 13.3% | 368 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.us– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |

##### `Uint32Array` (`<unknown>`)

|      % |     Size | Nodes | Path                                                                                   |
| -----: | -------: | ----: | -------------------------------------------------------------------------------------- |
| 100.0% | 2.11 KiB |     1 | `Uint32Array ←.Au– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |

##### `Array Iterator` (`<unknown>`)

|      % |  Size | Nodes | Path                                              |
| -----: | ----: | ----: | ------------------------------------------------- |
| 100.0% | 528 B |     3 | `Array Iterator ← (GC root)`                      |
|   0.0% |   0 B |     1 | `next ←(several Array Iterator paths)– (GC root)` |

## Largest functions

Functions with the most instance bytes, including nodes only the instances keep alive.

|    % | Retained |     Self | Instances | Paths | Name          | Location                                    | Example path                                                                                                                                                                                                                   |
| ---: | -------: | -------: | --------: | ----: | ------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1.0% | 30.9 KiB |     32 B |         1 |     1 | `Su`          | `./node_modules/d3/dist/d3.min.js:2:82034`  | `Su ←.Su– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                                                  |
| 0.8% | 24.4 KiB |    128 B |         4 |     4 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:186206` | `(anonymous) ←.interpolateInferno– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                                               |
| 0.8% |   24 KiB |     32 B |         1 |     1 | `iu`          | `./node_modules/d3/dist/d3.min.js:2:76774`  | `iu ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                                                                         |
| 0.7% |   23 KiB |     32 B |         1 |     1 | `qu`          | `./node_modules/d3/dist/d3.min.js:2:87884`  | `qu ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                                                                         |
| 0.7% | 21.6 KiB |     28 B |         1 |     1 | `update`      | `./node_modules/d3/dist/d3.min.js:2:82523`  | `update ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82034) ←.Su– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                  |
| 0.4% | 12.9 KiB |     32 B |         1 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:232033` | `(anonymous) ←.forceLink– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                                                        |
| 0.4% | 12.7 KiB |     32 B |         1 |     1 | `Lu`          | `./node_modules/d3/dist/d3.min.js:2:94618`  | `Lu ←.Delaunay– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                                                                  |
| 0.4% |   12 KiB |    864 B |        27 |    27 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:41766`  | `(anonymous) ←.interpolateBrBG– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                                                  |
| 0.4% | 11.4 KiB |     32 B |         1 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:223109` | `(anonymous) ←.contourDensity– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                                                   |
| 0.4% |   11 KiB |     32 B |         1 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:233448` | `(anonymous) ←.forceManyBody– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                                                    |
| 0.4% |   11 KiB |     32 B |         1 |     1 | `Q`           | `./node_modules/d3/dist/d3.min.js:2:6993`   | `Q ←.bin– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                                                                        |
| 0.3% | 9.69 KiB |     32 B |         1 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:231022` | `(anonymous) ←.forceCollide– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                                                     |
| 0.3% | 9.39 KiB | 2.53 KiB |        81 |    81 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:40205`  | `(anonymous) ←.a– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateBrBG– Object ←.d3– Window / http://127.0.0.1:52789`                                                          |
| 0.3% | 9.22 KiB | 1.27 KiB |        44 |    21 | `(anonymous)` | `<unknown>`                                 | `(anonymous) ←(several paths)– (GC root)`                                                                                                                                                                                      |
| 0.3% | 8.99 KiB |     32 B |         1 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:235437` | `(anonymous) ←.forceSimulation– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                                                  |
| 0.3% | 8.83 KiB |     84 B |         3 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:11875`  | `(anonymous) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                               |
| 0.3% | 8.69 KiB |     96 B |         3 |     1 | `l`           | `./node_modules/d3/dist/d3.min.js:2:155023` | `l ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 0.3% |  8.4 KiB |     28 B |         1 |     1 | `_init`       | `./node_modules/d3/dist/d3.min.js:2:94846`  | `_init ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94618) ←.Delaunay– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                    |
| 0.3% | 7.95 KiB |    864 B |        27 |     9 | `i`           | `./node_modules/d3/dist/d3.min.js:2:159016` | `i ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                                                                          |
| 0.3% | 7.89 KiB |    448 B |        14 |    14 | `safe`        | `extensions::SafeBuiltins:26:22`            | `safe ←.<symbol extensions::SafeBuiltins::Array>– Window / ://`                                                                                                                                                                |

### Retained nodes

Retained nodes with the largest contribution to each function's retained size.

#### `Su` (`./node_modules/d3/dist/d3.min.js:2:82034`)

|     % |     Self | Retained | Nodes | Name                                 | Location    | Path                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | -------: | -------: | ----: | ------------------------------------ | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 44.8% | 13.8 KiB | 14.7 KiB |     1 | `(instruction stream for update)`    | `<unknown>` | `(instruction stream for update) ←.instruction_stream– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82523) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82034) ←.Su– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                              |
|  8.9% | 2.74 KiB |  2.9 KiB |     1 | `system / BytecodeArray`             | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82523) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82034) ←.Su– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                         |
|  8.1% |  2.5 KiB | 2.71 KiB |     1 | `(instruction stream for _legalize)` | `<unknown>` | `(instruction stream for _legalize) ←.instruction_stream– (code for _legalize) ←.trusted_function_data– _legalize ←.shared– _legalize (./node_modules/d3/dist/d3.min.js:2:85279) ←._legalize– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82034) ←.Su– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                               |
|  6.2% | 1.91 KiB |  2.2 KiB |     1 | `system / FeedbackVector`            | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ←.feedback_cell– update (./node_modules/d3/dist/d3.min.js:2:82523) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82034) ←.Su– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                                        |
|  2.8% |    892 B |    892 B |     1 | `system / TrustedByteArray`          | `<unknown>` | `system / TrustedByteArray ←.relocation_info– (instruction stream for update) ←.instruction_stream– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82523) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82034) ←.Su– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:186206`)

|    % |     Self | Retained | Nodes | Name                 | Location    | Path                                                                                                                                                                                              |
| ---: | -------: | -------: | ----: | -------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.1% | 1.01 KiB | 1.01 KiB |     1 | `(object elements)`  | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:186206) ←.interpolateInferno– Object ←.d3– Window / http://127.0.0.1:52789` |
| 4.1% | 1.01 KiB | 1.01 KiB |     1 | `(object elements)`  | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:186206) ←.interpolateMagma– Object ←.d3– Window / http://127.0.0.1:52789`   |
| 4.1% | 1.01 KiB | 1.01 KiB |     1 | `(object elements)`  | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:186206) ←.interpolatePlasma– Object ←.d3– Window / http://127.0.0.1:52789`  |
| 4.1% | 1.01 KiB | 1.01 KiB |     1 | `(object elements)`  | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:186206) ←.interpolateViridis– Object ←.d3– Window / http://127.0.0.1:52789` |
| 0.2% |     56 B |     56 B |     1 | `system / ScopeInfo` | `<unknown>` | `system / ScopeInfo ←(several (anonymous) paths)– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                   |

#### `iu` (`./node_modules/d3/dist/d3.min.js:2:76774`)

|     % |     Self | Retained | Nodes | Name                            | Location    | Path                                                                                                                                                                                                                                                                                                                                      |
| ----: | -------: | -------: | ----: | ------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 31.2% |  7.5 KiB | 8.07 KiB |     5 | `(BASELINE instruction stream)` | `<unknown>` | `(BASELINE instruction stream) ←.instruction_stream– (BASELINE code) ←.trusted_function_data– (shared function info) ←(several paths)– iu (./node_modules/d3/dist/d3.min.js:2:76774) ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                   |
| 12.2% | 2.94 KiB |  3.2 KiB |     1 | `(instruction stream for p)`    | `<unknown>` | `(instruction stream for p) ←.instruction_stream– (code for p) ←.trusted_function_data– p ←(several paths)– iu (./node_modules/d3/dist/d3.min.js:2:76774) ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                              |
|  5.7% | 1.38 KiB | 1.48 KiB |     5 | `system / BytecodeArray`        | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (BASELINE code) ←.trusted_function_data– (shared function info) ←(several paths)– iu (./node_modules/d3/dist/d3.min.js:2:76774) ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                            |
|  4.7% | 1.13 KiB | 1.21 KiB |     1 | `(instruction stream for o)`    | `<unknown>` | `(instruction stream for o) ←.instruction_stream– (code for o) ←.trusted_function_data– o ←(several paths)– iu (./node_modules/d3/dist/d3.min.js:2:76774) ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                              |
|  3.6% |    876 B | 2.81 KiB |     3 | `system / FeedbackVector`       | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ← system / ClosureFeedbackCellArray ← system / FeedbackVector ←.value– system / FeedbackCell ← system / ClosureFeedbackCellArray ←.value– system / FeedbackCell ←.feedback_cell– iu (./node_modules/d3/dist/d3.min.js:2:76774) ←(several paths)– Window / http://127.0.0.1:52789` |

#### `qu` (`./node_modules/d3/dist/d3.min.js:2:87884`)

|     % |     Self | Retained | Nodes | Name                                      | Location    | Path                                                                                                                                                                                                                                                                                                                              |
| ----: | -------: | -------: | ----: | ----------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 19.8% | 4.56 KiB | 4.91 KiB |     1 | `(instruction stream for _init)`          | `<unknown>` | `(instruction stream for _init) ←.instruction_stream– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:88227) ←._init– Object ←.prototype– qu (./node_modules/d3/dist/d3.min.js:2:87884) ←(several paths)– Window / http://127.0.0.1:52789`                                    |
| 15.1% | 3.47 KiB | 3.75 KiB |     1 | `(instruction stream for _clipSegment)`   | `<unknown>` | `(instruction stream for _clipSegment) ←.instruction_stream– (code for _clipSegment) ←.trusted_function_data– _clipSegment ←.shared– _clipSegment (./node_modules/d3/dist/d3.min.js:2:92045) ←._clipSegment– Object ←.prototype– qu (./node_modules/d3/dist/d3.min.js:2:87884) ←(several paths)– Window / http://127.0.0.1:52789` |
| 10.3% | 2.38 KiB | 2.57 KiB |     1 | `(instruction stream for render)`         | `<unknown>` | `(instruction stream for render) ←.instruction_stream– (code for render) ←.trusted_function_data– render ←.shared– render (./node_modules/d3/dist/d3.min.js:2:88971) ←.render– Object ←.prototype– qu (./node_modules/d3/dist/d3.min.js:2:87884) ←(several paths)– Window / http://127.0.0.1:52789`                               |
|  3.9% |    908 B | 1.02 KiB |     1 | `system / BytecodeArray`                  | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:88227) ←._init– Object ←.prototype– qu (./node_modules/d3/dist/d3.min.js:2:87884) ←(several paths)– Window / http://127.0.0.1:52789`                                              |
|  3.4% |    800 B |    872 B |     1 | `(instruction stream for _renderSegment)` | `<unknown>` | `(instruction stream for _renderSegment) ←.instruction_stream– (code for _renderSegment) ←.code– _renderSegment (./node_modules/d3/dist/d3.min.js:2:90119) ←._renderSegment– Object ←.prototype– qu (./node_modules/d3/dist/d3.min.js:2:87884) ←(several paths)– Window / http://127.0.0.1:52789`                                 |

#### `update` (`./node_modules/d3/dist/d3.min.js:2:82523`)

|     % |     Self | Retained | Nodes | Name                              | Location    | Path                                                                                                                                                                                                                                                                                                                                                                    |
| ----: | -------: | -------: | ----: | --------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 64.1% | 13.8 KiB | 14.7 KiB |     1 | `(instruction stream for update)` | `<unknown>` | `(instruction stream for update) ←.instruction_stream– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82523) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82034) ←.Su– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                              |
| 12.7% | 2.74 KiB |  2.9 KiB |     1 | `system / BytecodeArray`          | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82523) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82034) ←.Su– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                         |
|  8.8% | 1.91 KiB |  2.2 KiB |     1 | `system / FeedbackVector`         | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ←.feedback_cell– update (./node_modules/d3/dist/d3.min.js:2:82523) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82034) ←.Su– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                                        |
|  4.0% |    892 B |    892 B |     1 | `system / TrustedByteArray`       | `<unknown>` | `system / TrustedByteArray ←.relocation_info– (instruction stream for update) ←.instruction_stream– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82523) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82034) ←.Su– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
|  3.9% |    868 B |    868 B |     1 | `system / TrustedByteArray`       | `<unknown>` | `system / TrustedByteArray ←.bytecode_offset_table– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82523) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82034) ←.Su– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                 |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:232033`)

|     % |     Self | Retained | Nodes | Name                         | Location    | Path                                                                                                                                                                                                                                                           |
| ----: | -------: | -------: | ----: | ---------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 21.4% | 2.75 KiB | 2.95 KiB |     1 | `(instruction stream for h)` | `<unknown>` | `(instruction stream for h) ←.instruction_stream– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:232033) ←.forceLink– Object ←.d3– Window / http://127.0.0.1:52789`                                 |
| 15.3% | 1.97 KiB | 2.14 KiB |     1 | `(instruction stream for l)` | `<unknown>` | `(instruction stream for l) ←.instruction_stream– (code for l) ←.trusted_function_data– l ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:232033) ←.forceLink– Object ←.d3– Window / http://127.0.0.1:52789`                                 |
|  7.3% |    960 B | 1.21 KiB |     5 | `system / FeedbackVector`    | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ← system / ClosureFeedbackCellArray ←.value– system / FeedbackCell ←.feedback_cell– (anonymous) (./node_modules/d3/dist/d3.min.js:2:232033) ←.forceLink– Object ←.d3– Window / http://127.0.0.1:52789` |
|  4.6% |    608 B |    660 B |     1 | `(instruction stream for d)` | `<unknown>` | `(instruction stream for d) ←.instruction_stream– (code for d) ←.trusted_function_data– d ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:232033) ←.forceLink– Object ←.d3– Window / http://127.0.0.1:52789`                                 |
|  4.6% |    608 B |    660 B |     1 | `(instruction stream for p)` | `<unknown>` | `(instruction stream for p) ←.instruction_stream– (code for p) ←.trusted_function_data– p ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:232033) ←.forceLink– Object ←.d3– Window / http://127.0.0.1:52789`                                 |

#### `Lu` (`./node_modules/d3/dist/d3.min.js:2:94618`)

|     % |     Self | Retained | Nodes | Name                             | Location    | Path                                                                                                                                                                                                                                                                                                                                               |
| ----: | -------: | -------: | ----: | -------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 35.9% | 4.56 KiB | 4.95 KiB |     1 | `(instruction stream for _init)` | `<unknown>` | `(instruction stream for _init) ←.instruction_stream– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94846) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94618) ←.Delaunay– Object ←.d3– Window / http://127.0.0.1:52789`                                              |
|  7.2% |    936 B | 1.03 KiB |     1 | `system / BytecodeArray`         | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94846) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94618) ←.Delaunay– Object ←.d3– Window / http://127.0.0.1:52789`                                                        |
|  6.5% |    848 B |    932 B |     1 | `system / FeedbackVector`        | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ←.feedback_cell– _init (./node_modules/d3/dist/d3.min.js:2:94846) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94618) ←.Delaunay– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                     |
|  6.4% |    832 B |    904 B |     1 | `(BASELINE instruction stream)`  | `<unknown>` | `(BASELINE instruction stream) ←.instruction_stream– (BASELINE code) ←.trusted_function_data– (shared function info) ←(several paths)– from (./node_modules/d3/dist/d3.min.js:2:94282) ←.from– Lu (./node_modules/d3/dist/d3.min.js:2:94618) ←.Delaunay– Object ←.d3– Window / http://127.0.0.1:52789`                                             |
|  3.0% |    392 B |    392 B |     1 | `system / TrustedByteArray`      | `<unknown>` | `system / TrustedByteArray ←.relocation_info– (instruction stream for _init) ←.instruction_stream– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94846) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94618) ←.Delaunay– Object ←.d3– Window / http://127.0.0.1:52789` |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:41766`)

|    % | Self | Retained | Nodes | Name                       | Location    | Path                                                                                                                                                                                                                                                                                  |
| ---: | ---: | -------: | ----: | -------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.6% | 68 B |     68 B |     1 | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←(several (anonymous) paths)– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                                                     |
| 0.4% | 52 B |     52 B |     1 | `(object elements)`        | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.a– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateBrBG– Object ←.d3– Window / http://127.0.0.1:52789` |
| 0.4% | 52 B |     52 B |     1 | `(object elements)`        | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.o– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateBrBG– Object ←.d3– Window / http://127.0.0.1:52789` |
| 0.4% | 52 B |     52 B |     1 | `(object elements)`        | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.u– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateBrBG– Object ←.d3– Window / http://127.0.0.1:52789` |
| 0.4% | 52 B |     52 B |     1 | `(object elements)`        | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.a– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolatePRGn– Object ←.d3– Window / http://127.0.0.1:52789` |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:223109`)

|     % |     Self | Retained | Nodes | Name                         | Location    | Path                                                                                                                                                                                                                                                                |
| ----: | -------: | -------: | ----: | ---------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 25.2% | 2.88 KiB | 3.11 KiB |     1 | `(instruction stream for h)` | `<unknown>` | `(instruction stream for h) ←.instruction_stream– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:223109) ←.contourDensity– Object ←.d3– Window / http://127.0.0.1:52789`                                 |
|  6.1% |    712 B |    784 B |     5 | `system / FeedbackVector`    | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ← system / ClosureFeedbackCellArray ←.value– system / FeedbackCell ←.feedback_cell– (anonymous) (./node_modules/d3/dist/d3.min.js:2:223109) ←.contourDensity– Object ←.d3– Window / http://127.0.0.1:52789` |
|  5.5% |    648 B |    784 B |     1 | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:223109) ←.contourDensity– Object ←.d3– Window / http://127.0.0.1:52789`                                       |
|  4.1% |    480 B |    532 B |     1 | `(instruction stream for v)` | `<unknown>` | `(instruction stream for v) ←.instruction_stream– (code for v) ←.trusted_function_data– v ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:223109) ←.contourDensity– Object ←.d3– Window / http://127.0.0.1:52789`                                 |
|  3.3% |    384 B | 1.16 KiB |     8 | `(shared function info)`     | `<unknown>` | `(shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:223109) ←.contourDensity– Object ←.d3– Window / http://127.0.0.1:52789`                |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:233448`)

|     % |     Self | Retained | Nodes | Name                         | Location    | Path                                                                                                                                                                                                                                                               |
| ----: | -------: | -------: | ----: | ---------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 23.2% | 2.56 KiB | 2.79 KiB |     1 | `(instruction stream for h)` | `<unknown>` | `(instruction stream for h) ←.instruction_stream– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:233448) ←.forceManyBody– Object ←.d3– Window / http://127.0.0.1:52789`                                 |
| 13.0% | 1.44 KiB | 1.57 KiB |     1 | `(instruction stream for l)` | `<unknown>` | `(instruction stream for l) ←.instruction_stream– (code for l) ←.trusted_function_data– l ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:233448) ←.forceManyBody– Object ←.d3– Window / http://127.0.0.1:52789`                                 |
|  7.6% |    864 B |    924 B |     1 | `(instruction stream for f)` | `<unknown>` | `(instruction stream for f) ←.instruction_stream– (code for f) ←.trusted_function_data– f ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:233448) ←.forceManyBody– Object ←.d3– Window / http://127.0.0.1:52789`                                 |
|  7.1% |    800 B | 1.09 KiB |     4 | `system / FeedbackVector`    | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ← system / ClosureFeedbackCellArray ←.value– system / FeedbackCell ←.feedback_cell– (anonymous) (./node_modules/d3/dist/d3.min.js:2:233448) ←.forceManyBody– Object ←.d3– Window / http://127.0.0.1:52789` |
|  6.8% |    768 B |    828 B |     1 | `(instruction stream for s)` | `<unknown>` | `(instruction stream for s) ←.instruction_stream– (code for s) ←.trusted_function_data– s ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:233448) ←.forceManyBody– Object ←.d3– Window / http://127.0.0.1:52789`                                 |

#### `Q` (`./node_modules/d3/dist/d3.min.js:2:6993`)

|     % |     Self | Retained | Nodes | Name                         | Location    | Path                                                                                                                                                                                                                                                      |
| ----: | -------: | -------: | ----: | ---------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 59.5% | 6.56 KiB | 7.03 KiB |     1 | `(instruction stream for r)` | `<unknown>` | `(instruction stream for r) ←.instruction_stream– (code for r) ←.trusted_function_data– r ←(several paths)– Q (./node_modules/d3/dist/d3.min.js:2:6993) ←.bin– Object ←.d3– Window / http://127.0.0.1:52789`                                              |
| 10.5% | 1.16 KiB | 1.29 KiB |     1 | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for r) ←.trusted_function_data– r ←(several paths)– Q (./node_modules/d3/dist/d3.min.js:2:6993) ←.bin– Object ←.d3– Window / http://127.0.0.1:52789`                                                    |
|  7.5% |    852 B |    908 B |     1 | `system / FeedbackVector`    | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ← system / ClosureFeedbackCellArray ←.value– system / FeedbackCell ←.feedback_cell– Q (./node_modules/d3/dist/d3.min.js:2:6993) ←.bin– Object ←.d3– Window / http://127.0.0.1:52789`              |
|  4.3% |    488 B |    488 B |     1 | `system / TrustedByteArray`  | `<unknown>` | `system / TrustedByteArray ←.bytecode_offset_table– (code for r) ←.trusted_function_data– r ←(several paths)– Q (./node_modules/d3/dist/d3.min.js:2:6993) ←.bin– Object ←.d3– Window / http://127.0.0.1:52789`                                            |
|  4.2% |    476 B |    476 B |     1 | `system / TrustedByteArray`  | `<unknown>` | `system / TrustedByteArray ←.relocation_info– (instruction stream for r) ←.instruction_stream– (code for r) ←.trusted_function_data– r ←(several paths)– Q (./node_modules/d3/dist/d3.min.js:2:6993) ←.bin– Object ←.d3– Window / http://127.0.0.1:52789` |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:231022`)

|     % |     Self | Retained | Nodes | Name                         | Location    | Path                                                                                                                                                                                                                              |
| ----: | -------: | -------: | ----: | ---------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.1% | 1.75 KiB | 1.92 KiB |     1 | `(instruction stream for g)` | `<unknown>` | `(instruction stream for g) ←.instruction_stream– (code for g) ←.trusted_function_data– g ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:231022) ←.forceCollide– Object ←.d3– Window / http://127.0.0.1:52789` |
| 17.7% | 1.72 KiB | 1.82 KiB |     1 | `(instruction stream for a)` | `<unknown>` | `(instruction stream for a) ←.instruction_stream– (code for a) ←.trusted_function_data– a ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:231022) ←.forceCollide– Object ←.d3– Window / http://127.0.0.1:52789` |
|  7.7% |    768 B |    828 B |     1 | `(instruction stream for c)` | `<unknown>` | `(instruction stream for c) ←.instruction_stream– (code for c) ←.trusted_function_data– c ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:231022) ←.forceCollide– Object ←.d3– Window / http://127.0.0.1:52789` |
|  7.7% |    768 B |    844 B |     1 | `(instruction stream for u)` | `<unknown>` | `(instruction stream for u) ←.instruction_stream– (code for u) ←.trusted_function_data– u ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:231022) ←.forceCollide– Object ←.d3– Window / http://127.0.0.1:52789` |
|  4.3% |    428 B |    484 B |     1 | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for g) ←.trusted_function_data– g ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:231022) ←.forceCollide– Object ←.d3– Window / http://127.0.0.1:52789`       |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:40205`)

|    % | Self | Retained | Nodes | Name                | Location    | Path                                                                                                                                                                                                                                                                                  |
| ---: | ---: | -------: | ----: | ------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.5% | 52 B |     52 B |     1 | `(object elements)` | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.a– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateBrBG– Object ←.d3– Window / http://127.0.0.1:52789` |
| 0.5% | 52 B |     52 B |     1 | `(object elements)` | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.o– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateBrBG– Object ←.d3– Window / http://127.0.0.1:52789` |
| 0.5% | 52 B |     52 B |     1 | `(object elements)` | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.u– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateBrBG– Object ←.d3– Window / http://127.0.0.1:52789` |
| 0.5% | 52 B |     52 B |     1 | `(object elements)` | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.a– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolatePRGn– Object ←.d3– Window / http://127.0.0.1:52789` |
| 0.5% | 52 B |     52 B |     1 | `(object elements)` | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.o– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolatePRGn– Object ←.d3– Window / http://127.0.0.1:52789` |

#### `(anonymous)` (`<unknown>`)

|     % |     Self | Retained | Nodes | Name                                                  | Location    | Path                                                                                                                                                                |
| ----: | -------: | -------: | ----: | ----------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.7% | 1.72 KiB | 1.72 KiB |     1 | `(function addPageBinding(type, name, prefix) {\n  …` | `<unknown>` | `(function addPageBinding(type, name, prefix) {\n  … ←.source– code ←.script– (shared function info) ←(several (anonymous) paths)– Window / http://127.0.0.1:52789` |
|  4.4% |    420 B |    420 B |     3 | `system / DescriptorArray`                            | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– (anonymous) ←(several paths)– (GC root)`                                                               |
|  2.1% |    200 B |    200 B |     5 | `system / Map`                                        | `<unknown>` | `system / Map ←.initial_map– (anonymous) ←(several paths)– (GC root)`                                                                                               |
|  2.1% |    200 B |    360 B |     5 | `system / Map`                                        | `<unknown>` | `system / Map ←.map– Object ←.prototype– (anonymous) ←(several paths)– (GC root)`                                                                                   |
|  1.7% |    160 B |    160 B |     5 | `system / DescriptorArray`                            | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– Object ←.prototype– (anonymous) ←(several paths)– (GC root)`                                           |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:235437`)

|     % |     Self | Retained | Nodes | Name                         | Location    | Path                                                                                                                                                                                                                                                                 |
| ----: | -------: | -------: | ----: | ---------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.8% | 1.69 KiB | 1.81 KiB |     1 | `(instruction stream for h)` | `<unknown>` | `(instruction stream for h) ←.instruction_stream– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:235437) ←.forceSimulation– Object ←.d3– Window / http://127.0.0.1:52789`                                 |
| 17.4% | 1.56 KiB | 1.71 KiB |     1 | `(instruction stream for d)` | `<unknown>` | `(instruction stream for d) ←.instruction_stream– (code for d) ←.trusted_function_data– d ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:235437) ←.forceSimulation– Object ←.d3– Window / http://127.0.0.1:52789`                                 |
|  5.0% |    460 B |    540 B |     2 | `system / FeedbackVector`    | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ← system / ClosureFeedbackCellArray ←.value– system / FeedbackCell ←.feedback_cell– (anonymous) (./node_modules/d3/dist/d3.min.js:2:235437) ←.forceSimulation– Object ←.d3– Window / http://127.0.0.1:52789` |
|  3.3% |    304 B | 2.53 KiB |     1 | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.trusted_function_data– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:235437) ←.forceSimulation– Object ←.d3– Window / http://127.0.0.1:52789`                                                           |
|  3.0% |    276 B |    348 B |     1 | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for d) ←.trusted_function_data– d ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:235437) ←.forceSimulation– Object ←.d3– Window / http://127.0.0.1:52789`                                       |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:11875`)

|     % |     Self | Retained | Nodes | Name                           | Location    | Path                                                                                                                                                                                                                                                                                                                                   |
| ----: | -------: | -------: | ----: | ------------------------------ | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 26.2% | 2.31 KiB | 2.41 KiB |     3 | `code`                         | `<unknown>` | `code ←.instruction_stream– (code) ←(several (anonymous) paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                                                           |
|  4.7% |    424 B |    424 B |     2 | `system / DescriptorArray`     | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– l (./node_modules/d3/dist/d3.min.js:2:155023) ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  3.3% |    300 B |    588 B |     3 | `system / ProtectedFixedArray` | `<unknown>` | `system / ProtectedFixedArray ←.deoptimization_data– (code) ←(several (anonymous) paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                                  |
|  2.1% |    192 B | 3.19 KiB |     3 | `(code)`                       | `<unknown>` | `(code) ←(several (anonymous) paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                                                                                      |
|  2.1% |    192 B | 1.29 KiB |     3 | `system / Context`             | `<unknown>` | `system / Context ←.context– l (./node_modules/d3/dist/d3.min.js:2:155023) ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                 |

#### `l` (`./node_modules/d3/dist/d3.min.js:2:155023`)

|     % |     Self | Retained | Nodes | Name                           | Location    | Path                                                                                                                                                                                                                                                                                                                                   |
| ----: | -------: | -------: | ----: | ------------------------------ | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 26.6% | 2.31 KiB | 2.41 KiB |     3 | `code`                         | `<unknown>` | `code ←.instruction_stream– (code) ←(several l paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                                                                     |
|  4.8% |    424 B |    424 B |     2 | `system / DescriptorArray`     | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– l (./node_modules/d3/dist/d3.min.js:2:155023) ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  3.4% |    300 B |    588 B |     3 | `system / ProtectedFixedArray` | `<unknown>` | `system / ProtectedFixedArray ←.deoptimization_data– (code) ←(several l paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                                            |
|  2.2% |    192 B | 3.19 KiB |     3 | `(code)`                       | `<unknown>` | `(code) ←(several l paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                                                                                                |
|  2.2% |    192 B | 1.29 KiB |     3 | `system / Context`             | `<unknown>` | `system / Context ←.context– l (./node_modules/d3/dist/d3.min.js:2:155023) ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                 |

#### `_init` (`./node_modules/d3/dist/d3.min.js:2:94846`)

|     % |     Self | Retained | Nodes | Name                             | Location    | Path                                                                                                                                                                                                                                                                                                                                               |
| ----: | -------: | -------: | ----: | -------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 54.3% | 4.56 KiB | 4.95 KiB |     1 | `(instruction stream for _init)` | `<unknown>` | `(instruction stream for _init) ←.instruction_stream– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94846) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94618) ←.Delaunay– Object ←.d3– Window / http://127.0.0.1:52789`                                              |
| 10.9% |    936 B | 1.03 KiB |     1 | `system / BytecodeArray`         | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94846) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94618) ←.Delaunay– Object ←.d3– Window / http://127.0.0.1:52789`                                                        |
|  9.9% |    848 B |    932 B |     1 | `system / FeedbackVector`        | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ←.feedback_cell– _init (./node_modules/d3/dist/d3.min.js:2:94846) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94618) ←.Delaunay– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                     |
|  4.6% |    392 B |    392 B |     1 | `system / TrustedByteArray`      | `<unknown>` | `system / TrustedByteArray ←.relocation_info– (instruction stream for _init) ←.instruction_stream– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94846) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94618) ←.Delaunay– Object ←.d3– Window / http://127.0.0.1:52789` |
|  4.1% |    356 B |    356 B |     1 | `system / TrustedByteArray`      | `<unknown>` | `system / TrustedByteArray ←.bytecode_offset_table– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94846) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94618) ←.Delaunay– Object ←.d3– Window / http://127.0.0.1:52789`                                                |

#### `i` (`./node_modules/d3/dist/d3.min.js:2:159016`)

|    % |  Self | Retained | Nodes | Name          | Location                                    | Path                                                                                                                    |
| ---: | ----: | -------: | ----: | ------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 6.5% | 532 B |    532 B |    19 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:159092` | `(anonymous) ←.floor– i (./node_modules/d3/dist/d3.min.js:2:159016) ←(several paths)– Window / http://127.0.0.1:52789`  |
| 6.5% | 532 B |    532 B |    19 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:159124` | `(anonymous) ←.ceil– i (./node_modules/d3/dist/d3.min.js:2:159016) ←(several paths)– Window / http://127.0.0.1:52789`   |
| 6.5% | 532 B |    532 B |    19 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:159170` | `(anonymous) ←.round– i (./node_modules/d3/dist/d3.min.js:2:159016) ←(several paths)– Window / http://127.0.0.1:52789`  |
| 6.5% | 532 B |    532 B |    19 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:159228` | `(anonymous) ←.offset– i (./node_modules/d3/dist/d3.min.js:2:159016) ←(several paths)– Window / http://127.0.0.1:52789` |
| 6.5% | 532 B |    532 B |    19 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:159451` | `(anonymous) ←.filter– i (./node_modules/d3/dist/d3.min.js:2:159016) ←(several paths)– Window / http://127.0.0.1:52789` |

#### `safe` (`extensions::SafeBuiltins:26:22`)

|    % |  Self | Retained | Nodes | Name                       | Location    | Path                                                                                                                                                                             |
| ---: | ----: | -------: | ----: | -------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 5.1% | 416 B |    416 B |     1 | `(object properties)`      | `<unknown>` | `(object properties) ←.properties– safe (extensions::SafeBuiltins:26:22) ←.<symbol extensions::SafeBuiltins::Array>– Window / ://`                                               |
| 5.1% | 416 B |    416 B |     1 | `(object properties)`      | `<unknown>` | `(object properties) ←.properties– safe (extensions::SafeBuiltins:26:22) ←.<symbol extensions::SafeBuiltins::Array>– Window / http://127.0.0.1:52789`                            |
| 2.2% | 176 B |    176 B |     1 | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– safe (extensions::SafeBuiltins:26:22) ←.<symbol extensions::SafeBuiltins::Object>– Window / ://`                    |
| 2.2% | 176 B |    176 B |     1 | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– safe (extensions::SafeBuiltins:26:22) ←.<symbol extensions::SafeBuiltins::Object>– Window / http://127.0.0.1:52789` |
| 1.9% | 152 B |    152 B |     1 | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– safe (extensions::SafeBuiltins:26:22) ←.<symbol extensions::SafeBuiltins::String>– Window / ://`                    |

## Largest strings

Strings with the most bytes.

### Categories

Categories accounting for at least 1.0% of self size.

#### String

|     % |     Size | Instances | Paths | Value                                                    | Example path                                                                                                                                            |
| ----: | -------: | --------: | ----: | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  0.3% | 9.54 KiB |         1 |     1 | `(() => {\n      const module = {};\n      "use stri…`   | `(() => {\n      const module = {};\n      "use stri… ←.source– code ←(several paths)– Object`                                                          |
|  0.1% | 3.15 KiB |         1 |     1 | `(function() {\n'use strict';\nnative function Apply…`   | `(function() {\n'use strict';\nnative function Apply… ←(several paths)– (GC root)`                                                                      |
|  0.1% | 1.72 KiB |         1 |     1 | `(function addPageBinding(type, name, prefix) {\n  …`    | `(function addPageBinding(type, name, prefix) {\n  … ←.source– code ←.script– (shared function info) ←(several paths)– Window / http://127.0.0.1:52789` |
| <0.1% |    480 B |        24 |    24 | `#f7f7f7`                                                | `#f7f7f7 ←[0]– Array ←[4]– Array ←.schemeGreys– Object ←.d3– Window / http://127.0.0.1:52789`                                                           |
| <0.1% |    360 B |        18 |    18 | `#fdae61`                                                | `#fdae61 ←[1]– Array ←[4]– Array ←.schemeRdYlBu– Object ←.d3– Window / http://127.0.0.1:52789`                                                          |
| <0.1% |    332 B |         1 |     1 | `ROMって楽しんでいる部分もあり無言フォロー多めですすみません…。ツイート数多め・あらぶり多めなの…`     | `ROMって楽しんでいる部分もあり無言フォロー多めですすみません…。ツイート数多め・あらぶり多めなの… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    332 B |         1 |     1 | `アッサム山中の趣味用アカ。当分の間、選挙啓発用としても使っていきます。このアカウントがアッサム山中…`     | `アッサム山中の趣味用アカ。当分の間、選挙啓発用としても使っていきます。このアカウントがアッサム山中… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    332 B |         1 |     1 | `ブリヂストンのスポーツタイヤ「POTENZA」のアカウントです。レースやタイヤの事などをつぶやきま…`     | `ブリヂストンのスポーツタイヤ「POTENZA」のアカウントです。レースやタイヤの事などをつぶやきま… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    328 B |         1 |     1 | `THE SECOND/劇団EXILE/EXILE/二代目JSB ☞KENCHI.AKIRA.青柳翔…`     | `THE SECOND/劇団EXILE/EXILE/二代目JSB ☞KENCHI.AKIRA.青柳翔… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    324 B |         1 |     1 | `ﾟ.＊97line おさらに貢いでる系女子＊.゜                         …`     | `ﾟ.＊97line おさらに貢いでる系女子＊.゜                         … ←(several paths)– (GC root)`                                                                        |
| <0.1% |    312 B |         1 |     1 | `ニコ動で踊り手やってます!!応援本当に嬉しいですありがとうございます!!　ぽっちゃりだけど前向きに…`     | `ニコ動で踊り手やってます!!応援本当に嬉しいですありがとうございます!!　ぽっちゃりだけど前向きに… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    304 B |         1 |     1 | `【無断転載禁止･コピペ禁止・非公式RT禁止】【必読！】⇒ http://t.co/nuUvfUVD…`     | `【無断転載禁止･コピペ禁止・非公式RT禁止】【必読！】⇒ http://t.co/nuUvfUVD… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    300 B |        15 |    15 | `#fc8d59`                                                | `#fc8d59 ←[2]– Array ←[4]– Array ←.schemeOrRd– Object ←.d3– Window / http://127.0.0.1:52789`                                                            |
| <0.1% |    300 B |        15 |    15 | `#ffffbf`                                                | `#ffffbf ←[1]– Array ←[3]– Array ←.schemeRdYlBu– Object ←.d3– Window / http://127.0.0.1:52789`                                                          |
| <0.1% |    300 B |         1 |     1 | `@aym0566x \n\n名前:前田あゆみ\n第一印象:なんか怖っ！\n今の印象:とりあえずキモい。噛み…` | `@aym0566x \n\n名前:前田あゆみ\n第一印象:なんか怖っ！\n今の印象:とりあえずキモい。噛み… ←(several paths)– (GC root)`                                                                    |
| <0.1% |    300 B |         1 |     1 | `bot遊びと実況が主目的の趣味アカウント。成人済♀。時々TLお騒がせします。リフォ率低いですがＦ／…`     | `bot遊びと実況が主目的の趣味アカウント。成人済♀。時々TLお騒がせします。リフォ率低いですがＦ／… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    296 B |         1 |     1 | `RT @AFmbsk: @samao21718 \n呼び方☞まおちゃん\n呼ばれ方☞あーちゃん\n第一印…`  | `RT @AFmbsk: @samao21718 \n呼び方☞まおちゃん\n呼ばれ方☞あーちゃん\n第一印… ←(several paths)– (GC root)`                                                                     |
| <0.1% |    296 B |         1 |     1 | `ヤー・チャイカ。紫宝勢の末席くらいでQMAやってます。 \n9/13（土）「九州杯」今年も宜しくお願…`    | `ヤー・チャイカ。紫宝勢の末席くらいでQMAやってます。 \n9/13（土）「九州杯」今年も宜しくお願… ←(several paths)– (GC root)`                                                                       |
| <0.1% |    292 B |         1 |     1 | `@kohecyan3 \n名前:上野滉平\n呼び方:うえの\n呼ばれ方:ずるかわ\n第一印象:過剰な俺イケ…` | `@kohecyan3 \n名前:上野滉平\n呼び方:うえの\n呼ばれ方:ずるかわ\n第一印象:過剰な俺イケ… ←(several paths)– (GC root)`                                                                    |
| <0.1% |    292 B |         1 |     1 | `@samao21718 \n呼び方☞まおちゃん\n呼ばれ方☞あーちゃん\n第一印象☞平野から？！\n今の印…` | `@samao21718 \n呼び方☞まおちゃん\n呼ばれ方☞あーちゃん\n第一印象☞平野から？！\n今の印… ←(several paths)– (GC root)`                                                                    |

#### Concatenated string

|     % |  Size | Instances | Paths | Value                   | Example path                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ----: | ----: | --------: | ----: | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <0.1% | 140 B |         7 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Pt ←.shared– Pt (./node_modules/d3/dist/d3.min.js:2:12026) ←.Pt– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                 |
| <0.1% | 120 B |         6 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Pt ←.shared– Pt (./node_modules/d3/dist/d3.min.js:2:12026) ←.Pt– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                                                 |
| <0.1% | 100 B |         5 |     1 | `(concatenated string)` | `(concatenated string) ← system / ScopeInfo ←.name_or_scope_info– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:269731) ←.treemap– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                               |
| <0.1% |  80 B |         4 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ← system / ScopeInfo ←.name_or_scope_info– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:269731) ←.treemap– Object ←.d3– Window / http://127.0.0.1:52789`                                                                               |
| <0.1% |  80 B |         4 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ←.second– (concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Pt ←.shared– Pt (./node_modules/d3/dist/d3.min.js:2:12026) ←.Pt– system / Context ←(several paths)– Window / http://127.0.0.1:52789`                                 |
| <0.1% |  60 B |         3 |     1 | `(concatenated string)` | `(concatenated string) ← system / ScopeInfo ←.name_or_scope_info– (shared function info) ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                                                                                                                                                                                  |
| <0.1% |  60 B |         3 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ← system / ScopeInfo ←.name_or_scope_info– (shared function info) ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                                                                                                                                                  |
| <0.1% |  60 B |         3 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ←.second– (concatenated string) ←.second– (concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Pt ←.shared– Pt (./node_modules/d3/dist/d3.min.js:2:12026) ←.Pt– system / Context ←(several paths)– Window / http://127.0.0.1:52789` |
| <0.1% |  40 B |         2 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– yg ←.shared– yg (./node_modules/d3/dist/d3.min.js:2:152861) ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                       |
| <0.1% |  40 B |         2 |     1 | `(concatenated string)` | `(concatenated string) ← system / ScopeInfo ←.name_or_scope_info– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:218154) ←.arc– Object ←.d3– Window / http://127.0.0.1:52789`                                                                                                                   |
| <0.1% |  40 B |         2 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:233448) ←.forceManyBody– Object ←.d3– Window / http://127.0.0.1:52789`                                                                              |
| <0.1% |  40 B |         2 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– yg ←.shared– yg (./node_modules/d3/dist/d3.min.js:2:152861) ←(several paths)– Window / http://127.0.0.1:52789`                                                                                       |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ← system / ScopeInfo ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                                                                                                                                                                                                                               |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ← system / ScopeInfo ←.name_or_scope_info– (shared function info) ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                        |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                             |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– stringify ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                          |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithPreparseData ←.trusted_function_data– (shared function info) ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                                                                                                                                                          |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                                                                                                                                                       |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– formatBody ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                                                                                                                                                                   |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– formatRows ←(several paths)– Window / http://127.0.0.1:52789`                                                                                                                                                                                                                                                                   |
