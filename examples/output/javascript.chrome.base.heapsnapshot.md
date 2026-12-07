# Heap snapshot

Held 3.15 MiB over 67,919 nodes and 265,376 edges.

| Category            |     % |      Size |  Nodes |
| ------------------- | ----: | --------: | -----: |
| Native              | 31.3% | 1,009 KiB |  6,015 |
| Code                | 23.3% |   752 KiB | 17,311 |
| Internal            | 12.2% |   393 KiB | 10,808 |
| Array               | 10.1% |   326 KiB |  6,704 |
| String              |  7.6% |   247 KiB | 13,100 |
| Object shape        |  6.9% |   224 KiB |  3,784 |
| Function            |  4.4% |   143 KiB |  4,945 |
| Object              |  3.5% |   112 KiB |  2,730 |
| Number              |  0.5% |  17.5 KiB |  2,172 |
| Concatenated string |  0.2% |  5.49 KiB |    281 |
| Regular expression  | <0.1% |     588 B |     21 |
| Symbol              | <0.1% |      16 B |     17 |
| Synthetic           |  0.0% |       0 B |     31 |

Paths starting with `./` or `../` are relative to `http://127.0.0.1:52789/`.

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

Constructors with the most instance bytes, excluding referenced nodes.

|     % |     Size | Instances | Constructor                   | Location    |
| ----: | -------: | --------: | ----------------------------- | ----------- |
| 17.2% |  554 KiB |        47 | `system / ExternalStringData` | `<unknown>` |
|  3.3% |  106 KiB |        10 | `system / JSArrayBufferData`  | `<unknown>` |
|  2.9% | 93.8 KiB |     1,500 | `SVGAnimatedLength`           | `<unknown>` |
|  2.4% | 78.5 KiB |     1,723 | `Object`                      | `<unknown>` |
|  1.8% |   58 KiB |     3,706 | `Array`                       | `<unknown>` |
|  1.2% | 38.6 KiB |       705 | `SVGAnimatedString`           | `<unknown>` |
|  1.2% | 37.8 KiB |       605 | `SVGAnimatedTransformList`    | `<unknown>` |
|  1.0% | 32.9 KiB |       203 | `SVGCircleElement`            | `<unknown>` |
|  0.8% | 24.3 KiB |       389 | `SVGAnimatedNumber`           | `<unknown>` |
|  0.7% | 23.3 KiB |       160 | `SVGGElement`                 | `<unknown>` |
|  0.6% | 19.6 KiB |       112 | `SVGRectElement`              | `<unknown>` |
|  0.5% | 14.8 KiB |       429 | `system / Context`            | `<unknown>` |
|  0.4% | 14.5 KiB |       232 | `SVGAnimatedLengthList`       | `<unknown>` |
|  0.4% | 13.3 KiB |       103 | `SVGTitleElement`             | `<unknown>` |
|  0.3% | 10.5 KiB |        61 | `SVGTextElement`              | `<unknown>` |
|  0.3% | 9.84 KiB |       126 | `Text`                        | `<unknown>` |
|  0.2% | 7.96 KiB |        49 | `SVGLineElement`              | `<unknown>` |
|  0.2% | 5.32 KiB |        37 | `SVGPathElement`              | `<unknown>` |
|  0.2% | 5.23 KiB |       103 | `Date`                        | `<unknown>` |
|  0.1% | 3.63 KiB |        58 | `SVGAnimatedNumberList`       | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |     Size | Instances | Constructor                   | Location    |
| ----: | -------: | --------: | ----------------------------- | ----------- |
| 17.2% |  554 KiB |        47 | `system / ExternalStringData` | `<unknown>` |
|  3.3% |  106 KiB |        10 | `system / JSArrayBufferData`  | `<unknown>` |
|  2.9% | 93.8 KiB |     1,500 | `SVGAnimatedLength`           | `<unknown>` |
|  1.2% | 38.6 KiB |       705 | `SVGAnimatedString`           | `<unknown>` |
|  1.2% | 37.8 KiB |       605 | `SVGAnimatedTransformList`    | `<unknown>` |
|  1.0% | 32.9 KiB |       203 | `SVGCircleElement`            | `<unknown>` |
|  0.8% | 24.3 KiB |       389 | `SVGAnimatedNumber`           | `<unknown>` |
|  0.7% | 23.3 KiB |       160 | `SVGGElement`                 | `<unknown>` |
|  0.6% | 19.6 KiB |       112 | `SVGRectElement`              | `<unknown>` |
|  0.4% | 14.5 KiB |       232 | `SVGAnimatedLengthList`       | `<unknown>` |
|  0.4% | 13.3 KiB |       103 | `SVGTitleElement`             | `<unknown>` |
|  0.3% | 10.5 KiB |        61 | `SVGTextElement`              | `<unknown>` |
|  0.3% | 9.84 KiB |       126 | `Text`                        | `<unknown>` |
|  0.2% | 7.96 KiB |        49 | `SVGLineElement`              | `<unknown>` |
|  0.2% | 5.32 KiB |        37 | `SVGPathElement`              | `<unknown>` |
|  0.1% | 3.63 KiB |        58 | `SVGAnimatedNumberList`       | `<unknown>` |
|  0.1% |  3.2 KiB |         3 | `HTMLDocument`                | `<unknown>` |
|  0.1% | 3.17 KiB |        58 | `SVGAnimatedEnumeration`      | `<unknown>` |
| <0.1% | 1.02 KiB |         4 | `Performance`                 | `<unknown>` |
| <0.1% |  1,016 B |        10 | `Window`                      | `<unknown>` |

##### Object

|     % |     Size | Instances | Constructor            | Location                                    |
| ----: | -------: | --------: | ---------------------- | ------------------------------------------- |
|  2.4% | 78.5 KiB |     1,723 | `Object`               | `<unknown>`                                 |
|  0.5% | 14.8 KiB |       429 | `system / Context`     | `<unknown>`                                 |
|  0.2% | 5.23 KiB |       103 | `Date`                 | `<unknown>`                                 |
|  0.1% | 3.34 KiB |       107 | `Qd`                   | `./node_modules/d3/dist/d3.min.js:2:140541` |
| <0.1% |  1,020 B |        37 | `Error`                | `<unknown>`                                 |
| <0.1% |  1,008 B |        36 | `TypedArray`           | `<unknown>`                                 |
| <0.1% |    784 B |        28 | `qe`                   | `./node_modules/d3/dist/d3.min.js:2:34624`  |
| <0.1% |    708 B |        15 | `ArrayBuffer`          | `<unknown>`                                 |
| <0.1% |    260 B |         5 | `T`                    | `./node_modules/d3/dist/d3.min.js:2:3159`   |
| <0.1% |    224 B |        12 | `Map`                  | `<unknown>`                                 |
| <0.1% |    144 B |         4 | `Ar`                   | `./node_modules/d3/dist/d3.min.js:2:40001`  |
| <0.1% |    140 B |         5 | `ye`                   | `./node_modules/d3/dist/d3.min.js:2:30261`  |
| <0.1% |    128 B |         6 | `Set`                  | `<unknown>`                                 |
| <0.1% |    104 B |         4 | `Promise`              | `<unknown>`                                 |
| <0.1% |    100 B |         4 | `WeakSet`              | `<unknown>`                                 |
| <0.1% |    100 B |         4 | `WeakMap`              | `<unknown>`                                 |
| <0.1% |     96 B |         4 | `Generator`            | `<unknown>`                                 |
| <0.1% |     84 B |         3 | `Tag`                  | `<unknown>`                                 |
| <0.1% |     84 B |         3 | `DisposableStack`      | `<unknown>`                                 |
| <0.1% |     84 B |         3 | `AsyncDisposableStack` | `<unknown>`                                 |

##### Array

|     % |   Size | Instances | Constructor      | Location    |
| ----: | -----: | --------: | ---------------- | ----------- |
|  1.8% | 58 KiB |     3,706 | `Array`          | `<unknown>` |
| <0.1% |  600 B |        10 | `Float64Array`   | `<unknown>` |
| <0.1% |   84 B |         3 | `Array Iterator` | `<unknown>` |
| <0.1% |   60 B |         1 | `Float32Array`   | `<unknown>` |
| <0.1% |   60 B |         1 | `Uint32Array`    | `<unknown>` |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's self size.

##### `system / ExternalStringData` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------- |
| 98.5% |  546 KiB |     1 | `system / ExternalStringData ←.2 / backing_store– // https://d3js.org v7.8.5 Copyright 2010-2023 Mi… ←(several paths)– (GC root)`   |
|  1.3% | 7.04 KiB |     1 | `system / ExternalStringData ←.2 / backing_store– globalThis.buildAndRetainDom = (\n  data,\n  passes… ←(several paths)– (GC root)` |
| <0.1% |     65 B |     1 | `system / ExternalStringData ←.1 / backing_store– http://127.0.0.1:52789/node_modules/d3/dist/d3.mi… ←(several paths)– (GC root)`   |
| <0.1% |     47 B |     1 | `system / ExternalStringData ←.1 / backing_store– http://127.0.0.1:52789/workload.mjs ←(several paths)– (GC root)`                  |
| <0.1% |     44 B |     1 | `system / ExternalStringData ←.1 / backing_store– puppeteer___ariaQuerySelectorAll ←(several paths)– (GC root)`                     |

##### `system / JSArrayBufferData` (`<unknown>`)

|     % |    Size | Nodes | Path                                                                                                                                                                                         |
| ----: | ------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 96.7% | 103 KiB |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float32Array ←.e– system / Context ←(several paths)– (GC roots)`                                                          |
|  1.9% |   2 KiB |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Uint32Array ←.Au– system / Context ←(several paths)– (GC root)`                                                           |
|  0.2% |   256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.as– system / Context ←(several paths)– (GC root)` |
|  0.2% |   256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.us– system / Context ←(several paths)– (GC root)` |
|  0.2% |   256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.rh– system / Context ←(several paths)– (GC root)` |

##### `SVGAnimatedLength` (`<unknown>`)

|    % |     Size | Nodes | Path                                                                                                                                                                                 |
| ---: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[6]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`  |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[10]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[8]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`  |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[7]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`  |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[5]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`  |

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
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[5]– SVGTitleElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`   |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[10]– SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`        |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[10]– SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[6]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                         |

##### `SVGAnimatedTransformList` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                          |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 17.4% | 6.56 KiB |   105 | `SVGAnimatedTransformList ←[12]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
| 16.2% | 6.13 KiB |    98 | `SVGAnimatedTransformList ←[9]– SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`           |
| 16.2% | 6.13 KiB |    98 | `SVGAnimatedTransformList ←[5]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                  |
| 16.2% | 6.13 KiB |    98 | `SVGAnimatedTransformList ←[9]– SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                  |
|  7.1% | 2.69 KiB |    43 | `SVGAnimatedTransformList ←[12]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `SVGCircleElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                 |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 48.9% | 16.1 KiB |    98 | `SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`        |
| 48.9% | 16.1 KiB |    98 | `SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  0.5% |    168 B |     1 | `SVGCircleElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                    |
|  0.5% |    168 B |     1 | `SVGCircleElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                    |
|  0.5% |    168 B |     1 | `SVGCircleElement ←[7]– SVGGElement ←[3]– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |

##### `SVGAnimatedNumber` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                  |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 27.0% | 6.56 KiB |   105 | `SVGAnimatedNumber ←[11]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                  |
| 25.2% | 6.13 KiB |    98 | `SVGAnimatedNumber ←[8]– SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`          |
| 25.2% | 6.13 KiB |    98 | `SVGAnimatedNumber ←[8]– SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                 |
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
|  1.8% |    368 B |     2 | `SVGRectElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.8% |    368 B |     2 | `SVGRectElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  0.1% |     28 B |     1 | `SVGRectElement ←(several paths)– (GC root)`                                                                                                                |
|  0.1% |     16 B |     1 | `SVGRectElement ←[9]– InternalNode ←[1]– InternalNode ←[1]– InternalNode ←(several paths)– (GC root)`                                                       |

##### `system / Context` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                          |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 34.0% | 5.04 KiB |    28 | `system / Context ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                |
|  2.7% |    416 B |    12 | `system / Context ←(several paths)– Object ←(several paths)– (GC root)`                                                                                                                                                                                                                                       |
|  1.3% |    192 B |     3 | `system / Context ←.context– l (./node_modules/d3/dist/d3.min.js:2:155044) ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`        |
|  1.3% |    192 B |     1 | `system / Context ←(several paths)– Object`                                                                                                                                                                                                                                                                   |
|  1.1% |    172 B |     3 | `system / Context ←(several paths)– l (./node_modules/d3/dist/d3.min.js:2:155044) ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `SVGAnimatedLengthList` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                      |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[8]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[6]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[7]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[5]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  3.4% |    512 B |     8 | `SVGAnimatedLengthList ←[8]– SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |

##### `SVGTitleElement` (`<unknown>`)

|     % |   Size | Nodes | Path                                                                                                                                                                |
| ----: | -----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 97.6% | 13 KiB |    98 | `SVGTitleElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  1.0% |  136 B |     1 | `SVGTitleElement ←[8]– SVGGElement ←[4]– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.0% |  136 B |     1 | `SVGTitleElement ←[8]– SVGGElement ←[3]– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  0.2% |   28 B |     1 | `SVGTitleElement ←(several paths)– (GC root)`                                                                                                                       |
|  0.1% |   16 B |     1 | `SVGTitleElement ←[8]– InternalNode ←[1]– InternalNode ←[1]– InternalNode ←(several paths)– (GC root)`                                                              |

##### `SVGTextElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                          |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 73.7% | 7.73 KiB |    43 | `SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 13.7% | 1.44 KiB |     8 | `SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  5.1% |    552 B |     3 | `SVGTextElement ←[8]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.7% |    184 B |     1 | `SVGTextElement ←[5]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  1.7% |    184 B |     1 | `SVGTextElement ←[6]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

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
|  0.2% |     16 B |     1 | `SVGLineElement ←[7]– InternalNode ←[1]– InternalNode ←[1]– InternalNode ←(several paths)– (GC root)`                                                                         |
|  0.2% |     16 B |     1 | `SVGLineElement ←.509– array`                                                                                                                                                 |

##### `SVGPathElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                        |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 61.6% | 3.28 KiB |    21 | `SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`            |
|  8.8% |    480 B |     3 | `SVGPathElement ←[7]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  8.8% |    480 B |     3 | `SVGPathElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  7.9% |    432 B |     3 | `SVGPathElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  2.9% |    160 B |     1 | `SVGPathElement ←[6]– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                        |

##### `Date` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                          |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 97.1% | 5.08 KiB |   100 | `Date ←.created– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                                                               |
|  1.0% |     52 B |     1 | `Date ←.__data__– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  1.0% |     52 B |     1 | `Date ←.Xg– system / Context ←(several paths)– (GC root)`                                                                                                     |
|  1.0% |     52 B |     1 | `Date ←.Gg– system / Context ←(several paths)– (GC root)`                                                                                                     |

##### `SVGAnimatedNumberList` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                      |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 74.1% | 2.69 KiB |    43 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 13.8% |    512 B |     8 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  5.2% |    192 B |     3 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[8]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.7% |     64 B |     1 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  1.7% |     64 B |     1 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[5]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

##### `Qd` (`./node_modules/d3/dist/d3.min.js:2:140541`)

|     % |     Size | Nodes | Path                                                                                                                                            |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 99.2% | 3.31 KiB |   106 | `Qd ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  0.8% |     28 B |     1 | `Qd ←.prototype– Up (./node_modules/d3/dist/d3.min.js:2:147114) ←.Up– system / Context ←(several paths)– (GC root)`                             |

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
|  1.7% |     56 B |     1 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  1.7% |     56 B |     1 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←[5]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

##### `Performance` (`<unknown>`)

|     % |    Size | Nodes | Path                                                                                               |
| ----: | ------: | ----: | -------------------------------------------------------------------------------------------------- |
| 96.9% | 1,012 B |     2 | `Performance ←(several paths)– (GC root)`                                                          |
|  1.5% |    16 B |     1 | `Performance ←[6]– InternalNode ←[1]– InternalNode ←[1]– InternalNode ←(several paths)– (GC root)` |
|  1.5% |    16 B |     1 | `Performance ←.385– array`                                                                         |

##### `Error` (`<unknown>`)

|    % | Size | Nodes | Path                                                             |
| ---: | ---: | ----: | ---------------------------------------------------------------- |
| 8.2% | 84 B |     3 | `Error ←.prototype– SuppressedError ←(several paths)– (GC root)` |
| 8.2% | 84 B |     3 | `Error ←.prototype– SuspendError ←(several paths)– (GC root)`    |
| 8.2% | 84 B |     3 | `Error ←.prototype– AggregateError ←(several paths)– (GC root)`  |
| 8.2% | 84 B |     3 | `Error ←.prototype– SyntaxError ←(several paths)– (GC root)`     |
| 8.2% | 84 B |     3 | `Error ←.prototype– TypeError ←(several paths)– (GC root)`       |

##### `Window` (`<unknown>`)

|     % |  Size | Nodes | Path                                 |
| ----: | ----: | ----: | ------------------------------------ |
| 90.6% | 920 B |     4 | `Window ←(several paths)– (GC root)` |
|  3.1% |  32 B |     2 | `Window ←(several paths)– array`     |
|  1.6% |  16 B |     1 | `Window ←.76– array`                 |
|  1.6% |  16 B |     1 | `Window ←.77– array`                 |
|  1.6% |  16 B |     1 | `Window ←.204– array`                |

##### `TypedArray` (`<unknown>`)

|      % |    Size | Nodes | Path                                     |
| -----: | ------: | ----: | ---------------------------------------- |
| 100.0% | 1,008 B |    36 | `TypedArray ←(several paths)– (GC root)` |

##### `qe` (`./node_modules/d3/dist/d3.min.js:2:34624`)

|    % | Size | Nodes | Path                                                                                                                                                 |
| ---: | ---: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.6% | 28 B |     1 | `qe ←.um– system / Context ←(several paths)– (GC root)`                                                                                              |
| 3.6% | 28 B |     1 | `qe ←.r– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateYlOrRd– Object ←(several paths)– (GC root)` |
| 3.6% | 28 B |     1 | `qe ←.r– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateYlOrBr– Object ←(several paths)– (GC root)` |
| 3.6% | 28 B |     1 | `qe ←.r– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateYlGnBu– Object ←(several paths)– (GC root)` |
| 3.6% | 28 B |     1 | `qe ←.r– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateYlGn– Object ←(several paths)– (GC root)`   |

##### `ArrayBuffer` (`<unknown>`)

|     % | Size | Nodes | Path                                                                                                                                             |
| ----: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 11.9% | 84 B |     3 | `ArrayBuffer ←(several paths)– (GC root)`                                                                                                        |
|  7.3% | 52 B |     1 | `ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.Gh– system / Context ←(several paths)– (GC root)` |
|  7.3% | 52 B |     1 | `ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.ih– system / Context ←(several paths)– (GC root)` |
|  7.3% | 52 B |     1 | `ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.rh– system / Context ←(several paths)– (GC root)` |
|  7.3% | 52 B |     1 | `ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.us– system / Context ←(several paths)– (GC root)` |

##### `Float64Array` (`<unknown>`)

|     % | Size | Nodes | Path                                                                                                                       |
| ----: | ---: | ----: | -------------------------------------------------------------------------------------------------------------------------- |
| 10.0% | 60 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.Gh– system / Context ←(several paths)– (GC root)` |
| 10.0% | 60 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.ih– system / Context ←(several paths)– (GC root)` |
| 10.0% | 60 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.rh– system / Context ←(several paths)– (GC root)` |
| 10.0% | 60 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.us– system / Context ←(several paths)– (GC root)` |
| 10.0% | 60 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.as– system / Context ←(several paths)– (GC root)` |

##### `T` (`./node_modules/d3/dist/d3.min.js:2:3159`)

|     % | Size | Nodes | Path                                                   |
| ----: | ---: | ----: | ------------------------------------------------------ |
| 20.0% | 52 B |     1 | `T ←.us– system / Context ←(several paths)– (GC root)` |
| 20.0% | 52 B |     1 | `T ←.rh– system / Context ←(several paths)– (GC root)` |
| 20.0% | 52 B |     1 | `T ←.Gh– system / Context ←(several paths)– (GC root)` |
| 20.0% | 52 B |     1 | `T ←.ih– system / Context ←(several paths)– (GC root)` |
| 20.0% | 52 B |     1 | `T ←.as– system / Context ←(several paths)– (GC root)` |

##### `Map` (`<unknown>`)

|     % | Size | Nodes | Path                                                                                                                                       |
| ----: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 42.9% | 96 B |     4 | `Map ←(several paths)– (GC root)`                                                                                                          |
|  7.1% | 16 B |     1 | `Map ←._intern– InternMap (./node_modules/d3/dist/d3.min.js:2:3622) ←.hashtagCounts– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  7.1% | 16 B |     1 | `Map ←.s– system / Context ←(several paths)– (GC root)`                                                                                    |
|  7.1% | 16 B |     1 | `Map ←.h– system / Context ←(several paths)– (GC root)`                                                                                    |
|  7.1% | 16 B |     1 | `Map ←.p– system / Context ←(several paths)– (GC root)`                                                                                    |

##### `Ar` (`./node_modules/d3/dist/d3.min.js:2:40001`)

|     % | Size | Nodes | Path                                                                                                                                                           |
| ----: | ---: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 41.7% | 60 B |     1 | `Ar ←.n– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:46615) ←.interpolateCubehelixDefault– Object ←(several paths)– (GC root)` |
| 19.4% | 28 B |     1 | `Ar ←.am– system / Context ←(several paths)– (GC root)`                                                                                                        |
| 19.4% | 28 B |     1 | `Ar ←.n– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:46615) ←.interpolateWarm– Object ←(several paths)– (GC root)`             |
| 19.4% | 28 B |     1 | `Ar ←.n– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:46615) ←.interpolateCool– Object ←(several paths)– (GC root)`             |

##### `ye` (`./node_modules/d3/dist/d3.min.js:2:30261`)

|      % |  Size | Nodes | Path                             |
| -----: | ----: | ----: | -------------------------------- |
| 100.0% | 140 B |     5 | `ye ←(several paths)– (GC root)` |

##### `Set` (`<unknown>`)

|     % | Size | Nodes | Path                                                                                               |
| ----: | ---: | ----: | -------------------------------------------------------------------------------------------------- |
| 65.6% | 84 B |     3 | `Set ←(several paths)– (GC root)`                                                                  |
| 12.5% | 16 B |     1 | `Set ←.re– system / Context ←(several paths)– Object`                                              |
| 12.5% | 16 B |     1 | `Set ←.ne– system / Context ←(several paths)– Object`                                              |
|  9.4% | 12 B |     1 | `Set ←.prototype– InternSet (./node_modules/d3/dist/d3.min.js:2:3943) ←(several paths)– (GC root)` |

##### `Promise` (`<unknown>`)

|     % | Size | Nodes | Path                                  |
| ----: | ---: | ----: | ------------------------------------- |
| 80.8% | 84 B |     3 | `Promise ←(several paths)– (GC root)` |
| 19.2% | 20 B |     1 | `Promise ← (GC root)`                 |

##### `WeakSet` (`<unknown>`)

|     % | Size | Nodes | Path                                                       |
| ----: | ---: | ----: | ---------------------------------------------------------- |
| 56.0% | 56 B |     2 | `WeakSet ←.prototype– WeakSet ←(several paths)– (GC root)` |
| 28.0% | 28 B |     1 | `WeakSet ←(several paths)– (GC root)`                      |
| 16.0% | 16 B |     1 | `WeakSet ←.W– system / Context ←(several paths)– Object`   |

##### `WeakMap` (`<unknown>`)

|     % | Size | Nodes | Path                                                       |
| ----: | ---: | ----: | ---------------------------------------------------------- |
| 56.0% | 56 B |     2 | `WeakMap ←.prototype– WeakMap ←(several paths)– (GC root)` |
| 28.0% | 28 B |     1 | `WeakMap ←(several paths)– (GC root)`                      |
| 16.0% | 16 B |     1 | `WeakMap ←.I– system / Context ←(several paths)– Object`   |

##### `Generator` (`<unknown>`)

|     % | Size | Nodes | Path                                                    |
| ----: | ---: | ----: | ------------------------------------------------------- |
| 58.3% | 56 B |     2 | `Generator ← (GC root)`                                 |
| 29.2% | 28 B |     1 | `Generator ←(several paths)– (GC root)`                 |
| 12.5% | 12 B |     1 | `Generator ←.__proto__– Generator (./workload.mjs:1:1)` |

##### `Tag` (`<unknown>`)

|      % | Size | Nodes | Path                              |
| -----: | ---: | ----: | --------------------------------- |
| 100.0% | 84 B |     3 | `Tag ←(several paths)– (GC root)` |

##### `DisposableStack` (`<unknown>`)

|      % | Size | Nodes | Path                                                                       |
| -----: | ---: | ----: | -------------------------------------------------------------------------- |
| 100.0% | 84 B |     3 | `DisposableStack ←.prototype– DisposableStack ←(several paths)– (GC root)` |

##### `AsyncDisposableStack` (`<unknown>`)

|      % | Size | Nodes | Path                                                                                 |
| -----: | ---: | ----: | ------------------------------------------------------------------------------------ |
| 100.0% | 84 B |     3 | `AsyncDisposableStack ←.prototype– AsyncDisposableStack ←(several paths)– (GC root)` |

##### `Array Iterator` (`<unknown>`)

|      % | Size | Nodes | Path                         |
| -----: | ---: | ----: | ---------------------------- |
| 100.0% | 84 B |     3 | `Array Iterator ← (GC root)` |

##### `Float32Array` (`<unknown>`)

|      % | Size | Nodes | Path                                                              |
| -----: | ---: | ----: | ----------------------------------------------------------------- |
| 100.0% | 60 B |     1 | `Float32Array ←.e– system / Context ←(several paths)– (GC roots)` |

##### `Uint32Array` (`<unknown>`)

|      % | Size | Nodes | Path                                                             |
| -----: | ---: | ----: | ---------------------------------------------------------------- |
| 100.0% | 60 B |     1 | `Uint32Array ←.Au– system / Context ←(several paths)– (GC root)` |

### Retained size

Constructors with the most instance bytes, including nodes only the instances keep alive.

|     % |     Size | Instances | Constructor                       | Location    |
| ----: | -------: | --------: | --------------------------------- | ----------- |
| 34.7% | 1.09 MiB |     1,723 | `Object`                          | `<unknown>` |
| 21.0% |  678 KiB |     3,706 | `Array`                           | `<unknown>` |
| 20.1% |  648 KiB |         1 | `Window / http://127.0.0.1:52789` | `<unknown>` |
| 17.2% |  554 KiB |        47 | `system / ExternalStringData`     | `<unknown>` |
| 15.6% |  503 KiB |       429 | `system / Context`                | `<unknown>` |
| 14.9% |  480 KiB |         4 | `SVGSVGElement`                   | `<unknown>` |
| 14.8% |  479 KiB |       160 | `SVGGElement`                     | `<unknown>` |
|  8.3% |  269 KiB |        37 | `SVGPathElement`                  | `<unknown>` |
|  3.7% |  121 KiB |       203 | `SVGCircleElement`                | `<unknown>` |
|  3.4% |  108 KiB |        15 | `ArrayBuffer`                     | `<unknown>` |
|  3.3% |  106 KiB |        10 | `system / JSArrayBufferData`      | `<unknown>` |
|  3.2% |  103 KiB |         1 | `Float32Array`                    | `<unknown>` |
|  3.1% |   99 KiB |       112 | `SVGRectElement`                  | `<unknown>` |
|  2.9% | 93.8 KiB |     1,500 | `SVGAnimatedLength`               | `<unknown>` |
|  2.3% | 74.2 KiB |        10 | `Window`                          | `<unknown>` |
|  1.5% | 47.8 KiB |         1 | `Window / ://`                    | `<unknown>` |
|  1.4% | 45.8 KiB |        61 | `SVGTextElement`                  | `<unknown>` |
|  1.2% | 38.6 KiB |       705 | `SVGAnimatedString`               | `<unknown>` |
|  1.2% | 37.8 KiB |       605 | `SVGAnimatedTransformList`        | `<unknown>` |
|  0.9% | 28.9 KiB |        49 | `SVGLineElement`                  | `<unknown>` |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |     Size | Instances | Constructor                   | Location    |
| ----: | -------: | --------: | ----------------------------- | ----------- |
| 17.2% |  554 KiB |        47 | `system / ExternalStringData` | `<unknown>` |
| 14.9% |  480 KiB |         4 | `SVGSVGElement`               | `<unknown>` |
| 14.8% |  479 KiB |       160 | `SVGGElement`                 | `<unknown>` |
|  8.3% |  269 KiB |        37 | `SVGPathElement`              | `<unknown>` |
|  3.7% |  121 KiB |       203 | `SVGCircleElement`            | `<unknown>` |
|  3.3% |  106 KiB |        10 | `system / JSArrayBufferData`  | `<unknown>` |
|  3.1% |   99 KiB |       112 | `SVGRectElement`              | `<unknown>` |
|  2.9% | 93.8 KiB |     1,500 | `SVGAnimatedLength`           | `<unknown>` |
|  2.3% | 74.2 KiB |        10 | `Window`                      | `<unknown>` |
|  1.4% | 45.8 KiB |        61 | `SVGTextElement`              | `<unknown>` |
|  1.2% | 38.6 KiB |       705 | `SVGAnimatedString`           | `<unknown>` |
|  1.2% | 37.8 KiB |       605 | `SVGAnimatedTransformList`    | `<unknown>` |
|  0.9% | 28.9 KiB |        49 | `SVGLineElement`              | `<unknown>` |
|  0.9% | 28.8 KiB |       103 | `SVGTitleElement`             | `<unknown>` |
|  0.8% | 24.3 KiB |       389 | `SVGAnimatedNumber`           | `<unknown>` |
|  0.4% | 14.5 KiB |       232 | `SVGAnimatedLengthList`       | `<unknown>` |
|  0.3% | 9.84 KiB |       126 | `Text`                        | `<unknown>` |
|  0.2% | 5.31 KiB |         3 | `HTMLDocument`                | `<unknown>` |
|  0.1% | 3.63 KiB |        58 | `SVGAnimatedNumberList`       | `<unknown>` |
|  0.1% | 3.17 KiB |        58 | `SVGAnimatedEnumeration`      | `<unknown>` |

##### Object

|     % |     Size | Instances | Constructor                       | Location                                    |
| ----: | -------: | --------: | --------------------------------- | ------------------------------------------- |
| 34.7% | 1.09 MiB |     1,723 | `Object`                          | `<unknown>`                                 |
| 20.1% |  648 KiB |         1 | `Window / http://127.0.0.1:52789` | `<unknown>`                                 |
| 15.6% |  503 KiB |       429 | `system / Context`                | `<unknown>`                                 |
|  3.4% |  108 KiB |        15 | `ArrayBuffer`                     | `<unknown>`                                 |
|  1.5% | 47.8 KiB |         1 | `Window / ://`                    | `<unknown>`                                 |
|  0.5% | 15.2 KiB |       107 | `Qd`                              | `./node_modules/d3/dist/d3.min.js:2:140541` |
|  0.2% | 6.45 KiB |         1 | `Object / `                       | `<unknown>`                                 |
|  0.2% | 5.91 KiB |        37 | `Error`                           | `<unknown>`                                 |
|  0.2% | 5.64 KiB |         1 | `Document`                        | `<unknown>`                                 |
|  0.2% | 5.23 KiB |        36 | `TypedArray`                      | `<unknown>`                                 |
|  0.2% | 5.23 KiB |       103 | `Date`                            | `<unknown>`                                 |
|  0.2% | 5.13 KiB |        12 | `Map`                             | `<unknown>`                                 |
|  0.2% | 5.09 KiB |         3 | `Math`                            | `<unknown>`                                 |
|  0.1% | 4.79 KiB |         3 | `console`                         | `<unknown>`                                 |
|  0.1% | 4.64 KiB |         1 | `HTMLElement`                     | `<unknown>`                                 |
|  0.1% | 4.48 KiB |         3 | `Intl.Locale`                     | `<unknown>`                                 |
|  0.1% | 4.34 KiB |         3 | `String`                          | `<unknown>`                                 |
|  0.1% | 4.02 KiB |         3 | `DataView`                        | `<unknown>`                                 |
|  0.1% | 3.98 KiB |         5 | `ye`                              | `./node_modules/d3/dist/d3.min.js:2:30261`  |
|  0.1% | 3.42 KiB |         1 | `Element`                         | `<unknown>`                                 |

##### Array

|     % |     Size | Instances | Constructor      | Location    |
| ----: | -------: | --------: | ---------------- | ----------- |
| 21.0% |  678 KiB |     3,706 | `Array`          | `<unknown>` |
|  3.2% |  103 KiB |         1 | `Float32Array`   | `<unknown>` |
|  0.1% | 2.71 KiB |        10 | `Float64Array`   | `<unknown>` |
|  0.1% | 2.11 KiB |         1 | `Uint32Array`    | `<unknown>` |
| <0.1% |    528 B |         3 | `Array Iterator` | `<unknown>` |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's retained size.

##### `Object` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 53.4% |  597 KiB |     1 | `Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                              |
| 30.4% |  340 KiB |    34 | `Object ←(several paths)– (GC root)`                                                                                                                                |
|  9.2% |  103 KiB |   200 | `Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                     |
|  6.9% | 77.7 KiB |    21 | `Object ←.__data__– SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  3.2% | 35.7 KiB |    73 | `Object ←.retweeted_status– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                                                          |

##### `Array` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                             |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 70.7% |  480 KiB |     1 | `Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                         |
| 15.3% |  103 KiB |   200 | `Object ←(several Array paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                            |
| 11.3% | 76.9 KiB |    20 | `Array ←.coordinates– Object ←.__data__– SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                         |
| 11.1% | 75.1 KiB |    20 | `Array ←[0]– Array ←.coordinates– Object ←.__data__– SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
| 11.0% | 74.6 KiB |    20 | `Array ←[0]– Array ←[0]– Array ←.coordinates– Object ←.__data__– SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `Window / http://127.0.0.1:52789` (`<unknown>`)

|      % |    Size | Nodes | Path                                          |
| -----: | ------: | ----: | --------------------------------------------- |
| 100.0% | 648 KiB |     1 | `Window / http://127.0.0.1:52789 ← (GC root)` |

##### `system / ExternalStringData` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------- |
| 98.5% |  546 KiB |     1 | `system / ExternalStringData ←.2 / backing_store– // https://d3js.org v7.8.5 Copyright 2010-2023 Mi… ←(several paths)– (GC root)`   |
|  1.3% | 7.04 KiB |     1 | `system / ExternalStringData ←.2 / backing_store– globalThis.buildAndRetainDom = (\n  data,\n  passes… ←(several paths)– (GC root)` |
| <0.1% |     65 B |     1 | `system / ExternalStringData ←.1 / backing_store– http://127.0.0.1:52789/node_modules/d3/dist/d3.mi… ←(several paths)– (GC root)`   |
| <0.1% |     47 B |     1 | `system / ExternalStringData ←.1 / backing_store– http://127.0.0.1:52789/workload.mjs ←(several paths)– (GC root)`                  |
| <0.1% |     44 B |     1 | `system / ExternalStringData ←.1 / backing_store– puppeteer___ariaQuerySelectorAll ←(several paths)– (GC root)`                     |

##### `system / Context` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                           |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 56.0% |  282 KiB |    28 | `system / Context ←(several paths)– (GC root)`                                                                                                 |
| 20.8% |  104 KiB |     1 | `system / Context ←(several paths)– (GC roots)`                                                                                                |
|  2.8% | 14.1 KiB |    35 | `(shared function info) ←(several system / Context paths)– (GC root)`                                                                          |
|  1.4% | 7.14 KiB |     1 | `system / Context ←(several paths)– Object`                                                                                                    |
|  1.2% | 6.05 KiB |     1 | `system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:186157) ←.interpolateInferno– Object ←(several paths)– (GC root)` |

##### `SVGSVGElement` (`<unknown>`)

|     % |    Size | Nodes | Path                                                                                                 |
| ----: | ------: | ----: | ---------------------------------------------------------------------------------------------------- |
| 99.8% | 480 KiB |     1 | `SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`         |
|  0.2% |   780 B |     1 | `SVGSVGElement ←(several paths)– (GC root)`                                                          |
| <0.1% |    16 B |     1 | `SVGSVGElement ←[5]– InternalNode ←[1]– InternalNode ←[1]– InternalNode ←(several paths)– (GC root)` |
| <0.1% |    16 B |     1 | `SVGSVGElement ←.491– array`                                                                         |

##### `SVGGElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                     |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 54.8% |  262 KiB |     9 | `SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
| 23.5% |  112 KiB |     1 | `SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                          |
| 22.9% |  110 KiB |    98 | `SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`            |
| 20.7% |   99 KiB |     1 | `SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                          |
| 15.0% | 71.9 KiB |    43 | `SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `SVGPathElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                        |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 61.7% |  166 KiB |     4 | `SVGGElement ←(several SVGPathElement paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
| 31.6% | 85.1 KiB |    21 | `SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`            |
|  4.5% | 12.2 KiB |     1 | `SVGPathElement ←[5]– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                        |
|  0.5% | 1.35 KiB |     1 | `SVGPathElement ←[6]– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                        |
|  0.5% | 1.34 KiB |     3 | `SVGPathElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `SVGCircleElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                       |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 52.3% | 63.2 KiB |    98 | `SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`              |
| 44.7% |   54 KiB |    98 | `SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`       |
|  0.7% |    920 B |     1 | `system / Map ←(several SVGCircleElement paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  0.5% |    660 B |     1 | `SVGCircleElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                          |
|  0.5% |    660 B |     1 | `SVGCircleElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                          |

##### `ArrayBuffer` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                             |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 94.8% |  103 KiB |     1 | `ArrayBuffer ←.buffer– Float32Array ←.e– system / Context ←(several paths)– (GC roots)`                                                          |
|  1.9% | 2.05 KiB |     1 | `ArrayBuffer ←.buffer– Uint32Array ←.Au– system / Context ←(several paths)– (GC root)`                                                           |
|  1.5% | 1.57 KiB |     3 | `ArrayBuffer ←(several paths)– (GC root)`                                                                                                        |
|  0.3% |    308 B |     1 | `ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.Gh– system / Context ←(several paths)– (GC root)` |
|  0.3% |    308 B |     1 | `ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.ih– system / Context ←(several paths)– (GC root)` |

##### `system / JSArrayBufferData` (`<unknown>`)

|     % |    Size | Nodes | Path                                                                                                                                                                                         |
| ----: | ------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 96.7% | 103 KiB |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float32Array ←.e– system / Context ←(several paths)– (GC roots)`                                                          |
|  1.9% |   2 KiB |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Uint32Array ←.Au– system / Context ←(several paths)– (GC root)`                                                           |
|  0.2% |   256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.as– system / Context ←(several paths)– (GC root)` |
|  0.2% |   256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.us– system / Context ←(several paths)– (GC root)` |
|  0.2% |   256 B |     1 | `system / JSArrayBufferData ←.backing_store– ArrayBuffer ←.buffer– Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.rh– system / Context ←(several paths)– (GC root)` |

##### `Float32Array` (`<unknown>`)

|      % |    Size | Nodes | Path                                                              |
| -----: | ------: | ----: | ----------------------------------------------------------------- |
| 100.0% | 103 KiB |     1 | `Float32Array ←.e– system / Context ←(several paths)– (GC roots)` |

##### `SVGRectElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                     |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 81.0% | 80.2 KiB |   105 | `SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`              |
| 12.5% | 12.4 KiB |   106 | `Qd ←(several SVGRectElement paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`           |
|  1.7% | 1.65 KiB |    10 | `system / Map ←(several SVGRectElement paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  1.6% | 1.62 KiB |     2 | `SVGRectElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                          |
|  1.6% | 1.62 KiB |     2 | `SVGRectElement ←[3]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                          |

##### `SVGAnimatedLength` (`<unknown>`)

|    % |     Size | Nodes | Path                                                                                                                                                                                 |
| ---: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[6]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`  |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[10]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[8]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`  |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[7]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`  |
| 7.0% | 6.56 KiB |   105 | `SVGAnimatedLength ←[5]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`  |

##### `Window` (`<unknown>`)

|     % |     Size | Nodes | Path                                 |
| ----: | -------: | ----: | ------------------------------------ |
| 70.2% | 52.1 KiB |     2 | `Window ←(several paths)– array`     |
| 13.2% | 9.79 KiB |     1 | `Window ←.77– array`                 |
| 13.2% | 9.79 KiB |     1 | `Window ←.205– array`                |
|  3.2% | 2.41 KiB |     4 | `Window ←(several paths)– (GC root)` |
|  0.1% |     56 B |     1 | `Window ←.76– array`                 |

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
|  1.8% |    844 B |     1 | `SVGTextElement ←[5]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

##### `SVGAnimatedString` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                          |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14.9% | 5.74 KiB |   105 | `SVGAnimatedString ←[13]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`          |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[5]– SVGTitleElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`   |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[10]– SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`        |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[10]– SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 13.9% | 5.36 KiB |    98 | `SVGAnimatedString ←[6]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                         |

##### `SVGAnimatedTransformList` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                          |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 17.4% | 6.56 KiB |   105 | `SVGAnimatedTransformList ←[12]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
| 16.2% | 6.13 KiB |    98 | `SVGAnimatedTransformList ←[9]– SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`           |
| 16.2% | 6.13 KiB |    98 | `SVGAnimatedTransformList ←[5]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                  |
| 16.2% | 6.13 KiB |    98 | `SVGAnimatedTransformList ←[9]– SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                  |
|  7.1% | 2.69 KiB |    43 | `SVGAnimatedTransformList ←[12]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

##### `SVGLineElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                          |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 92.4% | 26.7 KiB |    43 | `SVGLineElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  6.4% | 1.86 KiB |     3 | `SVGLineElement ←[7]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  0.8% |    244 B |     1 | `SVGLineElement ←(several paths)– (GC root)`                                                                                                                                  |
|  0.2% |     72 B |     1 | `system / Map ←(several SVGLineElement paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                    |
|  0.1% |     16 B |     1 | `SVGLineElement ←[7]– InternalNode ←[1]– InternalNode ←[1]– InternalNode ←(several paths)– (GC root)`                                                                         |

##### `SVGTitleElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 97.2% | 27.9 KiB |    98 | `SVGTitleElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  1.0% |    292 B |     1 | `SVGTitleElement ←[8]– SVGGElement ←[4]– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.0% |    292 B |     1 | `SVGTitleElement ←[8]– SVGGElement ←[3]– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  0.5% |    148 B |     1 | `SVGTitleElement ←(several paths)– (GC root)`                                                                                                                       |
|  0.2% |     72 B |     1 | `system / Map ←(several SVGTitleElement paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`      |

##### `SVGAnimatedNumber` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                  |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 27.0% | 6.56 KiB |   105 | `SVGAnimatedNumber ←[11]– SVGRectElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                  |
| 25.2% | 6.13 KiB |    98 | `SVGAnimatedNumber ←[8]– SVGCircleElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←[10]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`          |
| 25.2% | 6.13 KiB |    98 | `SVGAnimatedNumber ←[8]– SVGCircleElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                 |
| 11.1% | 2.69 KiB |    43 | `SVGAnimatedNumber ←[9]– SVGLineElement ←[7]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  5.4% | 1.31 KiB |    21 | `SVGAnimatedNumber ←[6]– SVGPathElement ←(several paths)– SVGGElement ←[11]– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                              |

##### `Qd` (`./node_modules/d3/dist/d3.min.js:2:140541`)

|     % |     Size | Nodes | Path                                                                                                                                                                     |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 81.2% | 12.4 KiB |   106 | `Qd ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                          |
| 10.3% | 1.57 KiB |     9 | `system / Map ←(several Qd paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  5.7% |    892 B |     5 | `Object ←(several Qd paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  1.8% |    280 B |     2 | `system / DescriptorArray ←(several Qd paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  0.9% |    148 B |     1 | `Qd ←.prototype– Up (./node_modules/d3/dist/d3.min.js:2:147114) ←.Up– system / Context ←(several paths)– (GC root)`                                                      |

##### `SVGAnimatedLengthList` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                      |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[8]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[6]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[7]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 18.5% | 2.69 KiB |    43 | `SVGAnimatedLengthList ←[5]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  3.4% |    512 B |     8 | `SVGAnimatedLengthList ←[8]– SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |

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

|    % |  Size | Nodes | Path                                                             |
| ---: | ----: | ----: | ---------------------------------------------------------------- |
| 7.9% | 480 B |     3 | `Error ←.prototype– SuppressedError ←(several paths)– (GC root)` |
| 7.9% | 480 B |     3 | `Error ←.prototype– SuspendError ←(several paths)– (GC root)`    |
| 7.9% | 480 B |     3 | `Error ←.prototype– AggregateError ←(several paths)– (GC root)`  |
| 7.9% | 480 B |     3 | `Error ←.prototype– SyntaxError ←(several paths)– (GC root)`     |
| 7.9% | 480 B |     3 | `Error ←.prototype– TypeError ←(several paths)– (GC root)`       |

##### `Document` (`<unknown>`)

|      % |     Size | Nodes | Path                                   |
| -----: | -------: | ----: | -------------------------------------- |
| 100.0% | 5.64 KiB |     1 | `Document ←(several paths)– (GC root)` |

##### `HTMLDocument` (`<unknown>`)

|     % |     Size | Nodes | Path                                                    |
| ----: | -------: | ----: | ------------------------------------------------------- |
| 98.2% | 5.21 KiB |     2 | `HTMLDocument ←(several paths)– (GC root)`              |
|  1.3% |     72 B |     1 | `system / Map ←(several HTMLDocument paths)– (GC root)` |
|  0.3% |     16 B |     1 | `HTMLDocument ←.155– array`                             |

##### `TypedArray` (`<unknown>`)

|      % |     Size | Nodes | Path                                     |
| -----: | -------: | ----: | ---------------------------------------- |
| 100.0% | 5.23 KiB |    36 | `TypedArray ←(several paths)– (GC root)` |

##### `Date` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                          |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 97.1% | 5.08 KiB |   100 | `Date ←.created– Object ←(several paths)– Object ←.__retained– Window / http://127.0.0.1:52789`                                                               |
|  1.0% |     52 B |     1 | `Date ←.__data__– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
|  1.0% |     52 B |     1 | `Date ←.Xg– system / Context ←(several paths)– (GC root)`                                                                                                     |
|  1.0% |     52 B |     1 | `Date ←.Gg– system / Context ←(several paths)– (GC root)`                                                                                                     |

##### `Map` (`<unknown>`)

|     % |     Size | Nodes | Path                                                    |
| ----: | -------: | ----: | ------------------------------------------------------- |
| 54.8% | 2.81 KiB |     4 | `Map ←(several paths)– (GC root)`                       |
|  9.8% |    512 B |     1 | `Map ←.L– system / Context ←(several paths)– Object`    |
|  9.4% |    492 B |     1 | `Map ←.y– system / Context ←(several paths)– (GC root)` |
|  8.6% |    452 B |     1 | `Map ←._– system / Context ←(several paths)– (GC root)` |
|  5.6% |    292 B |     1 | `Map ←.h– system / Context ←(several paths)– (GC root)` |

##### `Math` (`<unknown>`)

|     % |     Size | Nodes | Path                                           |
| ----: | -------: | ----: | ---------------------------------------------- |
| 35.7% | 1.82 KiB |     1 | `Math ←.Math– Window / ://`                    |
| 35.7% | 1.82 KiB |     1 | `Math ←.Math– Object / `                       |
| 28.6% | 1.46 KiB |     1 | `Math ←.Math– Window / http://127.0.0.1:52789` |
|  0.0% |      0 B |     1 | `trunc ←(several Math paths)– (GC root)`       |
|  0.0% |      0 B |     1 | `tanh ←(several Math paths)– (GC root)`        |

##### `console` (`<unknown>`)

|      % |     Size | Nodes | Path                                            |
| -----: | -------: | ----: | ----------------------------------------------- |
| 100.0% | 4.79 KiB |     3 | `console ←(several paths)– (GC root)`           |
|   0.0% |      0 B |     1 | `context ←(several console paths)– (GC root)`   |
|   0.0% |      0 B |     1 | `timeStamp ←(several console paths)– (GC root)` |
|   0.0% |      0 B |     1 | `timeEnd ←(several console paths)– (GC root)`   |
|   0.0% |      0 B |     1 | `timeLog ←(several console paths)– (GC root)`   |

##### `HTMLElement` (`<unknown>`)

|      % |     Size | Nodes | Path                                      |
| -----: | -------: | ----: | ----------------------------------------- |
| 100.0% | 4.64 KiB |     1 | `HTMLElement ←(several paths)– (GC root)` |

##### `Intl.Locale` (`<unknown>`)

|      % |     Size | Nodes | Path                                                          |
| -----: | -------: | ----: | ------------------------------------------------------------- |
| 100.0% | 4.48 KiB |     3 | `Intl.Locale ←.prototype– Locale ←(several paths)– (GC root)` |
|   0.0% |      0 B |     1 | `getWeekInfo ←(several Intl.Locale paths)– (GC root)`         |
|   0.0% |      0 B |     1 | `getTextInfo ←(several Intl.Locale paths)– (GC root)`         |
|   0.0% |      0 B |     1 | `getTimeZones ←(several Intl.Locale paths)– (GC root)`        |
|   0.0% |      0 B |     1 | `getNumberingSystems ←(several Intl.Locale paths)– (GC root)` |

##### `String` (`<unknown>`)

|      % |     Size | Nodes | Path                                                   |
| -----: | -------: | ----: | ------------------------------------------------------ |
| 100.0% | 4.34 KiB |     3 | `String ←(several paths)– (GC root)`                   |
|   0.0% |      0 B |     1 | `[Symbol.iterator] ←(several String paths)– (GC root)` |
|   0.0% |      0 B |     1 | `valueOf ←(several String paths)– (GC root)`           |
|   0.0% |      0 B |     1 | `toLocaleUpperCase ←(several String paths)– (GC root)` |
|   0.0% |      0 B |     1 | `toLocaleLowerCase ←(several String paths)– (GC root)` |

##### `DataView` (`<unknown>`)

|      % |     Size | Nodes | Path                                                |
| -----: | -------: | ----: | --------------------------------------------------- |
| 100.0% | 4.02 KiB |     3 | `DataView ←(several paths)– (GC root)`              |
|   0.0% |      0 B |     1 | `setBigUint64 ←(several DataView paths)– (GC root)` |
|   0.0% |      0 B |     1 | `getBigUint64 ←(several DataView paths)– (GC root)` |
|   0.0% |      0 B |     1 | `setBigInt64 ←(several DataView paths)– (GC root)`  |
|   0.0% |      0 B |     1 | `getBigInt64 ←(several DataView paths)– (GC root)`  |

##### `ye` (`./node_modules/d3/dist/d3.min.js:2:30261`)

|      % |     Size | Nodes | Path                             |
| -----: | -------: | ----: | -------------------------------- |
| 100.0% | 3.98 KiB |     5 | `ye ←(several paths)– (GC root)` |

##### `SVGAnimatedNumberList` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                      |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 74.1% | 2.69 KiB |    43 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[8]– SVGGElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 13.8% |    512 B |     8 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←(several paths)– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                   |
|  5.2% |    192 B |     3 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[8]– SVGGElement ←[8]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`             |
|  1.7% |     64 B |     1 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  1.7% |     64 B |     1 | `SVGAnimatedNumberList ←[9]– SVGTextElement ←[5]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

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
|  1.7% |     56 B |     1 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←[4]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |
|  1.7% |     56 B |     1 | `SVGAnimatedEnumeration ←[11]– SVGTextElement ←[5]– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                               |

##### `Float64Array` (`<unknown>`)

|     % |  Size | Nodes | Path                                                                                                                       |
| ----: | ----: | ----: | -------------------------------------------------------------------------------------------------------------------------- |
| 13.3% | 368 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.Gh– system / Context ←(several paths)– (GC root)` |
| 13.3% | 368 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.ih– system / Context ←(several paths)– (GC root)` |
| 13.3% | 368 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.rh– system / Context ←(several paths)– (GC root)` |
| 13.3% | 368 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.us– system / Context ←(several paths)– (GC root)` |
| 13.3% | 368 B |     1 | `Float64Array ←._partials– T (./node_modules/d3/dist/d3.min.js:2:3159) ←.as– system / Context ←(several paths)– (GC root)` |

##### `Uint32Array` (`<unknown>`)

|      % |     Size | Nodes | Path                                                             |
| -----: | -------: | ----: | ---------------------------------------------------------------- |
| 100.0% | 2.11 KiB |     1 | `Uint32Array ←.Au– system / Context ←(several paths)– (GC root)` |

##### `Array Iterator` (`<unknown>`)

|      % |  Size | Nodes | Path                                              |
| -----: | ----: | ----: | ------------------------------------------------- |
| 100.0% | 528 B |     3 | `Array Iterator ← (GC root)`                      |
|   0.0% |   0 B |     1 | `next ←(several Array Iterator paths)– (GC root)` |

## Largest functions

Functions with the most instance bytes, including nodes only the instances keep alive.

|    % | Retained |     Self | Instances | Paths | Name          | Location                                    | Example path                                                                                                                                                                                                                   |
| ---: | -------: | -------: | --------: | ----: | ------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1.0% |   31 KiB |     32 B |         1 |     1 | `Su`          | `./node_modules/d3/dist/d3.min.js:2:82035`  | `Su ←.Su– system / Context ←(several paths)– (GC root)`                                                                                                                                                                        |
| 0.8% | 24.4 KiB |    128 B |         4 |     4 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:186157` | `(anonymous) ←.interpolateInferno– Object ←(several paths)– (GC root)`                                                                                                                                                         |
| 0.7% |   23 KiB |     32 B |         1 |     1 | `qu`          | `./node_modules/d3/dist/d3.min.js:2:87903`  | `qu ←(several paths)– (GC root)`                                                                                                                                                                                               |
| 0.7% | 21.6 KiB |     28 B |         1 |     1 | `update`      | `./node_modules/d3/dist/d3.min.js:2:82533`  | `update ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82035) ←.Su– system / Context ←(several paths)– (GC root)`                                                                                        |
| 0.6% | 18.7 KiB |     32 B |         1 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:77113`  | `(anonymous) ←(several paths)– (GC roots)`                                                                                                                                                                                     |
| 0.4% | 12.9 KiB |     32 B |         1 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:231984` | `(anonymous) ←.forceLink– Object ←(several paths)– (GC root)`                                                                                                                                                                  |
| 0.4% | 12.7 KiB |     32 B |         1 |     1 | `Lu`          | `./node_modules/d3/dist/d3.min.js:2:94637`  | `Lu ←.Delaunay– Object ←(several paths)– (GC root)`                                                                                                                                                                            |
| 0.4% |   12 KiB |    864 B |        27 |    27 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:41766`  | `(anonymous) ←.interpolateBrBG– Object ←(several paths)– (GC root)`                                                                                                                                                            |
| 0.4% | 11.4 KiB |     32 B |         1 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:223060` | `(anonymous) ←.contourDensity– Object ←(several paths)– (GC root)`                                                                                                                                                             |
| 0.3% |   11 KiB |     32 B |         1 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:233399` | `(anonymous) ←.forceManyBody– Object ←(several paths)– (GC root)`                                                                                                                                                              |
| 0.3% |   11 KiB |     32 B |         1 |     1 | `Q`           | `./node_modules/d3/dist/d3.min.js:2:6993`   | `Q ←.bin– Object ←(several paths)– (GC root)`                                                                                                                                                                                  |
| 0.3% | 9.69 KiB |     32 B |         1 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:230973` | `(anonymous) ←.forceCollide– Object ←(several paths)– (GC root)`                                                                                                                                                               |
| 0.3% | 9.39 KiB | 2.53 KiB |        81 |    81 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:40205`  | `(anonymous) ←.o– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateSpectral– Object ←(several paths)– (GC root)`                                                                |
| 0.3% | 9.22 KiB | 1.27 KiB |        44 |    21 | `(anonymous)` | `<unknown>`                                 | `(anonymous) ←(several paths)– (GC root)`                                                                                                                                                                                      |
| 0.3% | 8.99 KiB |     32 B |         1 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:235388` | `(anonymous) ←.forceSimulation– Object ←(several paths)– (GC root)`                                                                                                                                                            |
| 0.3% | 8.83 KiB |     84 B |         3 |     1 | `(anonymous)` | `./node_modules/d3/dist/d3.min.js:2:11875`  | `(anonymous) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                               |
| 0.3% | 8.69 KiB |     96 B |         3 |     1 | `l`           | `./node_modules/d3/dist/d3.min.js:2:155044` | `l ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 0.3% |  8.4 KiB |     28 B |         1 |     1 | `_init`       | `./node_modules/d3/dist/d3.min.js:2:94865`  | `_init ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94637) ←.Delaunay– Object ←(several paths)– (GC root)`                                                                                              |
| 0.2% | 7.95 KiB |    864 B |        27 |     9 | `i`           | `./node_modules/d3/dist/d3.min.js:2:159037` | `i ←(several paths)– (GC root)`                                                                                                                                                                                                |
| 0.2% | 7.89 KiB |    448 B |        14 |    14 | `safe`        | `extensions::SafeBuiltins:26:22`            | `safe ←.<symbol extensions::SafeBuiltins::Array>– Window / http://127.0.0.1:52789`                                                                                                                                             |

### Retained nodes

Retained nodes with the largest contribution to each function's retained size.

#### `Su` (`./node_modules/d3/dist/d3.min.js:2:82035`)

|     % |     Self | Retained | Name                                 | Location    | Path                                                                                                                                                                                                                                                                                                                                              |
| ----: | -------: | -------: | ------------------------------------ | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 44.7% | 13.8 KiB | 14.7 KiB | `(instruction stream for update)`    | `<unknown>` | `(instruction stream for update) ←.instruction_stream– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82533) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82035) ←.Su– system / Context ←(several paths)– (GC root)`                                              |
|  8.9% | 2.75 KiB | 2.91 KiB | `system / BytecodeArray`             | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82533) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82035) ←.Su– system / Context ←(several paths)– (GC root)`                                                         |
|  8.1% |  2.5 KiB | 2.71 KiB | `(instruction stream for _legalize)` | `<unknown>` | `(instruction stream for _legalize) ←.instruction_stream– (code for _legalize) ←.trusted_function_data– _legalize ←.shared– _legalize (./node_modules/d3/dist/d3.min.js:2:85298) ←._legalize– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82035) ←.Su– system / Context ←(several paths)– (GC root)`                               |
|  6.2% | 1.93 KiB | 2.22 KiB | `system / FeedbackVector`            | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ←.feedback_cell– update (./node_modules/d3/dist/d3.min.js:2:82533) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82035) ←.Su– system / Context ←(several paths)– (GC root)`                                                                                        |
|  2.8% |    892 B |    892 B | `system / TrustedByteArray`          | `<unknown>` | `system / TrustedByteArray ←.relocation_info– (instruction stream for update) ←.instruction_stream– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82533) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82035) ←.Su– system / Context ←(several paths)– (GC root)` |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:186157`)

|    % |     Self | Retained | Name                 | Location    | Path                                                                                                                                                                                    |
| ---: | -------: | -------: | -------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.1% | 1.01 KiB | 1.01 KiB | `(object elements)`  | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:186157) ←.interpolateViridis– Object ←(several paths)– (GC root)` |
| 4.1% | 1.01 KiB | 1.01 KiB | `(object elements)`  | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:186157) ←.interpolatePlasma– Object ←(several paths)– (GC root)`  |
| 4.1% | 1.01 KiB | 1.01 KiB | `(object elements)`  | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:186157) ←.interpolateMagma– Object ←(several paths)– (GC root)`   |
| 4.1% | 1.01 KiB | 1.01 KiB | `(object elements)`  | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:186157) ←.interpolateInferno– Object ←(several paths)– (GC root)` |
| 0.2% |     56 B |     56 B | `system / ScopeInfo` | `<unknown>` | `system / ScopeInfo ←(several (anonymous) paths)– Object ←(several paths)– (GC root)`                                                                                                   |

#### `qu` (`./node_modules/d3/dist/d3.min.js:2:87903`)

|     % |     Self | Retained | Name                                      | Location    | Path                                                                                                                                                                                                                                                                                                        |
| ----: | -------: | -------: | ----------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 19.8% | 4.56 KiB | 4.91 KiB | `(instruction stream for _init)`          | `<unknown>` | `(instruction stream for _init) ←.instruction_stream– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:88246) ←._init– Object ←.prototype– qu (./node_modules/d3/dist/d3.min.js:2:87903) ←(several paths)– (GC root)`                                    |
| 15.1% | 3.47 KiB | 3.75 KiB | `(instruction stream for _clipSegment)`   | `<unknown>` | `(instruction stream for _clipSegment) ←.instruction_stream– (code for _clipSegment) ←.trusted_function_data– _clipSegment ←.shared– _clipSegment (./node_modules/d3/dist/d3.min.js:2:92064) ←._clipSegment– Object ←.prototype– qu (./node_modules/d3/dist/d3.min.js:2:87903) ←(several paths)– (GC root)` |
| 10.3% | 2.38 KiB | 2.57 KiB | `(instruction stream for render)`         | `<unknown>` | `(instruction stream for render) ←.instruction_stream– (code for render) ←.trusted_function_data– render ←.shared– render (./node_modules/d3/dist/d3.min.js:2:88990) ←.render– Object ←.prototype– qu (./node_modules/d3/dist/d3.min.js:2:87903) ←(several paths)– (GC root)`                               |
|  3.9% |    908 B | 1.02 KiB | `system / BytecodeArray`                  | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:88246) ←._init– Object ←.prototype– qu (./node_modules/d3/dist/d3.min.js:2:87903) ←(several paths)– (GC root)`                                              |
|  3.4% |    800 B |    872 B | `(instruction stream for _renderSegment)` | `<unknown>` | `(instruction stream for _renderSegment) ←.instruction_stream– (code for _renderSegment) ←.code– _renderSegment (./node_modules/d3/dist/d3.min.js:2:90138) ←._renderSegment– Object ←.prototype– qu (./node_modules/d3/dist/d3.min.js:2:87903) ←(several paths)– (GC root)`                                 |

#### `update` (`./node_modules/d3/dist/d3.min.js:2:82533`)

|     % |     Self | Retained | Name                              | Location    | Path                                                                                                                                                                                                                                                                                                                                              |
| ----: | -------: | -------: | --------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 64.0% | 13.8 KiB | 14.7 KiB | `(instruction stream for update)` | `<unknown>` | `(instruction stream for update) ←.instruction_stream– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82533) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82035) ←.Su– system / Context ←(several paths)– (GC root)`                                              |
| 12.7% | 2.75 KiB | 2.91 KiB | `system / BytecodeArray`          | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82533) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82035) ←.Su– system / Context ←(several paths)– (GC root)`                                                         |
|  8.9% | 1.93 KiB | 2.22 KiB | `system / FeedbackVector`         | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ←.feedback_cell– update (./node_modules/d3/dist/d3.min.js:2:82533) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82035) ←.Su– system / Context ←(several paths)– (GC root)`                                                                                        |
|  4.0% |    892 B |    892 B | `system / TrustedByteArray`       | `<unknown>` | `system / TrustedByteArray ←.relocation_info– (instruction stream for update) ←.instruction_stream– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82533) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82035) ←.Su– system / Context ←(several paths)– (GC root)` |
|  3.9% |    872 B |    872 B | `system / TrustedByteArray`       | `<unknown>` | `system / TrustedByteArray ←.bytecode_offset_table– (code for update) ←.trusted_function_data– update ←.shared– update (./node_modules/d3/dist/d3.min.js:2:82533) ←.update– Object ←.prototype– Su (./node_modules/d3/dist/d3.min.js:2:82035) ←.Su– system / Context ←(several paths)– (GC root)`                                                 |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:77113`)

|     % |     Self | Retained | Name                           | Location    | Path                                                                                                                                                                                 |
| ----: | -------: | -------: | ------------------------------ | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 60.6% | 11.3 KiB | 11.5 KiB | `code`                         | `<unknown>` | `code ←.instruction_stream– (code) ←.code– (anonymous) (./node_modules/d3/dist/d3.min.js:2:77113) ←(several paths)– (GC roots)`                                                      |
| 24.6% |  4.6 KiB |  4.6 KiB | `system / TrustedByteArray`    | `<unknown>` | `system / TrustedByteArray ← system / ProtectedFixedArray ←.deoptimization_data– (code) ←.code– (anonymous) (./node_modules/d3/dist/d3.min.js:2:77113) ←(several paths)– (GC roots)` |
| 12.0% | 2.25 KiB | 7.08 KiB | `system / ProtectedFixedArray` | `<unknown>` | `system / ProtectedFixedArray ←.deoptimization_data– (code) ←.code– (anonymous) (./node_modules/d3/dist/d3.min.js:2:77113) ←(several paths)– (GC roots)`                             |
|  1.0% |    196 B |    196 B | `system / TrustedByteArray`    | `<unknown>` | `system / TrustedByteArray ←.relocation_info– code ←.instruction_stream– (code) ←.code– (anonymous) (./node_modules/d3/dist/d3.min.js:2:77113) ←(several paths)– (GC roots)`         |
|  0.9% |    168 B |    168 B | `system / TrustedByteArray`    | `<unknown>` | `system / TrustedByteArray ← system / ProtectedFixedArray ←.deoptimization_data– (code) ←.code– (anonymous) (./node_modules/d3/dist/d3.min.js:2:77113) ←(several paths)– (GC roots)` |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:231984`)

|     % |     Self | Retained | Name                         | Location    | Path                                                                                                                                                                                                                 |
| ----: | -------: | -------: | ---------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 21.4% | 2.75 KiB | 2.95 KiB | `(instruction stream for h)` | `<unknown>` | `(instruction stream for h) ←.instruction_stream– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:231984) ←.forceLink– Object ←(several paths)– (GC root)` |
| 15.3% | 1.97 KiB | 2.14 KiB | `(instruction stream for l)` | `<unknown>` | `(instruction stream for l) ←.instruction_stream– (code for l) ←.trusted_function_data– l ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:231984) ←.forceLink– Object ←(several paths)– (GC root)` |
|  4.6% |    608 B |    660 B | `(instruction stream for d)` | `<unknown>` | `(instruction stream for d) ←.instruction_stream– (code for d) ←.trusted_function_data– d ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:231984) ←.forceLink– Object ←(several paths)– (GC root)` |
|  4.6% |    608 B |    660 B | `(instruction stream for p)` | `<unknown>` | `(instruction stream for p) ←.instruction_stream– (code for p) ←.trusted_function_data– p ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:231984) ←.forceLink– Object ←(several paths)– (GC root)` |
|  3.2% |    424 B |    476 B | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:231984) ←.forceLink– Object ←(several paths)– (GC root)`       |

#### `Lu` (`./node_modules/d3/dist/d3.min.js:2:94637`)

|     % |     Self | Retained | Name                             | Location    | Path                                                                                                                                                                                                                                                                                                                                     |
| ----: | -------: | -------: | -------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 35.9% | 4.56 KiB | 4.95 KiB | `(instruction stream for _init)` | `<unknown>` | `(instruction stream for _init) ←.instruction_stream– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94865) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94637) ←.Delaunay– Object ←(several paths)– (GC root)`                                              |
|  7.2% |    936 B | 1.03 KiB | `system / BytecodeArray`         | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94865) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94637) ←.Delaunay– Object ←(several paths)– (GC root)`                                                        |
|  6.5% |    848 B |    932 B | `system / FeedbackVector`        | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ←.feedback_cell– _init (./node_modules/d3/dist/d3.min.js:2:94865) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94637) ←.Delaunay– Object ←(several paths)– (GC root)`                                                                                     |
|  6.4% |    832 B |    904 B | `(BASELINE instruction stream)`  | `<unknown>` | `(BASELINE instruction stream) ←.instruction_stream– (BASELINE code) ←.trusted_function_data– (shared function info) ←(several paths)– from (./node_modules/d3/dist/d3.min.js:2:94301) ←.from– Lu (./node_modules/d3/dist/d3.min.js:2:94637) ←.Delaunay– Object ←(several paths)– (GC root)`                                             |
|  3.0% |    392 B |    392 B | `system / TrustedByteArray`      | `<unknown>` | `system / TrustedByteArray ←.relocation_info– (instruction stream for _init) ←.instruction_stream– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94865) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94637) ←.Delaunay– Object ←(several paths)– (GC root)` |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:41766`)

|    % | Self | Retained | Name                       | Location    | Path                                                                                                                                                                                                                                                                            |
| ---: | ---: | -------: | -------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.6% | 68 B |     68 B | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←(several (anonymous) paths)– Object ←(several paths)– (GC root)`                                                                                                                                                         |
| 0.4% | 52 B |     52 B | `(object elements)`        | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.o– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateSpectral– Object ←(several paths)– (GC root)` |
| 0.4% | 52 B |     52 B | `(object elements)`        | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.a– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateSpectral– Object ←(several paths)– (GC root)` |
| 0.4% | 52 B |     52 B | `(object elements)`        | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.u– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateSpectral– Object ←(several paths)– (GC root)` |
| 0.4% | 52 B |     52 B | `(object elements)`        | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.o– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateRdYlGn– Object ←(several paths)– (GC root)`   |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:223060`)

|     % |     Self | Retained | Name                         | Location    | Path                                                                                                                                                                                                                                                      |
| ----: | -------: | -------: | ---------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 25.2% | 2.88 KiB | 3.11 KiB | `(instruction stream for h)` | `<unknown>` | `(instruction stream for h) ←.instruction_stream– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:223060) ←.contourDensity– Object ←(several paths)– (GC root)`                                 |
|  5.5% |    648 B |    784 B | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:223060) ←.contourDensity– Object ←(several paths)– (GC root)`                                       |
|  4.1% |    480 B |    532 B | `(instruction stream for v)` | `<unknown>` | `(instruction stream for v) ←.instruction_stream– (code for v) ←.trusted_function_data– v ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:223060) ←.contourDensity– Object ←(several paths)– (GC root)`                                 |
|  4.0% |    464 B |    464 B | `system / FeedbackVector`    | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ← system / ClosureFeedbackCellArray ←.value– system / FeedbackCell ←.feedback_cell– (anonymous) (./node_modules/d3/dist/d3.min.js:2:223060) ←.contourDensity– Object ←(several paths)– (GC root)` |
|  2.5% |    292 B |  2.2 KiB | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.trusted_function_data– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:223060) ←.contourDensity– Object ←(several paths)– (GC root)`                                                           |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:233399`)

|     % |     Self | Retained | Name                         | Location    | Path                                                                                                                                                                                                                     |
| ----: | -------: | -------: | ---------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 23.2% | 2.56 KiB | 2.79 KiB | `(instruction stream for h)` | `<unknown>` | `(instruction stream for h) ←.instruction_stream– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:233399) ←.forceManyBody– Object ←(several paths)– (GC root)` |
| 13.0% | 1.44 KiB | 1.57 KiB | `(instruction stream for l)` | `<unknown>` | `(instruction stream for l) ←.instruction_stream– (code for l) ←.trusted_function_data– l ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:233399) ←.forceManyBody– Object ←(several paths)– (GC root)` |
|  7.6% |    864 B |    924 B | `(instruction stream for f)` | `<unknown>` | `(instruction stream for f) ←.instruction_stream– (code for f) ←.trusted_function_data– f ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:233399) ←.forceManyBody– Object ←(several paths)– (GC root)` |
|  6.8% |    768 B |    828 B | `(instruction stream for s)` | `<unknown>` | `(instruction stream for s) ←.instruction_stream– (code for s) ←.trusted_function_data– s ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:233399) ←.forceManyBody– Object ←(several paths)– (GC root)` |
|  4.7% |    536 B |    596 B | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:233399) ←.forceManyBody– Object ←(several paths)– (GC root)`       |

#### `Q` (`./node_modules/d3/dist/d3.min.js:2:6993`)

|     % |     Self | Retained | Name                         | Location    | Path                                                                                                                                                                                                                                            |
| ----: | -------: | -------: | ---------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 59.5% | 6.56 KiB | 7.03 KiB | `(instruction stream for r)` | `<unknown>` | `(instruction stream for r) ←.instruction_stream– (code for r) ←.trusted_function_data– r ←(several paths)– Q (./node_modules/d3/dist/d3.min.js:2:6993) ←.bin– Object ←(several paths)– (GC root)`                                              |
| 10.5% | 1.16 KiB | 1.29 KiB | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for r) ←.trusted_function_data– r ←(several paths)– Q (./node_modules/d3/dist/d3.min.js:2:6993) ←.bin– Object ←(several paths)– (GC root)`                                                    |
|  7.5% |    852 B |    908 B | `system / FeedbackVector`    | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ← system / ClosureFeedbackCellArray ←.value– system / FeedbackCell ←.feedback_cell– Q (./node_modules/d3/dist/d3.min.js:2:6993) ←.bin– Object ←(several paths)– (GC root)`              |
|  4.3% |    488 B |    488 B | `system / TrustedByteArray`  | `<unknown>` | `system / TrustedByteArray ←.bytecode_offset_table– (code for r) ←.trusted_function_data– r ←(several paths)– Q (./node_modules/d3/dist/d3.min.js:2:6993) ←.bin– Object ←(several paths)– (GC root)`                                            |
|  4.2% |    476 B |    476 B | `system / TrustedByteArray`  | `<unknown>` | `system / TrustedByteArray ←.relocation_info– (instruction stream for r) ←.instruction_stream– (code for r) ←.trusted_function_data– r ←(several paths)– Q (./node_modules/d3/dist/d3.min.js:2:6993) ←.bin– Object ←(several paths)– (GC root)` |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:230973`)

|     % |     Self | Retained | Name                         | Location    | Path                                                                                                                                                                                                                    |
| ----: | -------: | -------: | ---------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.1% | 1.75 KiB | 1.92 KiB | `(instruction stream for g)` | `<unknown>` | `(instruction stream for g) ←.instruction_stream– (code for g) ←.trusted_function_data– g ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:230973) ←.forceCollide– Object ←(several paths)– (GC root)` |
| 17.7% | 1.72 KiB | 1.82 KiB | `(instruction stream for a)` | `<unknown>` | `(instruction stream for a) ←.instruction_stream– (code for a) ←.trusted_function_data– a ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:230973) ←.forceCollide– Object ←(several paths)– (GC root)` |
|  7.7% |    768 B |    844 B | `(instruction stream for u)` | `<unknown>` | `(instruction stream for u) ←.instruction_stream– (code for u) ←.trusted_function_data– u ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:230973) ←.forceCollide– Object ←(several paths)– (GC root)` |
|  7.7% |    768 B |    828 B | `(instruction stream for c)` | `<unknown>` | `(instruction stream for c) ←.instruction_stream– (code for c) ←.trusted_function_data– c ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:230973) ←.forceCollide– Object ←(several paths)– (GC root)` |
|  4.3% |    428 B |    484 B | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for g) ←.trusted_function_data– g ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:230973) ←.forceCollide– Object ←(several paths)– (GC root)`       |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:40205`)

|    % | Self | Retained | Name                | Location    | Path                                                                                                                                                                                                                                                                            |
| ---: | ---: | -------: | ------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.5% | 52 B |     52 B | `(object elements)` | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.u– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateSpectral– Object ←(several paths)– (GC root)` |
| 0.5% | 52 B |     52 B | `(object elements)` | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.a– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateSpectral– Object ←(several paths)– (GC root)` |
| 0.5% | 52 B |     52 B | `(object elements)` | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.o– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateSpectral– Object ←(several paths)– (GC root)` |
| 0.5% | 52 B |     52 B | `(object elements)` | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.u– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateRdYlGn– Object ←(several paths)– (GC root)`   |
| 0.5% | 52 B |     52 B | `(object elements)` | `<unknown>` | `(object elements) ←.elements– Array ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:40205) ←.a– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:41766) ←.interpolateRdYlGn– Object ←(several paths)– (GC root)`   |

#### `(anonymous)` (`<unknown>`)

|     % |     Self | Retained | Name                                                   | Location    | Path                                                                                                                                                                                                |
| ----: | -------: | -------: | ------------------------------------------------------ | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.7% | 1.72 KiB | 1.72 KiB | `(function addPageBinding(type, name, prefix) {\n  …`  | `<unknown>` | `(function addPageBinding(type, name, prefix) {\n  … ←.source– code ←.script– (shared function info) ←(several (anonymous) paths)– Window / http://127.0.0.1:52789`                                 |
|  1.5% |    140 B |    140 B | `system / DescriptorArray`                             | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– (anonymous) ←(several paths)– (GC root)`                                                                                               |
|  1.5% |    140 B |    140 B | `system / DescriptorArray`                             | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– (anonymous) ←(several paths)– (GC root)`                                                                                               |
|  1.5% |    140 B |    140 B | `system / DescriptorArray`                             | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– (anonymous) ←(several paths)– (GC root)`                                                                                               |
|  1.1% |    104 B |    104 B | `(function anonymous(\n) {\nreturn () => typeof glob…` | `<unknown>` | `(function anonymous(\n) {\nreturn () => typeof glob… ←.source– code ←.script– (shared function info) ←.shared– (anonymous) ←.6– array ←.table– Map ←.L– system / Context ←(several paths)– Object` |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:235388`)

|     % |     Self | Retained | Name                         | Location    | Path                                                                                                                                                                                                                       |
| ----: | -------: | -------: | ---------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18.8% | 1.69 KiB | 1.81 KiB | `(instruction stream for h)` | `<unknown>` | `(instruction stream for h) ←.instruction_stream– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:235388) ←.forceSimulation– Object ←(several paths)– (GC root)` |
| 17.4% | 1.56 KiB | 1.71 KiB | `(instruction stream for d)` | `<unknown>` | `(instruction stream for d) ←.instruction_stream– (code for d) ←.trusted_function_data– d ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:235388) ←.forceSimulation– Object ←(several paths)– (GC root)` |
|  3.3% |    304 B | 2.53 KiB | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.trusted_function_data– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:235388) ←.forceSimulation– Object ←(several paths)– (GC root)`                           |
|  3.0% |    276 B |    348 B | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for d) ←.trusted_function_data– d ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:235388) ←.forceSimulation– Object ←(several paths)– (GC root)`       |
|  2.8% |    260 B |    312 B | `system / BytecodeArray`     | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for h) ←.trusted_function_data– h ←(several paths)– (anonymous) (./node_modules/d3/dist/d3.min.js:2:235388) ←.forceSimulation– Object ←(several paths)– (GC root)`       |

#### `(anonymous)` (`./node_modules/d3/dist/d3.min.js:2:11875`)

|    % |  Self | Retained | Name                       | Location    | Path                                                                                                                                                                                                                                                                                                                                   |
| ---: | ----: | -------: | -------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 9.6% | 864 B |    896 B | `code`                     | `<unknown>` | `code ←.instruction_stream– (code) ←(several (anonymous) paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                                                           |
| 9.2% | 832 B |    864 B | `code`                     | `<unknown>` | `code ←.instruction_stream– (code) ←(several (anonymous) paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                                                           |
| 7.4% | 672 B |    704 B | `code`                     | `<unknown>` | `code ←.instruction_stream– (code) ←(several (anonymous) paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                                                           |
| 2.3% | 212 B |    212 B | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– l (./node_modules/d3/dist/d3.min.js:2:155044) ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 2.3% | 212 B |    212 B | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– l (./node_modules/d3/dist/d3.min.js:2:155044) ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

#### `l` (`./node_modules/d3/dist/d3.min.js:2:155044`)

|    % |  Self | Retained | Name                       | Location    | Path                                                                                                                                                                                                                                                                                                                                   |
| ---: | ----: | -------: | -------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 9.7% | 864 B |    896 B | `code`                     | `<unknown>` | `code ←.instruction_stream– (code) ←(several l paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                                                                     |
| 9.4% | 832 B |    864 B | `code`                     | `<unknown>` | `code ←.instruction_stream– (code) ←(several l paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                                                                     |
| 7.6% | 672 B |    704 B | `code`                     | `<unknown>` | `code ←.instruction_stream– (code) ←(several l paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789`                                                                                                                                                                                     |
| 2.4% | 212 B |    212 B | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– l (./node_modules/d3/dist/d3.min.js:2:155044) ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |
| 2.4% | 212 B |    212 B | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– l (./node_modules/d3/dist/d3.min.js:2:155044) ←.t– system / Context ←.context– (anonymous) (./node_modules/d3/dist/d3.min.js:2:11875) ←.__axis– SVGGElement ←(several paths)– SVGSVGElement ←[0]– Array ←.detached– Object ←.__retained– Window / http://127.0.0.1:52789` |

#### `_init` (`./node_modules/d3/dist/d3.min.js:2:94865`)

|     % |     Self | Retained | Name                             | Location    | Path                                                                                                                                                                                                                                                                                                                                     |
| ----: | -------: | -------: | -------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 54.3% | 4.56 KiB | 4.95 KiB | `(instruction stream for _init)` | `<unknown>` | `(instruction stream for _init) ←.instruction_stream– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94865) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94637) ←.Delaunay– Object ←(several paths)– (GC root)`                                              |
| 10.9% |    936 B | 1.03 KiB | `system / BytecodeArray`         | `<unknown>` | `system / BytecodeArray ←.interpreter_data– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94865) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94637) ←.Delaunay– Object ←(several paths)– (GC root)`                                                        |
|  9.9% |    848 B |    932 B | `system / FeedbackVector`        | `<unknown>` | `system / FeedbackVector ←.value– system / FeedbackCell ←.feedback_cell– _init (./node_modules/d3/dist/d3.min.js:2:94865) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94637) ←.Delaunay– Object ←(several paths)– (GC root)`                                                                                     |
|  4.6% |    392 B |    392 B | `system / TrustedByteArray`      | `<unknown>` | `system / TrustedByteArray ←.relocation_info– (instruction stream for _init) ←.instruction_stream– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94865) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94637) ←.Delaunay– Object ←(several paths)– (GC root)` |
|  4.1% |    356 B |    356 B | `system / TrustedByteArray`      | `<unknown>` | `system / TrustedByteArray ←.bytecode_offset_table– (code for _init) ←.trusted_function_data– _init ←.shared– _init (./node_modules/d3/dist/d3.min.js:2:94865) ←._init– Object ←.prototype– Lu (./node_modules/d3/dist/d3.min.js:2:94637) ←.Delaunay– Object ←(several paths)– (GC root)`                                                |

#### `i` (`./node_modules/d3/dist/d3.min.js:2:159037`)

|    % |  Self | Retained | Name                       | Location    | Path                                                                                                                                                                          |
| ---: | ----: | -------: | -------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.0% | 164 B |    164 B | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←(several i paths)– (GC root)`                                                                                          |
| 0.6% |  48 B |     88 B | `(shared function info)`   | `<unknown>` | `(shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:159886) ←.every– i (./node_modules/d3/dist/d3.min.js:2:159037) ←(several paths)– (GC root)` |
| 0.6% |  48 B |     88 B | `(shared function info)`   | `<unknown>` | `(shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:162441) ←.every– i (./node_modules/d3/dist/d3.min.js:2:159037) ←(several paths)– (GC root)` |
| 0.6% |  48 B |     88 B | `(shared function info)`   | `<unknown>` | `(shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:162824) ←.every– i (./node_modules/d3/dist/d3.min.js:2:159037) ←(several paths)– (GC root)` |
| 0.5% |  40 B |    484 B | `system / Map`             | `<unknown>` | `system / Map ←(several i paths)– (GC root)`                                                                                                                                  |

#### `safe` (`extensions::SafeBuiltins:26:22`)

|    % |  Self | Retained | Name                       | Location    | Path                                                                                                                                                                             |
| ---: | ----: | -------: | -------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 5.1% | 416 B |    416 B | `(object properties)`      | `<unknown>` | `(object properties) ←.properties– safe (extensions::SafeBuiltins:26:22) ←.<symbol extensions::SafeBuiltins::Array>– Window / http://127.0.0.1:52789`                            |
| 5.1% | 416 B |    416 B | `(object properties)`      | `<unknown>` | `(object properties) ←.properties– safe (extensions::SafeBuiltins:26:22) ←.<symbol extensions::SafeBuiltins::Array>– Window / ://`                                               |
| 2.2% | 176 B |    176 B | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– safe (extensions::SafeBuiltins:26:22) ←.<symbol extensions::SafeBuiltins::Object>– Window / http://127.0.0.1:52789` |
| 2.2% | 176 B |    176 B | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– safe (extensions::SafeBuiltins:26:22) ←.<symbol extensions::SafeBuiltins::Object>– Window / ://`                    |
| 1.9% | 152 B |    152 B | `system / DescriptorArray` | `<unknown>` | `system / DescriptorArray ←.descriptors– system / Map ←.map– safe (extensions::SafeBuiltins:26:22) ←.<symbol extensions::SafeBuiltins::String>– Window / http://127.0.0.1:52789` |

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
| <0.1% |    480 B |        24 |    24 | `#f7f7f7`                                                | `#f7f7f7 ←[0]– Array ←[4]– Array ←.schemeGreys– Object ←(several paths)– (GC root)`                                                                     |
| <0.1% |    360 B |        18 |    18 | `#fdae61`                                                | `#fdae61 ←[1]– Array ←[4]– Array ←.schemeRdYlBu– Object ←(several paths)– (GC root)`                                                                    |
| <0.1% |    332 B |         1 |     1 | `ROMって楽しんでいる部分もあり無言フォロー多めですすみません…。ツイート数多め・あらぶり多めなの…`     | `ROMって楽しんでいる部分もあり無言フォロー多めですすみません…。ツイート数多め・あらぶり多めなの… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    332 B |         1 |     1 | `アッサム山中の趣味用アカ。当分の間、選挙啓発用としても使っていきます。このアカウントがアッサム山中…`     | `アッサム山中の趣味用アカ。当分の間、選挙啓発用としても使っていきます。このアカウントがアッサム山中… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    332 B |         1 |     1 | `ブリヂストンのスポーツタイヤ「POTENZA」のアカウントです。レースやタイヤの事などをつぶやきま…`     | `ブリヂストンのスポーツタイヤ「POTENZA」のアカウントです。レースやタイヤの事などをつぶやきま… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    328 B |         1 |     1 | `THE SECOND/劇団EXILE/EXILE/二代目JSB ☞KENCHI.AKIRA.青柳翔…`     | `THE SECOND/劇団EXILE/EXILE/二代目JSB ☞KENCHI.AKIRA.青柳翔… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    324 B |         1 |     1 | `ﾟ.＊97line おさらに貢いでる系女子＊.゜                         …`     | `ﾟ.＊97line おさらに貢いでる系女子＊.゜                         … ←(several paths)– (GC root)`                                                                        |
| <0.1% |    312 B |         1 |     1 | `ニコ動で踊り手やってます!!応援本当に嬉しいですありがとうございます!!　ぽっちゃりだけど前向きに…`     | `ニコ動で踊り手やってます!!応援本当に嬉しいですありがとうございます!!　ぽっちゃりだけど前向きに… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    304 B |         1 |     1 | `【無断転載禁止･コピペ禁止・非公式RT禁止】【必読！】⇒ http://t.co/nuUvfUVD…`     | `【無断転載禁止･コピペ禁止・非公式RT禁止】【必読！】⇒ http://t.co/nuUvfUVD… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    300 B |         1 |     1 | `bot遊びと実況が主目的の趣味アカウント。成人済♀。時々TLお騒がせします。リフォ率低いですがＦ／…`     | `bot遊びと実況が主目的の趣味アカウント。成人済♀。時々TLお騒がせします。リフォ率低いですがＦ／… ←(several paths)– (GC root)`                                                                        |
| <0.1% |    300 B |         1 |     1 | `@aym0566x \n\n名前:前田あゆみ\n第一印象:なんか怖っ！\n今の印象:とりあえずキモい。噛み…` | `@aym0566x \n\n名前:前田あゆみ\n第一印象:なんか怖っ！\n今の印象:とりあえずキモい。噛み… ←(several paths)– (GC root)`                                                                    |
| <0.1% |    300 B |        15 |    15 | `#fc8d59`                                                | `#fc8d59 ←[2]– Array ←[4]– Array ←.schemeOrRd– Object ←(several paths)– (GC root)`                                                                      |
| <0.1% |    300 B |        15 |    15 | `#ffffbf`                                                | `#ffffbf ←[1]– Array ←[3]– Array ←.schemeRdYlBu– Object ←(several paths)– (GC root)`                                                                    |
| <0.1% |    296 B |         1 |     1 | `RT @AFmbsk: @samao21718 \n呼び方☞まおちゃん\n呼ばれ方☞あーちゃん\n第一印…`  | `RT @AFmbsk: @samao21718 \n呼び方☞まおちゃん\n呼ばれ方☞あーちゃん\n第一印… ←(several paths)– (GC root)`                                                                     |
| <0.1% |    296 B |         1 |     1 | `ヤー・チャイカ。紫宝勢の末席くらいでQMAやってます。 \n9/13（土）「九州杯」今年も宜しくお願…`    | `ヤー・チャイカ。紫宝勢の末席くらいでQMAやってます。 \n9/13（土）「九州杯」今年も宜しくお願… ←(several paths)– (GC root)`                                                                       |
| <0.1% |    292 B |         1 |     1 | `RT @oen_yakyu: ●継続試合（中京対崇徳）46回～　9時～\n　〈ラジオ中継〉\n　らじる…`   | `RT @oen_yakyu: ●継続試合（中京対崇徳）46回～　9時～\n　〈ラジオ中継〉\n　らじる… ←(several paths)– (GC root)`                                                                      |
| <0.1% |    292 B |         1 |     1 | `湯の街の元勃酩姦なんちゃら大　赤い犬の犬（外資系）　肥後で緑ナンバー屋さん勤め\nくだらないことしか…`    | `湯の街の元勃酩姦なんちゃら大　赤い犬の犬（外資系）　肥後で緑ナンバー屋さん勤め\nくだらないことしか… ←(several paths)– (GC root)`                                                                       |

#### Concatenated string

|     % |  Size | Instances | Paths | Value                   | Example path                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----: | ----: | --------: | ----: | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <0.1% | 140 B |         7 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Pt ←.shared– Pt (./node_modules/d3/dist/d3.min.js:2:12026) ←.Pt– system / Context ←(several paths)– (GC root)`                                                                                                           |
| <0.1% | 120 B |         6 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Pt ←.shared– Pt (./node_modules/d3/dist/d3.min.js:2:12026) ←.Pt– system / Context ←(several paths)– (GC root)`                                                                           |
| <0.1% | 100 B |         5 |     1 | `(concatenated string)` | `(concatenated string) ← system / ScopeInfo ←.name_or_scope_info– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:269658) ←.treemap– Object ←(several paths)– (GC root)`                                                                                                             |
| <0.1% |  80 B |         4 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ← system / ScopeInfo ←.name_or_scope_info– (shared function info) ←(several paths)– (GC root)`                                                                                                                                                                                                                                                            |
| <0.1% |  80 B |         4 |     1 | `(concatenated string)` | `(concatenated string) ← system / ScopeInfo ←.name_or_scope_info– (shared function info) ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                            |
| <0.1% |  80 B |         4 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ← system / ScopeInfo ←.name_or_scope_info– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:269658) ←.treemap– Object ←(several paths)– (GC root)`                                                                             |
| <0.1% |  80 B |         4 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ←.second– (concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Pt ←.shared– Pt (./node_modules/d3/dist/d3.min.js:2:12026) ←.Pt– system / Context ←(several paths)– (GC root)`                                           |
| <0.1% |  60 B |         3 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ←.second– (concatenated string) ←.second– (concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Pt ←.shared– Pt (./node_modules/d3/dist/d3.min.js:2:12026) ←.Pt– system / Context ←(several paths)– (GC root)`           |
| <0.1% |  40 B |         2 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:233399) ←.forceManyBody– Object ←(several paths)– (GC root)`                                                                            |
| <0.1% |  40 B |         2 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                 |
| <0.1% |  40 B |         2 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– yg ←.shared– yg (./node_modules/d3/dist/d3.min.js:2:152882) ←(several paths)– (GC root)`                                                                                                 |
| <0.1% |  40 B |         2 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– yg ←.shared– yg (./node_modules/d3/dist/d3.min.js:2:152882) ←(several paths)– (GC root)`                                                                                                                                 |
| <0.1% |  40 B |         2 |     1 | `(concatenated string)` | `(concatenated string) ← system / ScopeInfo ←.name_or_scope_info– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:218105) ←.arc– Object ←(several paths)– (GC root)`                                                                                                                 |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ←.second– (concatenated string) ←.second– (concatenated string) ←.second– (concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Ym ←.shared– Ym (./node_modules/d3/dist/d3.min.js:2:194383) ←(several paths)– (GC root)` |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ←.second– (concatenated string) ←.second– (concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Ym ←.shared– Ym (./node_modules/d3/dist/d3.min.js:2:194383) ←(several paths)– (GC root)`                                 |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ←.second– (concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Ym ←.shared– Ym (./node_modules/d3/dist/d3.min.js:2:194383) ←(several paths)– (GC root)`                                                                 |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ←.second– (concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Ym ←.shared– Ym (./node_modules/d3/dist/d3.min.js:2:194383) ←(several paths)– (GC root)`                                                                                                 |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ← system / UncompiledDataWithoutPreparseData ←.trusted_function_data– (shared function info) ← (constant pool) ← system / BytecodeArray ←.trusted_function_data– Ym ←.shared– Ym (./node_modules/d3/dist/d3.min.js:2:194383) ←(several paths)– (GC root)`                                                                                                                                 |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ← system / ScopeInfo ←.name_or_scope_info– (shared function info) ←.shared– (anonymous) (./node_modules/d3/dist/d3.min.js:2:226006) ←.curveMonotoneX– Object ←(several paths)– (GC root)`                                                                                                                                                                                                 |
| <0.1% |  20 B |         1 |     1 | `(concatenated string)` | `(concatenated string) ← system / ScopeInfo ←.name_or_scope_info– eachBefore ←.shared– eachBefore (./node_modules/d3/dist/d3.min.js:2:141773) ←.eachBefore– Object ←(several paths)– (GC root)`                                                                                                                                                                                                                  |
