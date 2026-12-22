# Heap snapshot

Held 5.26 MiB over 30,263 nodes and 93,011 edges, including 152 KiB from 524 unreachable nodes.

| Category           |     % |     Size | Nodes |
| ------------------ | ----: | -------: | ----: |
| Native             | 39.1% | 2.06 MiB |   841 |
| Code               | 28.9% | 1.52 MiB | 6,234 |
| Object             |  8.4% |  451 KiB | 2,833 |
| Function           |  7.6% |  411 KiB | 7,074 |
| Array              |  5.6% |  304 KiB | 3,796 |
| String             |  5.2% |  280 KiB | 6,510 |
| Object shape       |  3.7% |  200 KiB | 1,584 |
| Internal           |  1.0% | 53.2 KiB | 1,319 |
| Regular expression |  0.4% | 21.3 KiB |    69 |
| Symbol             | <0.1% |     32 B |     2 |
| Synthetic          | <0.1% |      1 B |     1 |

Paths starting with `./` or `../` are relative to `http://127.0.0.1:52789/`.

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

Constructors with the most instance bytes, excluding referenced nodes.

|     % |     Size | Instances | Constructor        | Location                           |
| ----: | -------: | --------: | ------------------ | ---------------------------------- |
| 15.5% |  837 KiB |         1 | `#document`        | `<unknown>`                        |
| 15.1% |  813 KiB |       127 | `#text`            | `<unknown>`                        |
| 12.7% |  685 KiB |     2,510 | `js::BaseScript`   | `./node_modules/d3/dist/d3.min.js` |
| 10.0% |  540 KiB |       586 | `js::jit::JitCode` | `<unknown>`                        |
|  7.6% |  411 KiB |     7,074 | `Function`         | `<unknown>`                        |
|  5.6% |  303 KiB |     3,779 | `Array`            | `<unknown>`                        |
|  4.6% |  250 KiB |     3,045 | `js::Scope`        | `<unknown>`                        |
|  4.3% |  229 KiB |     1,890 | `Object`           | `<unknown>`                        |
|  3.3% |  177 KiB |       865 | `js::PropMap`      | `<unknown>`                        |
|  2.3% |  124 KiB |        34 | `path`             | `<unknown>`                        |
|  2.0% |  108 KiB |         8 | `ArrayBuffer`      | `<unknown>`                        |
|  1.9% |  100 KiB |       200 | `circle`           | `<unknown>`                        |
|  1.4% | 77.1 KiB |       109 | `rect`             | `<unknown>`                        |
|  1.3% | 68.8 KiB |       157 | `g`                | `<unknown>`                        |
|  0.9% | 49.6 KiB |        33 | `js::BaseScript`   | `self-hosted`                      |
|  0.6% | 34.2 KiB |       396 | `Call`             | `<unknown>`                        |
|  0.6% | 32.8 KiB |       100 | `title`            | `<unknown>`                        |
|  0.6% | 31.9 KiB |        56 | `js::BaseScript`   | `./workload.mjs`                   |
|  0.5% | 29.5 KiB |        58 | `text`             | `<unknown>`                        |
|  0.4% | 21.6 KiB |        46 | `line`             | `<unknown>`                        |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |     Size | Instances | Constructor        | Location    |
| ----: | -------: | --------: | ------------------ | ----------- |
| 15.5% |  837 KiB |         1 | `#document`        | `<unknown>` |
| 15.1% |  813 KiB |       127 | `#text`            | `<unknown>` |
|  2.3% |  124 KiB |        34 | `path`             | `<unknown>` |
|  1.9% |  100 KiB |       200 | `circle`           | `<unknown>` |
|  1.4% | 77.1 KiB |       109 | `rect`             | `<unknown>` |
|  1.3% | 68.8 KiB |       157 | `g`                | `<unknown>` |
|  0.6% | 32.8 KiB |       100 | `title`            | `<unknown>` |
|  0.5% | 29.5 KiB |        58 | `text`             | `<unknown>` |
|  0.4% | 21.6 KiB |        46 | `line`             | `<unknown>` |
| <0.1% | 1.34 KiB |         3 | `SCRIPT`           | `<unknown>` |
| <0.1% |    544 B |         1 | `svg`              | `<unknown>` |
| <0.1% |    240 B |         1 | `BODY`             | `<unknown>` |
| <0.1% |    176 B |         1 | `html`             | `<unknown>` |
| <0.1% |    144 B |         1 | `HEAD`             | `<unknown>` |
| <0.1% |    144 B |         1 | `HTML`             | `<unknown>` |
| <0.1% |     40 B |         1 | `WindowProperties` | `<unknown>` |

##### Code

|     % |     Size | Instances | Constructor        | Location                           |
| ----: | -------: | --------: | ------------------ | ---------------------------------- |
| 12.7% |  685 KiB |     2,510 | `js::BaseScript`   | `./node_modules/d3/dist/d3.min.js` |
| 10.0% |  540 KiB |       586 | `js::jit::JitCode` | `<unknown>`                        |
|  4.6% |  250 KiB |     3,045 | `js::Scope`        | `<unknown>`                        |
|  0.9% | 49.6 KiB |        33 | `js::BaseScript`   | `self-hosted`                      |
|  0.6% | 31.9 KiB |        56 | `js::BaseScript`   | `./workload.mjs`                   |
| <0.1% |    232 B |         3 | `ScriptSource`     | `<unknown>`                        |
| <0.1% |    104 B |         1 | `Module`           | `<unknown>`                        |

##### Object

|     % |     Size | Instances | Constructor            | Location    |
| ----: | -------: | --------: | ---------------------- | ----------- |
|  4.3% |  229 KiB |     1,890 | `Object`               | `<unknown>` |
|  2.0% |  108 KiB |         8 | `ArrayBuffer`          | `<unknown>` |
|  0.4% | 20.3 KiB |       200 | `SVGCircleElement`     | `<unknown>` |
|  0.3% | 15.1 KiB |       149 | `SVGGElement`          | `<unknown>` |
|  0.2% | 11.1 KiB |       109 | `SVGRectElement`       | `<unknown>` |
|  0.2% | 10.2 KiB |       100 | `SVGTitleElement`      | `<unknown>` |
|  0.2% | 9.02 KiB |       105 | `Date`                 | `<unknown>` |
|  0.1% | 6.63 KiB |         1 | `Window`               | `<unknown>` |
|  0.1% | 6.42 KiB |        14 | `Map`                  | `<unknown>` |
|  0.1% | 5.89 KiB |        58 | `SVGTextElement`       | `<unknown>` |
|  0.1% | 5.24 KiB |        55 | `Arguments`            | `<unknown>` |
|  0.1% | 4.67 KiB |        46 | `SVGLineElement`       | `<unknown>` |
|  0.1% | 3.15 KiB |        31 | `SVGPathElement`       | `<unknown>` |
| <0.1% | 2.04 KiB |         1 | `DocumentPrototype`    | `<unknown>` |
| <0.1% | 2.02 KiB |         1 | `ElementPrototype`     | `<unknown>` |
| <0.1% | 2.02 KiB |         1 | `HTMLElementPrototype` | `<unknown>` |
| <0.1% | 1.02 KiB |         1 | `SVGElementPrototype`  | `<unknown>` |
| <0.1% |    552 B |         1 | `String`               | `<unknown>` |
| <0.1% |    536 B |         1 | `Date.prototype`       | `<unknown>` |
| <0.1% |    536 B |         1 | `Math`                 | `<unknown>` |

##### Function

|    % |    Size | Instances | Constructor | Location    |
| ---: | ------: | --------: | ----------- | ----------- |
| 7.6% | 411 KiB |     7,074 | `Function`  | `<unknown>` |

##### Array

|     % |    Size | Instances | Constructor      | Location    |
| ----: | ------: | --------: | ---------------- | ----------- |
|  5.6% | 303 KiB |     3,779 | `Array`          | `<unknown>` |
| <0.1% |   784 B |        10 | `Float64Array`   | `<unknown>` |
| <0.1% |   216 B |         3 | `Uint32Array`    | `<unknown>` |
| <0.1% |   144 B |         2 | `Array Iterator` | `<unknown>` |
| <0.1% |    72 B |         1 | `Int32Array`     | `<unknown>` |
| <0.1% |    56 B |         1 | `Float32Array`   | `<unknown>` |

##### Object shape

|    % |     Size | Instances | Constructor     | Location    |
| ---: | -------: | --------: | --------------- | ----------- |
| 3.3% |  177 KiB |       865 | `js::PropMap`   | `<unknown>` |
| 0.4% | 19.1 KiB |       578 | `js::Shape`     | `<unknown>` |
| 0.1% |  3.3 KiB |       141 | `js::BaseShape` | `<unknown>` |

##### Internal

|     % |     Size | Instances | Constructor               | Location    |
| ----: | -------: | --------: | ------------------------- | ----------- |
|  0.6% | 34.2 KiB |       396 | `Call`                    | `<unknown>` |
|  0.3% | 13.5 KiB |       866 | `js::GetterSetter`        | `<unknown>` |
|  0.1% | 4.09 KiB |        40 | `LexicalEnvironment`      | `<unknown>` |
| <0.1% | 1.35 KiB |        15 | `JIT ShapeList`           | `<unknown>` |
| <0.1% |     72 B |         1 | `ModuleEnvironmentObject` | `<unknown>` |
| <0.1% |     40 B |         1 | `DebuggerDebuggeeLink`    | `<unknown>` |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's self size.

##### `#document` (`<unknown>`)

|      % |    Size | Nodes | Path                                       |
| -----: | ------: | ----: | ------------------------------------------ |
| 100.0% | 837 KiB |     1 | `#document ←.Reflected Node– HTMLDocument` |

##### `#text` (`<unknown>`)

|     % |     Size | Nodes | Path                                                    |
| ----: | -------: | ----: | ------------------------------------------------------- |
| 97.0% |  788 KiB |     1 | `#text ←Child Node– SCRIPT ←(several paths)– (GC root)` |
|  2.6% | 20.9 KiB |   100 | `#text ←Child Node– title ←(several paths)– (GC root)`  |
|  0.5% |  3.8 KiB |    26 | `#text ←Child Node– text ←(several paths)– (GC root)`   |

##### `js::BaseScript` (`./node_modules/d3/dist/d3.min.js`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                           |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 63.9% |  438 KiB | 1,560 | `js::BaseScript ←(several paths)– (GC root)`                                                                                                                                                                                                   |
| 25.6% |  175 KiB |   750 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                  |
|  3.8% | 26.3 KiB |   153 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
|  3.1% | 21.1 KiB |    10 | `js::BaseScript ← (GC root)`                                                                                                                                                                                                                   |
|  2.7% | 18.4 KiB |     3 | `js::BaseScript ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                                                                                     |

##### `js::jit::JitCode` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                                |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 31.7% |  171 KiB |    99 | `js::jit::JitCode ←baseline-method– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                  |
| 14.1% | 76.2 KiB |    35 | `js::jit::JitCode ←baseline-method– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
|  7.0% | 37.6 KiB |   124 | `js::jit::JitCode ←(several paths)– (GC root)`                                                                                                                                                                      |
|  6.4% | 34.4 KiB |    13 | `js::jit::JitCode ←method– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                           |
|  5.3% | 28.7 KiB |    17 | `js::jit::JitCode ←baseline-method– js::BaseScript (self-hosted) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                         |

##### `Function` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                       |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 31.9% |  131 KiB | 2,140 | `Function ←(several paths)– (GC root)`                                                                                                                                                                     |
| 10.0% |   41 KiB |   750 | `Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                  |
|  3.6% | 14.9 KiB |   238 | `Function (unreachable)`                                                                                                                                                                                   |
|  2.0% | 8.37 KiB |   153 | `Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
|  0.4% | 1.82 KiB |    30 | `Function ← (GC root)`                                                                                                                                                                                     |

##### `Array` (`<unknown>`)

|    % |     Size | Nodes | Path                                                                                                       |
| ---: | -------: | ----: | ---------------------------------------------------------------------------------------------------------- |
| 6.7% | 20.4 KiB |    23 | `Array ←[0]– Array ←[0]– Array ←.coordinates– Object ←.__data__– SVGPathElement`                           |
| 2.9% | 8.91 KiB |    31 | `Array (unreachable)`                                                                                      |
| 2.8% | 8.59 KiB |   100 | `Array ←.symbols– Object ←.entities– Object ←(several paths)– (GC root)`                                   |
| 2.8% | 8.47 KiB |   100 | `Array ←.urls– Object ←.description– Object ←.entities– Object ←.user– Object ←(several paths)– (GC root)` |
| 2.8% | 8.38 KiB |   100 | `Array ←.hashtags– Object ←(several paths)– (GC root)`                                                     |

##### `js::Scope` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                         |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 56.0% |  140 KiB | 1,764 | `js::Scope ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                                                                                                                   |
| 24.1% | 60.1 KiB |   813 | `js::Scope ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                  |
| 10.2% | 25.4 KiB |   154 | `js::Scope ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                      |
|  5.1% | 12.7 KiB |   167 | `js::Scope ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
|  1.1% | 2.69 KiB |    25 | `js::Scope ←script-gcthing– js::BaseScript (self-hosted) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                                                                                                          |

##### `Object` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                           |
| ----: | -------: | ----: | ------------------------------------------------------------------------------ |
| 25.8% |   59 KiB |   342 | `Object ←(several paths)– (GC root)`                                           |
| 17.4% | 39.8 KiB |   100 | `Object ←.user– Object ←(several paths)– (GC root)`                            |
| 12.7% | 29.1 KiB |    73 | `Object ←.user– Object ←.retweeted_status– Object ←(several paths)– (GC root)` |
|  8.7% |   20 KiB |    73 | `Object ←.retweeted_status– Object ←(several paths)– (GC root)`                |
|  4.6% | 10.5 KiB |   104 | `Object (unreachable)`                                                         |

##### `js::PropMap` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                             |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------ |
| 29.8% | 52.8 KiB |   122 | `js::PropMap ←propertymap– js::Shape ←(several paths)– (GC root)`                                |
| 12.9% | 22.9 KiB |   165 | `js::PropMap ←PropMapTable map– js::PropMap ←propertymap– js::Shape ←(several paths)– (GC root)` |
| 10.0% | 17.7 KiB |   108 | `js::PropMap ←(several paths)– (GC root)`                                                        |
|  4.6% |  8.2 KiB |     1 | `js::PropMap ←propertymap– js::Shape ←.shape– Window`                                            |
|  2.7% | 4.75 KiB |    36 | `js::PropMap ←PropMapTable map– js::PropMap ←propertymap– js::Shape ←.shape– Window`             |

##### `path` (`<unknown>`)

|     % |     Size | Nodes | Path                                                |
| ----: | -------: | ----: | --------------------------------------------------- |
| 66.7% | 82.7 KiB |    31 | `path ←(several paths)– (GC root)`                  |
| 33.3% | 41.2 KiB |     3 | `path ←Child Node– svg ←(several paths)– (GC root)` |

##### `ArrayBuffer` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                    |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 96.5% |  104 KiB |     1 | `ArrayBuffer (unreachable)`                                                                                                                             |
|  1.9% | 2.05 KiB |     1 | `ArrayBuffer ←.**UNKNOWN SLOT 0**– Uint32Array ←.Au– LexicalEnvironment ←(several paths)– (GC root)`                                                    |
|  0.3% |    312 B |     1 | `ArrayBuffer ←.**UNKNOWN SLOT 0**– Float64Array ←._partials– Object ←.Gh– Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)` |
|  0.3% |    312 B |     1 | `ArrayBuffer ←.**UNKNOWN SLOT 0**– Float64Array ←._partials– Object ←.as– Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)` |
|  0.3% |    312 B |     1 | `ArrayBuffer ←.**UNKNOWN SLOT 0**– Float64Array ←._partials– Object ←.ih– Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)` |

##### `circle` (`<unknown>`)

|      % |    Size | Nodes | Path                                 |
| -----: | ------: | ----: | ------------------------------------ |
| 100.0% | 100 KiB |   200 | `circle ←(several paths)– (GC root)` |

##### `rect` (`<unknown>`)

|      % |     Size | Nodes | Path                               |
| -----: | -------: | ----: | ---------------------------------- |
| 100.0% | 77.1 KiB |   109 | `rect ←(several paths)– (GC root)` |

##### `g` (`<unknown>`)

|      % |     Size | Nodes | Path                            |
| -----: | -------: | ----: | ------------------------------- |
| 100.0% | 68.8 KiB |   157 | `g ←(several paths)– (GC root)` |

##### `js::BaseScript` (`self-hosted`)

|     % |     Size | Nodes | Path                                                                                                         |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------ |
| 82.0% | 40.7 KiB |    23 | `js::BaseScript ←.JSFunction script– Function ←(several paths)– (GC root)`                                   |
|  6.3% | 3.14 KiB |     3 | `js::BaseScript ←.JSFunction script– Function`                                                               |
|  5.9% | 2.91 KiB |     1 | `js::BaseScript ← (GC root)`                                                                                 |
|  3.4% | 1.69 KiB |     1 | `js::BaseScript ←.JSFunction script– Function ←.FlattenIntoArray– Object ←.global-intrinsics-holder– Window` |
|  1.5% |    752 B |     1 | `js::BaseScript ←.JSFunction script– Function ←.isFinite– Window`                                            |

##### `Call` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                           |
| ----: | -------: | ----: | ------------------------------------------------------------------------------ |
| 24.3% | 8.31 KiB |     4 | `Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)` |
| 18.2% |  6.2 KiB |    82 | `Call (unreachable)`                                                           |
|  6.2% | 2.11 KiB |    22 | `Call ←(several paths)– (GC root)`                                             |
|  3.0% | 1.03 KiB |    12 | `Call ←(several paths)– Object ←(several paths)– (GC root)`                    |
|  2.7% |    936 B |    15 | `Call ←.native_func_or_env– Function ←(several paths)– (GC root)`              |

##### `title` (`<unknown>`)

|      % |     Size | Nodes | Path                                |
| -----: | -------: | ----: | ----------------------------------- |
| 100.0% | 32.8 KiB |   100 | `title ←(several paths)– (GC root)` |

##### `js::BaseScript` (`./workload.mjs`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                       |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 34.4% |   11 KiB |    17 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)` |
| 27.4% | 8.73 KiB |     1 | `js::BaseScript ←(several paths)– (GC root)`                                                                                                                                                               |
| 22.8% | 7.28 KiB |    16 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                                                |
| 12.9% | 4.13 KiB |    20 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                  |
|  2.1% |    672 B |     1 | `js::BaseScript ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                                                 |

##### `text` (`<unknown>`)

|      % |     Size | Nodes | Path                               |
| -----: | -------: | ----: | ---------------------------------- |
| 100.0% | 29.5 KiB |    58 | `text ←(several paths)– (GC root)` |

##### `line` (`<unknown>`)

|      % |     Size | Nodes | Path                               |
| -----: | -------: | ----: | ---------------------------------- |
| 100.0% | 21.6 KiB |    46 | `line ←(several paths)– (GC root)` |

##### `SVGCircleElement` (`<unknown>`)

|      % |     Size | Nodes | Path                           |
| -----: | -------: | ----: | ------------------------------ |
| 100.0% | 20.3 KiB |   200 | `SVGCircleElement ← (GC root)` |

##### `js::Shape` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                    |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 45.2% | 8.64 KiB |   252 | `js::Shape ←(several paths)– (GC root)`                                                                                                                                                                                                 |
|  6.9% | 1.31 KiB |    42 | `js::Shape ←scope env shape– js::Scope ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                  |
|  4.7% |    928 B |    29 | `js::Shape ←.shape– Function ←(several paths)– (GC root)`                                                                                                                                                                               |
|  4.1% |    800 B |    25 | `js::Shape ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                                              |
|  2.9% |    576 B |    18 | `js::Shape ←scope env shape– js::Scope ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |

##### `SVGGElement` (`<unknown>`)

|      % |     Size | Nodes | Path                      |
| -----: | -------: | ----: | ------------------------- |
| 100.0% | 15.1 KiB |   149 | `SVGGElement ← (GC root)` |

##### `js::GetterSetter` (`<unknown>`)

|    % |  Size | Nodes | Path                                                                      |
| ---: | ----: | ----: | ------------------------------------------------------------------------- |
| 1.3% | 176 B |    11 | `js::GetterSetter ←(several paths)– (GC root)`                            |
| 0.8% | 112 B |     7 | `js::GetterSetter ←.**SYMBOL KEY**– Function ←(several paths)– (GC root)` |
| 0.1% |  16 B |     1 | `js::GetterSetter ←.**SYMBOL KEY**– TypedArrayPrototype`                  |
| 0.1% |  16 B |     1 | `js::GetterSetter ←.InstallTrigger– Window`                               |
| 0.1% |  16 B |     1 | `js::GetterSetter ←.URL– DocumentPrototype`                               |

##### `SVGRectElement` (`<unknown>`)

|      % |     Size | Nodes | Path                         |
| -----: | -------: | ----: | ---------------------------- |
| 100.0% | 11.1 KiB |   109 | `SVGRectElement ← (GC root)` |

##### `SVGTitleElement` (`<unknown>`)

|      % |     Size | Nodes | Path                          |
| -----: | -------: | ----: | ----------------------------- |
| 100.0% | 10.2 KiB |   100 | `SVGTitleElement ← (GC root)` |

##### `Date` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                          |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 95.2% | 8.59 KiB |   100 | `Date ←.created– Object ←(several paths)– (GC root)`                                                                                                                                                                                                                                                          |
|  1.9% |    176 B |     2 | `Date ←Call [kind: cacheir-object, ops: LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardIsNumber TimeClip NewDateObjectResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
|  1.0% |     88 B |     1 | `Date ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                            |
|  1.0% |     88 B |     1 | `Date ←.Gg– LexicalEnvironment ←(several paths)– (GC root)`                                                                                                                                                                                                                                                   |
|  1.0% |     88 B |     1 | `Date ←.Xg– LexicalEnvironment ←(several paths)– (GC root)`                                                                                                                                                                                                                                                   |

##### `Window` (`<unknown>`)

|      % |     Size | Nodes | Path                 |
| -----: | -------: | ----: | -------------------- |
| 100.0% | 6.63 KiB |     1 | `Window ← (GC root)` |

##### `Map` (`<unknown>`)

|     % |     Size | Nodes | Path                                               |
| ----: | -------: | ----: | -------------------------------------------------- |
| 27.1% | 1.74 KiB |     5 | `Map (unreachable)`                                |
| 19.3% | 1.24 KiB |     1 | `Map ←.**UNKNOWN SLOT 1**– EventCounts`            |
| 10.8% |    712 B |     1 | `Map ←._– Call ←(several paths)– (GC root)`        |
| 10.8% |    712 B |     1 | `Map ←.y– Call ←(several paths)– (GC root)`        |
|  7.2% |    472 B |     1 | `Map ←.hashtagCounts– Object ←.__retained– Window` |

##### `SVGTextElement` (`<unknown>`)

|      % |     Size | Nodes | Path                         |
| -----: | -------: | ----: | ---------------------------- |
| 100.0% | 5.89 KiB |    58 | `SVGTextElement ← (GC root)` |

##### `Arguments` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                        |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------- |
| 36.8% | 1.93 KiB |    19 | `Arguments ←.arguments– Call ←(several paths)– (GC root)`                                                                   |
| 27.4% | 1.44 KiB |    16 | `Arguments (unreachable)`                                                                                                   |
| 15.5% |    832 B |     8 | `Arguments ←.arguments– Call ←(several paths)– Object ←(several paths)– (GC root)`                                          |
|  4.9% |    264 B |     3 | `Arguments ←.arguments– Call ←.native_func_or_env– Function ←.t– Call ←.native_func_or_env– Function ←.__axis– SVGGElement` |
|  2.8% |    152 B |     1 | `Arguments ←.arguments– Call ←(several paths)– Function ←.t– Call ←.native_func_or_env– Function ←.__axis– SVGGElement`     |

##### `SVGLineElement` (`<unknown>`)

|      % |     Size | Nodes | Path                         |
| -----: | -------: | ----: | ---------------------------- |
| 100.0% | 4.67 KiB |    46 | `SVGLineElement ← (GC root)` |

##### `LexicalEnvironment` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                           |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------- |
| 35.3% | 1.45 KiB |     5 | `LexicalEnvironment ←(several paths)– (GC root)`                                                               |
| 27.5% | 1.13 KiB |    14 | `LexicalEnvironment (unreachable)`                                                                             |
|  3.4% |    144 B |     2 | `LexicalEnvironment ←.enclosing_environment– Call ←.native_func_or_env– Function ←(several paths)– (GC root)`  |
|  2.9% |    120 B |     1 | `LexicalEnvironment ←(several paths)– Function ←.t– Call ←.native_func_or_env– Function ←.__axis– SVGGElement` |
|  2.1% |     88 B |     1 | `LexicalEnvironment ←.native_func_or_env– Function ←.bisectCenter– Object ←(several paths)– (GC root)`         |

##### `js::BaseShape` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                           |
| ----: | -------: | ----: | ------------------------------------------------------------------------------ |
| 31.2% | 1.03 KiB |    44 | `js::BaseShape ←base– js::Shape ←(several paths)– (GC root)`                   |
| 16.3% |    552 B |    23 | `js::BaseShape ←(several paths)– (GC root)`                                    |
|  3.5% |    120 B |     5 | `js::BaseShape ←base– js::Shape ←.shape– Function ←(several paths)– (GC root)` |
|  2.1% |     72 B |     3 | `js::BaseShape ←base– js::Shape`                                               |
|  2.1% |     72 B |     3 | `js::BaseShape ←base– js::Shape ←.shape– Object ←(several paths)– (GC root)`   |

##### `SVGPathElement` (`<unknown>`)

|      % |     Size | Nodes | Path                         |
| -----: | -------: | ----: | ---------------------------- |
| 100.0% | 3.15 KiB |    31 | `SVGPathElement ← (GC root)` |

##### `DocumentPrototype` (`<unknown>`)

|      % |     Size | Nodes | Path                            |
| -----: | -------: | ----: | ------------------------------- |
| 100.0% | 2.04 KiB |     1 | `DocumentPrototype ← (GC root)` |

##### `ElementPrototype` (`<unknown>`)

|      % |     Size | Nodes | Path                           |
| -----: | -------: | ----: | ------------------------------ |
| 100.0% | 2.02 KiB |     1 | `ElementPrototype ← (GC root)` |

##### `HTMLElementPrototype` (`<unknown>`)

|      % |     Size | Nodes | Path                               |
| -----: | -------: | ----: | ---------------------------------- |
| 100.0% | 2.02 KiB |     1 | `HTMLElementPrototype ← (GC root)` |

##### `JIT ShapeList` (`<unknown>`)

|     % |  Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                        |
| ----: | ----: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 44.5% | 616 B |     7 | `JIT ShapeList ←GetProp [kind: cacheir-object, ops: GuardToObject GuardMultipleShapesToOffset LoadDynamicSlotFromOffsetResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                             |
| 23.7% | 328 B |     3 | `JIT ShapeList ←GetProp [kind: cacheir-object, ops: GuardToObject GuardMultipleShapes LoadObject GuardObjectFuseProperty CheckWeakValueResultForDynamicSlot UncheckedLoadWeakObjectResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
| 19.1% | 264 B |     3 | `JIT ShapeList ←GetProp [kind: cacheir-object, ops: GuardToObject GuardMultipleShapes LoadFixedSlotResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                                                                                                  |
| 12.7% | 176 B |     2 | `JIT ShapeList ←GetProp [kind: cacheir-object, ops: GuardToObject GuardMultipleShapes LoadObject GuardObjectFuseProperty CheckWeakValueResultForFixedSlot UncheckedLoadWeakObjectResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                    |

##### `SCRIPT` (`<unknown>`)

|     % |    Size | Nodes | Path                                                   |
| ----: | ------: | ----: | ------------------------------------------------------ |
| 73.3% | 1,008 B |     2 | `SCRIPT ←Child Node– HEAD ←(several paths)– (GC root)` |
| 26.7% |   368 B |     1 | `SCRIPT ←(several paths)– (GC root)`                   |

##### `SVGElementPrototype` (`<unknown>`)

|      % |     Size | Nodes | Path                                              |
| -----: | -------: | ----: | ------------------------------------------------- |
| 100.0% | 1.02 KiB |     1 | `SVGElementPrototype ←(several paths)– (GC root)` |

##### `Float64Array` (`<unknown>`)

|     % |  Size | Nodes | Path                                                                |
| ----: | ----: | ----: | ------------------------------------------------------------------- |
| 19.4% | 152 B |     1 | `Float64Array ←.mu– LexicalEnvironment ←(several paths)– (GC root)` |
| 15.3% | 120 B |     1 | `Float64Array ←.bu– LexicalEnvironment ←(several paths)– (GC root)` |
| 11.2% |  88 B |     1 | `Float64Array ←._u– LexicalEnvironment ←(several paths)– (GC root)` |
| 11.2% |  88 B |     1 | `Float64Array ←.wu– LexicalEnvironment ←(several paths)– (GC root)` |
|  7.1% |  56 B |     1 | `Float64Array ←.xu– LexicalEnvironment ←(several paths)– (GC root)` |

##### `String` (`<unknown>`)

|      % |  Size | Nodes | Path                 |
| -----: | ----: | ----: | -------------------- |
| 100.0% | 552 B |     1 | `String ← (GC root)` |

##### `svg` (`<unknown>`)

|      % |  Size | Nodes | Path                              |
| -----: | ----: | ----: | --------------------------------- |
| 100.0% | 544 B |     1 | `svg ←(several paths)– (GC root)` |

##### `Date.prototype` (`<unknown>`)

|      % |  Size | Nodes | Path                                         |
| -----: | ----: | ----: | -------------------------------------------- |
| 100.0% | 536 B |     1 | `Date.prototype ←(several paths)– (GC root)` |

##### `Math` (`<unknown>`)

|      % |  Size | Nodes | Path               |
| -----: | ----: | ----: | ------------------ |
| 100.0% | 536 B |     1 | `Math ← (GC root)` |

##### `BODY` (`<unknown>`)

|      % |  Size | Nodes | Path                                                 |
| -----: | ----: | ----: | ---------------------------------------------------- |
| 100.0% | 240 B |     1 | `BODY ←Child Node– HTML ←(several paths)– (GC root)` |

##### `ScriptSource` (`<unknown>`)

|      % |  Size | Nodes | Path                                       |
| -----: | ----: | ----: | ------------------------------------------ |
| 100.0% | 232 B |     3 | `ScriptSource ←(several paths)– (GC root)` |

##### `Uint32Array` (`<unknown>`)

|     % | Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----: | ---: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 40.7% | 88 B |     1 | `Uint32Array ←Call [kind: cacheir-object, ops: LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardToInt32 NewTypedArrayFromLengthResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                      |
| 33.3% | 72 B |     1 | `Uint32Array ←Call [kind: cacheir-object, ops: LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardToObject GuardShape GuardHasAttachedArrayBuffer GuardFuse LoadArgumentFixedSlot GuardToInt32 Int32ToIntPtr LoadArgumentFixedSlot GuardToInt32 Int32ToIntPtr TypedArraySubarrayResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
| 25.9% | 56 B |     1 | `Uint32Array ←.Au– LexicalEnvironment ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                        |

##### `html` (`<unknown>`)

|      % |  Size | Nodes | Path                                                         |
| -----: | ----: | ----: | ------------------------------------------------------------ |
| 100.0% | 176 B |     1 | `html ←Child Node– #document ←.Reflected Node– HTMLDocument` |

##### `HEAD` (`<unknown>`)

|      % |  Size | Nodes | Path                               |
| -----: | ----: | ----: | ---------------------------------- |
| 100.0% | 144 B |     1 | `HEAD ←(several paths)– (GC root)` |

##### `HTML` (`<unknown>`)

|      % |  Size | Nodes | Path                               |
| -----: | ----: | ----: | ---------------------------------- |
| 100.0% | 144 B |     1 | `HTML ←(several paths)– (GC root)` |

##### `Array Iterator` (`<unknown>`)

|     % | Size | Nodes | Path                                                                                                                                   |
| ----: | ---: | ----: | -------------------------------------------------------------------------------------------------------------------------------------- |
| 61.1% | 88 B |     1 | `Array Iterator ← (GC root)`                                                                                                           |
| 38.9% | 56 B |     1 | `Array Iterator ←Call [kind: cacheir-object, ops: NewArrayIteratorResult]– js::BaseScript (self-hosted) ←.JSFunction script– Function` |

##### `Module` (`<unknown>`)

|      % |  Size | Nodes | Path                 |
| -----: | ----: | ----: | -------------------- |
| 100.0% | 104 B |     1 | `Module ← (GC root)` |

##### `Int32Array` (`<unknown>`)

|      % | Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                     |
| -----: | ---: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 72 B |     1 | `Int32Array ←Call [kind: cacheir-object, ops: LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardToObject GuardShape GuardHasAttachedArrayBuffer GuardFuse LoadArgumentFixedSlot GuardToInt32 Int32ToIntPtr LoadArgumentFixedSlot GuardToInt32 Int32ToIntPtr TypedArraySubarrayResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |

##### `ModuleEnvironmentObject` (`<unknown>`)

|      % | Size | Nodes | Path                                                  |
| -----: | ---: | ----: | ----------------------------------------------------- |
| 100.0% | 72 B |     1 | `ModuleEnvironmentObject ←(several paths)– (GC root)` |

##### `Float32Array` (`<unknown>`)

|      % | Size | Nodes | Path                         |
| -----: | ---: | ----: | ---------------------------- |
| 100.0% | 56 B |     1 | `Float32Array (unreachable)` |

##### `WindowProperties` (`<unknown>`)

|      % | Size | Nodes | Path                           |
| -----: | ---: | ----: | ------------------------------ |
| 100.0% | 40 B |     1 | `WindowProperties ← (GC root)` |

##### `DebuggerDebuggeeLink` (`<unknown>`)

|      % | Size | Nodes | Path                                                                  |
| -----: | ---: | ----: | --------------------------------------------------------------------- |
| 100.0% | 40 B |     1 | `DebuggerDebuggeeLink ←.proxy target– Proxy ←.realm debugger– Window` |

### Retained size

Constructors with the most instance bytes, including nodes only the instances keep alive.

|     % |     Size | Instances | Constructor        | Location                           |
| ----: | -------: | --------: | ------------------ | ---------------------------------- |
| 39.0% | 2.05 MiB |     7,074 | `Function`         | `<unknown>`                        |
| 29.1% | 1.53 MiB |     2,510 | `js::BaseScript`   | `./node_modules/d3/dist/d3.min.js` |
| 15.6% |  837 KiB |         1 | `HTMLDocument`     | `<unknown>`                        |
| 15.6% |  837 KiB |         1 | `#document`        | `<unknown>`                        |
| 15.1% |  813 KiB |       127 | `#text`            | `<unknown>`                        |
| 14.7% |  789 KiB |         3 | `SCRIPT`           | `<unknown>`                        |
| 14.1% |  761 KiB |     1,890 | `Object`           | `<unknown>`                        |
| 10.0% |  540 KiB |       586 | `js::jit::JitCode` | `<unknown>`                        |
|  6.7% |  360 KiB |     3,779 | `Array`            | `<unknown>`                        |
|  4.9% |  263 KiB |     3,045 | `js::Scope`        | `<unknown>`                        |
|  3.8% |  202 KiB |       578 | `js::Shape`        | `<unknown>`                        |
|  3.4% |  182 KiB |       865 | `js::PropMap`      | `<unknown>`                        |
|  3.2% |  174 KiB |       396 | `Call`             | `<unknown>`                        |
|  2.6% |  138 KiB |        31 | `SVGPathElement`   | `<unknown>`                        |
|  2.3% |  124 KiB |        34 | `path`             | `<unknown>`                        |
|  2.2% |  118 KiB |        33 | `js::BaseScript`   | `self-hosted`                      |
|  2.0% |  108 KiB |         8 | `ArrayBuffer`      | `<unknown>`                        |
|  1.9% |  100 KiB |       200 | `circle`           | `<unknown>`                        |
|  1.8% | 95.4 KiB |       866 | `js::GetterSetter` | `<unknown>`                        |
|  1.4% | 77.1 KiB |       109 | `rect`             | `<unknown>`                        |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Native

|     % |     Size | Instances | Constructor        | Location    |
| ----: | -------: | --------: | ------------------ | ----------- |
| 15.6% |  837 KiB |         1 | `#document`        | `<unknown>` |
| 15.1% |  813 KiB |       127 | `#text`            | `<unknown>` |
| 14.7% |  789 KiB |         3 | `SCRIPT`           | `<unknown>` |
|  2.3% |  124 KiB |        34 | `path`             | `<unknown>` |
|  1.9% |  100 KiB |       200 | `circle`           | `<unknown>` |
|  1.4% | 77.1 KiB |       109 | `rect`             | `<unknown>` |
|  1.3% | 68.8 KiB |       157 | `g`                | `<unknown>` |
|  1.0% | 53.7 KiB |       100 | `title`            | `<unknown>` |
|  0.8% | 41.8 KiB |         1 | `svg`              | `<unknown>` |
|  0.6% | 33.3 KiB |        58 | `text`             | `<unknown>` |
|  0.4% | 21.6 KiB |        46 | `line`             | `<unknown>` |
| <0.1% | 1.13 KiB |         1 | `HEAD`             | `<unknown>` |
| <0.1% |    384 B |         1 | `HTML`             | `<unknown>` |
| <0.1% |    240 B |         1 | `BODY`             | `<unknown>` |
| <0.1% |    176 B |         1 | `html`             | `<unknown>` |
| <0.1% |     96 B |         1 | `WindowProperties` | `<unknown>` |

##### Code

|     % |     Size | Instances | Constructor        | Location                           |
| ----: | -------: | --------: | ------------------ | ---------------------------------- |
| 29.1% | 1.53 MiB |     2,510 | `js::BaseScript`   | `./node_modules/d3/dist/d3.min.js` |
| 10.0% |  540 KiB |       586 | `js::jit::JitCode` | `<unknown>`                        |
|  4.9% |  263 KiB |     3,045 | `js::Scope`        | `<unknown>`                        |
|  2.2% |  118 KiB |        33 | `js::BaseScript`   | `self-hosted`                      |
|  1.2% | 62.2 KiB |        56 | `js::BaseScript`   | `./workload.mjs`                   |
| <0.1% |    288 B |         3 | `ScriptSource`     | `<unknown>`                        |
| <0.1% |    256 B |         1 | `Module`           | `<unknown>`                        |

##### Object

|     % |     Size | Instances | Constructor                | Location    |
| ----: | -------: | --------: | -------------------------- | ----------- |
| 15.6% |  837 KiB |         1 | `HTMLDocument`             | `<unknown>` |
| 14.1% |  761 KiB |     1,890 | `Object`                   | `<unknown>` |
|  2.6% |  138 KiB |        31 | `SVGPathElement`           | `<unknown>` |
|  2.0% |  108 KiB |         8 | `ArrayBuffer`              | `<unknown>` |
|  1.4% | 76.6 KiB |         1 | `Window`                   | `<unknown>` |
|  0.6% | 30.5 KiB |       200 | `SVGCircleElement`         | `<unknown>` |
|  0.5% | 28.8 KiB |       109 | `SVGRectElement`           | `<unknown>` |
|  0.5% | 24.7 KiB |         1 | `DocumentPrototype`        | `<unknown>` |
|  0.5% | 24.6 KiB |         1 | `HTMLElementPrototype`     | `<unknown>` |
|  0.4% | 24.1 KiB |       149 | `SVGGElement`              | `<unknown>` |
|  0.3% |   15 KiB |         1 | `ElementPrototype`         | `<unknown>` |
|  0.3% | 14.6 KiB |         1 | `SVGElementPrototype`      | `<unknown>` |
|  0.2% | 10.2 KiB |       100 | `SVGTitleElement`          | `<unknown>` |
|  0.2% | 9.02 KiB |       105 | `Date`                     | `<unknown>` |
|  0.2% | 8.58 KiB |        14 | `Map`                      | `<unknown>` |
|  0.1% | 6.27 KiB |        58 | `SVGTextElement`           | `<unknown>` |
|  0.1% | 5.95 KiB |         1 | `Date.prototype`           | `<unknown>` |
|  0.1% |  5.3 KiB |        55 | `Arguments`                | `<unknown>` |
|  0.1% | 4.98 KiB |         1 | `HTMLBodyElementPrototype` | `<unknown>` |
|  0.1% | 4.73 KiB |        46 | `SVGLineElement`           | `<unknown>` |

##### Function

|     % |     Size | Instances | Constructor | Location    |
| ----: | -------: | --------: | ----------- | ----------- |
| 39.0% | 2.05 MiB |     7,074 | `Function`  | `<unknown>` |

##### Array

|     % |     Size | Instances | Constructor      | Location    |
| ----: | -------: | --------: | ---------------- | ----------- |
|  6.7% |  360 KiB |     3,779 | `Array`          | `<unknown>` |
| <0.1% | 2.47 KiB |        10 | `Float64Array`   | `<unknown>` |
| <0.1% | 2.27 KiB |         3 | `Uint32Array`    | `<unknown>` |
| <0.1% |    200 B |         2 | `Array Iterator` | `<unknown>` |
| <0.1% |     72 B |         1 | `Int32Array`     | `<unknown>` |
| <0.1% |     56 B |         1 | `Float32Array`   | `<unknown>` |

##### Object shape

|    % |    Size | Instances | Constructor     | Location    |
| ---: | ------: | --------: | --------------- | ----------- |
| 3.8% | 202 KiB |       578 | `js::Shape`     | `<unknown>` |
| 3.4% | 182 KiB |       865 | `js::PropMap`   | `<unknown>` |
| 0.1% | 3.3 KiB |       141 | `js::BaseShape` | `<unknown>` |

##### Internal

|     % |     Size | Instances | Constructor               | Location    |
| ----: | -------: | --------: | ------------------------- | ----------- |
|  3.2% |  174 KiB |       396 | `Call`                    | `<unknown>` |
|  1.8% | 95.4 KiB |       866 | `js::GetterSetter`        | `<unknown>` |
|  1.4% | 72.9 KiB |        40 | `LexicalEnvironment`      | `<unknown>` |
| <0.1% | 1.46 KiB |        15 | `JIT ShapeList`           | `<unknown>` |
| <0.1% |     72 B |         1 | `ModuleEnvironmentObject` | `<unknown>` |
| <0.1% |     40 B |         1 | `DebuggerDebuggeeLink`    | `<unknown>` |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's retained size.

##### `Function` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                       |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 63.7% | 1.31 MiB | 1,560 | `js::BaseScript ←(several Function paths)– (GC root)`                                                                                                                                                      |
| 22.9% |  480 KiB |   750 | `Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                  |
| 14.4% |  302 KiB | 2,140 | `Function ←(several paths)– (GC root)`                                                                                                                                                                     |
|  3.2% | 67.7 KiB |   153 | `Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
|  2.4% | 50.1 KiB |     1 | `js::BaseScript ←(several Function paths)– (GC root)`                                                                                                                                                      |

##### `js::BaseScript` (`./node_modules/d3/dist/d3.min.js`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                           |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 85.3% | 1.31 MiB | 1,560 | `js::BaseScript ←(several paths)– (GC root)`                                                                                                                                                                                                   |
| 26.9% |  422 KiB |   750 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                  |
|  8.2% |  128 KiB | 1,566 | `Function ←(several js::BaseScript paths)– (GC root)`                                                                                                                                                                                          |
|  3.7% | 57.8 KiB |   153 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
|  3.0% | 47.4 KiB |    10 | `js::BaseScript ← (GC root)`                                                                                                                                                                                                                   |

##### `HTMLDocument` (`<unknown>`)

|      % |    Size | Nodes | Path                       |
| -----: | ------: | ----: | -------------------------- |
| 100.0% | 837 KiB |     1 | `HTMLDocument ← (GC root)` |

##### `#document` (`<unknown>`)

|      % |    Size | Nodes | Path                                       |
| -----: | ------: | ----: | ------------------------------------------ |
| 100.0% | 837 KiB |     1 | `#document ←.Reflected Node– HTMLDocument` |

##### `#text` (`<unknown>`)

|     % |     Size | Nodes | Path                                                    |
| ----: | -------: | ----: | ------------------------------------------------------- |
| 97.0% |  788 KiB |     1 | `#text ←Child Node– SCRIPT ←(several paths)– (GC root)` |
|  2.6% | 20.9 KiB |   100 | `#text ←Child Node– title ←(several paths)– (GC root)`  |
|  0.5% |  3.8 KiB |    26 | `#text ←Child Node– text ←(several paths)– (GC root)`   |

##### `SCRIPT` (`<unknown>`)

|     % |    Size | Nodes | Path                                                   |
| ----: | ------: | ----: | ------------------------------------------------------ |
| 99.9% | 788 KiB |     1 | `SCRIPT ←(several paths)– (GC root)`                   |
|  0.1% | 1,008 B |     2 | `SCRIPT ←Child Node– HEAD ←(several paths)– (GC root)` |

##### `Object` (`<unknown>`)

|     % |    Size | Nodes | Path                                                            |
| ----: | ------: | ----: | --------------------------------------------------------------- |
| 71.4% | 543 KiB |   342 | `Object ←(several paths)– (GC root)`                            |
| 17.7% | 134 KiB |    28 | `Object ←.__data__– SVGPathElement`                             |
| 16.2% | 123 KiB |   100 | `Object ←.user– Object ←(several paths)– (GC root)`             |
| 14.7% | 112 KiB |    73 | `Object ←.retweeted_status– Object ←(several paths)– (GC root)` |
|  7.2% |  55 KiB |   100 | `Object ←.entities– Object ←(several paths)– (GC root)`         |

##### `js::jit::JitCode` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                                |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 31.7% |  171 KiB |    99 | `js::jit::JitCode ←baseline-method– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                  |
| 14.1% | 76.2 KiB |    35 | `js::jit::JitCode ←baseline-method– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
|  7.0% | 37.6 KiB |   124 | `js::jit::JitCode ←(several paths)– (GC root)`                                                                                                                                                                      |
|  6.4% | 34.4 KiB |    13 | `js::jit::JitCode ←method– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                           |
|  5.3% | 28.7 KiB |    17 | `js::jit::JitCode ←baseline-method– js::BaseScript (self-hosted) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                         |

##### `Array` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                             |
| ----: | -------: | ----: | -------------------------------------------------------------------------------- |
| 36.8% |  133 KiB |    23 | `Array ←.coordinates– Object ←.__data__– SVGPathElement`                         |
| 32.2% |  116 KiB |    23 | `Array ←[0]– Array ←.coordinates– Object ←.__data__– SVGPathElement`             |
| 31.9% |  115 KiB |    23 | `Array ←[0]– Array ←[0]– Array ←.coordinates– Object ←.__data__– SVGPathElement` |
|  4.8% | 17.3 KiB |   100 | `Array ←.user_mentions– Object ←.entities– Object ←(several paths)– (GC root)`   |
|  4.0% | 14.5 KiB |     1 | `Array ←[1]– Array ←.coordinates– Object ←.__data__– SVGPathElement`             |

##### `js::Scope` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                         |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 55.0% |  145 KiB | 1,764 | `js::Scope ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                                                                                                                   |
| 23.8% | 62.7 KiB |   813 | `js::Scope ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                  |
| 10.2% | 26.9 KiB |   154 | `js::Scope ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                      |
|  5.1% | 13.3 KiB |   167 | `js::Scope ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
|  1.0% | 2.69 KiB |    25 | `js::Scope ←script-gcthing– js::BaseScript (self-hosted) ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                                                                                                          |

##### `js::Shape` (`<unknown>`)

|     % |     Size | Nodes | Path                                                           |
| ----: | -------: | ----: | -------------------------------------------------------------- |
| 52.4% |  106 KiB |   252 | `js::Shape ←(several paths)– (GC root)`                        |
|  9.4% |   19 KiB |   108 | `js::PropMap ←(several js::Shape paths)– (GC root)`            |
|  6.5% | 13.2 KiB |     1 | `js::Shape ←.shape– Window`                                    |
|  3.3% | 6.77 KiB |     1 | `js::Shape ←.shape– Object ←.global-intrinsics-holder– Window` |
|  2.7% | 5.48 KiB |     1 | `js::Shape ←.shape– HTMLElementPrototype`                      |

##### `js::PropMap` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                            |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------- |
| 52.9% | 96.2 KiB |   122 | `js::PropMap ←propertymap– js::Shape ←(several paths)– (GC root)`                                                               |
| 12.6% | 22.9 KiB |   165 | `js::PropMap ←PropMapTable map– js::PropMap ←propertymap– js::Shape ←(several paths)– (GC root)`                                |
| 11.2% | 20.4 KiB |    24 | `js::PropMap ←propmap_previous– js::PropMap ←propertymap– js::Shape ←(several paths)– (GC root)`                                |
| 10.4% |   19 KiB |   108 | `js::PropMap ←(several paths)– (GC root)`                                                                                       |
|  9.2% | 16.7 KiB |     2 | `js::PropMap ←propmap_previous– js::PropMap ←propmap_previous– js::PropMap ←propertymap– js::Shape ←(several paths)– (GC root)` |

##### `Call` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                           |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------- |
| 34.5% | 60.1 KiB |     4 | `Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)`                 |
| 12.0% | 20.9 KiB |    22 | `Call ←(several paths)– (GC root)`                                                             |
|  5.0% | 8.63 KiB |     3 | `Call ←.native_func_or_env– Function ←.__axis– SVGGElement`                                    |
|  4.6% | 8.09 KiB |     1 | `Call ←.native_func_or_env– Function ←.interpolatePlasma– Object ←(several paths)– (GC root)`  |
|  4.6% | 8.05 KiB |     1 | `Call ←.native_func_or_env– Function ←.interpolateViridis– Object ←(several paths)– (GC root)` |

##### `SVGPathElement` (`<unknown>`)

|      % |    Size | Nodes | Path                         |
| -----: | ------: | ----: | ---------------------------- |
| 100.0% | 138 KiB |    31 | `SVGPathElement ← (GC root)` |

##### `path` (`<unknown>`)

|     % |     Size | Nodes | Path                                                |
| ----: | -------: | ----: | --------------------------------------------------- |
| 66.7% | 82.7 KiB |    31 | `path ←(several paths)– (GC root)`                  |
| 33.3% | 41.2 KiB |     3 | `path ←Child Node– svg ←(several paths)– (GC root)` |

##### `js::BaseScript` (`self-hosted`)

|     % |     Size | Nodes | Path                                                                                                         |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------ |
| 81.4% | 95.8 KiB |    23 | `js::BaseScript ←.JSFunction script– Function ←(several paths)– (GC root)`                                   |
|  6.2% | 7.25 KiB |     3 | `js::BaseScript ←.JSFunction script– Function`                                                               |
|  5.1% | 6.04 KiB |     1 | `js::BaseScript ← (GC root)`                                                                                 |
|  2.9% | 3.46 KiB |     1 | `js::BaseScript ←.JSFunction script– Function ←.FlattenIntoArray– Object ←.global-intrinsics-holder– Window` |
|  2.4% | 2.84 KiB |    10 | `js::jit::JitCode ←(several js::BaseScript paths)– (GC root)`                                                |

##### `ArrayBuffer` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                    |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 96.5% |  104 KiB |     1 | `ArrayBuffer (unreachable)`                                                                                                                             |
|  1.9% | 2.05 KiB |     1 | `ArrayBuffer ←.**UNKNOWN SLOT 0**– Uint32Array ←.Au– LexicalEnvironment ←(several paths)– (GC root)`                                                    |
|  0.3% |    312 B |     1 | `ArrayBuffer ←.**UNKNOWN SLOT 0**– Float64Array ←._partials– Object ←.Gh– Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)` |
|  0.3% |    312 B |     1 | `ArrayBuffer ←.**UNKNOWN SLOT 0**– Float64Array ←._partials– Object ←.as– Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)` |
|  0.3% |    312 B |     1 | `ArrayBuffer ←.**UNKNOWN SLOT 0**– Float64Array ←._partials– Object ←.ih– Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)` |

##### `circle` (`<unknown>`)

|      % |    Size | Nodes | Path                                 |
| -----: | ------: | ----: | ------------------------------------ |
| 100.0% | 100 KiB |   200 | `circle ←(several paths)– (GC root)` |

##### `js::GetterSetter` (`<unknown>`)

|    % |     Size | Nodes | Path                                                                      |
| ---: | -------: | ----: | ------------------------------------------------------------------------- |
| 1.3% | 1.27 KiB |    11 | `js::GetterSetter ←(several paths)– (GC root)`                            |
| 0.2% |    200 B |     7 | `js::GetterSetter ←.**SYMBOL KEY**– Function ←(several paths)– (GC root)` |
| 0.1% |    128 B |     1 | `js::GetterSetter ←.InstallTrigger– Window`                               |
| 0.1% |    128 B |     1 | `js::GetterSetter ←.accessKey– HTMLElementPrototype`                      |
| 0.1% |    128 B |     1 | `js::GetterSetter ←.adoptedStyleSheets– DocumentPrototype`                |

##### `rect` (`<unknown>`)

|      % |     Size | Nodes | Path                               |
| -----: | -------: | ----: | ---------------------------------- |
| 100.0% | 77.1 KiB |   109 | `rect ←(several paths)– (GC root)` |

##### `Window` (`<unknown>`)

|      % |     Size | Nodes | Path                 |
| -----: | -------: | ----: | -------------------- |
| 100.0% | 76.6 KiB |     1 | `Window ← (GC root)` |

##### `LexicalEnvironment` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                           |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------- |
| 95.2% | 69.4 KiB |     5 | `LexicalEnvironment ←(several paths)– (GC root)`                                                               |
|  1.5% | 1.13 KiB |    14 | `LexicalEnvironment (unreachable)`                                                                             |
|  0.6% |    448 B |     1 | `LexicalEnvironment ←(several paths)– Function ←.t– Call ←.native_func_or_env– Function ←.__axis– SVGGElement` |
|  0.4% |    312 B |     1 | `LexicalEnvironment ←.native_func_or_env– Function ←.bisectCenter– Object ←(several paths)– (GC root)`         |
|  0.4% |    288 B |     4 | `Function ←(several LexicalEnvironment paths)– (GC root)`                                                      |

##### `g` (`<unknown>`)

|      % |     Size | Nodes | Path                            |
| -----: | -------: | ----: | ------------------------------- |
| 100.0% | 68.8 KiB |   157 | `g ←(several paths)– (GC root)` |

##### `js::BaseScript` (`./workload.mjs`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                       |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 80.5% | 50.1 KiB |     1 | `js::BaseScript ←(several paths)– (GC root)`                                                                                                                                                               |
| 62.6% | 38.9 KiB |    16 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)`                                                                                |
| 33.7% |   21 KiB |    17 | `js::BaseScript ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./workload.mjs) ←(several paths)– (GC root)` |
| 17.0% | 10.6 KiB |     3 | `Function ←(several js::BaseScript paths)– (GC root)`                                                                                                                                                      |
| 16.6% | 10.3 KiB |     1 | `js::BaseScript ←.JSFunction script– Function ←(several paths)– (GC root)`                                                                                                                                 |

##### `title` (`<unknown>`)

|      % |     Size | Nodes | Path                                |
| -----: | -------: | ----: | ----------------------------------- |
| 100.0% | 53.7 KiB |   100 | `title ←(several paths)– (GC root)` |

##### `svg` (`<unknown>`)

|      % |     Size | Nodes | Path                              |
| -----: | -------: | ----: | --------------------------------- |
| 100.0% | 41.8 KiB |     1 | `svg ←(several paths)– (GC root)` |

##### `text` (`<unknown>`)

|      % |     Size | Nodes | Path                               |
| -----: | -------: | ----: | ---------------------------------- |
| 100.0% | 33.3 KiB |    58 | `text ←(several paths)– (GC root)` |

##### `SVGCircleElement` (`<unknown>`)

|      % |     Size | Nodes | Path                           |
| -----: | -------: | ----: | ------------------------------ |
| 100.0% | 30.5 KiB |   200 | `SVGCircleElement ← (GC root)` |

##### `SVGRectElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                |
| ----: | -------: | ----: | --------------------------------------------------- |
| 54.3% | 15.6 KiB |   111 | `Object ←(several SVGRectElement paths)– (GC root)` |
| 45.7% | 13.1 KiB |   109 | `SVGRectElement ← (GC root)`                        |

##### `DocumentPrototype` (`<unknown>`)

|      % |     Size | Nodes | Path                            |
| -----: | -------: | ----: | ------------------------------- |
| 100.0% | 24.7 KiB |     1 | `DocumentPrototype ← (GC root)` |

##### `HTMLElementPrototype` (`<unknown>`)

|      % |     Size | Nodes | Path                               |
| -----: | -------: | ----: | ---------------------------------- |
| 100.0% | 24.6 KiB |     1 | `HTMLElementPrototype ← (GC root)` |

##### `SVGGElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                |
| ----: | -------: | ----: | --------------------------------------------------- |
| 99.4% | 23.9 KiB |   149 | `SVGGElement ← (GC root)`                           |
|  0.6% |    136 B |     1 | `js::Shape ←(several SVGGElement paths)– (GC root)` |

##### `line` (`<unknown>`)

|      % |     Size | Nodes | Path                               |
| -----: | -------: | ----: | ---------------------------------- |
| 100.0% | 21.6 KiB |    46 | `line ←(several paths)– (GC root)` |

##### `ElementPrototype` (`<unknown>`)

|      % |   Size | Nodes | Path                           |
| -----: | -----: | ----: | ------------------------------ |
| 100.0% | 15 KiB |     1 | `ElementPrototype ← (GC root)` |

##### `SVGElementPrototype` (`<unknown>`)

|      % |     Size | Nodes | Path                                              |
| -----: | -------: | ----: | ------------------------------------------------- |
| 100.0% | 14.6 KiB |     1 | `SVGElementPrototype ←(several paths)– (GC root)` |

##### `SVGTitleElement` (`<unknown>`)

|      % |     Size | Nodes | Path                          |
| -----: | -------: | ----: | ----------------------------- |
| 100.0% | 10.2 KiB |   100 | `SVGTitleElement ← (GC root)` |

##### `Date` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                          |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 95.2% | 8.59 KiB |   100 | `Date ←.created– Object ←(several paths)– (GC root)`                                                                                                                                                                                                                                                          |
|  1.9% |    176 B |     2 | `Date ←Call [kind: cacheir-object, ops: LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardIsNumber TimeClip NewDateObjectResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
|  1.0% |     88 B |     1 | `Date ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                            |
|  1.0% |     88 B |     1 | `Date ←.Gg– LexicalEnvironment ←(several paths)– (GC root)`                                                                                                                                                                                                                                                   |
|  1.0% |     88 B |     1 | `Date ←.Xg– LexicalEnvironment ←(several paths)– (GC root)`                                                                                                                                                                                                                                                   |

##### `Map` (`<unknown>`)

|     % |     Size | Nodes | Path                                               |
| ----: | -------: | ----: | -------------------------------------------------- |
| 26.5% | 2.27 KiB |     1 | `Map ←.**UNKNOWN SLOT 1**– EventCounts`            |
| 20.3% | 1.74 KiB |     5 | `Map (unreachable)`                                |
| 12.1% | 1.04 KiB |     1 | `Map ←.y– Call ←(several paths)– (GC root)`        |
| 11.7% | 1.01 KiB |     1 | `Map ←._– Call ←(several paths)– (GC root)`        |
| 10.0% |    880 B |     1 | `Map ←.hashtagCounts– Object ←.__retained– Window` |

##### `SVGTextElement` (`<unknown>`)

|     % |  Size | Nodes | Path                                               |
| ----: | ----: | ----: | -------------------------------------------------- |
| 95.6% | 6 KiB |    58 | `SVGTextElement ← (GC root)`                       |
|  4.4% | 280 B |     5 | `Array ←(several SVGTextElement paths)– (GC root)` |

##### `Date.prototype` (`<unknown>`)

|      % |     Size | Nodes | Path                                         |
| -----: | -------: | ----: | -------------------------------------------- |
| 100.0% | 5.95 KiB |     1 | `Date.prototype ←(several paths)– (GC root)` |

##### `Arguments` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                        |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------- |
| 36.4% | 1.93 KiB |    19 | `Arguments ←.arguments– Call ←(several paths)– (GC root)`                                                                   |
| 27.1% | 1.44 KiB |    16 | `Arguments (unreachable)`                                                                                                   |
| 15.3% |    832 B |     8 | `Arguments ←.arguments– Call ←(several paths)– Object ←(several paths)– (GC root)`                                          |
|  4.9% |    264 B |     3 | `Arguments ←.arguments– Call ←.native_func_or_env– Function ←.t– Call ←.native_func_or_env– Function ←.__axis– SVGGElement` |
|  2.8% |    152 B |     1 | `Arguments ←.arguments– Call ←(several paths)– Function ←.t– Call ←.native_func_or_env– Function ←.__axis– SVGGElement`     |

##### `HTMLBodyElementPrototype` (`<unknown>`)

|      % |     Size | Nodes | Path                                                       |
| -----: | -------: | ----: | ---------------------------------------------------------- |
| 100.0% | 4.98 KiB |     1 | `HTMLBodyElementPrototype ←.protoAndIfaceCache[i]– Window` |

##### `SVGLineElement` (`<unknown>`)

|     % |     Size | Nodes | Path                                                   |
| ----: | -------: | ----: | ------------------------------------------------------ |
| 98.8% | 4.67 KiB |    46 | `SVGLineElement ← (GC root)`                           |
|  1.2% |     56 B |     1 | `js::Shape ←(several SVGLineElement paths)– (GC root)` |

##### `js::BaseShape` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                           |
| ----: | -------: | ----: | ------------------------------------------------------------------------------ |
| 31.2% | 1.03 KiB |    44 | `js::BaseShape ←base– js::Shape ←(several paths)– (GC root)`                   |
| 16.3% |    552 B |    23 | `js::BaseShape ←(several paths)– (GC root)`                                    |
|  3.5% |    120 B |     5 | `js::BaseShape ←base– js::Shape ←.shape– Function ←(several paths)– (GC root)` |
|  2.1% |     72 B |     3 | `js::BaseShape ←base– js::Shape`                                               |
|  2.1% |     72 B |     3 | `js::BaseShape ←base– js::Shape ←.shape– Object ←(several paths)– (GC root)`   |

##### `Float64Array` (`<unknown>`)

|     % |  Size | Nodes | Path                                                                                                                  |
| ----: | ----: | ----: | --------------------------------------------------------------------------------------------------------------------- |
| 14.6% | 368 B |     1 | `Float64Array ←._partials– Object ←.Gh– Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)` |
| 14.6% | 368 B |     1 | `Float64Array ←._partials– Object ←.as– Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)` |
| 14.6% | 368 B |     1 | `Float64Array ←._partials– Object ←.ih– Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)` |
| 14.6% | 368 B |     1 | `Float64Array ←._partials– Object ←.rh– Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)` |
| 14.6% | 368 B |     1 | `Float64Array ←._partials– Object ←.us– Call ←.enclosing_environment– LexicalEnvironment ←(several paths)– (GC root)` |

##### `Uint32Array` (`<unknown>`)

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 93.1% | 2.11 KiB |     1 | `Uint32Array ←.Au– LexicalEnvironment ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                        |
|  3.8% |     88 B |     1 | `Uint32Array ←Call [kind: cacheir-object, ops: LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardToInt32 NewTypedArrayFromLengthResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                      |
|  3.1% |     72 B |     1 | `Uint32Array ←Call [kind: cacheir-object, ops: LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardToObject GuardShape GuardHasAttachedArrayBuffer GuardFuse LoadArgumentFixedSlot GuardToInt32 Int32ToIntPtr LoadArgumentFixedSlot GuardToInt32 Int32ToIntPtr TypedArraySubarrayResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |

##### `JIT ShapeList` (`<unknown>`)

|     % |  Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                        |
| ----: | ----: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 41.2% | 616 B |     7 | `JIT ShapeList ←GetProp [kind: cacheir-object, ops: GuardToObject GuardMultipleShapesToOffset LoadDynamicSlotFromOffsetResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                             |
| 21.9% | 328 B |     3 | `JIT ShapeList ←GetProp [kind: cacheir-object, ops: GuardToObject GuardMultipleShapes LoadObject GuardObjectFuseProperty CheckWeakValueResultForDynamicSlot UncheckedLoadWeakObjectResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←.JSFunction script– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
| 17.6% | 264 B |     3 | `JIT ShapeList ←GetProp [kind: cacheir-object, ops: GuardToObject GuardMultipleShapes LoadFixedSlotResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                                                                                                  |
| 11.8% | 176 B |     2 | `JIT ShapeList ←GetProp [kind: cacheir-object, ops: GuardToObject GuardMultipleShapes LoadObject GuardObjectFuseProperty CheckWeakValueResultForFixedSlot UncheckedLoadWeakObjectResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                                                                                                    |
|  3.7% |  56 B |     1 | `js::Shape ←(several JIT ShapeList paths)– (GC root)`                                                                                                                                                                                                                                                                                                                       |

##### `HEAD` (`<unknown>`)

|      % |     Size | Nodes | Path                               |
| -----: | -------: | ----: | ---------------------------------- |
| 100.0% | 1.13 KiB |     1 | `HEAD ←(several paths)– (GC root)` |

##### `HTML` (`<unknown>`)

|      % |  Size | Nodes | Path                               |
| -----: | ----: | ----: | ---------------------------------- |
| 100.0% | 384 B |     1 | `HTML ←(several paths)– (GC root)` |

##### `ScriptSource` (`<unknown>`)

|     % |  Size | Nodes | Path                                                 |
| ----: | ----: | ----: | ---------------------------------------------------- |
| 80.6% | 232 B |     3 | `ScriptSource ←(several paths)– (GC root)`           |
| 19.4% |  56 B |     1 | `js::Shape ←(several ScriptSource paths)– (GC root)` |

##### `Module` (`<unknown>`)

|      % |  Size | Nodes | Path                 |
| -----: | ----: | ----: | -------------------- |
| 100.0% | 256 B |     1 | `Module ← (GC root)` |

##### `BODY` (`<unknown>`)

|      % |  Size | Nodes | Path                                                 |
| -----: | ----: | ----: | ---------------------------------------------------- |
| 100.0% | 240 B |     1 | `BODY ←Child Node– HTML ←(several paths)– (GC root)` |

##### `Array Iterator` (`<unknown>`)

|     % |  Size | Nodes | Path                                                                                                                                   |
| ----: | ----: | ----: | -------------------------------------------------------------------------------------------------------------------------------------- |
| 72.0% | 144 B |     1 | `Array Iterator ← (GC root)`                                                                                                           |
| 28.0% |  56 B |     1 | `Array Iterator ←Call [kind: cacheir-object, ops: NewArrayIteratorResult]– js::BaseScript (self-hosted) ←.JSFunction script– Function` |

##### `html` (`<unknown>`)

|      % |  Size | Nodes | Path                                                         |
| -----: | ----: | ----: | ------------------------------------------------------------ |
| 100.0% | 176 B |     1 | `html ←Child Node– #document ←.Reflected Node– HTMLDocument` |

##### `WindowProperties` (`<unknown>`)

|      % | Size | Nodes | Path                           |
| -----: | ---: | ----: | ------------------------------ |
| 100.0% | 96 B |     1 | `WindowProperties ← (GC root)` |

##### `Int32Array` (`<unknown>`)

|      % | Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                     |
| -----: | ---: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 72 B |     1 | `Int32Array ←Call [kind: cacheir-object, ops: LoadArgumentFixedSlot GuardToObject GuardSpecificFunction LoadArgumentFixedSlot GuardToObject GuardShape GuardHasAttachedArrayBuffer GuardFuse LoadArgumentFixedSlot GuardToInt32 Int32ToIntPtr LoadArgumentFixedSlot GuardToInt32 Int32ToIntPtr TypedArraySubarrayResult]– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |

##### `ModuleEnvironmentObject` (`<unknown>`)

|      % | Size | Nodes | Path                                                  |
| -----: | ---: | ----: | ----------------------------------------------------- |
| 100.0% | 72 B |     1 | `ModuleEnvironmentObject ←(several paths)– (GC root)` |

##### `Float32Array` (`<unknown>`)

|      % | Size | Nodes | Path                         |
| -----: | ---: | ----: | ---------------------------- |
| 100.0% | 56 B |     1 | `Float32Array (unreachable)` |

##### `DebuggerDebuggeeLink` (`<unknown>`)

|      % | Size | Nodes | Path                                                                  |
| -----: | ---: | ----: | --------------------------------------------------------------------- |
| 100.0% | 40 B |     1 | `DebuggerDebuggeeLink ←.proxy target– Proxy ←.realm debugger– Window` |

## Largest strings

Strings with the most bytes.

### Categories

Categories accounting for at least 1.0% of self size.

#### String

|     % |     Size | Instances | Paths | Example path                                                                                                               |
| ----: | -------: | --------: | ----: | -------------------------------------------------------------------------------------------------------------------------- |
|  1.2% | 63.5 KiB |     2,031 |     1 | `JSString ←(several paths)– (GC root)`                                                                                     |
|  0.2% | 12.7 KiB |       405 |     1 | `JSString ←.atom– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
|  0.2% | 9.04 KiB |        89 |     1 | `JSString ←.profile_image_url– Object ←.user– Object ←(several paths)– (GC root)`                                          |
|  0.2% | 9.04 KiB |        89 |     1 | `JSString ←.profile_image_url_https– Object ←.user– Object ←(several paths)– (GC root)`                                    |
|  0.1% | 7.39 KiB |        86 |     1 | `JSString ←.profile_banner_url– Object ←.user– Object ←(several paths)– (GC root)`                                         |
|  0.1% | 7.09 KiB |         4 |     1 | `JSString ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                  |
|  0.1% | 6.19 KiB |        88 |     1 | `JSString ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                  |
|  0.1% | 5.75 KiB |        32 |     1 | `JSString ←.source– Object ←(several paths)– (GC root)`                                                                    |
|  0.1% | 5.63 KiB |        90 |     1 | `JSString ←(several paths)– (GC root)`                                                                                     |
|  0.1% | 5.47 KiB |       100 |     1 | `JSString ←.created_at– Object ←.user– Object ←(several paths)– (GC root)`                                                 |
|  0.1% | 4.75 KiB |       152 |     1 | `JSString ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                  |
|  0.1% | 4.59 KiB |        28 |     1 | `JSString ←.source– Object ←(several paths)– (GC root)`                                                                    |
|  0.1% | 4.31 KiB |        69 |     1 | `JSString ←.atom– Function ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)` |
|  0.1% | 3.44 KiB |        40 |     1 | `JSString ←script-gcthing– js::BaseScript (./node_modules/d3/dist/d3.min.js) ←(several paths)– (GC root)`                  |
|  0.1% | 3.09 KiB |        99 |     1 | `JSString ←.id_str– Object ←(several paths)– (GC root)`                                                                    |
|  0.1% | 2.95 KiB |        18 |     1 | `JSString ←.description– Object ←.user– Object ←(several paths)– (GC root)`                                                |
|  0.1% | 2.94 KiB |        94 |     1 | `JSString ←(several paths)– Window`                                                                                        |
|  0.1% | 2.74 KiB |         9 |     1 | `JSString ←.text– Object ←(several paths)– (GC root)`                                                                      |
| <0.1% | 2.34 KiB |        12 |     1 | `JSString ←.description– Object ←.user– Object ←(several paths)– (GC root)`                                                |
| <0.1% | 2.34 KiB |        75 |     1 | `JSString ←.name– Object ←.user– Object ←(several paths)– (GC root)`                                                       |
