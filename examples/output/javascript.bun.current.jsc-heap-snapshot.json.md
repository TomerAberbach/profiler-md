# Heap snapshot

Held 1.88 MiB over 23,643 nodes and 59,611 edges, including 40 KiB from 93 unreachable nodes.

| Category           |     % |     Size |  Nodes |
| ------------------ | ----: | -------: | -----: |
| String             | 35.0% |  673 KiB | 10,863 |
| Code               | 33.5% |  645 KiB |  2,779 |
| Object shape       | 10.7% |  205 KiB |  1,878 |
| Object             | 10.5% |  203 KiB |  2,758 |
| Internal           |  5.0% | 95.3 KiB |  1,302 |
| Function           |  3.4% | 65.2 KiB |  1,816 |
| Array              |  1.8% | 34.4 KiB |  2,164 |
| Symbol             |  0.1% |  1.2 KiB |     77 |
| Regular expression | <0.1% |    352 B |      4 |
| Native             | <0.1% |     59 B |      2 |

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

Constructors with the most instance bytes, excluding referenced nodes.

|     % |     Size | Instances | Constructor                  |
| ----: | -------: | --------: | ---------------------------- |
| 13.7% |  263 KiB |       126 | `FunctionCodeBlock`          |
| 10.7% |  205 KiB |     1,878 | `Structure`                  |
|  9.6% |  185 KiB |     2,637 | `Object`                     |
|  6.1% |  117 KiB |       934 | `FunctionExecutable`         |
|  4.8% | 92.5 KiB |       125 | `UnlinkedFunctionCodeBlock`  |
|  4.5% |   87 KiB |       928 | `UnlinkedFunctionExecutable` |
|  3.3% | 62.6 KiB |     1,737 | `Function`                   |
|  2.7% |   51 KiB |       653 | `NativeExecutable`           |
|  1.7% | 33.3 KiB |     2,129 | `Array`                      |
|  1.4% | 27.8 KiB |         4 | `ModuleRecord`               |
|  1.0% | 18.3 KiB |       390 | `PropertyTable`              |
|  0.9% | 17.2 KiB |        10 | `Cell Butterfly`             |
|  0.9% | 16.4 KiB |       210 | `FunctionRareData`           |
|  0.7% | 12.7 KiB |       170 | `JSLexicalEnvironment`       |
|  0.6% | 11.6 KiB |       185 | `SymbolTable`                |
|  0.5% | 10.3 KiB |         1 | `GlobalObject`               |
|  0.5% | 9.84 KiB |       105 | `StructureRareData`          |
|  0.3% | 4.96 KiB |         1 | `ModuleProgramCodeBlock`     |
|  0.2% | 4.59 KiB |       147 | `GetterSetter`               |
|  0.1% | 2.29 KiB |        70 | `AsyncFunction`              |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Code

|     % |     Size | Instances | Constructor                      |
| ----: | -------: | --------: | -------------------------------- |
| 13.7% |  263 KiB |       126 | `FunctionCodeBlock`              |
|  6.1% |  117 KiB |       934 | `FunctionExecutable`             |
|  4.8% | 92.5 KiB |       125 | `UnlinkedFunctionCodeBlock`      |
|  4.5% |   87 KiB |       928 | `UnlinkedFunctionExecutable`     |
|  2.7% |   51 KiB |       653 | `NativeExecutable`               |
|  1.4% | 27.8 KiB |         4 | `ModuleRecord`                   |
|  0.3% | 4.96 KiB |         1 | `ModuleProgramCodeBlock`         |
|  0.1% | 1.77 KiB |         2 | `UnlinkedModuleProgramCodeBlock` |
| <0.1% |    224 B |         2 | `ModuleProgramExecutable`        |
| <0.1% |    128 B |         4 | `JSSourceCode`                   |

##### Object shape

|     % |    Size | Instances | Constructor |
| ----: | ------: | --------: | ----------- |
| 10.7% | 205 KiB |     1,878 | `Structure` |

##### Object

|     % |     Size | Instances | Constructor                        |
| ----: | -------: | --------: | ---------------------------------- |
|  9.6% |  185 KiB |     2,637 | `Object`                           |
|  0.5% | 10.3 KiB |         1 | `GlobalObject`                     |
|  0.1% | 1.19 KiB |         1 | `InternalModuleRegistry`           |
|  0.1% | 1.14 KiB |         2 | `NodeJSFS`                         |
| <0.1% |    829 B |         4 | `FileSink`                         |
| <0.1% |    659 B |         2 | `FileInternalReadableStreamSource` |
| <0.1% |    512 B |        16 | `InternalPromise`                  |
| <0.1% |    363 B |         2 | `Blob`                             |
| <0.1% |    329 B |        10 | `Map`                              |
| <0.1% |    242 B |         2 | `WriteStream`                      |
| <0.1% |    213 B |         1 | `Process`                          |
| <0.1% |    210 B |         4 | `Generator`                        |
| <0.1% |    156 B |         3 | `ReadableStream`                   |
| <0.1% |    130 B |         4 | `JSAsyncGeneratorFunction`         |
| <0.1% |    108 B |         3 | `Set`                              |
| <0.1% |     91 B |         1 | `ReadStream`                       |
| <0.1% |     80 B |         2 | `Stats`                            |
| <0.1% |     76 B |         2 | `Dirent`                           |
| <0.1% |     76 B |         2 | `StringDecoder`                    |
| <0.1% |     70 B |         1 | `String`                           |

##### Internal

|     % |     Size | Instances | Constructor                  |
| ----: | -------: | --------: | ---------------------------- |
|  1.0% | 18.3 KiB |       390 | `PropertyTable`              |
|  0.9% | 17.2 KiB |        10 | `Cell Butterfly`             |
|  0.9% | 16.4 KiB |       210 | `FunctionRareData`           |
|  0.7% | 12.7 KiB |       170 | `JSLexicalEnvironment`       |
|  0.6% | 11.6 KiB |       185 | `SymbolTable`                |
|  0.5% | 9.84 KiB |       105 | `StructureRareData`          |
|  0.2% | 4.59 KiB |       147 | `GetterSetter`               |
|  0.1% | 2.17 KiB |         4 | `JSModuleEnvironment`        |
|  0.1% | 1.44 KiB |        46 | `CustomGetterSetter`         |
| <0.1% |    768 B |        16 | `DOMAttributeGetterSetter`   |
| <0.1% |    208 B |        13 | `StructureChain`             |
| <0.1% |    144 B |         3 | `JSPropertyNameEnumerator`   |
| <0.1% |     64 B |         1 | `JSGlobalLexicalEnvironment` |
| <0.1% |     48 B |         1 | `PromiseReaction`            |

##### Function

|     % |     Size | Instances | Constructor              |
| ----: | -------: | --------: | ------------------------ |
|  3.3% | 62.6 KiB |     1,737 | `Function`               |
|  0.1% | 2.29 KiB |        70 | `AsyncFunction`          |
| <0.1% |    128 B |         4 | `Callee`                 |
| <0.1% |    102 B |         3 | `GeneratorFunction`      |
| <0.1% |     70 B |         2 | `AsyncGeneratorFunction` |

##### Array

|     % |     Size | Instances | Constructor           |
| ----: | -------: | --------: | --------------------- |
|  1.7% | 33.3 KiB |     2,129 | `Array`               |
|  0.1% | 1.06 KiB |        34 | `SparseArrayValueMap` |
| <0.1% |     18 B |         1 | `Array Iterator`      |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's self size.

##### `FunctionCodeBlock`

|     % |     Size | Nodes | Path                                                                                                                                                                  |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 55.3% |  146 KiB |    52 | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                                                                   |
| 18.7% | 49.2 KiB |    11 | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– (GC root)`                                                                                                  |
|  2.8% |  7.4 KiB |     1 | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)` |
|  2.4% | 6.35 KiB |     1 | `FunctionCodeBlock ← FunctionExecutable ← FunctionExecutable ← Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                 |
|  2.4% | 6.26 KiB |     7 | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                          |

##### `Structure`

|    % |     Size | Nodes | Path                                                                        |
| ---: | -------: | ----: | --------------------------------------------------------------------------- |
| 9.3% | 19.1 KiB |   175 | `Structure ←(several paths)– GlobalObject ← (GC root)`                      |
| 5.6% | 11.5 KiB |   105 | `Structure ← GlobalObject ← (GC root)`                                      |
| 4.0% |  8.2 KiB |    75 | `Structure ←(several paths)– (GC root)`                                     |
| 2.9% | 6.02 KiB |    55 | `Structure ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)` |
| 2.4% | 4.92 KiB |    45 | `Structure ← (GC root)`                                                     |

##### `Object`

|    % |     Size | Nodes | Path                                                                      |
| ---: | -------: | ----: | ------------------------------------------------------------------------- |
| 1.3% | 2.33 KiB |    23 | `Object ←(several paths)– GlobalObject ← (GC root)`                       |
| 0.9% | 1.64 KiB |    17 | `Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`              |
| 0.3% |    640 B |     4 | `Object (unreachable)`                                                    |
| 0.3% |    571 B |     4 | `Object ←(several paths)– (GC root)`                                      |
| 0.1% |    242 B |     4 | `Object ←.prototype– Function ←(several paths)– GlobalObject ← (GC root)` |

##### `FunctionExecutable`

|     % |     Size | Nodes | Path                                                                                         |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------- |
| 43.0% | 50.3 KiB |   402 | `FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                              |
| 15.3% | 17.9 KiB |   143 | `FunctionExecutable ←(several paths)– (GC root)`                                             |
|  3.3% | 3.88 KiB |    31 | `FunctionExecutable ← Function ← GlobalObject ← (GC root)`                                   |
|  1.5% | 1.75 KiB |    14 | `FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ←(several paths)– (GC root)`    |
|  1.4% | 1.63 KiB |    13 | `FunctionExecutable ←(several paths)– ReadStream ←(several paths)– GlobalObject ← (GC root)` |

##### `UnlinkedFunctionCodeBlock`

|     % |     Size | Nodes | Path                                                                                                                                        |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 36.8% |   34 KiB |    28 | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                 |
| 21.5% | 19.9 KiB |    33 | `UnlinkedFunctionCodeBlock ←(several paths)– GlobalObject ← (GC root)`                                                                      |
| 18.5% | 17.1 KiB |    38 | `UnlinkedFunctionCodeBlock ←(several paths)– (GC root)`                                                                                     |
| 14.3% | 13.2 KiB |    12 | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several paths)– (GC root)`                                                |
|  1.7% | 1.62 KiB |     3 | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ← FunctionExecutable ← Function ←(several paths)– GlobalObject ← (GC root)` |

##### `UnlinkedFunctionExecutable`

|     % |     Size | Nodes | Path                                                                                         |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------- |
| 41.8% | 36.4 KiB |   388 | `UnlinkedFunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                      |
| 16.3% | 14.2 KiB |   151 | `UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                     |
|  9.8% | 8.53 KiB |    91 | `UnlinkedFunctionExecutable ← (GC root)`                                                     |
|  2.3% | 1.97 KiB |    21 | `UnlinkedFunctionExecutable ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)` |
|  1.9% | 1.69 KiB |    18 | `UnlinkedFunctionExecutable ← FunctionExecutable ← Function ← GlobalObject ← (GC root)`      |

##### `Function`

|     % |     Size | Nodes | Path                                                                                    |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------- |
| 12.5% | 7.84 KiB |   240 | `Function ←(several paths)– GlobalObject ← (GC root)`                                   |
|  3.1% | 1.94 KiB |    56 | `Function ← GlobalObject ← (GC root)`                                                   |
|  2.9% | 1.82 KiB |    51 | `Function ←(several paths)– (GC root)`                                                  |
|  0.6% |    406 B |    12 | `Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |
|  0.6% |    374 B |    11 | `Function ← GetterSetter ←(several paths)– (GC root)`                                   |

##### `NativeExecutable`

|     % |     Size | Nodes | Path                                                                                                                       |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------- |
| 18.8% | 9.61 KiB |   123 | `NativeExecutable ← Function ←(several paths)– GlobalObject ← (GC root)`                                                   |
|  4.6% | 2.34 KiB |    30 | `NativeExecutable ← Function ←(several paths)– (GC root)`                                                                  |
|  2.6% | 1.33 KiB |    17 | `NativeExecutable ← Function ← GlobalObject ← (GC root)`                                                                   |
|  1.7% |    880 B |    11 | `NativeExecutable ← Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                 |
|  1.7% |    880 B |    11 | `NativeExecutable ← Function ←(several paths)– Object ←.win32– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `Array`

|    % | Size | Nodes | Path                                                                                           |
| ---: | ---: | ----: | ---------------------------------------------------------------------------------------------- |
| 0.2% | 80 B |     5 | `Array (unreachable)`                                                                          |
| 0.2% | 66 B |     1 | `Array ←(several paths)– (GC root)`                                                            |
| 0.1% | 48 B |     3 | `Array ←.customPromisifyArgs– Function ←(several paths)– GlobalObject ← (GC root)`             |
| 0.1% | 32 B |     2 | `Array ←.kConstruct– Object ←._events– WriteStream ←(several paths)– GlobalObject ← (GC root)` |
| 0.1% | 32 B |     2 | `Array ← Process ← GlobalObject ← (GC root)`                                                   |

##### `ModuleRecord`

|      % |     Size | Nodes | Path                         |
| -----: | -------: | ----: | ---------------------------- |
| 100.0% | 27.8 KiB |     4 | `ModuleRecord (unreachable)` |

##### `PropertyTable`

|     % |     Size | Nodes | Path                                                                                                           |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------- |
| 12.8% | 2.34 KiB |    50 | `PropertyTable ← Structure ←(several paths)– GlobalObject ← (GC root)`                                         |
|  6.2% | 1.13 KiB |    24 | `PropertyTable ← Structure ←(several paths)– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
|  4.6% |    864 B |    18 | `PropertyTable ← Structure ←(several paths)– (GC root)`                                                        |
|  3.3% |    624 B |    13 | `PropertyTable ← Structure ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`       |
|  3.1% |    576 B |    12 | `PropertyTable ← Structure ← Object ←(several paths)– GlobalObject ← (GC root)`                                |

##### `Cell Butterfly`

|     % |   Size | Nodes | Path                                                                               |
| ----: | -----: | ----: | ---------------------------------------------------------------------------------- |
| 93.5% | 16 KiB |     1 | `Cell Butterfly ← Map ←.byId– Object ←.__retained– GlobalObject ← (GC root)`       |
|  3.6% |  640 B |     2 | `Cell Butterfly (unreachable)`                                                     |
|  1.8% |  320 B |     1 | `Cell Butterfly ← Map ←.registry– ModuleLoader ←.Loader– GlobalObject ← (GC root)` |
|  0.7% |  128 B |     4 | `Cell Butterfly ←(several paths)– (GC root)`                                       |
|  0.2% |   32 B |     1 | `Cell Butterfly ←(several paths)– GlobalObject ← (GC root)`                        |

##### `FunctionRareData`

|     % |     Size | Nodes | Path                                                                                                                                                           |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 11.0% |  1.8 KiB |    23 | `FunctionRareData ← Function ←(several paths)– GlobalObject ← (GC root)`                                                                                       |
|  7.6% | 1.25 KiB |    16 | `FunctionRareData ← AsyncFunction ←(several paths)– GlobalObject ← (GC root)`                                                                                  |
|  1.4% |    240 B |     3 | `FunctionRareData ← Function ←(several paths)– (GC root)`                                                                                                      |
|  0.5% |     80 B |     1 | `FunctionRareData ← Function ←.Symbol.iterator– Object ←.prototype– Function ←(several paths)– GlobalObject ← (GC root)`                                       |
|  0.5% |     80 B |     1 | `FunctionRareData ← Function ←.Symbol.iterator– Object ←.prototype– Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `JSLexicalEnvironment`

|     % |     Size | Nodes | Path                                                                                     |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------- |
| 34.3% | 4.34 KiB |    23 | `JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)`                        |
|  5.9% |    768 B |     5 | `JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)` |
|  4.3% |    560 B |     8 | `JSLexicalEnvironment ← Function ←(several paths)– GlobalObject ← (GC root)`             |
|  4.0% |    512 B |     2 | `JSLexicalEnvironment ←(several paths)– (GC root)`                                       |
|  3.7% |    480 B |    10 | `JSLexicalEnvironment ← AsyncFunction ←(several paths)– GlobalObject ← (GC root)`        |

##### `SymbolTable`

|     % |     Size | Nodes | Path                                                                                |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------- |
| 44.9% | 5.19 KiB |    83 | `SymbolTable ←(several paths)– GlobalObject ← (GC root)`                            |
| 16.8% | 1.94 KiB |    31 | `SymbolTable ←(several paths)– (GC root)`                                           |
|  7.6% |    896 B |    14 | `SymbolTable ←(several paths)– Function ←(several paths)– GlobalObject ← (GC root)` |
|  7.0% |    832 B |    13 | `SymbolTable ← SymbolTable ←(several paths)– GlobalObject ← (GC root)`              |
|  3.8% |    448 B |     7 | `SymbolTable ← SymbolTable ←(several paths)– (GC root)`                             |

##### `GlobalObject`

|      % |     Size | Nodes | Path                       |
| -----: | -------: | ----: | -------------------------- |
| 100.0% | 10.3 KiB |     1 | `GlobalObject ← (GC root)` |

##### `StructureRareData`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                       |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 20.0% | 1.97 KiB |    21 | `StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                                                                                                                                                                                                                                                 |
|  2.9% |    288 B |     3 | `StructureRareData ← Structure ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                                                                                                                                                                                                                 |
|  1.9% |    192 B |     2 | `StructureRareData ← Structure ← GlobalObject ← (GC root)`                                                                                                                                                                                                                                                                                 |
|  1.9% |    192 B |     2 | `StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)` |
|  1.9% |    192 B |     2 | `StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                 |

##### `ModuleProgramCodeBlock`

|      % |     Size | Nodes | Path                                   |
| -----: | -------: | ----: | -------------------------------------- |
| 100.0% | 4.96 KiB |     1 | `ModuleProgramCodeBlock (unreachable)` |

##### `GetterSetter`

|    % |  Size | Nodes | Path                                                                          |
| ---: | ----: | ----: | ----------------------------------------------------------------------------- |
| 7.5% | 352 B |    11 | `GetterSetter ←(several paths)– (GC root)`                                    |
| 3.4% | 160 B |     5 | `GetterSetter ←.destroyed– Object ←(several paths)– GlobalObject ← (GC root)` |
| 2.7% | 128 B |     4 | `GetterSetter ← GlobalObject ← (GC root)`                                     |
| 2.7% | 128 B |     4 | `GetterSetter ←.closed– Object ←(several paths)– GlobalObject ← (GC root)`    |
| 2.7% | 128 B |     4 | `GetterSetter ←.errored– Object ←(several paths)– GlobalObject ← (GC root)`   |

##### `AsyncFunction`

|     % |  Size | Nodes | Path                                                                          |
| ----: | ----: | ----: | ----------------------------------------------------------------------------- |
| 32.9% | 771 B |    23 | `AsyncFunction ←(several paths)– GlobalObject ← (GC root)`                    |
|  2.9% |  67 B |     2 | `AsyncFunction ←.chown– Object ←(several paths)– GlobalObject ← (GC root)`    |
|  2.9% |  67 B |     2 | `AsyncFunction ←.chmod– Object ←(several paths)– GlobalObject ← (GC root)`    |
|  2.9% |  67 B |     2 | `AsyncFunction ←.stat– Object ←(several paths)– GlobalObject ← (GC root)`     |
|  2.9% |  67 B |     2 | `AsyncFunction ←.truncate– Object ←(several paths)– GlobalObject ← (GC root)` |

##### `JSModuleEnvironment`

|      % |     Size | Nodes | Path                                |
| -----: | -------: | ----: | ----------------------------------- |
| 100.0% | 2.17 KiB |     4 | `JSModuleEnvironment (unreachable)` |

##### `UnlinkedModuleProgramCodeBlock`

|      % |     Size | Nodes | Path                                         |
| -----: | -------: | ----: | -------------------------------------------- |
| 100.0% | 1.77 KiB |     2 | `UnlinkedModuleProgramCodeBlock ← (GC root)` |

##### `CustomGetterSetter`

|    % | Size | Nodes | Path                                                                           |
| ---: | ---: | ----: | ------------------------------------------------------------------------------ |
| 2.2% | 32 B |     1 | `CustomGetterSetter ←.arguments– Function ←(several paths)– (GC root)`         |
| 2.2% | 32 B |     1 | `CustomGetterSetter ←.caller– Function ←(several paths)– (GC root)`            |
| 2.2% | 32 B |     1 | `CustomGetterSetter ←.constructor– Iterator ← GlobalObject ← (GC root)`        |
| 2.2% | 32 B |     1 | `CustomGetterSetter ←.Symbol.toStringTag– Iterator ← GlobalObject ← (GC root)` |
| 2.2% | 32 B |     1 | `CustomGetterSetter ←.Buffer– GlobalObject ← (GC root)`                        |

##### `InternalModuleRegistry`

|      % |     Size | Nodes | Path                                                |
| -----: | -------: | ----: | --------------------------------------------------- |
| 100.0% | 1.19 KiB |     1 | `InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `NodeJSFS`

|     % |     Size | Nodes | Path                                                  |
| ----: | -------: | ----: | ----------------------------------------------------- |
| 90.9% | 1.04 KiB |     1 | `NodeJSFS ←(several paths)– GlobalObject ← (GC root)` |
|  9.1% |    106 B |     1 | `NodeJSFS ← Structure ← GlobalObject ← (GC root)`     |

##### `SparseArrayValueMap`

|    % | Size | Nodes | Path                                                                                                                                                                                                                |
| ---: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 5.9% | 64 B |     2 | `SparseArrayValueMap ← Object ←.prototype– Function ←(several paths)– GlobalObject ← (GC root)`                                                                                                                     |
| 5.9% | 64 B |     2 | `SparseArrayValueMap ← Function ←(several paths)– GlobalObject ← (GC root)`                                                                                                                                         |
| 2.9% | 32 B |     1 | `SparseArrayValueMap ← Object ←.prototype– Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                                                                               |
| 2.9% | 32 B |     1 | `SparseArrayValueMap ← Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                                                                                                   |
| 2.9% | 32 B |     1 | `SparseArrayValueMap ← Object ←.prototype– Function ←.SafeIterator– JSLexicalEnvironment ← Function ←.entries– Object ←.homeObject– Function ←.SafeMap– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `FileSink`

|     % |  Size | Nodes | Path                                                                                      |
| ----: | ----: | ----: | ----------------------------------------------------------------------------------------- |
| 90.7% | 752 B |     2 | `FileSink ←.kWriteStreamFastPath– WriteStream ←(several paths)– GlobalObject ← (GC root)` |
|  6.0% |  50 B |     1 | `FileSink ← GlobalObject ← (GC root)`                                                     |
|  3.3% |  27 B |     1 | `FileSink ← Structure ← GlobalObject ← (GC root)`                                         |

##### `DOMAttributeGetterSetter`

|    % | Size | Nodes | Path                                                                                             |
| ---: | ---: | ----: | ------------------------------------------------------------------------------------------------ |
| 6.3% | 48 B |     1 | `DOMAttributeGetterSetter ←.Dirent– NodeJSFS ← Structure ← GlobalObject ← (GC root)`             |
| 6.3% | 48 B |     1 | `DOMAttributeGetterSetter ←.Stats– NodeJSFS ← Structure ← GlobalObject ← (GC root)`              |
| 6.3% | 48 B |     1 | `DOMAttributeGetterSetter ←.lastChar– StringDecoder ←(several paths)– GlobalObject ← (GC root)`  |
| 6.3% | 48 B |     1 | `DOMAttributeGetterSetter ←.lastNeed– StringDecoder ←(several paths)– GlobalObject ← (GC root)`  |
| 6.3% | 48 B |     1 | `DOMAttributeGetterSetter ←.lastTotal– StringDecoder ←(several paths)– GlobalObject ← (GC root)` |

##### `FileInternalReadableStreamSource`

|     % |  Size | Nodes | Path                                                                       |
| ----: | ----: | ----: | -------------------------------------------------------------------------- |
| 95.9% | 632 B |     1 | `FileInternalReadableStreamSource ←(several paths)– (GC root)`             |
|  4.1% |  27 B |     1 | `FileInternalReadableStreamSource ← Structure ←(several paths)– (GC root)` |

##### `InternalPromise`

|      % |  Size | Nodes | Path                            |
| -----: | ----: | ----: | ------------------------------- |
| 100.0% | 512 B |    16 | `InternalPromise (unreachable)` |

##### `Blob`

|     % |  Size | Nodes | Path                                              |
| ----: | ----: | ----: | ------------------------------------------------- |
| 90.4% | 328 B |     1 | `Blob ← GlobalObject ← (GC root)`                 |
|  9.6% |  35 B |     1 | `Blob ←(several paths)– GlobalObject ← (GC root)` |

##### `Map`

|     % |  Size | Nodes | Path                                                                                                                                                      |
| ----: | ----: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 38.9% | 128 B |     4 | `Map (unreachable)`                                                                                                                                       |
| 12.5% |  41 B |     1 | `Map ←(several paths)– GlobalObject ← (GC root)`                                                                                                          |
|  9.7% |  32 B |     1 | `Map ←.registry– ModuleLoader ←.Loader– GlobalObject ← (GC root)`                                                                                         |
|  9.7% |  32 B |     1 | `Map ← GlobalObject ← (GC root)`                                                                                                                          |
|  9.7% |  32 B |     1 | `Map ←.dummy– JSLexicalEnvironment ←(several paths)– Object ←.homeObject– Function ←.SafeMap– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `WriteStream`

|      % |  Size | Nodes | Path                                                     |
| -----: | ----: | ----: | -------------------------------------------------------- |
| 100.0% | 242 B |     2 | `WriteStream ←(several paths)– GlobalObject ← (GC root)` |

##### `ModuleProgramExecutable`

|      % |  Size | Nodes | Path                                    |
| -----: | ----: | ----: | --------------------------------------- |
| 100.0% | 224 B |     2 | `ModuleProgramExecutable (unreachable)` |

##### `Process`

|      % |  Size | Nodes | Path                                 |
| -----: | ----: | ----: | ------------------------------------ |
| 100.0% | 213 B |     1 | `Process ← GlobalObject ← (GC root)` |

##### `Generator`

|     % |  Size | Nodes | Path                                   |
| ----: | ----: | ----: | -------------------------------------- |
| 91.4% | 192 B |     3 | `Generator (unreachable)`              |
|  8.6% |  18 B |     1 | `Generator ← GlobalObject ← (GC root)` |

##### `StructureChain`

|     % | Size | Nodes | Path                                                                                           |
| ----: | ---: | ----: | ---------------------------------------------------------------------------------------------- |
| 23.1% | 48 B |     3 | `StructureChain ← Structure ← Structure ←(several paths)– GlobalObject ← (GC root)`            |
| 15.4% | 32 B |     2 | `StructureChain ← Structure ← Structure ← Function ←(several paths)– GlobalObject ← (GC root)` |
| 15.4% | 32 B |     2 | `StructureChain ← Structure ←(several paths)– GlobalObject ← (GC root)`                        |
|  7.7% | 16 B |     1 | `StructureChain ←(several paths)– (GC root)`                                                   |
|  7.7% | 16 B |     1 | `StructureChain ← Structure ← Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`      |

##### `ReadableStream`

|     % | Size | Nodes | Path                                         |
| ----: | ---: | ----: | -------------------------------------------- |
| 42.9% | 67 B |     1 | `ReadableStream ← GlobalObject ← (GC root)`  |
| 35.9% | 56 B |     1 | `ReadableStream ← (GC root)`                 |
| 21.2% | 33 B |     1 | `ReadableStream ←(several paths)– (GC root)` |

##### `JSPropertyNameEnumerator`

|     % | Size | Nodes | Path                                                                                                                                                    |
| ----: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 33.3% | 48 B |     1 | `JSPropertyNameEnumerator ← (GC root)`                                                                                                                  |
| 33.3% | 48 B |     1 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                                   |
| 33.3% | 48 B |     1 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ← FunctionExecutable ←(several paths)– ReadStream ←(several paths)– GlobalObject ← (GC root)` |

##### `JSAsyncGeneratorFunction`

|     % | Size | Nodes | Path                                                                                                                       |
| ----: | ---: | ----: | -------------------------------------------------------------------------------------------------------------------------- |
| 26.2% | 34 B |     1 | `JSAsyncGeneratorFunction ←.Symbol.asyncIterator– Object ←.prototype– Function ←(several paths)– GlobalObject ← (GC root)` |
| 24.6% | 32 B |     1 | `JSAsyncGeneratorFunction ←(several paths)– GlobalObject ← (GC root)`                                                      |
| 24.6% | 32 B |     1 | `JSAsyncGeneratorFunction ←.fromReadable– JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)`                 |
| 24.6% | 32 B |     1 | `JSAsyncGeneratorFunction ←.createAsyncIterator– JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)`          |

##### `JSSourceCode`

|      % |  Size | Nodes | Path                         |
| -----: | ----: | ----: | ---------------------------- |
| 100.0% | 128 B |     4 | `JSSourceCode (unreachable)` |

##### `Callee`

|     % | Size | Nodes | Path                                |
| ----: | ---: | ----: | ----------------------------------- |
| 75.0% | 96 B |     3 | `Callee ← GlobalObject ← (GC root)` |
| 25.0% | 32 B |     1 | `Callee (unreachable)`              |

##### `Set`

|     % | Size | Nodes | Path                                                                                                                          |
| ----: | ---: | ----: | ----------------------------------------------------------------------------------------------------------------------------- |
| 40.7% | 44 B |     1 | `Set ←(several paths)– GlobalObject ← (GC root)`                                                                              |
| 29.6% | 32 B |     1 | `Set ←.dummy– JSLexicalEnvironment ←(several paths)– Object ←.prototype– Function ←(several paths)– GlobalObject ← (GC root)` |
| 29.6% | 32 B |     1 | `Set ←.allowedNodeEnvironmentFlags– Process ← GlobalObject ← (GC root)`                                                       |

##### `GeneratorFunction`

|     % | Size | Nodes | Path                                                                                       |
| ----: | ---: | ----: | ------------------------------------------------------------------------------------------ |
| 50.0% | 51 B |     1 | `GeneratorFunction ←.constructor– GeneratorFunction ← GlobalObject ← (GC root)`            |
| 31.4% | 32 B |     1 | `GeneratorFunction ←.globSync– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |
| 18.6% | 19 B |     1 | `GeneratorFunction ← GlobalObject ← (GC root)`                                             |

##### `ReadStream`

|      % | Size | Nodes | Path                                                    |
| -----: | ---: | ----: | ------------------------------------------------------- |
| 100.0% | 91 B |     1 | `ReadStream ←(several paths)– GlobalObject ← (GC root)` |

##### `Stats`

|     % | Size | Nodes | Path                                               |
| ----: | ---: | ----: | -------------------------------------------------- |
| 63.7% | 51 B |     1 | `Stats ← GlobalObject ← (GC root)`                 |
| 36.3% | 29 B |     1 | `Stats ←(several paths)– GlobalObject ← (GC root)` |

##### `Dirent`

|     % | Size | Nodes | Path                                                |
| ----: | ---: | ----: | --------------------------------------------------- |
| 67.1% | 51 B |     1 | `Dirent ← GlobalObject ← (GC root)`                 |
| 32.9% | 25 B |     1 | `Dirent ←(several paths)– GlobalObject ← (GC root)` |

##### `StringDecoder`

|     % | Size | Nodes | Path                                                       |
| ----: | ---: | ----: | ---------------------------------------------------------- |
| 67.1% | 51 B |     1 | `StringDecoder ← GlobalObject ← (GC root)`                 |
| 32.9% | 25 B |     1 | `StringDecoder ←(several paths)– GlobalObject ← (GC root)` |

##### `String`

|      % | Size | Nodes | Path                                |
| -----: | ---: | ----: | ----------------------------------- |
| 100.0% | 70 B |     1 | `String ← GlobalObject ← (GC root)` |

##### `AsyncGeneratorFunction`

|     % | Size | Nodes | Path                                                                                      |
| ----: | ---: | ----: | ----------------------------------------------------------------------------------------- |
| 72.9% | 51 B |     1 | `AsyncGeneratorFunction ←.constructor– AsyncGeneratorFunction ← GlobalObject ← (GC root)` |
| 27.1% | 19 B |     1 | `AsyncGeneratorFunction ← GlobalObject ← (GC root)`                                       |

##### `JSGlobalLexicalEnvironment`

|      % | Size | Nodes | Path                                                    |
| -----: | ---: | ----: | ------------------------------------------------------- |
| 100.0% | 64 B |     1 | `JSGlobalLexicalEnvironment ← GlobalObject ← (GC root)` |

##### `PromiseReaction`

|      % | Size | Nodes | Path                            |
| -----: | ---: | ----: | ------------------------------- |
| 100.0% | 48 B |     1 | `PromiseReaction (unreachable)` |

##### `Array Iterator`

|      % | Size | Nodes | Path                                        |
| -----: | ---: | ----: | ------------------------------------------- |
| 100.0% | 18 B |     1 | `Array Iterator ← GlobalObject ← (GC root)` |

### Retained size

Constructors with the most instance bytes, including nodes only the instances keep alive.

|     % |     Size | Instances | Constructor                  |
| ----: | -------: | --------: | ---------------------------- |
| 87.1% | 1.64 MiB |         1 | `GlobalObject`               |
| 56.3% | 1.06 MiB |     2,637 | `Object`                     |
| 45.3% |  871 KiB |     2,129 | `Array`                      |
| 34.6% |  665 KiB |     1,737 | `Function`                   |
| 29.0% |  558 KiB |       934 | `FunctionExecutable`         |
| 14.0% |  269 KiB |       126 | `FunctionCodeBlock`          |
| 12.5% |  240 KiB |     1,878 | `Structure`                  |
|  4.8% | 92.5 KiB |       125 | `UnlinkedFunctionCodeBlock`  |
|  4.5% | 87.3 KiB |       928 | `UnlinkedFunctionExecutable` |
|  2.7% |   51 KiB |       653 | `NativeExecutable`           |
|  2.6% | 49.5 KiB |         1 | `InternalModuleRegistry`     |
|  1.4% | 27.8 KiB |         4 | `ModuleRecord`               |
|  1.4% | 27.3 KiB |       170 | `JSLexicalEnvironment`       |
|  1.2% | 22.4 KiB |         1 | `ModuleLoader`               |
|  1.1% | 21.5 KiB |       105 | `StructureRareData`          |
|  1.0% | 18.9 KiB |         1 | `Process`                    |
|  1.0% | 18.7 KiB |         2 | `WriteStream`                |
|  1.0% | 18.3 KiB |       390 | `PropertyTable`              |
|  0.9% | 17.5 KiB |       210 | `FunctionRareData`           |
|  0.9% | 17.2 KiB |        10 | `Cell Butterfly`             |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Code

|     % |     Size | Instances | Constructor                      |
| ----: | -------: | --------: | -------------------------------- |
| 29.0% |  558 KiB |       934 | `FunctionExecutable`             |
| 14.0% |  269 KiB |       126 | `FunctionCodeBlock`              |
|  4.8% | 92.5 KiB |       125 | `UnlinkedFunctionCodeBlock`      |
|  4.5% | 87.3 KiB |       928 | `UnlinkedFunctionExecutable`     |
|  2.7% |   51 KiB |       653 | `NativeExecutable`               |
|  1.4% | 27.8 KiB |         4 | `ModuleRecord`                   |
|  0.3% | 4.96 KiB |         1 | `ModuleProgramCodeBlock`         |
|  0.2% | 3.05 KiB |         2 | `UnlinkedModuleProgramCodeBlock` |
| <0.1% |    224 B |         2 | `ModuleProgramExecutable`        |
| <0.1% |    128 B |         4 | `JSSourceCode`                   |

##### Object shape

|     % |    Size | Instances | Constructor |
| ----: | ------: | --------: | ----------- |
| 12.5% | 240 KiB |     1,878 | `Structure` |

##### Object

|     % |     Size | Instances | Constructor                        |
| ----: | -------: | --------: | ---------------------------------- |
| 87.1% | 1.64 MiB |         1 | `GlobalObject`                     |
| 56.3% | 1.06 MiB |     2,637 | `Object`                           |
|  2.6% | 49.5 KiB |         1 | `InternalModuleRegistry`           |
|  1.0% | 18.9 KiB |         1 | `Process`                          |
|  1.0% | 18.7 KiB |         2 | `WriteStream`                      |
|  0.9% |   17 KiB |        10 | `Map`                              |
|  0.8% | 15.6 KiB |         1 | `ReadStream`                       |
|  0.5% | 9.41 KiB |         3 | `ReadableStream`                   |
|  0.3% | 4.89 KiB |         1 | `console`                          |
|  0.3% | 4.88 KiB |         1 | `Prototype`                        |
|  0.3% | 4.86 KiB |         1 | `Math`                             |
|  0.2% | 4.45 KiB |         1 | `String`                           |
|  0.2% | 2.98 KiB |         2 | `Iterator`                         |
|  0.2% | 2.95 KiB |         2 | `NodeJSFS`                         |
|  0.1% | 2.41 KiB |         4 | `FileSink`                         |
|  0.1% | 2.38 KiB |         2 | `Blob`                             |
|  0.1% | 2.35 KiB |         2 | `ArrayBuffer`                      |
|  0.1% | 2.17 KiB |         1 | `EventEmitter`                     |
|  0.1% | 1.89 KiB |         2 | `FileInternalReadableStreamSource` |
|  0.1% | 1.46 KiB |         2 | `Stats`                            |

##### Internal

|     % |     Size | Instances | Constructor                  |
| ----: | -------: | --------: | ---------------------------- |
|  1.4% | 27.3 KiB |       170 | `JSLexicalEnvironment`       |
|  1.1% | 21.5 KiB |       105 | `StructureRareData`          |
|  1.0% | 18.3 KiB |       390 | `PropertyTable`              |
|  0.9% | 17.5 KiB |       210 | `FunctionRareData`           |
|  0.9% | 17.2 KiB |        10 | `Cell Butterfly`             |
|  0.8% | 16.3 KiB |       147 | `GetterSetter`               |
|  0.6% | 11.6 KiB |       185 | `SymbolTable`                |
|  0.1% | 2.17 KiB |         4 | `JSModuleEnvironment`        |
|  0.1% | 1.44 KiB |        46 | `CustomGetterSetter`         |
| <0.1% |    768 B |        16 | `DOMAttributeGetterSetter`   |
| <0.1% |    240 B |         1 | `JSGlobalLexicalEnvironment` |
| <0.1% |    212 B |         3 | `JSPropertyNameEnumerator`   |
| <0.1% |    208 B |        13 | `StructureChain`             |
| <0.1% |     48 B |         1 | `PromiseReaction`            |

##### Function

|     % |     Size | Instances | Constructor              |
| ----: | -------: | --------: | ------------------------ |
| 34.6% |  665 KiB |     1,737 | `Function`               |
|  0.4% | 8.05 KiB |        70 | `AsyncFunction`          |
| <0.1% |    488 B |         3 | `GeneratorFunction`      |
| <0.1% |    466 B |         2 | `AsyncGeneratorFunction` |
| <0.1% |    128 B |         4 | `Callee`                 |

##### Array

|     % |     Size | Instances | Constructor           |
| ----: | -------: | --------: | --------------------- |
| 45.3% |  871 KiB |     2,129 | `Array`               |
|  0.1% | 1.06 KiB |        34 | `SparseArrayValueMap` |
| <0.1% |    464 B |         1 | `Array Iterator`      |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's retained size.

##### `GlobalObject`

|      % |     Size | Nodes | Path                       |
| -----: | -------: | ----: | -------------------------- |
| 100.0% | 1.64 MiB |     1 | `GlobalObject ← (GC root)` |

##### `Object`

|     % |     Size | Nodes | Path                                                                            |
| ----: | -------: | ----: | ------------------------------------------------------------------------------- |
| 81.2% |  880 KiB |     1 | `Object ←.__retained– GlobalObject ← (GC root)`                                 |
| 39.0% |  423 KiB |     1 | `Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
| 39.0% |  423 KiB |     1 | `Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
|  5.7% | 61.6 KiB |    23 | `Object ←(several paths)– GlobalObject ← (GC root)`                             |
|  4.5% | 48.2 KiB |    17 | `Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                    |

##### `Array`

|     % |     Size | Nodes | Path                                                                                                                                              |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 99.1% |  863 KiB |     1 | `Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                                                |
| 48.5% |  422 KiB |     1 | `Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                 |
| 48.5% |  422 KiB |     1 | `Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                 |
|  0.6% | 5.28 KiB |     1 | `Array ←(several paths)– (GC root)`                                                                                                               |
|  0.1% | 1.08 KiB |     1 | `Array ←.media– Object ←.entities– Object ←[98]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |

##### `Function`

|    % |     Size | Nodes | Path                                                                                    |
| ---: | -------: | ----: | --------------------------------------------------------------------------------------- |
| 7.8% | 51.6 KiB |   240 | `Function ←(several paths)– GlobalObject ← (GC root)`                                   |
| 2.5% | 16.5 KiB |    56 | `Function ← GlobalObject ← (GC root)`                                                   |
| 2.3% | 15.6 KiB |    51 | `Function ←(several paths)– (GC root)`                                                  |
| 1.5% | 9.95 KiB |    20 | `JSLexicalEnvironment ←(several Function paths)– GlobalObject ← (GC root)`              |
| 1.4% | 9.63 KiB |    12 | `Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `FunctionExecutable`

|     % |     Size | Nodes | Path                                                                                                         |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------ |
| 46.4% |  259 KiB |   402 | `FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                              |
| 16.6% | 92.5 KiB |   143 | `FunctionExecutable ←(several paths)– (GC root)`                                                             |
|  2.6% | 14.8 KiB |     8 | `FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`     |
|  1.8% | 9.88 KiB |    31 | `FunctionExecutable ← Function ← GlobalObject ← (GC root)`                                                   |
|  1.5% | 8.18 KiB |     1 | `FunctionExecutable ← Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `FunctionCodeBlock`

|     % |     Size | Nodes | Path                                                                                                                                                                  |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 59.6% |  161 KiB |    52 | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                                                                   |
| 20.7% | 55.8 KiB |    11 | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– (GC root)`                                                                                                  |
|  5.1% | 13.8 KiB |     7 | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                          |
|  2.7% |  7.4 KiB |     1 | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)` |
|  2.4% | 6.35 KiB |     1 | `FunctionCodeBlock ← FunctionExecutable ← FunctionExecutable ← Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                 |

##### `Structure`

|     % |     Size | Nodes | Path                                                                                                |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------- |
| 20.4% |   49 KiB |   175 | `Structure ←(several paths)– GlobalObject ← (GC root)`                                              |
| 10.7% | 25.8 KiB |    12 | `Structure ← Object ←(several paths)– GlobalObject ← (GC root)`                                     |
| 10.0% |   24 KiB |     7 | `Structure ← Structure ← Object ←(several paths)– GlobalObject ← (GC root)`                         |
|  9.6% | 23.2 KiB |     7 | `Structure ← Structure ← Structure ← Object ←(several paths)– GlobalObject ← (GC root)`             |
|  9.3% | 22.4 KiB |     6 | `Structure ← Structure ← Structure ← Structure ← Object ←(several paths)– GlobalObject ← (GC root)` |

##### `UnlinkedFunctionCodeBlock`

|     % |     Size | Nodes | Path                                                                                                                                        |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 36.8% |   34 KiB |    28 | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                 |
| 21.5% | 19.9 KiB |    33 | `UnlinkedFunctionCodeBlock ←(several paths)– GlobalObject ← (GC root)`                                                                      |
| 18.5% | 17.1 KiB |    38 | `UnlinkedFunctionCodeBlock ←(several paths)– (GC root)`                                                                                     |
| 14.3% | 13.2 KiB |    12 | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several paths)– (GC root)`                                                |
|  1.7% | 1.62 KiB |     3 | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ← FunctionExecutable ← Function ←(several paths)– GlobalObject ← (GC root)` |

##### `UnlinkedFunctionExecutable`

|     % |     Size | Nodes | Path                                                                                         |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------- |
| 41.7% | 36.4 KiB |   388 | `UnlinkedFunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                      |
| 16.2% | 14.2 KiB |   151 | `UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                     |
|  9.8% | 8.53 KiB |    91 | `UnlinkedFunctionExecutable ← (GC root)`                                                     |
|  2.3% | 1.97 KiB |    21 | `UnlinkedFunctionExecutable ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)` |
|  1.9% | 1.69 KiB |    18 | `UnlinkedFunctionExecutable ← FunctionExecutable ← Function ← GlobalObject ← (GC root)`      |

##### `NativeExecutable`

|     % |     Size | Nodes | Path                                                                                                                       |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------- |
| 18.8% | 9.61 KiB |   123 | `NativeExecutable ← Function ←(several paths)– GlobalObject ← (GC root)`                                                   |
|  4.6% | 2.34 KiB |    30 | `NativeExecutable ← Function ←(several paths)– (GC root)`                                                                  |
|  2.6% | 1.33 KiB |    17 | `NativeExecutable ← Function ← GlobalObject ← (GC root)`                                                                   |
|  1.7% |    880 B |    11 | `NativeExecutable ← Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                 |
|  1.7% |    880 B |    11 | `NativeExecutable ← Function ←(several paths)– Object ←.win32– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `InternalModuleRegistry`

|      % |     Size | Nodes | Path                                                |
| -----: | -------: | ----: | --------------------------------------------------- |
| 100.0% | 49.5 KiB |     1 | `InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `ModuleRecord`

|      % |     Size | Nodes | Path                         |
| -----: | -------: | ----: | ---------------------------- |
| 100.0% | 27.8 KiB |     4 | `ModuleRecord (unreachable)` |

##### `JSLexicalEnvironment`

|     % |     Size | Nodes | Path                                                                                                                                             |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 45.0% | 12.3 KiB |    23 | `JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)`                                                                                |
|  9.0% | 2.44 KiB |     8 | `JSLexicalEnvironment ← Function ←(several paths)– GlobalObject ← (GC root)`                                                                     |
|  5.6% | 1.53 KiB |     5 | `JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)`                                                         |
|  5.2% | 1.43 KiB |     2 | `JSLexicalEnvironment ←(several paths)– (GC root)`                                                                                               |
|  2.3% |    630 B |     1 | `JSLexicalEnvironment ← Function ←.entries– Object ←.homeObject– Function ←.SafeMap– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `ModuleLoader`

|      % |     Size | Nodes | Path                                              |
| -----: | -------: | ----: | ------------------------------------------------- |
| 100.0% | 22.4 KiB |     1 | `ModuleLoader ←.Loader– GlobalObject ← (GC root)` |

##### `StructureRareData`

|     % |     Size | Nodes | Path                                                                                                                                                                       |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 47.0% | 10.1 KiB |    21 | `StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                                                                                 |
| 22.6% | 4.88 KiB |     3 | `StructureRareData ← Structure ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                                                 |
| 20.1% | 4.33 KiB |     2 | `StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                 |
| 18.0% | 3.88 KiB |     2 | `StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)` |
| 17.4% | 3.75 KiB |     1 | `StructureRareData ← Structure ← ReadStream ←(several paths)– GlobalObject ← (GC root)`                                                                                    |

##### `Process`

|      % |     Size | Nodes | Path                                 |
| -----: | -------: | ----: | ------------------------------------ |
| 100.0% | 18.9 KiB |     1 | `Process ← GlobalObject ← (GC root)` |

##### `WriteStream`

|     % |     Size | Nodes | Path                                                            |
| ----: | -------: | ----: | --------------------------------------------------------------- |
| 48.9% | 9.16 KiB |     2 | `WriteStream ←(several paths)– GlobalObject ← (GC root)`        |
|  0.3% |     60 B |     3 | `string ←(several WriteStream paths)– GlobalObject ← (GC root)` |

##### `PropertyTable`

|     % |     Size | Nodes | Path                                                                                                           |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------- |
| 12.8% | 2.34 KiB |    50 | `PropertyTable ← Structure ←(several paths)– GlobalObject ← (GC root)`                                         |
|  6.2% | 1.13 KiB |    24 | `PropertyTable ← Structure ←(several paths)– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
|  4.6% |    864 B |    18 | `PropertyTable ← Structure ←(several paths)– (GC root)`                                                        |
|  3.3% |    624 B |    13 | `PropertyTable ← Structure ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`       |
|  3.1% |    576 B |    12 | `PropertyTable ← Structure ← Object ←(several paths)– GlobalObject ← (GC root)`                                |

##### `FunctionRareData`

|     % |     Size | Nodes | Path                                                                                                                                                           |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 16.3% | 2.86 KiB |    23 | `FunctionRareData ← Function ←(several paths)– GlobalObject ← (GC root)`                                                                                       |
|  7.2% | 1.25 KiB |    16 | `FunctionRareData ← AsyncFunction ←(several paths)– GlobalObject ← (GC root)`                                                                                  |
|  1.3% |    240 B |     3 | `FunctionRareData ← Function ←(several paths)– (GC root)`                                                                                                      |
|  0.4% |     80 B |     1 | `FunctionRareData ← Function ←.Symbol.iterator– Object ←.prototype– Function ←(several paths)– GlobalObject ← (GC root)`                                       |
|  0.4% |     80 B |     1 | `FunctionRareData ← Function ←.Symbol.iterator– Object ←.prototype– Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `Cell Butterfly`

|     % |   Size | Nodes | Path                                                                               |
| ----: | -----: | ----: | ---------------------------------------------------------------------------------- |
| 93.5% | 16 KiB |     1 | `Cell Butterfly ← Map ←.byId– Object ←.__retained– GlobalObject ← (GC root)`       |
|  3.6% |  640 B |     2 | `Cell Butterfly (unreachable)`                                                     |
|  1.8% |  320 B |     1 | `Cell Butterfly ← Map ←.registry– ModuleLoader ←.Loader– GlobalObject ← (GC root)` |
|  0.7% |  128 B |     4 | `Cell Butterfly ←(several paths)– (GC root)`                                       |
|  0.2% |   32 B |     1 | `Cell Butterfly ←(several paths)– GlobalObject ← (GC root)`                        |

##### `Map`

|     % |     Size | Nodes | Path                                                              |
| ----: | -------: | ----: | ----------------------------------------------------------------- |
| 94.8% | 16.1 KiB |     1 | `Map ←.byId– Object ←.__retained– GlobalObject ← (GC root)`       |
|  2.0% |    352 B |     1 | `Map ←.registry– ModuleLoader ←.Loader– GlobalObject ← (GC root)` |
|  1.9% |    329 B |     1 | `Map ←(several paths)– GlobalObject ← (GC root)`                  |
|  0.7% |    128 B |     4 | `Map (unreachable)`                                               |
|  0.2% |     32 B |     1 | `Map ← GlobalObject ← (GC root)`                                  |

##### `GetterSetter`

|     % |     Size | Nodes | Path                                                                          |
| ----: | -------: | ----: | ----------------------------------------------------------------------------- |
| 10.6% | 1.73 KiB |    11 | `GetterSetter ←(several paths)– (GC root)`                                    |
|  3.4% |    576 B |     5 | `GetterSetter ←.destroyed– Object ←(several paths)– GlobalObject ← (GC root)` |
|  2.8% |    460 B |    12 | `Function ←(several GetterSetter paths)– GlobalObject ← (GC root)`            |
|  2.5% |    416 B |     4 | `GetterSetter ←.closed– Object ←(several paths)– GlobalObject ← (GC root)`    |
|  2.4% |    408 B |     4 | `GetterSetter ← GlobalObject ← (GC root)`                                     |

##### `ReadStream`

|      % |     Size | Nodes | Path                                                    |
| -----: | -------: | ----: | ------------------------------------------------------- |
| 100.0% | 15.6 KiB |     1 | `ReadStream ←(several paths)– GlobalObject ← (GC root)` |

##### `SymbolTable`

|     % |     Size | Nodes | Path                                                                                |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------- |
| 51.9% |    6 KiB |    83 | `SymbolTable ←(several paths)– GlobalObject ← (GC root)`                            |
| 20.5% | 2.38 KiB |    31 | `SymbolTable ←(several paths)– (GC root)`                                           |
|  8.6% |    1 KiB |    14 | `SymbolTable ←(several paths)– Function ←(several paths)– GlobalObject ← (GC root)` |
|  7.0% |    832 B |    13 | `SymbolTable ← SymbolTable ←(several paths)– GlobalObject ← (GC root)`              |
|  3.8% |    448 B |     7 | `SymbolTable ← SymbolTable ←(several paths)– (GC root)`                             |

##### `ReadableStream`

|     % |     Size | Nodes | Path                                         |
| ----: | -------: | ----: | -------------------------------------------- |
| 31.2% | 2.93 KiB |     1 | `ReadableStream ←(several paths)– (GC root)` |
| 13.7% | 1.29 KiB |     1 | `ReadableStream ← (GC root)`                 |
|  6.5% |    625 B |     1 | `ReadableStream ← GlobalObject ← (GC root)`  |

##### `AsyncFunction`

|     % |     Size | Nodes | Path                                                                                     |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------- |
| 30.7% | 2.47 KiB |    23 | `AsyncFunction ←(several paths)– GlobalObject ← (GC root)`                               |
|  6.8% |    559 B |     1 | `AsyncFunction ← GlobalObject ← (GC root)`                                               |
|  3.8% |    311 B |     1 | `AsyncFunction ←.Symbol.asyncDispose– Object ←(several paths)– GlobalObject ← (GC root)` |
|  2.9% |    240 B |     1 | `AsyncFunction ←.constructor– AsyncFunction ← GlobalObject ← (GC root)`                  |
|  2.4% |    195 B |     2 | `AsyncFunction ←.chown– Object ←(several paths)– GlobalObject ← (GC root)`               |

##### `ModuleProgramCodeBlock`

|      % |     Size | Nodes | Path                                   |
| -----: | -------: | ----: | -------------------------------------- |
| 100.0% | 4.96 KiB |     1 | `ModuleProgramCodeBlock (unreachable)` |

##### `console`

|      % |     Size | Nodes | Path                                          |
| -----: | -------: | ----: | --------------------------------------------- |
| 100.0% | 4.89 KiB |     1 | `console ←.console– GlobalObject ← (GC root)` |

##### `Prototype`

|      % |     Size | Nodes | Path                                   |
| -----: | -------: | ----: | -------------------------------------- |
| 100.0% | 4.88 KiB |     1 | `Prototype ← GlobalObject ← (GC root)` |

##### `Math`

|      % |     Size | Nodes | Path                                    |
| -----: | -------: | ----: | --------------------------------------- |
| 100.0% | 4.86 KiB |     1 | `Math ←.Math– GlobalObject ← (GC root)` |

##### `String`

|      % |     Size | Nodes | Path                                |
| -----: | -------: | ----: | ----------------------------------- |
| 100.0% | 4.45 KiB |     1 | `String ← GlobalObject ← (GC root)` |

##### `UnlinkedModuleProgramCodeBlock`

|      % |     Size | Nodes | Path                                         |
| -----: | -------: | ----: | -------------------------------------------- |
| 100.0% | 3.05 KiB |     2 | `UnlinkedModuleProgramCodeBlock ← (GC root)` |

##### `Iterator`

|     % |     Size | Nodes | Path                                              |
| ----: | -------: | ----: | ------------------------------------------------- |
| 79.2% | 2.36 KiB |     1 | `Iterator ← GlobalObject ← (GC root)`             |
| 20.8% |    635 B |     1 | `Iterator ← Structure ← GlobalObject ← (GC root)` |

##### `NodeJSFS`

|     % |     Size | Nodes | Path                                                  |
| ----: | -------: | ----: | ----------------------------------------------------- |
| 64.8% | 1.92 KiB |     1 | `NodeJSFS ← Structure ← GlobalObject ← (GC root)`     |
| 35.2% | 1.04 KiB |     1 | `NodeJSFS ←(several paths)– GlobalObject ← (GC root)` |

##### `FileSink`

|     % |     Size | Nodes | Path                                                                                      |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------- |
| 51.0% | 1.23 KiB |     1 | `FileSink ← Structure ← GlobalObject ← (GC root)`                                         |
| 30.4% |    752 B |     2 | `FileSink ←.kWriteStreamFastPath– WriteStream ←(several paths)– GlobalObject ← (GC root)` |
| 18.5% |    458 B |     1 | `FileSink ← GlobalObject ← (GC root)`                                                     |

##### `Blob`

|     % |     Size | Nodes | Path                                              |
| ----: | -------: | ----: | ------------------------------------------------- |
| 86.6% | 2.06 KiB |     1 | `Blob ←(several paths)– GlobalObject ← (GC root)` |
| 13.4% |    328 B |     1 | `Blob ← GlobalObject ← (GC root)`                 |

##### `ArrayBuffer`

|      % |     Size | Nodes | Path                                                     |
| -----: | -------: | ----: | -------------------------------------------------------- |
| 100.0% | 2.35 KiB |     2 | `ArrayBuffer ←(several paths)– GlobalObject ← (GC root)` |

##### `JSModuleEnvironment`

|      % |     Size | Nodes | Path                                |
| -----: | -------: | ----: | ----------------------------------- |
| 100.0% | 2.17 KiB |     4 | `JSModuleEnvironment (unreachable)` |

##### `EventEmitter`

|      % |     Size | Nodes | Path                                                      |
| -----: | -------: | ----: | --------------------------------------------------------- |
| 100.0% | 2.17 KiB |     1 | `EventEmitter ←(several paths)– GlobalObject ← (GC root)` |

##### `FileInternalReadableStreamSource`

|     % |     Size | Nodes | Path                                                                       |
| ----: | -------: | ----: | -------------------------------------------------------------------------- |
| 67.3% | 1.27 KiB |     1 | `FileInternalReadableStreamSource ← Structure ←(several paths)– (GC root)` |
| 32.7% |    632 B |     1 | `FileInternalReadableStreamSource ←(several paths)– (GC root)`             |

##### `Stats`

|     % |     Size | Nodes | Path                                               |
| ----: | -------: | ----: | -------------------------------------------------- |
| 84.5% | 1.23 KiB |     1 | `Stats ←(several paths)– GlobalObject ← (GC root)` |
| 15.5% |    232 B |     1 | `Stats ← GlobalObject ← (GC root)`                 |

##### `CustomGetterSetter`

|    % | Size | Nodes | Path                                                                           |
| ---: | ---: | ----: | ------------------------------------------------------------------------------ |
| 2.2% | 32 B |     1 | `CustomGetterSetter ←.arguments– Function ←(several paths)– (GC root)`         |
| 2.2% | 32 B |     1 | `CustomGetterSetter ←.caller– Function ←(several paths)– (GC root)`            |
| 2.2% | 32 B |     1 | `CustomGetterSetter ←.constructor– Iterator ← GlobalObject ← (GC root)`        |
| 2.2% | 32 B |     1 | `CustomGetterSetter ←.Symbol.toStringTag– Iterator ← GlobalObject ← (GC root)` |
| 2.2% | 32 B |     1 | `CustomGetterSetter ←.Buffer– GlobalObject ← (GC root)`                        |

##### `SparseArrayValueMap`

|    % | Size | Nodes | Path                                                                                                                                                                                                                |
| ---: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 5.9% | 64 B |     2 | `SparseArrayValueMap ← Object ←.prototype– Function ←(several paths)– GlobalObject ← (GC root)`                                                                                                                     |
| 5.9% | 64 B |     2 | `SparseArrayValueMap ← Function ←(several paths)– GlobalObject ← (GC root)`                                                                                                                                         |
| 2.9% | 32 B |     1 | `SparseArrayValueMap ← Object ←.prototype– Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                                                                               |
| 2.9% | 32 B |     1 | `SparseArrayValueMap ← Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                                                                                                   |
| 2.9% | 32 B |     1 | `SparseArrayValueMap ← Object ←.prototype– Function ←.SafeIterator– JSLexicalEnvironment ← Function ←.entries– Object ←.homeObject– Function ←.SafeMap– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `DOMAttributeGetterSetter`

|    % | Size | Nodes | Path                                                                                             |
| ---: | ---: | ----: | ------------------------------------------------------------------------------------------------ |
| 6.3% | 48 B |     1 | `DOMAttributeGetterSetter ←.Dirent– NodeJSFS ← Structure ← GlobalObject ← (GC root)`             |
| 6.3% | 48 B |     1 | `DOMAttributeGetterSetter ←.Stats– NodeJSFS ← Structure ← GlobalObject ← (GC root)`              |
| 6.3% | 48 B |     1 | `DOMAttributeGetterSetter ←.lastChar– StringDecoder ←(several paths)– GlobalObject ← (GC root)`  |
| 6.3% | 48 B |     1 | `DOMAttributeGetterSetter ←.lastNeed– StringDecoder ←(several paths)– GlobalObject ← (GC root)`  |
| 6.3% | 48 B |     1 | `DOMAttributeGetterSetter ←.lastTotal– StringDecoder ←(several paths)– GlobalObject ← (GC root)` |

##### `GeneratorFunction`

|     % |  Size | Nodes | Path                                                                                       |
| ----: | ----: | ----: | ------------------------------------------------------------------------------------------ |
| 93.4% | 456 B |     1 | `GeneratorFunction ← GlobalObject ← (GC root)`                                             |
| 50.0% | 244 B |     1 | `GeneratorFunction ←.constructor– GeneratorFunction ← GlobalObject ← (GC root)`            |
|  6.6% |  32 B |     1 | `GeneratorFunction ←.globSync– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `AsyncGeneratorFunction`

|      % |  Size | Nodes | Path                                                                                      |
| -----: | ----: | ----: | ----------------------------------------------------------------------------------------- |
| 100.0% | 466 B |     1 | `AsyncGeneratorFunction ← GlobalObject ← (GC root)`                                       |
|  53.4% | 249 B |     1 | `AsyncGeneratorFunction ←.constructor– AsyncGeneratorFunction ← GlobalObject ← (GC root)` |

##### `Array Iterator`

|      % |  Size | Nodes | Path                                        |
| -----: | ----: | ----: | ------------------------------------------- |
| 100.0% | 464 B |     1 | `Array Iterator ← GlobalObject ← (GC root)` |

##### `JSGlobalLexicalEnvironment`

|      % |  Size | Nodes | Path                                                    |
| -----: | ----: | ----: | ------------------------------------------------------- |
| 100.0% | 240 B |     1 | `JSGlobalLexicalEnvironment ← GlobalObject ← (GC root)` |

##### `ModuleProgramExecutable`

|      % |  Size | Nodes | Path                                    |
| -----: | ----: | ----: | --------------------------------------- |
| 100.0% | 224 B |     2 | `ModuleProgramExecutable (unreachable)` |

##### `JSPropertyNameEnumerator`

|     % | Size | Nodes | Path                                                                                                                                                    |
| ----: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 38.7% | 82 B |     1 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                                   |
| 38.7% | 82 B |     1 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ← FunctionExecutable ←(several paths)– ReadStream ←(several paths)– GlobalObject ← (GC root)` |
| 22.6% | 48 B |     1 | `JSPropertyNameEnumerator ← (GC root)`                                                                                                                  |

##### `StructureChain`

|     % | Size | Nodes | Path                                                                                           |
| ----: | ---: | ----: | ---------------------------------------------------------------------------------------------- |
| 23.1% | 48 B |     3 | `StructureChain ← Structure ← Structure ←(several paths)– GlobalObject ← (GC root)`            |
| 15.4% | 32 B |     2 | `StructureChain ← Structure ← Structure ← Function ←(several paths)– GlobalObject ← (GC root)` |
| 15.4% | 32 B |     2 | `StructureChain ← Structure ←(several paths)– GlobalObject ← (GC root)`                        |
|  7.7% | 16 B |     1 | `StructureChain ←(several paths)– (GC root)`                                                   |
|  7.7% | 16 B |     1 | `StructureChain ← Structure ← Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`      |

##### `JSSourceCode`

|      % |  Size | Nodes | Path                         |
| -----: | ----: | ----: | ---------------------------- |
| 100.0% | 128 B |     4 | `JSSourceCode (unreachable)` |

##### `Callee`

|     % | Size | Nodes | Path                                |
| ----: | ---: | ----: | ----------------------------------- |
| 75.0% | 96 B |     3 | `Callee ← GlobalObject ← (GC root)` |
| 25.0% | 32 B |     1 | `Callee (unreachable)`              |

##### `PromiseReaction`

|      % | Size | Nodes | Path                            |
| -----: | ---: | ----: | ------------------------------- |
| 100.0% | 48 B |     1 | `PromiseReaction (unreachable)` |

## Largest strings

Strings with the most bytes.

### Categories

Categories accounting for at least 1.0% of self size.

#### String

|     % |     Size | Instances | Paths | Example path                                                                                                                                                                         |
| ----: | -------: | --------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|  0.2% | 4.32 KiB |       260 |     1 | `string ← (GC root)`                                                                                                                                                                 |
|  0.1% | 2.17 KiB |       131 |     1 | `string ←(several paths)– GlobalObject ← (GC root)`                                                                                                                                  |
|  0.1% | 1.51 KiB |        91 |     1 | `string ←(several paths)– (GC root)`                                                                                                                                                 |
|  0.1% | 1.08 KiB |        65 |     1 | `string ←.name– Function ←(several paths)– GlobalObject ← (GC root)`                                                                                                                 |
| <0.1% |    782 B |        46 |     1 | `string ←(several paths)– FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                                                                             |
| <0.1% |    544 B |        32 |     1 | `string ←(several paths)– FunctionExecutable ←(several paths)– (GC root)`                                                                                                            |
| <0.1% |    451 B |        11 |     1 | `string ←(several paths)– FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                                                                             |
| <0.1% |    414 B |        23 |     1 | `string ←(several paths)– FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                                                                             |
| <0.1% |    374 B |         1 |     1 | `string ←.expanded_url– Object ←[0]– Array ←.urls– Object ←.entities– Object ←[42]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
| <0.1% |    374 B |         1 |     1 | `string ←.expanded_url– Object ←[0]– Array ←.urls– Object ←.entities– Object ←[42]– Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
| <0.1% |    336 B |         1 |     1 | `string ←.description– Object ←.user– Object ←[25]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                 |
| <0.1% |    336 B |         1 |     1 | `string ←.description– Object ←.user– Object ←[25]– Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                 |
| <0.1% |    334 B |         1 |     1 | `string ←.description– Object ←.user– Object ←.retweeted_status– Object ←[12]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`      |
| <0.1% |    334 B |         1 |     1 | `string ←.description– Object ←.user– Object ←.retweeted_status– Object ←[17]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`      |
| <0.1% |    334 B |         1 |     1 | `string ←.description– Object ←.user– Object ←.retweeted_status– Object ←[12]– Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`      |
| <0.1% |    334 B |         1 |     1 | `string ←.description– Object ←.user– Object ←.retweeted_status– Object ←[17]– Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`      |
| <0.1% |    332 B |         1 |     1 | `string ←.description– Object ←.user– Object ←[41]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                 |
| <0.1% |    332 B |         1 |     1 | `string ←.description– Object ←.user– Object ←[41]– Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                 |
| <0.1% |    326 B |         1 |     1 | `string ←.description– Object ←.user– Object ←[8]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                  |
| <0.1% |    326 B |         1 |     1 | `string ←.description– Object ←.user– Object ←[8]– Array ←.statuses– Object ←[1]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                  |
