# Heap snapshot

Held 1.5 MiB over 16,751 nodes and 44,867 edges.

| Category           |     % |     Size | Nodes |
| ------------------ | ----: | -------: | ----: |
| Code               | 45.6% |  698 KiB | 3,206 |
| String             | 23.3% |  356 KiB | 6,276 |
| Object shape       | 13.3% |  204 KiB | 1,861 |
| Object             |  7.4% |  114 KiB | 1,471 |
| Internal           |  4.9% | 75.7 KiB |   963 |
| Function           |  4.3% | 65.1 KiB | 1,816 |
| Array              |  1.1% | 16.8 KiB | 1,074 |
| Symbol             |  0.1% |  1.2 KiB |    77 |
| Native             | <0.1% |    387 B |     3 |
| Regular expression | <0.1% |     64 B |     2 |
| Big number         | <0.1% |     32 B |     1 |
| Synthetic          |  0.0% |      0 B |     1 |

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

Constructors with the most instance bytes, excluding referenced nodes.

|     % |     Size | Instances | Constructor                         |
| ----: | -------: | --------: | ----------------------------------- |
|  6.3% | 96.7 KiB |     1,367 | `Object`                            |
|  1.8% | 27.6 KiB |         4 | `ModuleRecord`                      |
|  0.7% | 10.3 KiB |         1 | `GlobalObject`                      |
|  0.1% | 1.19 KiB |         1 | `InternalModuleRegistry`            |
|  0.1% | 1.14 KiB |         2 | `NodeJSFS`                          |
| <0.1% |    779 B |         3 | `FileSink`                          |
| <0.1% |    659 B |         2 | `FileInternalReadableStreamSource`  |
| <0.1% |    363 B |         2 | `Blob`                              |
| <0.1% |    329 B |        10 | `Map`                               |
| <0.1% |    256 B |         8 | `Promise (fulfilled: Object)`       |
| <0.1% |    242 B |         2 | `WriteStream`                       |
| <0.1% |    213 B |         1 | `url `                              |
| <0.1% |    128 B |         4 | `Promise (fulfilled: JSSourceCode)` |
| <0.1% |    108 B |         3 | `Set`                               |
| <0.1% |     96 B |         3 | `Callee`                            |
| <0.1% |     91 B |         1 | `ReadStream`                        |
| <0.1% |     89 B |         2 | `ReadableStream`                    |
| <0.1% |     70 B |         1 | `String`                            |
| <0.1% |     65 B |         1 | `ModuleNamespaceObject`             |
| <0.1% |     64 B |         2 | `Promise (fulfilled)`               |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Object

|     % |     Size | Instances | Constructor                         |
| ----: | -------: | --------: | ----------------------------------- |
|  6.3% | 96.7 KiB |     1,367 | `Object`                            |
|  0.7% | 10.3 KiB |         1 | `GlobalObject`                      |
|  0.1% | 1.19 KiB |         1 | `InternalModuleRegistry`            |
|  0.1% | 1.14 KiB |         2 | `NodeJSFS`                          |
| <0.1% |    779 B |         3 | `FileSink`                          |
| <0.1% |    659 B |         2 | `FileInternalReadableStreamSource`  |
| <0.1% |    329 B |        10 | `Map`                               |
| <0.1% |    256 B |         8 | `Promise (fulfilled: Object)`       |
| <0.1% |    242 B |         2 | `WriteStream`                       |
| <0.1% |    213 B |         1 | `url `                              |
| <0.1% |    128 B |         4 | `Promise (fulfilled: JSSourceCode)` |
| <0.1% |    108 B |         3 | `Set`                               |
| <0.1% |     91 B |         1 | `ReadStream`                        |
| <0.1% |     89 B |         2 | `ReadableStream`                    |
| <0.1% |     70 B |         1 | `String`                            |
| <0.1% |     65 B |         1 | `ModuleNamespaceObject`             |
| <0.1% |     64 B |         2 | `Promise (fulfilled)`               |
| <0.1% |     62 B |         1 | `Math`                              |
| <0.1% |     54 B |         1 | `Prototype`                         |
| <0.1% |     50 B |         2 | `Iterator`                          |

##### Code

|    % |     Size | Instances | Constructor    |
| ---: | -------: | --------: | -------------- |
| 1.8% | 27.6 KiB |         4 | `ModuleRecord` |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's self size.

##### `Object`

|    % |     Size | Nodes | Path                                                                     |
| ---: | -------: | ----: | ------------------------------------------------------------------------ |
| 2.4% | 2.33 KiB |    23 | `Object ←(several paths)– GlobalObject`                                  |
| 1.7% | 1.64 KiB |    17 | `Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |
| 0.6% |    640 B |     4 | `Object ← (GC root)`                                                     |
| 0.6% |    571 B |     4 | `Object ←(several paths)– (GC root)`                                     |
| 0.2% |    225 B |     1 | `Object ←.versions– url  ←.process– GlobalObject`                        |

##### `ModuleRecord`

|      % |     Size | Nodes | Path                       |
| -----: | -------: | ----: | -------------------------- |
| 100.0% | 27.6 KiB |     4 | `ModuleRecord ← (GC root)` |

##### `GlobalObject`

|      % |     Size | Nodes | Path                       |
| -----: | -------: | ----: | -------------------------- |
| 100.0% | 10.3 KiB |     1 | `GlobalObject ← (GC root)` |

##### `InternalModuleRegistry`

|      % |     Size | Nodes | Path                                                            |
| -----: | -------: | ----: | --------------------------------------------------------------- |
| 100.0% | 1.19 KiB |     1 | `InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |

##### `NodeJSFS`

|     % |     Size | Nodes | Path                                      |
| ----: | -------: | ----: | ----------------------------------------- |
| 90.9% | 1.04 KiB |     1 | `NodeJSFS ←(several paths)– GlobalObject` |
|  9.1% |    106 B |     1 | `NodeJSFS ← Structure ← GlobalObject`     |

##### `FileSink`

|     % |  Size | Nodes | Path                                                                                  |
| ----: | ----: | ----: | ------------------------------------------------------------------------------------- |
| 48.3% | 376 B |     1 | `FileSink ←.kWriteStreamFastPath– WriteStream ←.stderr– url  ←.process– GlobalObject` |
| 48.3% | 376 B |     1 | `FileSink ←.kWriteStreamFastPath– WriteStream ←.stdout– url  ←.process– GlobalObject` |
|  3.5% |  27 B |     1 | `FileSink ← Structure ← GlobalObject`                                                 |

##### `FileInternalReadableStreamSource`

|     % |  Size | Nodes | Path                                                                       |
| ----: | ----: | ----: | -------------------------------------------------------------------------- |
| 95.9% | 632 B |     1 | `FileInternalReadableStreamSource ←(several paths)– (GC root)`             |
|  4.1% |  27 B |     1 | `FileInternalReadableStreamSource ← Structure ←(several paths)– (GC root)` |

##### `Blob`

|     % |  Size | Nodes | Path                                  |
| ----: | ----: | ----: | ------------------------------------- |
| 90.4% | 328 B |     1 | `Blob ← GlobalObject`                 |
|  9.6% |  35 B |     1 | `Blob ←(several paths)– GlobalObject` |

##### `Map`

|     % |  Size | Nodes | Path                                                                                                                                                                 |
| ----: | ----: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 38.9% | 128 B |     4 | `Map ← (GC root)`                                                                                                                                                    |
| 12.5% |  41 B |     1 | `Map ←(several paths)– GlobalObject`                                                                                                                                 |
|  9.7% |  32 B |     1 | `Map ←.requireMap– GlobalObject`                                                                                                                                     |
|  9.7% |  32 B |     1 | `Map ←.statWatchers– JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– GlobalObject`                                                                     |
|  9.7% |  32 B |     1 | `Map ←.dummy– JSLexicalEnvironment ←(several paths)– Object ←.homeObject– SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |

##### `Promise (fulfilled: Object)`

|      % |  Size | Nodes | Path                                      |
| -----: | ----: | ----: | ----------------------------------------- |
| 100.0% | 256 B |     8 | `Promise (fulfilled: Object) ← (GC root)` |

##### `WriteStream`

|     % |  Size | Nodes | Path                                                 |
| ----: | ----: | ----: | ---------------------------------------------------- |
| 50.0% | 121 B |     1 | `WriteStream ←.stderr– url  ←.process– GlobalObject` |
| 50.0% | 121 B |     1 | `WriteStream ←.stdout– url  ←.process– GlobalObject` |

##### `url `

|      % |  Size | Nodes | Path                           |
| -----: | ----: | ----: | ------------------------------ |
| 100.0% | 213 B |     1 | `url  ←.process– GlobalObject` |

##### `Promise (fulfilled: JSSourceCode)`

|      % |  Size | Nodes | Path                                            |
| -----: | ----: | ----: | ----------------------------------------------- |
| 100.0% | 128 B |     4 | `Promise (fulfilled: JSSourceCode) ← (GC root)` |

##### `Set`

|     % | Size | Nodes | Path                                                                                                              |
| ----: | ---: | ----: | ----------------------------------------------------------------------------------------------------------------- |
| 40.7% | 44 B |     1 | `Set ←(several paths)– GlobalObject`                                                                              |
| 29.6% | 32 B |     1 | `Set ←.allowedNodeEnvironmentFlags– url  ←.process– GlobalObject`                                                 |
| 29.6% | 32 B |     1 | `Set ←.dummy– JSLexicalEnvironment ←(several paths)– Object ←.homeObject– SafeSet ←(several paths)– GlobalObject` |

##### `Callee`

|      % | Size | Nodes | Path                    |
| -----: | ---: | ----: | ----------------------- |
| 100.0% | 96 B |     3 | `Callee ← GlobalObject` |

##### `ReadStream`

|      % | Size | Nodes | Path                                               |
| -----: | ---: | ----: | -------------------------------------------------- |
| 100.0% | 91 B |     1 | `ReadStream ←.stdin– url  ←.process– GlobalObject` |

##### `ReadableStream`

|     % | Size | Nodes | Path                                         |
| ----: | ---: | ----: | -------------------------------------------- |
| 62.9% | 56 B |     1 | `ReadableStream ← (GC root)`                 |
| 37.1% | 33 B |     1 | `ReadableStream ←(several paths)– (GC root)` |

##### `String`

|      % | Size | Nodes | Path                    |
| -----: | ---: | ----: | ----------------------- |
| 100.0% | 70 B |     1 | `String ← GlobalObject` |

##### `ModuleNamespaceObject`

|      % | Size | Nodes | Path                                |
| -----: | ---: | ----: | ----------------------------------- |
| 100.0% | 65 B |     1 | `ModuleNamespaceObject ← (GC root)` |

##### `Promise (fulfilled)`

|      % | Size | Nodes | Path                              |
| -----: | ---: | ----: | --------------------------------- |
| 100.0% | 64 B |     2 | `Promise (fulfilled) ← (GC root)` |

##### `Math`

|      % | Size | Nodes | Path                        |
| -----: | ---: | ----: | --------------------------- |
| 100.0% | 62 B |     1 | `Math ←.Math– GlobalObject` |

##### `Prototype`

|      % | Size | Nodes | Path                       |
| -----: | ---: | ----: | -------------------------- |
| 100.0% | 54 B |     1 | `Prototype ← GlobalObject` |

##### `Iterator`

|     % | Size | Nodes | Path                                  |
| ----: | ---: | ----: | ------------------------------------- |
| 62.0% | 31 B |     1 | `Iterator ← GlobalObject`             |
| 38.0% | 19 B |     1 | `Iterator ← Structure ← GlobalObject` |

### Retained size

Constructors with the most instance bytes, including nodes only the instances keep alive.

|     % |     Size | Instances | Constructor                        |
| ----: | -------: | --------: | ---------------------------------- |
| 83.4% | 1.25 MiB |         1 | `GlobalObject`                     |
| 43.4% |  664 KiB |     1,367 | `Object`                           |
|  3.4% | 52.4 KiB |         1 | `url `                             |
|  3.2% | 49.5 KiB |         1 | `InternalModuleRegistry`           |
|  1.5% | 22.4 KiB |         1 | `ModuleLoader`                     |
|  1.2% | 18.3 KiB |         2 | `WriteStream`                      |
|  1.1% | 16.8 KiB |        10 | `Map`                              |
|  1.0% | 15.4 KiB |         1 | `ReadStream`                       |
|  0.3% |  4.9 KiB |         1 | `console`                          |
|  0.3% | 4.88 KiB |         1 | `Prototype`                        |
|  0.3% | 4.87 KiB |         1 | `Math`                             |
|  0.3% | 4.46 KiB |         1 | `String`                           |
|  0.3% | 4.22 KiB |         2 | `ReadableStream`                   |
|  0.2% | 2.98 KiB |         2 | `Iterator`                         |
|  0.2% | 2.96 KiB |         2 | `NodeJSFS`                         |
|  0.2% | 2.39 KiB |         2 | `Blob`                             |
|  0.2% | 2.35 KiB |         2 | `ArrayBuffer`                      |
|  0.1% | 2.17 KiB |         1 | `EventEmitter`                     |
|  0.1% | 1.96 KiB |         3 | `FileSink`                         |
|  0.1% | 1.89 KiB |         2 | `FileInternalReadableStreamSource` |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Object

|     % |     Size | Instances | Constructor                        |
| ----: | -------: | --------: | ---------------------------------- |
| 83.4% | 1.25 MiB |         1 | `GlobalObject`                     |
| 43.4% |  664 KiB |     1,367 | `Object`                           |
|  3.4% | 52.4 KiB |         1 | `url `                             |
|  3.2% | 49.5 KiB |         1 | `InternalModuleRegistry`           |
|  1.2% | 18.3 KiB |         2 | `WriteStream`                      |
|  1.1% | 16.8 KiB |        10 | `Map`                              |
|  1.0% | 15.4 KiB |         1 | `ReadStream`                       |
|  0.3% |  4.9 KiB |         1 | `console`                          |
|  0.3% | 4.88 KiB |         1 | `Prototype`                        |
|  0.3% | 4.87 KiB |         1 | `Math`                             |
|  0.3% | 4.46 KiB |         1 | `String`                           |
|  0.3% | 4.22 KiB |         2 | `ReadableStream`                   |
|  0.2% | 2.98 KiB |         2 | `Iterator`                         |
|  0.2% | 2.96 KiB |         2 | `NodeJSFS`                         |
|  0.2% | 2.35 KiB |         2 | `ArrayBuffer`                      |
|  0.1% | 2.17 KiB |         1 | `EventEmitter`                     |
|  0.1% | 1.96 KiB |         3 | `FileSink`                         |
|  0.1% | 1.89 KiB |         2 | `FileInternalReadableStreamSource` |
|  0.1% | 1.23 KiB |         1 | `Stats`                            |
|  0.1% | 1.16 KiB |         1 | `AsyncDisposableStack`             |

##### Code

|    % | Size | Instances | Constructor    |
| ---: | ---: | --------: | -------------- |
| 0.0% |  0 B |         4 | `ModuleRecord` |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's retained size.

##### `GlobalObject`

|      % |     Size | Nodes | Path                       |
| -----: | -------: | ----: | -------------------------- |
| 100.0% | 1.25 MiB |     1 | `GlobalObject ← (GC root)` |

##### `Object`

|     % |     Size | Nodes | Path                                                                     |
| ----: | -------: | ----: | ------------------------------------------------------------------------ |
| 69.0% |  458 KiB |     1 | `Object ←.__retained– GlobalObject`                                      |
| 66.5% |  442 KiB |     1 | `Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`  |
|  9.4% | 62.2 KiB |    23 | `Object ←(several paths)– GlobalObject`                                  |
|  7.3% | 48.2 KiB |    17 | `Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |
|  2.8% | 18.7 KiB |    33 | `FunctionExecutable ←(several Object paths)– GlobalObject`               |

##### `url `

|      % |     Size | Nodes | Path                           |
| -----: | -------: | ----: | ------------------------------ |
| 100.0% | 52.4 KiB |     1 | `url  ←.process– GlobalObject` |

##### `InternalModuleRegistry`

|      % |     Size | Nodes | Path                                                            |
| -----: | -------: | ----: | --------------------------------------------------------------- |
| 100.0% | 49.5 KiB |     1 | `InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |

##### `ModuleLoader`

|      % |     Size | Nodes | Path                                  |
| -----: | -------: | ----: | ------------------------------------- |
| 100.0% | 22.4 KiB |     1 | `ModuleLoader ←.Loader– GlobalObject` |

##### `WriteStream`

|     % |     Size | Nodes | Path                                                                                    |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------- |
| 42.0% | 7.69 KiB |    10 | `Structure ←(several WriteStream paths)– url  ←.process– GlobalObject`                  |
| 23.9% | 4.38 KiB |     1 | `WriteStream ←.stdout– url  ←.process– GlobalObject`                                    |
| 23.4% | 4.28 KiB |     1 | `WriteStream ←.stderr– url  ←.process– GlobalObject`                                    |
|  5.1% |    955 B |     1 | `UnlinkedFunctionCodeBlock ←(several WriteStream paths)– url  ←.process– GlobalObject`  |
|  2.6% |    480 B |     5 | `UnlinkedFunctionExecutable ←(several WriteStream paths)– url  ←.process– GlobalObject` |

##### `Map`

|     % |     Size | Nodes | Path                                                  |
| ----: | -------: | ----: | ----------------------------------------------------- |
| 95.5% | 16.1 KiB |     1 | `Map ←.byId– Object ←.__retained– GlobalObject`       |
|  2.0% |    352 B |     1 | `Map ←.registry– ModuleLoader ←.Loader– GlobalObject` |
|  1.9% |    329 B |     1 | `Map ←(several paths)– GlobalObject`                  |
|  0.7% |    128 B |     4 | `Map ← (GC root)`                                     |
|  0.2% |     32 B |     1 | `Map ←.requireMap– GlobalObject`                      |

##### `ReadStream`

|      % |     Size | Nodes | Path                                               |
| -----: | -------: | ----: | -------------------------------------------------- |
| 100.0% | 15.4 KiB |     1 | `ReadStream ←.stdin– url  ←.process– GlobalObject` |

##### `console`

|      % |    Size | Nodes | Path                              |
| -----: | ------: | ----: | --------------------------------- |
| 100.0% | 4.9 KiB |     1 | `console ←.console– GlobalObject` |

##### `Prototype`

|      % |     Size | Nodes | Path                       |
| -----: | -------: | ----: | -------------------------- |
| 100.0% | 4.88 KiB |     1 | `Prototype ← GlobalObject` |

##### `Math`

|      % |     Size | Nodes | Path                        |
| -----: | -------: | ----: | --------------------------- |
| 100.0% | 4.87 KiB |     1 | `Math ←.Math– GlobalObject` |

##### `String`

|      % |     Size | Nodes | Path                    |
| -----: | -------: | ----: | ----------------------- |
| 100.0% | 4.46 KiB |     1 | `String ← GlobalObject` |

##### `ReadableStream`

|     % |     Size | Nodes | Path                                         |
| ----: | -------: | ----: | -------------------------------------------- |
| 69.5% | 2.93 KiB |     1 | `ReadableStream ←(several paths)– (GC root)` |
| 30.5% | 1.29 KiB |     1 | `ReadableStream ← (GC root)`                 |

##### `Iterator`

|     % |     Size | Nodes | Path                                  |
| ----: | -------: | ----: | ------------------------------------- |
| 79.2% | 2.36 KiB |     1 | `Iterator ← GlobalObject`             |
| 20.8% |    635 B |     1 | `Iterator ← Structure ← GlobalObject` |

##### `NodeJSFS`

|     % |     Size | Nodes | Path                                      |
| ----: | -------: | ----: | ----------------------------------------- |
| 64.8% | 1.92 KiB |     1 | `NodeJSFS ← Structure ← GlobalObject`     |
| 35.2% | 1.04 KiB |     1 | `NodeJSFS ←(several paths)– GlobalObject` |

##### `Blob`

|     % |     Size | Nodes | Path                                  |
| ----: | -------: | ----: | ------------------------------------- |
| 86.6% | 2.07 KiB |     1 | `Blob ←(several paths)– GlobalObject` |
| 13.4% |    328 B |     1 | `Blob ← GlobalObject`                 |

##### `ArrayBuffer`

|      % |     Size | Nodes | Path                                         |
| -----: | -------: | ----: | -------------------------------------------- |
| 100.0% | 2.35 KiB |     2 | `ArrayBuffer ←(several paths)– GlobalObject` |

##### `EventEmitter`

|      % |     Size | Nodes | Path                                          |
| -----: | -------: | ----: | --------------------------------------------- |
| 100.0% | 2.17 KiB |     1 | `EventEmitter ←(several paths)– GlobalObject` |

##### `FileSink`

|     % |     Size | Nodes | Path                                                                                  |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------- |
| 62.6% | 1.23 KiB |     1 | `FileSink ← Structure ← GlobalObject`                                                 |
| 18.7% |    376 B |     1 | `FileSink ←.kWriteStreamFastPath– WriteStream ←.stderr– url  ←.process– GlobalObject` |
| 18.7% |    376 B |     1 | `FileSink ←.kWriteStreamFastPath– WriteStream ←.stdout– url  ←.process– GlobalObject` |

##### `FileInternalReadableStreamSource`

|     % |     Size | Nodes | Path                                                                       |
| ----: | -------: | ----: | -------------------------------------------------------------------------- |
| 67.4% | 1.27 KiB |     1 | `FileInternalReadableStreamSource ← Structure ←(several paths)– (GC root)` |
| 32.6% |    632 B |     1 | `FileInternalReadableStreamSource ←(several paths)– (GC root)`             |

##### `Stats`

|      % |     Size | Nodes | Path                                   |
| -----: | -------: | ----: | -------------------------------------- |
| 100.0% | 1.23 KiB |     1 | `Stats ←(several paths)– GlobalObject` |

##### `AsyncDisposableStack`

|      % |     Size | Nodes | Path                                                  |
| -----: | -------: | ----: | ----------------------------------------------------- |
| 100.0% | 1.16 KiB |     1 | `AsyncDisposableStack ←(several paths)– GlobalObject` |

##### `ModuleRecord`

|    % |     Size | Nodes | Path                       |
| ---: | -------: | ----: | -------------------------- |
| 0.0% | 27.6 KiB |     4 | `ModuleRecord ← (GC root)` |

## Largest functions

Functions with the most instance bytes, including nodes only the instances keep alive.

|    % | Retained |     Self | Instances | Paths | Name                 | Example path                                                                                           |
| ---: | -------: | -------: | --------: | ----: | -------------------- | ------------------------------------------------------------------------------------------------------ |
| 5.5% | 83.9 KiB | 11.9 KiB |       376 |   348 | `Function`           | `Function ←.createNativeReadableStream– GlobalObject`                                                  |
| 0.6% | 8.59 KiB |    224 B |         3 |     3 | `matchesGlob`        | `matchesGlob ←(several paths)– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |
| 0.5% | 7.18 KiB |    350 B |        10 |    10 | `SafeIterator`       | `SafeIterator ←(several paths)– GlobalObject`                                                          |
| 0.4% | 6.21 KiB |     32 B |         1 |     1 | `duplexPair`         | `duplexPair ←(several paths)– GlobalObject`                                                            |
| 0.4% | 5.95 KiB | 1.37 KiB |        41 |    28 | `AsyncFunction`      | `AsyncFunction ←.Symbol.asyncDispose– Object ←(several paths)– GlobalObject`                           |
| 0.3% | 5.12 KiB |     38 B |         1 |     1 | `SafeMap`            | `SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`            |
| 0.3% |  4.9 KiB |     37 B |         1 |     1 | `SafeSet`            | `SafeSet ←(several paths)– GlobalObject`                                                               |
| 0.3% | 4.49 KiB |     32 B |         1 |     1 | `requestInstantiate` | `requestInstantiate ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject`                         |
| 0.3% | 3.91 KiB |     32 B |         1 |     1 | `requestSatisfyUtil` | `requestSatisfyUtil ←.requestSatisfyUtil– ModuleLoader ←.Loader– GlobalObject`                         |
| 0.2% |  3.8 KiB |     66 B |         2 |     1 | `compose`            | `compose ←(several paths)– GlobalObject`                                                               |
| 0.2% | 3.72 KiB |     72 B |         1 |     1 | `Object`             | `Object ←(several paths)– (GC root)`                                                                   |
| 0.2% | 3.12 KiB |     34 B |         1 |     1 | `PassThrough`        | `PassThrough ←(several paths)– GlobalObject`                                                           |
| 0.2% |  3.1 KiB | 1.01 KiB |        25 |    24 | `anonymous`          | `anonymous ←.charCodeAt– String ← GlobalObject`                                                        |
| 0.2% | 3.04 KiB |     65 B |         2 |     2 | `pipeline`           | `pipeline ←.pipeline– Object ←(several paths)– GlobalObject`                                           |
| 0.2% | 2.95 KiB | 2.66 KiB |        85 |    54 | `get`                | `get ← GetterSetter ←.self– GlobalObject`                                                              |
| 0.2% | 2.49 KiB |     58 B |         1 |     1 | `Stream`             | `Stream ←(several paths)– GlobalObject`                                                                |
| 0.2% | 2.39 KiB |    200 B |         6 |     4 | `forEach`            | `forEach ←(several paths)– GlobalObject`                                                               |
| 0.2% | 2.36 KiB | 1.98 KiB |        63 |    44 | `set`                | `set ← GetterSetter ←.self– GlobalObject`                                                              |
| 0.2% | 2.33 KiB | 1.81 KiB |        20 |    20 | `call`               | `call ←(several paths)– (GC root)`                                                                     |
| 0.1% | 2.29 KiB |     32 B |         1 |     1 | `newRegistryEntry`   | `newRegistryEntry ← GlobalObject`                                                                      |

### Retained nodes

Retained nodes with the largest contribution to each function's retained size.

#### `Function`

|    % |     Self | Retained | Name                        | Path                                                                                                                   |
| ---: | -------: | -------: | --------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 3.4% | 2.84 KiB | 3.09 KiB | `FunctionCodeBlock`         | `FunctionCodeBlock ← FunctionExecutable ←(several Function paths)– WriteStream ←.stdout– url  ←.process– GlobalObject` |
| 3.3% | 2.75 KiB |    3 KiB | `FunctionCodeBlock`         | `FunctionCodeBlock ← FunctionExecutable ←(several Function paths)– WriteStream ←.stderr– url  ←.process– GlobalObject` |
| 2.9% | 2.46 KiB | 2.58 KiB | `FunctionCodeBlock`         | `FunctionCodeBlock ← FunctionExecutable ←(several Function paths)– (GC root)`                                          |
| 1.2% |  1,002 B |  1,002 B | `UnlinkedFunctionCodeBlock` | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several Function paths)– (GC root)`                  |
| 1.1% |    955 B |    955 B | `UnlinkedFunctionCodeBlock` | `UnlinkedFunctionCodeBlock ←(several Function paths)– url  ←.process– GlobalObject`                                    |

#### `matchesGlob`

|     % |     Self | Retained | Name                         | Path                                                                                                                                                                                         |
| ----: | -------: | -------: | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 73.9% | 6.35 KiB | 6.35 KiB | `FunctionCodeBlock`          | `FunctionCodeBlock ← FunctionExecutable ← FunctionExecutable ← matchesGlob ←(several paths)– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                         |
| 15.0% | 1.29 KiB | 1.29 KiB | `UnlinkedFunctionCodeBlock`  | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ← FunctionExecutable ← matchesGlob ←(several paths)– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |
|  1.5% |    128 B | 8.18 KiB | `FunctionExecutable`         | `FunctionExecutable ← matchesGlob ←(several paths)– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                                                                  |
|  1.5% |    128 B | 7.96 KiB | `FunctionExecutable`         | `FunctionExecutable ← FunctionExecutable ← matchesGlob ←(several paths)– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                                             |
|  1.1% |     96 B |     96 B | `UnlinkedFunctionExecutable` | `UnlinkedFunctionExecutable ← FunctionExecutable ← matchesGlob ←(several paths)– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                                     |

#### `SafeIterator`

|    % |  Self | Retained | Name        | Path                                                                                                    |
| ---: | ----: | -------: | ----------- | ------------------------------------------------------------------------------------------------------- |
| 1.5% | 112 B |    864 B | `Structure` | `Structure ←(several SafeIterator paths)– GlobalObject`                                                 |
| 1.5% | 112 B |    704 B | `Structure` | `Structure ← Structure ←(several SafeIterator paths)– GlobalObject`                                     |
| 1.5% | 112 B |    544 B | `Structure` | `Structure ← Structure ← Structure ←(several SafeIterator paths)– GlobalObject`                         |
| 1.5% | 112 B |    384 B | `Structure` | `Structure ← Structure ← Structure ← Structure ←(several SafeIterator paths)– GlobalObject`             |
| 1.5% | 112 B |    224 B | `Structure` | `Structure ← Structure ← Structure ← Structure ← Structure ←(several SafeIterator paths)– GlobalObject` |

#### `duplexPair`

|     % |     Self | Retained | Name                        | Path                                                                                                                         |
| ----: | -------: | -------: | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 22.7% | 1.41 KiB | 1.41 KiB | `FunctionCodeBlock`         | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– duplexPair ←(several paths)– GlobalObject`                         |
| 10.7% |    678 B |    678 B | `UnlinkedFunctionCodeBlock` | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several paths)– duplexPair ←(several paths)– GlobalObject` |
|  2.0% |    128 B |    128 B | `FunctionExecutable`        | `FunctionExecutable ← duplexPair ←(several paths)– GlobalObject`                                                             |
|  2.0% |    128 B |    128 B | `FunctionExecutable`        | `FunctionExecutable ←(several paths)– duplexPair ←(several paths)– GlobalObject`                                             |
|  2.0% |    128 B |    128 B | `FunctionExecutable`        | `FunctionExecutable ←(several paths)– duplexPair ←(several paths)– GlobalObject`                                             |

#### `AsyncFunction`

|    % |  Self | Retained | Name                   | Path                                                                                     |
| ---: | ----: | -------: | ---------------------- | ---------------------------------------------------------------------------------------- |
| 1.8% | 112 B |    160 B | `Structure`            | `Structure ← AsyncFunction ←.Symbol.asyncDispose– Object ←(several paths)– GlobalObject` |
| 1.8% | 112 B |    160 B | `Structure`            | `Structure ← AsyncFunction ←.constructor– AsyncFunction ← GlobalObject`                  |
| 0.8% |  48 B |     48 B | `JSLexicalEnvironment` | `JSLexicalEnvironment ← AsyncFunction ←.access– Object ←(several paths)– GlobalObject`   |
| 0.8% |  48 B |     48 B | `JSLexicalEnvironment` | `JSLexicalEnvironment ← AsyncFunction ←.copyFile– Object ←(several paths)– GlobalObject` |
| 0.8% |  48 B |     48 B | `JSLexicalEnvironment` | `JSLexicalEnvironment ← AsyncFunction ←.chown– Object ←(several paths)– GlobalObject`    |

#### `SafeMap`

|    % |  Self | Retained | Name        | Path                                                                                                                                                 |
| ---: | ----: | -------: | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.1% | 112 B |    480 B | `Structure` | `Structure ← Object ←.homeObject– SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                         |
| 2.1% | 112 B |    320 B | `Structure` | `Structure ← Structure ← Object ←.homeObject– SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`             |
| 2.1% | 112 B |    160 B | `Structure` | `Structure ← Structure ← Structure ← Object ←.homeObject– SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |
| 2.1% | 112 B | 1.52 KiB | `Structure` | `Structure ← SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                                              |
| 2.1% | 112 B | 1.36 KiB | `Structure` | `Structure ← Structure ← SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                                  |

#### `SafeSet`

|    % |  Self | Retained | Name        | Path                                                                                              |
| ---: | ----: | -------: | ----------- | ------------------------------------------------------------------------------------------------- |
| 2.2% | 112 B |    480 B | `Structure` | `Structure ← Object ←.homeObject– SafeSet ←(several paths)– GlobalObject`                         |
| 2.2% | 112 B |    320 B | `Structure` | `Structure ← Structure ← Object ←.homeObject– SafeSet ←(several paths)– GlobalObject`             |
| 2.2% | 112 B |    160 B | `Structure` | `Structure ← Structure ← Structure ← Object ←.homeObject– SafeSet ←(several paths)– GlobalObject` |
| 2.2% | 112 B |  1.3 KiB | `Structure` | `Structure ← SafeSet ←(several paths)– GlobalObject`                                              |
| 2.2% | 112 B | 1.14 KiB | `Structure` | `Structure ← Structure ← SafeSet ←(several paths)– GlobalObject`                                  |

#### `requestInstantiate`

|     % |     Self | Retained | Name                 | Path                                                                                                                                                                                                      |
| ----: | -------: | -------: | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 57.5% | 2.58 KiB | 2.64 KiB | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← requestInstantiate ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject` |
| 15.8% |    724 B | 3.48 KiB | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← requestInstantiate ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject`                                          |
| 14.9% |    684 B | 4.33 KiB | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← requestInstantiate ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject`                                                                                   |
|  2.8% |    128 B | 4.46 KiB | `FunctionExecutable` | `FunctionExecutable ← requestInstantiate ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject`                                                                                                       |
|  2.8% |    128 B |  3.6 KiB | `FunctionExecutable` | `FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← requestInstantiate ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject`                                                              |

#### `requestSatisfyUtil`

|     % |     Self | Retained | Name                 | Path                                                                                                                                                                                                      |
| ----: | -------: | -------: | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 48.5% | 1.89 KiB | 2.66 KiB | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← requestSatisfyUtil ←.requestSatisfyUtil– ModuleLoader ←.Loader– GlobalObject`                                          |
| 23.1% |    924 B | 3.75 KiB | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← requestSatisfyUtil ←.requestSatisfyUtil– ModuleLoader ←.Loader– GlobalObject`                                                                                   |
| 14.9% |    596 B |    596 B | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← requestSatisfyUtil ←.requestSatisfyUtil– ModuleLoader ←.Loader– GlobalObject` |
|  3.2% |    128 B | 3.88 KiB | `FunctionExecutable` | `FunctionExecutable ← requestSatisfyUtil ←.requestSatisfyUtil– ModuleLoader ←.Loader– GlobalObject`                                                                                                       |
|  3.2% |    128 B | 2.79 KiB | `FunctionExecutable` | `FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← requestSatisfyUtil ←.requestSatisfyUtil– ModuleLoader ←.Loader– GlobalObject`                                                              |

#### `compose`

|     % |     Self | Retained | Name                        | Path                                                                                                                           |
| ----: | -------: | -------: | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 53.6% | 2.04 KiB | 2.04 KiB | `FunctionCodeBlock`         | `FunctionCodeBlock ← FunctionExecutable ← FunctionExecutable ← compose ←(several paths)– GlobalObject`                         |
| 19.8% |    772 B |    772 B | `UnlinkedFunctionCodeBlock` | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ← FunctionExecutable ← compose ←(several paths)– GlobalObject` |
|  4.1% |    160 B |    160 B | `JSLexicalEnvironment`      | `JSLexicalEnvironment ← compose ←(several paths)– GlobalObject`                                                                |
|  3.3% |    128 B | 3.38 KiB | `FunctionExecutable`        | `FunctionExecutable ← compose ←(several paths)– GlobalObject`                                                                  |
|  3.3% |    128 B | 3.16 KiB | `FunctionExecutable`        | `FunctionExecutable ← FunctionExecutable ← compose ←(several paths)– GlobalObject`                                             |

#### `Object`

|    % |  Self | Retained | Name                 | Path                                                                                 |
| ---: | ----: | -------: | -------------------- | ------------------------------------------------------------------------------------ |
| 3.4% | 128 B |    128 B | `FunctionExecutable` | `FunctionExecutable ← groupBy ←.groupBy– Object ←(several paths)– (GC root)`         |
| 2.9% | 112 B |  1.3 KiB | `Structure`          | `Structure ← Object ←(several paths)– (GC root)`                                     |
| 2.9% | 112 B | 1.14 KiB | `Structure`          | `Structure ← Structure ← Object ←(several paths)– (GC root)`                         |
| 2.9% | 112 B | 1.03 KiB | `Structure`          | `Structure ← Structure ← Structure ← Object ←(several paths)– (GC root)`             |
| 2.9% | 112 B |    944 B | `Structure`          | `Structure ← Structure ← Structure ← Structure ← Object ←(several paths)– (GC root)` |

#### `PassThrough`

|     % |  Self | Retained | Name                        | Path                                                                                                                          |
| ----: | ----: | -------: | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 28.2% | 900 B |    900 B | `FunctionCodeBlock`         | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– PassThrough ←(several paths)– GlobalObject`                         |
| 15.1% | 484 B |    484 B | `UnlinkedFunctionCodeBlock` | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several paths)– PassThrough ←(several paths)– GlobalObject` |
|  4.0% | 128 B |    128 B | `FunctionExecutable`        | `FunctionExecutable ← PassThrough ←(several paths)– GlobalObject`                                                             |
|  4.0% | 128 B | 1.57 KiB | `FunctionExecutable`        | `FunctionExecutable ←(several paths)– PassThrough ←(several paths)– GlobalObject`                                             |
|  4.0% | 128 B |    128 B | `FunctionExecutable`        | `FunctionExecutable ←(several paths)– PassThrough ←(several paths)– GlobalObject`                                             |

#### `anonymous`

|    % | Self | Retained | Name               | Path                                                                             |
| ---: | ---: | -------: | ------------------ | -------------------------------------------------------------------------------- |
| 2.5% | 80 B |     80 B | `NativeExecutable` | `NativeExecutable ← anonymous ←.evictIsolationSourceProviderCache– GlobalObject` |
| 2.5% | 80 B |     80 B | `NativeExecutable` | `NativeExecutable ← anonymous ←.evaluateCommonJSModule– GlobalObject`            |
| 2.5% | 80 B |     80 B | `NativeExecutable` | `NativeExecutable ← anonymous ←.createCommonJSModule– GlobalObject`              |
| 2.5% | 80 B |     80 B | `NativeExecutable` | `NativeExecutable ← anonymous ←.createInternalModuleById– GlobalObject`          |
| 2.5% | 80 B |     80 B | `NativeExecutable` | `NativeExecutable ← anonymous ←.resolveSync– GlobalObject`                       |

#### `pipeline`

|     % |     Self | Retained | Name                        | Path                                                                                                                                               |
| ----: | -------: | -------: | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 44.0% | 1.34 KiB | 1.34 KiB | `FunctionCodeBlock`         | `FunctionCodeBlock ← FunctionExecutable ← FunctionExecutable ← pipeline ←.pipeline– Object ←(several paths)– GlobalObject`                         |
| 19.6% |    611 B |    611 B | `UnlinkedFunctionCodeBlock` | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ← FunctionExecutable ← pipeline ←.pipeline– Object ←(several paths)– GlobalObject` |
|  4.1% |    128 B | 2.56 KiB | `FunctionExecutable`        | `FunctionExecutable ← pipeline ←.pipeline– Object ←(several paths)– GlobalObject`                                                                  |
|  4.1% |    128 B | 2.34 KiB | `FunctionExecutable`        | `FunctionExecutable ← FunctionExecutable ← pipeline ←.pipeline– Object ←(several paths)– GlobalObject`                                             |
|  3.6% |    112 B |    160 B | `Structure`                 | `Structure ← pipeline ←(several paths)– GlobalObject`                                                                                              |

#### `get`

|    % | Self | Retained | Name               | Path                                                         |
| ---: | ---: | -------: | ------------------ | ------------------------------------------------------------ |
| 2.7% | 80 B |     80 B | `NativeExecutable` | `NativeExecutable ← get ← GetterSetter ←.self– GlobalObject` |
| 2.7% | 80 B |     80 B | `NativeExecutable` | `NativeExecutable ← get ←(several paths)– GlobalObject`      |
| 2.7% | 80 B |     80 B | `NativeExecutable` | `NativeExecutable ← get ←(several paths)– GlobalObject`      |
| 0.6% | 18 B |     18 B | `get`              | `get ←.name– get ← GetterSetter ←.self– GlobalObject`        |
| 0.6% | 17 B |     17 B | `get`              | `get ←.name– get ←(several paths)– GlobalObject`             |

#### `Stream`

|    % |  Self | Retained | Name        | Path                                                                                                |
| ---: | ----: | -------: | ----------- | --------------------------------------------------------------------------------------------------- |
| 4.4% | 112 B | 2.34 KiB | `Structure` | `Structure ← Stream ←(several paths)– GlobalObject`                                                 |
| 4.4% | 112 B | 2.19 KiB | `Structure` | `Structure ← Structure ← Stream ←(several paths)– GlobalObject`                                     |
| 4.4% | 112 B | 2.08 KiB | `Structure` | `Structure ← Structure ← Structure ← Stream ←(several paths)– GlobalObject`                         |
| 4.4% | 112 B | 1.97 KiB | `Structure` | `Structure ← Structure ← Structure ← Structure ← Stream ←(several paths)– GlobalObject`             |
| 4.4% | 112 B | 1.86 KiB | `Structure` | `Structure ← Structure ← Structure ← Structure ← Structure ← Stream ←(several paths)– GlobalObject` |

#### `forEach`

|     % |  Self | Retained | Name                 | Path                                                                                                 |
| ----: | ----: | -------: | -------------------- | ---------------------------------------------------------------------------------------------------- |
| 33.8% | 828 B |    828 B | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← FunctionRareData ← forEach ←(several paths)– GlobalObject` |
| 24.7% | 604 B |    604 B | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← forEach ←(several paths)– (GC root)`                       |
|  5.2% | 128 B |    956 B | `FunctionExecutable` | `FunctionExecutable ← FunctionRareData ← forEach ←(several paths)– GlobalObject`                     |
|  5.2% | 128 B |    128 B | `FunctionExecutable` | `FunctionExecutable ← FunctionRareData ← forEach ←(several paths)– GlobalObject`                     |
|  5.2% | 128 B |    732 B | `FunctionExecutable` | `FunctionExecutable ← forEach ←(several paths)– (GC root)`                                           |

#### `set`

|    % | Self | Retained | Name               | Path                                                         |
| ---: | ---: | -------: | ------------------ | ------------------------------------------------------------ |
| 3.3% | 80 B |     80 B | `NativeExecutable` | `NativeExecutable ← set ← GetterSetter ←.self– GlobalObject` |
| 3.3% | 80 B |     80 B | `NativeExecutable` | `NativeExecutable ← set ←(several paths)– GlobalObject`      |
| 3.3% | 80 B |     80 B | `NativeExecutable` | `NativeExecutable ← set ←(several paths)– GlobalObject`      |
| 3.3% | 80 B |     80 B | `NativeExecutable` | `NativeExecutable ← set ←(several paths)– GlobalObject`      |
| 0.7% | 18 B |     18 B | `set`              | `set ←.name– set ← GetterSetter ←.self– GlobalObject`        |

#### `call`

|     % |  Self | Retained | Name                 | Path                                                                        |
| ----: | ----: | -------: | -------------------- | --------------------------------------------------------------------------- |
| 16.9% | 404 B |    404 B | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← call ←(several paths)– (GC root)` |
|  5.4% | 128 B |    532 B | `FunctionExecutable` | `FunctionExecutable ← call ←(several paths)– (GC root)`                     |

#### `newRegistryEntry`

|     % |  Self | Retained | Name                 | Path                                                                       |
| ----: | ----: | -------: | -------------------- | -------------------------------------------------------------------------- |
| 24.8% | 580 B |    580 B | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← newRegistryEntry ← GlobalObject` |
|  5.5% | 128 B | 2.25 KiB | `FunctionExecutable` | `FunctionExecutable ← newRegistryEntry ← GlobalObject`                     |
|  4.8% | 112 B |    112 B | `Structure`          | `Structure ← FunctionExecutable ← newRegistryEntry ← GlobalObject`         |
|  4.8% | 112 B |    112 B | `Structure`          | `Structure ← FunctionExecutable ← newRegistryEntry ← GlobalObject`         |
|  4.8% | 112 B |    112 B | `Structure`          | `Structure ← FunctionExecutable ← newRegistryEntry ← GlobalObject`         |

## Largest strings

Strings with the most bytes.

### Categories

Categories accounting for at least 1.0% of self size.

#### String

|    % |     Size | Instances | Paths | Value                                                 | Example path                                                                                                                                                                                                                          |
| ---: | -------: | --------: | ----: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.1% |   17 KiB |       153 |   153 | `https://abs.twimg.com/images/themes/theme1/bg.png`   | `https://abs.twimg.com/images/themes/theme1/bg.png ←.profile_background_image_url_https– Object ←.user– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                  |
| 1.1% | 16.8 KiB |        58 |    58 | `RT @shiawaseomamori: 一に止まると書いて、正しいという意味だなんて、この年にな…`  | `RT @shiawaseomamori: 一に止まると書いて、正しいという意味だなんて、この年にな… ←.text– Object ←[49]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                                              |
| 1.1% | 16.8 KiB |        58 |    58 | `一に止まると書いて、正しいという意味だなんて、この年になるまで知りませんでした。 人は生きていると…`  | `一に止まると書いて、正しいという意味だなんて、この年になるまで知りませんでした。 人は生きていると… ←.text– Object ←.retweeted_status– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                   |
| 1.1% | 16.7 KiB |       153 |   153 | `http://abs.twimg.com/images/themes/theme1/bg.png`    | `http://abs.twimg.com/images/themes/theme1/bg.png ←.profile_background_image_url– Object ←.user– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                         |
| 0.7% | 9.97 KiB |        58 |    58 | `自分が幸せだと周りも幸せにできる！  \nそんな人生を精一杯生きるために必要な言葉をお届けします♪ …` | `自分が幸せだと周りも幸せにできる！  \nそんな人生を精一杯生きるために必要な言葉をお届けします♪ … ←.description– Object ←.user– Object ←.retweeted_status– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`            |
| 0.6% | 9.52 KiB |        58 |    58 | `https://pbs.twimg.com/profile_images/501742437606…`  | `https://pbs.twimg.com/profile_images/501742437606… ←.profile_image_url_https– Object ←.user– Object ←.retweeted_status– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject` |
| 0.6% |  9.4 KiB |        58 |    58 | `http://pbs.twimg.com/profile_images/5017424376062…`  | `http://pbs.twimg.com/profile_images/5017424376062… ←.profile_image_url– Object ←.user– Object ←.retweeted_status– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`       |
| 0.6% | 9.06 KiB |        58 |    58 | `<a href="https://twitter.com/shiawaseomamori" rel…`  | `<a href="https://twitter.com/shiawaseomamori" rel… ←.source– Object ←.retweeted_status– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                 |
| 0.5% | 8.35 KiB |       503 |   503 | `ja`                                                  | `ja ←.iso_language_code– Object ←.metadata– Object ←[99]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                                                              |
| 0.5% | 7.59 KiB |        58 |    58 | `https://pbs.twimg.com/profile_banners/2745121514/…`  | `https://pbs.twimg.com/profile_banners/2745121514/… ←.profile_banner_url– Object ←.user– Object ←.retweeted_status– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`      |
| 0.3% | 5.21 KiB |       116 |   116 | `shiawaseomamori`                                     | `shiawaseomamori ←.screen_name– Object ←.user– Object ←.retweeted_status– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                                |
| 0.3% | 5.18 KiB |       312 |   312 | `C0DEED`                                              | `C0DEED ←.profile_background_color– Object ←.user– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                                                       |
| 0.3% |  4.3 KiB |        58 |    58 | `Sun Aug 31 00:16:06 +0000 2014`                      | `Sun Aug 31 00:16:06 +0000 2014 ←.created_at– Object ←.retweeted_status– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                                 |
| 0.3% |  4.3 KiB |        58 |    58 | `Tue Aug 19 14:45:19 +0000 2014`                      | `Tue Aug 19 14:45:19 +0000 2014 ←.created_at– Object ←.user– Object ←.retweeted_status– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                  |
| 0.2% | 3.52 KiB |        20 |    20 | `<a href="http://twitter.com/download/iphone" rel=…`  | `<a href="http://twitter.com/download/iphone" rel=… ←.source– Object ←[65]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                                            |
| 0.2% | 2.95 KiB |        58 |    58 | `505871615125491712`                                  | `505871615125491712 ←.id_str– Object ←.retweeted_status– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                                                 |
| 0.2% | 2.87 KiB |       173 |   173 | `recent`                                              | `recent ←.result_type– Object ←.metadata– Object ←[99]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                                                                |
| 0.2% | 2.74 KiB |       165 |   165 | `333333`                                              | `333333 ←.profile_text_color– Object ←.user– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                                                             |
| 0.2% | 2.66 KiB |       160 |   160 | `DDEEF6`                                              | `DDEEF6 ←.profile_sidebar_fill_color– Object ←.user– Object ←[99]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                                                     |
| 0.2% | 2.61 KiB |       157 |   157 | `0084B4`                                              | `0084B4 ←.profile_link_color– Object ←.user– Object ←[55]– Array (100) ←.statuses– Object ←[0]– Array (1) ←.documents– Object ←.__retained– GlobalObject`                                                                             |
