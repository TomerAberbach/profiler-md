# Heap snapshot

Held 1.91 MiB over 23,701 nodes and 58,968 edges, including 40.3 KiB from 83 unreachable nodes.

| Category           |     % |     Size |  Nodes |
| ------------------ | ----: | -------: | -----: |
| Code               | 35.7% |  698 KiB |  3,206 |
| String             | 34.5% |  674 KiB | 10,885 |
| Object shape       | 10.5% |  206 KiB |  1,886 |
| Object             | 10.3% |  201 KiB |  2,735 |
| Internal           |  3.9% | 75.8 KiB |    965 |
| Function           |  3.3% | 65.1 KiB |  1,816 |
| Array              |  1.7% | 33.2 KiB |  2,124 |
| Symbol             |  0.1% |  1.2 KiB |     77 |
| Native             | <0.1% |    387 B |      3 |
| Regular expression | <0.1% |     64 B |      2 |
| Big number         | <0.1% |     32 B |      1 |
| Synthetic          |  0.0% |      0 B |      1 |

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

Constructors with the most instance bytes, excluding referenced nodes.

|     % |     Size | Instances | Constructor                         |
| ----: | -------: | --------: | ----------------------------------- |
|  9.4% |  184 KiB |     2,631 | `Object`                            |
|  1.4% | 27.6 KiB |         4 | `ModuleRecord`                      |
|  0.5% | 10.3 KiB |         1 | `GlobalObject`                      |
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
|  9.4% |  184 KiB |     2,631 | `Object`                            |
|  0.5% | 10.3 KiB |         1 | `GlobalObject`                      |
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
| 1.4% | 27.6 KiB |         4 | `ModuleRecord` |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's self size.

##### `Object`

|    % |     Size | Nodes | Path                                                                     |
| ---: | -------: | ----: | ------------------------------------------------------------------------ |
| 1.6% | 2.86 KiB |    26 | `Object ←(several paths)– GlobalObject`                                  |
| 0.9% | 1.64 KiB |    17 | `Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |
| 0.3% |    640 B |     4 | `Object (unreachable)`                                                   |
| 0.1% |    225 B |     1 | `Object ←.versions– url  ←.process– GlobalObject`                        |
| 0.1% |    182 B |     1 | `Object ← GlobalObject`                                                  |

##### `ModuleRecord`

|      % |     Size | Nodes | Path                         |
| -----: | -------: | ----: | ---------------------------- |
| 100.0% | 27.6 KiB |     4 | `ModuleRecord (unreachable)` |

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

|     % |  Size | Nodes | Path                                                  |
| ----: | ----: | ----: | ----------------------------------------------------- |
| 38.9% | 128 B |     4 | `Map (unreachable)`                                   |
| 12.5% |  41 B |     1 | `Map ←(several paths)– GlobalObject`                  |
|  9.7% |  32 B |     1 | `Map ←.requireMap– GlobalObject`                      |
|  9.7% |  32 B |     1 | `Map ←.registry– ModuleLoader ←.Loader– GlobalObject` |
|  9.7% |  32 B |     1 | `Map ←.byId– Object ←.__retained– GlobalObject`       |

##### `Promise (fulfilled: Object)`

|      % |  Size | Nodes | Path                                        |
| -----: | ----: | ----: | ------------------------------------------- |
| 100.0% | 256 B |     8 | `Promise (fulfilled: Object) (unreachable)` |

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

|      % |  Size | Nodes | Path                                              |
| -----: | ----: | ----: | ------------------------------------------------- |
| 100.0% | 128 B |     4 | `Promise (fulfilled: JSSourceCode) (unreachable)` |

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

|      % | Size | Nodes | Path                                  |
| -----: | ---: | ----: | ------------------------------------- |
| 100.0% | 65 B |     1 | `ModuleNamespaceObject (unreachable)` |

##### `Promise (fulfilled)`

|      % | Size | Nodes | Path                                |
| -----: | ---: | ----: | ----------------------------------- |
| 100.0% | 64 B |     2 | `Promise (fulfilled) (unreachable)` |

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

|     % |     Size | Instances | Constructor              |
| ----: | -------: | --------: | ------------------------ |
| 91.5% | 1.75 MiB |         1 | `GlobalObject`           |
| 55.6% | 1.06 MiB |     2,631 | `Object`                 |
|  2.7% | 52.4 KiB |         1 | `url `                   |
|  2.7% | 52.3 KiB |         1 | `InternalModuleRegistry` |
|  1.4% | 27.6 KiB |         4 | `ModuleRecord`           |
|  1.1% | 22.4 KiB |         1 | `ModuleLoader`           |
|  0.9% | 18.4 KiB |         2 | `WriteStream`            |
|  0.9% |   17 KiB |        10 | `Map`                    |
|  0.8% | 15.4 KiB |         1 | `ReadStream`             |
|  0.3% |  4.9 KiB |         1 | `console`                |
|  0.2% | 4.88 KiB |         1 | `Prototype`              |
|  0.2% | 4.87 KiB |         1 | `Math`                   |
|  0.2% | 4.46 KiB |         1 | `String`                 |
|  0.2% | 4.22 KiB |         2 | `ReadableStream`         |
|  0.2% | 2.98 KiB |         2 | `Iterator`               |
|  0.2% | 2.96 KiB |         2 | `NodeJSFS`               |
|  0.1% | 2.39 KiB |         2 | `Blob`                   |
|  0.1% | 2.35 KiB |         2 | `ArrayBuffer`            |
|  0.1% | 2.17 KiB |         1 | `EventEmitter`           |
|  0.1% | 1.96 KiB |         3 | `FileSink`               |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Object

|     % |     Size | Instances | Constructor                        |
| ----: | -------: | --------: | ---------------------------------- |
| 91.5% | 1.75 MiB |         1 | `GlobalObject`                     |
| 55.6% | 1.06 MiB |     2,631 | `Object`                           |
|  2.7% | 52.4 KiB |         1 | `url `                             |
|  2.7% | 52.3 KiB |         1 | `InternalModuleRegistry`           |
|  0.9% | 18.4 KiB |         2 | `WriteStream`                      |
|  0.9% |   17 KiB |        10 | `Map`                              |
|  0.8% | 15.4 KiB |         1 | `ReadStream`                       |
|  0.3% |  4.9 KiB |         1 | `console`                          |
|  0.2% | 4.88 KiB |         1 | `Prototype`                        |
|  0.2% | 4.87 KiB |         1 | `Math`                             |
|  0.2% | 4.46 KiB |         1 | `String`                           |
|  0.2% | 4.22 KiB |         2 | `ReadableStream`                   |
|  0.2% | 2.98 KiB |         2 | `Iterator`                         |
|  0.2% | 2.96 KiB |         2 | `NodeJSFS`                         |
|  0.1% | 2.35 KiB |         2 | `ArrayBuffer`                      |
|  0.1% | 2.17 KiB |         1 | `EventEmitter`                     |
|  0.1% | 1.96 KiB |         3 | `FileSink`                         |
|  0.1% | 1.89 KiB |         2 | `FileInternalReadableStreamSource` |
|  0.1% | 1.23 KiB |         1 | `Stats`                            |
|  0.1% | 1.16 KiB |         1 | `AsyncDisposableStack`             |

##### Code

|    % |     Size | Instances | Constructor    |
| ---: | -------: | --------: | -------------- |
| 1.4% | 27.6 KiB |         4 | `ModuleRecord` |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's retained size.

##### `GlobalObject`

|      % |     Size | Nodes | Path                       |
| -----: | -------: | ----: | -------------------------- |
| 100.0% | 1.75 MiB |     1 | `GlobalObject ← (GC root)` |

##### `Object`

|     % |     Size | Nodes | Path                                                                     |
| ----: | -------: | ----: | ------------------------------------------------------------------------ |
| 80.9% |  880 KiB |     1 | `Object ←.__retained– GlobalObject`                                      |
| 38.9% |  423 KiB |     1 | `Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`  |
| 38.9% |  423 KiB |     1 | `Object ←[1]– Array (2) ←.documents– Object ←.__retained– GlobalObject`  |
|  6.8% | 74.3 KiB |    26 | `Object ←(several paths)– GlobalObject`                                  |
|  4.7% |   51 KiB |    17 | `Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |

##### `url `

|      % |     Size | Nodes | Path                           |
| -----: | -------: | ----: | ------------------------------ |
| 100.0% | 52.4 KiB |     1 | `url  ←.process– GlobalObject` |

##### `InternalModuleRegistry`

|      % |     Size | Nodes | Path                                                            |
| -----: | -------: | ----: | --------------------------------------------------------------- |
| 100.0% | 52.3 KiB |     1 | `InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |

##### `ModuleRecord`

|      % |     Size | Nodes | Path                         |
| -----: | -------: | ----: | ---------------------------- |
| 100.0% | 27.6 KiB |     4 | `ModuleRecord (unreachable)` |

##### `ModuleLoader`

|      % |     Size | Nodes | Path                                  |
| -----: | -------: | ----: | ------------------------------------- |
| 100.0% | 22.4 KiB |     1 | `ModuleLoader ←.Loader– GlobalObject` |

##### `WriteStream`

|     % |     Size | Nodes | Path                                                                                    |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------- |
| 42.2% | 7.75 KiB |     6 | `Structure ←(several WriteStream paths)– url  ←.process– GlobalObject`                  |
| 23.8% | 4.38 KiB |     1 | `WriteStream ←.stdout– url  ←.process– GlobalObject`                                    |
| 23.3% | 4.28 KiB |     1 | `WriteStream ←.stderr– url  ←.process– GlobalObject`                                    |
|  5.1% |    955 B |     1 | `UnlinkedFunctionCodeBlock ←(several WriteStream paths)– url  ←.process– GlobalObject`  |
|  2.6% |    480 B |     5 | `UnlinkedFunctionExecutable ←(several WriteStream paths)– url  ←.process– GlobalObject` |

##### `Map`

|     % |     Size | Nodes | Path                                                  |
| ----: | -------: | ----: | ----------------------------------------------------- |
| 94.8% | 16.1 KiB |     1 | `Map ←.byId– Object ←.__retained– GlobalObject`       |
|  2.0% |    352 B |     1 | `Map ←.registry– ModuleLoader ←.Loader– GlobalObject` |
|  1.9% |    329 B |     1 | `Map ←(several paths)– GlobalObject`                  |
|  0.7% |    128 B |     4 | `Map (unreachable)`                                   |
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

## Largest functions

Functions with the most instance bytes, including nodes only the instances keep alive.

|    % | Retained |     Self | Instances | Paths | Name                 | Example path                                                                                           |
| ---: | -------: | -------: | --------: | ----: | -------------------- | ------------------------------------------------------------------------------------------------------ |
| 4.3% | 83.9 KiB | 11.9 KiB |       376 |   348 | `Function`           | `Function ←.createNativeReadableStream– GlobalObject`                                                  |
| 0.4% | 8.59 KiB |    224 B |         3 |     3 | `matchesGlob`        | `matchesGlob ←(several paths)– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |
| 0.4% | 7.18 KiB |    350 B |        10 |    10 | `SafeIterator`       | `SafeIterator ←(several paths)– GlobalObject`                                                          |
| 0.3% | 6.21 KiB |     32 B |         1 |     1 | `duplexPair`         | `duplexPair ←(several paths)– GlobalObject`                                                            |
| 0.3% | 5.95 KiB | 1.37 KiB |        41 |    28 | `AsyncFunction`      | `AsyncFunction ←.Symbol.asyncDispose– Object ←(several paths)– GlobalObject`                           |
| 0.3% | 5.12 KiB |     38 B |         1 |     1 | `SafeMap`            | `SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`            |
| 0.3% |  4.9 KiB |     37 B |         1 |     1 | `SafeSet`            | `SafeSet ←(several paths)– GlobalObject`                                                               |
| 0.2% | 4.49 KiB |     32 B |         1 |     1 | `requestInstantiate` | `requestInstantiate ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject`                         |
| 0.2% | 3.91 KiB |     32 B |         1 |     1 | `requestSatisfyUtil` | `requestSatisfyUtil ←.requestSatisfyUtil– ModuleLoader ←.Loader– GlobalObject`                         |
| 0.2% |  3.8 KiB |     66 B |         2 |     1 | `compose`            | `compose ←(several paths)– GlobalObject`                                                               |
| 0.2% | 3.72 KiB |     72 B |         1 |     1 | `Object`             | `Object ←(several paths)– (GC root)`                                                                   |
| 0.2% | 3.12 KiB |     34 B |         1 |     1 | `PassThrough`        | `PassThrough ←(several paths)– GlobalObject`                                                           |
| 0.2% |  3.1 KiB | 1.01 KiB |        25 |    24 | `anonymous`          | `anonymous ←.createCommonJSModule– GlobalObject`                                                       |
| 0.2% | 3.04 KiB |     65 B |         2 |     2 | `pipeline`           | `pipeline ←.pipeline– Object ←(several paths)– GlobalObject`                                           |
| 0.2% | 2.95 KiB | 2.66 KiB |        85 |    54 | `get`                | `get ← GetterSetter ←.self– GlobalObject`                                                              |
| 0.1% | 2.49 KiB |     58 B |         1 |     1 | `Stream`             | `Stream ←(several paths)– GlobalObject`                                                                |
| 0.1% | 2.39 KiB |    200 B |         6 |     3 | `forEach`            | `forEach ←(several paths)– GlobalObject`                                                               |
| 0.1% | 2.36 KiB | 1.98 KiB |        63 |    44 | `set`                | `set ← GetterSetter ←.self– GlobalObject`                                                              |
| 0.1% | 2.33 KiB | 1.81 KiB |        20 |    20 | `call`               | `call ←(several paths)– (GC root)`                                                                     |
| 0.1% | 2.29 KiB |     32 B |         1 |     1 | `newRegistryEntry`   | `newRegistryEntry ← GlobalObject`                                                                      |

### Retained nodes

Retained nodes with the largest contribution to each function's retained size.

#### `Function`

|    % |     Self | Retained | Nodes | Name                        | Path                                                                                                                   |
| ---: | -------: | -------: | ----: | --------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 3.4% | 2.84 KiB | 3.09 KiB |     1 | `FunctionCodeBlock`         | `FunctionCodeBlock ← FunctionExecutable ←(several Function paths)– WriteStream ←.stdout– url  ←.process– GlobalObject` |
| 3.3% | 2.75 KiB |    3 KiB |     1 | `FunctionCodeBlock`         | `FunctionCodeBlock ← FunctionExecutable ←(several Function paths)– WriteStream ←.stderr– url  ←.process– GlobalObject` |
| 2.9% | 2.46 KiB | 2.58 KiB |     1 | `FunctionCodeBlock`         | `FunctionCodeBlock ← FunctionExecutable ←(several Function paths)– (GC root)`                                          |
| 1.2% |  1,002 B |  1,002 B |     1 | `UnlinkedFunctionCodeBlock` | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several Function paths)– (GC root)`                  |
| 1.1% |    955 B |    955 B |     1 | `UnlinkedFunctionCodeBlock` | `UnlinkedFunctionCodeBlock ←(several Function paths)– url  ←.process– GlobalObject`                                    |

#### `matchesGlob`

|     % |     Self | Retained | Nodes | Name                         | Path                                                                                                                                                                                         |
| ----: | -------: | -------: | ----: | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 73.9% | 6.35 KiB | 6.35 KiB |     1 | `FunctionCodeBlock`          | `FunctionCodeBlock ← FunctionExecutable ← FunctionExecutable ← matchesGlob ←(several paths)– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                         |
| 15.0% | 1.29 KiB | 1.29 KiB |     1 | `UnlinkedFunctionCodeBlock`  | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ← FunctionExecutable ← matchesGlob ←(several paths)– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |
|  1.5% |    128 B | 8.18 KiB |     1 | `FunctionExecutable`         | `FunctionExecutable ← matchesGlob ←(several paths)– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                                                                  |
|  1.5% |    128 B | 7.96 KiB |     1 | `FunctionExecutable`         | `FunctionExecutable ← FunctionExecutable ← matchesGlob ←(several paths)– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                                             |
|  1.1% |     96 B |     96 B |     1 | `UnlinkedFunctionExecutable` | `UnlinkedFunctionExecutable ← FunctionExecutable ← matchesGlob ←(several paths)– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                                     |

#### `SafeIterator`

|    % |  Self | Retained | Nodes | Name        | Path                                                                                                    |
| ---: | ----: | -------: | ----: | ----------- | ------------------------------------------------------------------------------------------------------- |
| 3.0% | 224 B | 1.31 KiB |     2 | `Structure` | `Structure ←(several SafeIterator paths)– GlobalObject`                                                 |
| 3.0% | 224 B |    1 KiB |     2 | `Structure` | `Structure ← Structure ←(several SafeIterator paths)– GlobalObject`                                     |
| 3.0% | 224 B |    704 B |     2 | `Structure` | `Structure ← Structure ← Structure ←(several SafeIterator paths)– GlobalObject`                         |
| 1.5% | 112 B |    384 B |     1 | `Structure` | `Structure ← Structure ← Structure ← Structure ←(several SafeIterator paths)– GlobalObject`             |
| 1.5% | 112 B |    224 B |     1 | `Structure` | `Structure ← Structure ← Structure ← Structure ← Structure ←(several SafeIterator paths)– GlobalObject` |

#### `duplexPair`

|     % |     Self | Retained | Nodes | Name                         | Path                                                                                                                         |
| ----: | -------: | -------: | ----: | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 22.7% | 1.41 KiB | 1.41 KiB |     1 | `FunctionCodeBlock`          | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– duplexPair ←(several paths)– GlobalObject`                         |
| 14.1% |    896 B |  3.2 KiB |     7 | `FunctionExecutable`         | `FunctionExecutable ←(several paths)– duplexPair ←(several paths)– GlobalObject`                                             |
| 10.7% |    678 B |    678 B |     1 | `UnlinkedFunctionCodeBlock`  | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several paths)– duplexPair ←(several paths)– GlobalObject` |
| 10.6% |    672 B |    672 B |     7 | `UnlinkedFunctionExecutable` | `UnlinkedFunctionExecutable ←(several paths)– duplexPair ←(several paths)– GlobalObject`                                     |
|  2.0% |    128 B |    128 B |     1 | `FunctionExecutable`         | `FunctionExecutable ← duplexPair ←(several paths)– GlobalObject`                                                             |

#### `AsyncFunction`

|    % |  Self | Retained | Nodes | Name                   | Path                                                                                     |
| ---: | ----: | -------: | ----: | ---------------------- | ---------------------------------------------------------------------------------------- |
| 7.9% | 480 B |    480 B |    10 | `JSLexicalEnvironment` | `JSLexicalEnvironment ← AsyncFunction ←(several paths)– GlobalObject`                    |
| 1.8% | 112 B |    160 B |     1 | `Structure`            | `Structure ← AsyncFunction ←.Symbol.asyncDispose– Object ←(several paths)– GlobalObject` |
| 1.8% | 112 B |    160 B |     1 | `Structure`            | `Structure ← AsyncFunction ←.constructor– AsyncFunction ← GlobalObject`                  |
| 0.8% |  48 B |     48 B |     1 | `JSLexicalEnvironment` | `JSLexicalEnvironment ← AsyncFunction ←.access– Object ←(several paths)– GlobalObject`   |
| 0.8% |  48 B |     48 B |     1 | `JSLexicalEnvironment` | `JSLexicalEnvironment ← AsyncFunction ←.chmod– Object ←(several paths)– GlobalObject`    |

#### `SafeMap`

|    % |  Self | Retained | Nodes | Name        | Path                                                                                                                                     |
| ---: | ----: | -------: | ----: | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 2.1% | 112 B | 1.52 KiB |     1 | `Structure` | `Structure ← SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                                  |
| 2.1% | 112 B |    480 B |     1 | `Structure` | `Structure ← Object ←.homeObject– SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`             |
| 2.1% | 112 B | 1.36 KiB |     1 | `Structure` | `Structure ← Structure ← SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`                      |
| 2.1% | 112 B |    320 B |     1 | `Structure` | `Structure ← Structure ← Object ←.homeObject– SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject` |
| 2.1% | 112 B | 1.25 KiB |     1 | `Structure` | `Structure ← Structure ← Structure ← SafeMap ←.SafeMap– Object ← InternalModuleRegistry ←.internalModuleRegistry– GlobalObject`          |

#### `SafeSet`

|    % |  Self | Retained | Nodes | Name        | Path                                                                                  |
| ---: | ----: | -------: | ----: | ----------- | ------------------------------------------------------------------------------------- |
| 2.2% | 112 B |  1.3 KiB |     1 | `Structure` | `Structure ← SafeSet ←(several paths)– GlobalObject`                                  |
| 2.2% | 112 B |    480 B |     1 | `Structure` | `Structure ← Object ←.homeObject– SafeSet ←(several paths)– GlobalObject`             |
| 2.2% | 112 B | 1.14 KiB |     1 | `Structure` | `Structure ← Structure ← SafeSet ←(several paths)– GlobalObject`                      |
| 2.2% | 112 B |    320 B |     1 | `Structure` | `Structure ← Structure ← Object ←.homeObject– SafeSet ←(several paths)– GlobalObject` |
| 2.2% | 112 B | 1.03 KiB |     1 | `Structure` | `Structure ← Structure ← Structure ← SafeSet ←(several paths)– GlobalObject`          |

#### `requestInstantiate`

|     % |     Self | Retained | Nodes | Name                 | Path                                                                                                                                                                                                      |
| ----: | -------: | -------: | ----: | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 57.5% | 2.58 KiB | 2.64 KiB |     1 | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← requestInstantiate ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject` |
| 15.8% |    724 B | 3.48 KiB |     1 | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← requestInstantiate ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject`                                          |
| 14.9% |    684 B | 4.33 KiB |     1 | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← requestInstantiate ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject`                                                                                   |
|  2.8% |    128 B | 4.46 KiB |     1 | `FunctionExecutable` | `FunctionExecutable ← requestInstantiate ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject`                                                                                                       |
|  2.8% |    128 B |  3.6 KiB |     1 | `FunctionExecutable` | `FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← requestInstantiate ←.requestInstantiate– ModuleLoader ←.Loader– GlobalObject`                                                              |

#### `requestSatisfyUtil`

|     % |     Self | Retained | Nodes | Name                 | Path                                                                                                                                                                                                      |
| ----: | -------: | -------: | ----: | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 48.5% | 1.89 KiB | 2.66 KiB |     1 | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← requestSatisfyUtil ←.requestSatisfyUtil– ModuleLoader ←.Loader– GlobalObject`                                          |
| 23.1% |    924 B | 3.75 KiB |     1 | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← requestSatisfyUtil ←.requestSatisfyUtil– ModuleLoader ←.Loader– GlobalObject`                                                                                   |
| 14.9% |    596 B |    596 B |     1 | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← requestSatisfyUtil ←.requestSatisfyUtil– ModuleLoader ←.Loader– GlobalObject` |
|  3.2% |    128 B | 3.88 KiB |     1 | `FunctionExecutable` | `FunctionExecutable ← requestSatisfyUtil ←.requestSatisfyUtil– ModuleLoader ←.Loader– GlobalObject`                                                                                                       |
|  3.2% |    128 B | 2.79 KiB |     1 | `FunctionExecutable` | `FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← requestSatisfyUtil ←.requestSatisfyUtil– ModuleLoader ←.Loader– GlobalObject`                                                              |

#### `compose`

|     % |     Self | Retained | Nodes | Name                        | Path                                                                                                                           |
| ----: | -------: | -------: | ----: | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 53.6% | 2.04 KiB | 2.04 KiB |     1 | `FunctionCodeBlock`         | `FunctionCodeBlock ← FunctionExecutable ← FunctionExecutable ← compose ←(several paths)– GlobalObject`                         |
| 19.8% |    772 B |    772 B |     1 | `UnlinkedFunctionCodeBlock` | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ← FunctionExecutable ← compose ←(several paths)– GlobalObject` |
|  4.1% |    160 B |    160 B |     1 | `JSLexicalEnvironment`      | `JSLexicalEnvironment ← compose ←(several paths)– GlobalObject`                                                                |
|  3.3% |    128 B | 3.38 KiB |     1 | `FunctionExecutable`        | `FunctionExecutable ← compose ←(several paths)– GlobalObject`                                                                  |
|  3.3% |    128 B | 3.16 KiB |     1 | `FunctionExecutable`        | `FunctionExecutable ← FunctionExecutable ← compose ←(several paths)– GlobalObject`                                             |

#### `Object`

|    % |  Self | Retained | Nodes | Name                 | Path                                                                                 |
| ---: | ----: | -------: | ----: | -------------------- | ------------------------------------------------------------------------------------ |
| 3.4% | 128 B |    128 B |     1 | `FunctionExecutable` | `FunctionExecutable ← groupBy ←.groupBy– Object ←(several paths)– (GC root)`         |
| 2.9% | 112 B |  1.3 KiB |     1 | `Structure`          | `Structure ← Object ←(several paths)– (GC root)`                                     |
| 2.9% | 112 B | 1.14 KiB |     1 | `Structure`          | `Structure ← Structure ← Object ←(several paths)– (GC root)`                         |
| 2.9% | 112 B | 1.03 KiB |     1 | `Structure`          | `Structure ← Structure ← Structure ← Object ←(several paths)– (GC root)`             |
| 2.9% | 112 B |    944 B |     1 | `Structure`          | `Structure ← Structure ← Structure ← Structure ← Object ←(several paths)– (GC root)` |

#### `PassThrough`

|     % |  Self | Retained | Nodes | Name                         | Path                                                                                                                          |
| ----: | ----: | -------: | ----: | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 28.2% | 900 B |    900 B |     1 | `FunctionCodeBlock`          | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– PassThrough ←(several paths)– GlobalObject`                         |
| 15.1% | 484 B |    484 B |     1 | `UnlinkedFunctionCodeBlock`  | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several paths)– PassThrough ←(several paths)– GlobalObject` |
|  8.0% | 256 B |  1.7 KiB |     2 | `FunctionExecutable`         | `FunctionExecutable ←(several paths)– PassThrough ←(several paths)– GlobalObject`                                             |
|  6.0% | 192 B |    192 B |     2 | `UnlinkedFunctionExecutable` | `UnlinkedFunctionExecutable ←(several paths)– PassThrough ←(several paths)– GlobalObject`                                     |
|  4.0% | 128 B |    128 B |     1 | `FunctionExecutable`         | `FunctionExecutable ← PassThrough ←(several paths)– GlobalObject`                                                             |

#### `anonymous`

|    % |  Self | Retained | Nodes | Name               | Path                                                                          |
| ---: | ----: | -------: | ----: | ------------------ | ----------------------------------------------------------------------------- |
| 5.0% | 160 B |    160 B |     2 | `NativeExecutable` | `NativeExecutable ← anonymous ←(several paths)– GlobalObject`                 |
| 2.5% |  80 B |     80 B |     1 | `NativeExecutable` | `NativeExecutable ← anonymous ←.createCommonJSModule– GlobalObject`           |
| 2.5% |  80 B |     80 B |     1 | `NativeExecutable` | `NativeExecutable ← anonymous ←.createInternalModuleById– GlobalObject`       |
| 2.5% |  80 B |     80 B |     1 | `NativeExecutable` | `NativeExecutable ← anonymous ←.createUninitializedArrayBuffer– GlobalObject` |
| 2.5% |  80 B |     80 B |     1 | `NativeExecutable` | `NativeExecutable ← anonymous ←.evaluateCommonJSModule– GlobalObject`         |

#### `pipeline`

|     % |     Self | Retained | Nodes | Name                        | Path                                                                                                                                               |
| ----: | -------: | -------: | ----: | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 44.0% | 1.34 KiB | 1.34 KiB |     1 | `FunctionCodeBlock`         | `FunctionCodeBlock ← FunctionExecutable ← FunctionExecutable ← pipeline ←.pipeline– Object ←(several paths)– GlobalObject`                         |
| 19.6% |    611 B |    611 B |     1 | `UnlinkedFunctionCodeBlock` | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ← FunctionExecutable ← pipeline ←.pipeline– Object ←(several paths)– GlobalObject` |
|  4.1% |    128 B | 2.56 KiB |     1 | `FunctionExecutable`        | `FunctionExecutable ← pipeline ←.pipeline– Object ←(several paths)– GlobalObject`                                                                  |
|  4.1% |    128 B | 2.34 KiB |     1 | `FunctionExecutable`        | `FunctionExecutable ← FunctionExecutable ← pipeline ←.pipeline– Object ←(several paths)– GlobalObject`                                             |
|  3.6% |    112 B |    160 B |     1 | `Structure`                 | `Structure ← pipeline ←(several paths)– GlobalObject`                                                                                              |

#### `get`

|    % |  Self | Retained | Nodes | Name               | Path                                                         |
| ---: | ----: | -------: | ----: | ------------------ | ------------------------------------------------------------ |
| 5.3% | 160 B |    160 B |     2 | `NativeExecutable` | `NativeExecutable ← get ←(several paths)– GlobalObject`      |
| 2.7% |  80 B |     80 B |     1 | `NativeExecutable` | `NativeExecutable ← get ← GetterSetter ←.self– GlobalObject` |
| 1.1% |  34 B |     34 B |     2 | `get`              | `get ←.name– get ←(several paths)– GlobalObject`             |
| 0.6% |  18 B |     18 B |     1 | `get`              | `get ←.name– get ← GetterSetter ←.self– GlobalObject`        |

#### `Stream`

|    % |  Self | Retained | Nodes | Name        | Path                                                                                                |
| ---: | ----: | -------: | ----: | ----------- | --------------------------------------------------------------------------------------------------- |
| 4.4% | 112 B | 2.34 KiB |     1 | `Structure` | `Structure ← Stream ←(several paths)– GlobalObject`                                                 |
| 4.4% | 112 B | 2.19 KiB |     1 | `Structure` | `Structure ← Structure ← Stream ←(several paths)– GlobalObject`                                     |
| 4.4% | 112 B | 2.08 KiB |     1 | `Structure` | `Structure ← Structure ← Structure ← Stream ←(several paths)– GlobalObject`                         |
| 4.4% | 112 B | 1.97 KiB |     1 | `Structure` | `Structure ← Structure ← Structure ← Structure ← Stream ←(several paths)– GlobalObject`             |
| 4.4% | 112 B | 1.86 KiB |     1 | `Structure` | `Structure ← Structure ← Structure ← Structure ← Structure ← Stream ←(several paths)– GlobalObject` |

#### `forEach`

|     % |  Self | Retained | Nodes | Name                 | Path                                                                                                 |
| ----: | ----: | -------: | ----: | -------------------- | ---------------------------------------------------------------------------------------------------- |
| 33.8% | 828 B |    828 B |     1 | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← FunctionRareData ← forEach ←(several paths)– GlobalObject` |
| 24.7% | 604 B |    604 B |     1 | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← forEach ←(several paths)– GlobalObject`                    |
| 10.4% | 256 B | 1.06 KiB |     2 | `FunctionExecutable` | `FunctionExecutable ← FunctionRareData ← forEach ←(several paths)– GlobalObject`                     |
|  5.2% | 128 B |    732 B |     1 | `FunctionExecutable` | `FunctionExecutable ← forEach ←(several paths)– GlobalObject`                                        |
|  3.3% |  80 B |     80 B |     1 | `NativeExecutable`   | `NativeExecutable ← forEach ←.forEach– Iterator ← GlobalObject`                                      |

#### `set`

|    % |  Self | Retained | Nodes | Name               | Path                                                         |
| ---: | ----: | -------: | ----: | ------------------ | ------------------------------------------------------------ |
| 9.9% | 240 B |    240 B |     3 | `NativeExecutable` | `NativeExecutable ← set ←(several paths)– GlobalObject`      |
| 3.3% |  80 B |     80 B |     1 | `NativeExecutable` | `NativeExecutable ← set ← GetterSetter ←.self– GlobalObject` |
| 2.1% |  51 B |     51 B |     3 | `set`              | `set ←.name– set ←(several paths)– GlobalObject`             |
| 0.7% |  18 B |     18 B |     1 | `set`              | `set ←.name– set ← GetterSetter ←.self– GlobalObject`        |

#### `call`

|     % |  Self | Retained | Nodes | Name                 | Path                                                                        |
| ----: | ----: | -------: | ----: | -------------------- | --------------------------------------------------------------------------- |
| 16.9% | 404 B |    404 B |     1 | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← call ←(several paths)– (GC root)` |
|  5.4% | 128 B |    532 B |     1 | `FunctionExecutable` | `FunctionExecutable ← call ←(several paths)– (GC root)`                     |

#### `newRegistryEntry`

|     % |     Self | Retained | Nodes | Name                 | Path                                                                       |
| ----: | -------: | -------: | ----: | -------------------- | -------------------------------------------------------------------------- |
| 62.2% | 1.42 KiB | 1.56 KiB |    13 | `Structure`          | `Structure ← FunctionExecutable ← newRegistryEntry ← GlobalObject`         |
| 24.8% |    580 B |    580 B |     1 | `FunctionCodeBlock`  | `FunctionCodeBlock ← FunctionExecutable ← newRegistryEntry ← GlobalObject` |
|  5.5% |    128 B | 2.25 KiB |     1 | `FunctionExecutable` | `FunctionExecutable ← newRegistryEntry ← GlobalObject`                     |

## Largest strings

Strings with the most bytes.

### Categories

Categories accounting for at least 1.0% of self size.

#### String

|    % |     Size | Instances | Paths | Value                                                 | Example path                                                                                                                                                                                                                          |
| ---: | -------: | --------: | ----: | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.7% | 34.1 KiB |       306 |   306 | `https://abs.twimg.com/images/themes/theme1/bg.png`   | `https://abs.twimg.com/images/themes/theme1/bg.png ←.profile_background_image_url_https– Object ←.user– Object ←[0]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                   |
| 1.7% | 33.5 KiB |       116 |   116 | `RT @shiawaseomamori: 一に止まると書いて、正しいという意味だなんて、この年にな…`  | `RT @shiawaseomamori: 一に止まると書いて、正しいという意味だなんて、この年にな… ←.text– Object ←[10]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                                              |
| 1.7% | 33.5 KiB |       116 |   116 | `一に止まると書いて、正しいという意味だなんて、この年になるまで知りませんでした。 人は生きていると…`  | `一に止まると書いて、正しいという意味だなんて、この年になるまで知りませんでした。 人は生きていると… ←.text– Object ←.retweeted_status– Object ←[10]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                   |
| 1.7% | 33.5 KiB |       306 |   306 | `http://abs.twimg.com/images/themes/theme1/bg.png`    | `http://abs.twimg.com/images/themes/theme1/bg.png ←.profile_background_image_url– Object ←.user– Object ←[0]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                          |
| 1.0% | 19.9 KiB |       116 |   116 | `自分が幸せだと周りも幸せにできる！  \nそんな人生を精一杯生きるために必要な言葉をお届けします♪ …` | `自分が幸せだと周りも幸せにできる！  \nそんな人生を精一杯生きるために必要な言葉をお届けします♪ … ←.description– Object ←.user– Object ←.retweeted_status– Object ←[10]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`            |
| 1.0% |   19 KiB |       116 |   116 | `https://pbs.twimg.com/profile_images/501742437606…`  | `https://pbs.twimg.com/profile_images/501742437606… ←.profile_image_url_https– Object ←.user– Object ←.retweeted_status– Object ←[10]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject` |
| 1.0% | 18.8 KiB |       116 |   116 | `http://pbs.twimg.com/profile_images/5017424376062…`  | `http://pbs.twimg.com/profile_images/5017424376062… ←.profile_image_url– Object ←.user– Object ←.retweeted_status– Object ←[10]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`       |
| 0.9% | 18.1 KiB |       116 |   116 | `<a href="https://twitter.com/shiawaseomamori" rel…`  | `<a href="https://twitter.com/shiawaseomamori" rel… ←.source– Object ←.retweeted_status– Object ←[10]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                 |
| 0.9% | 16.7 KiB |     1,006 | 1,006 | `ja`                                                  | `ja ←.lang– Object ←[0]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                                                                                               |
| 0.8% | 15.2 KiB |       116 |   116 | `https://pbs.twimg.com/profile_banners/2745121514/…`  | `https://pbs.twimg.com/profile_banners/2745121514/… ←.profile_banner_url– Object ←.user– Object ←.retweeted_status– Object ←[10]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`      |
| 0.5% | 10.4 KiB |       232 |   232 | `shiawaseomamori`                                     | `shiawaseomamori ←.screen_name– Object ←.user– Object ←.retweeted_status– Object ←[10]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                                |
| 0.5% | 10.4 KiB |       624 |   624 | `C0DEED`                                              | `C0DEED ←.profile_background_color– Object ←.user– Object ←[0]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                                                        |
| 0.4% | 8.61 KiB |       116 |   116 | `Sun Aug 31 00:16:06 +0000 2014`                      | `Sun Aug 31 00:16:06 +0000 2014 ←.created_at– Object ←.retweeted_status– Object ←[10]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                                 |
| 0.4% | 8.61 KiB |       116 |   116 | `Tue Aug 19 14:45:19 +0000 2014`                      | `Tue Aug 19 14:45:19 +0000 2014 ←.created_at– Object ←.user– Object ←.retweeted_status– Object ←[10]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                  |
| 0.4% | 7.03 KiB |        40 |    40 | `<a href="http://twitter.com/download/iphone" rel=…`  | `<a href="http://twitter.com/download/iphone" rel=… ←.source– Object ←[0]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                                             |
| 0.3% | 5.89 KiB |       116 |   116 | `505871615125491712`                                  | `505871615125491712 ←.id_str– Object ←.retweeted_status– Object ←[10]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                                                 |
| 0.3% | 5.74 KiB |       346 |   346 | `recent`                                              | `recent ←.result_type– Object ←.metadata– Object ←[0]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                                                                 |
| 0.3% | 5.48 KiB |       330 |   330 | `333333`                                              | `333333 ←.profile_text_color– Object ←.user– Object ←[0]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                                                              |
| 0.3% | 5.31 KiB |       320 |   320 | `DDEEF6`                                              | `DDEEF6 ←.profile_sidebar_fill_color– Object ←.user– Object ←[0]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                                                      |
| 0.3% | 5.21 KiB |       314 |   314 | `0084B4`                                              | `0084B4 ←.profile_link_color– Object ←.user– Object ←[0]– Array (100) ←.statuses– Object ←[0]– Array (2) ←.documents– Object ←.__retained– GlobalObject`                                                                              |
