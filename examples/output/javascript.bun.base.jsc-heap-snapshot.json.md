# Heap snapshot

Held 1.47 MiB over 16,720 nodes and 45,506 edges, including 41.6 KiB from 108 unreachable nodes.

| Category           |     % |     Size | Nodes |
| ------------------ | ----: | -------: | ----: |
| Code               | 43.0% |  645 KiB | 2,779 |
| String             | 23.7% |  356 KiB | 6,254 |
| Object shape       | 13.7% |  205 KiB | 1,878 |
| Object             |  7.7% |  115 KiB | 1,494 |
| Internal           |  6.3% | 95.3 KiB | 1,302 |
| Function           |  4.3% | 65.2 KiB | 1,816 |
| Array              |  1.2% |   18 KiB | 1,114 |
| Symbol             |  0.1% |  1.2 KiB |    77 |
| Regular expression | <0.1% |    352 B |     4 |
| Native             | <0.1% |     59 B |     2 |

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

Constructors with the most instance bytes, excluding referenced nodes.

|     % |     Size | Instances | Constructor                  |
| ----: | -------: | --------: | ---------------------------- |
| 17.5% |  263 KiB |       126 | `FunctionCodeBlock`          |
| 13.7% |  205 KiB |     1,878 | `Structure`                  |
|  7.8% |  117 KiB |       934 | `FunctionExecutable`         |
|  6.5% |   97 KiB |     1,373 | `Object`                     |
|  6.2% | 92.5 KiB |       125 | `UnlinkedFunctionCodeBlock`  |
|  5.8% |   87 KiB |       928 | `UnlinkedFunctionExecutable` |
|  4.2% | 62.6 KiB |     1,737 | `Function`                   |
|  3.4% |   51 KiB |       653 | `NativeExecutable`           |
|  1.8% | 27.8 KiB |         4 | `ModuleRecord`               |
|  1.2% | 18.3 KiB |       390 | `PropertyTable`              |
|  1.1% | 17.2 KiB |        10 | `Cell Butterfly`             |
|  1.1% | 16.9 KiB |     1,079 | `Array`                      |
|  1.1% | 16.4 KiB |       210 | `FunctionRareData`           |
|  0.8% | 12.7 KiB |       170 | `JSLexicalEnvironment`       |
|  0.8% | 11.6 KiB |       185 | `SymbolTable`                |
|  0.7% | 10.3 KiB |         1 | `GlobalObject`               |
|  0.7% | 9.84 KiB |       105 | `StructureRareData`          |
|  0.3% | 4.96 KiB |         1 | `ModuleProgramCodeBlock`     |
|  0.3% | 4.59 KiB |       147 | `GetterSetter`               |
|  0.2% | 2.29 KiB |        70 | `AsyncFunction`              |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Code

|     % |     Size | Instances | Constructor                      |
| ----: | -------: | --------: | -------------------------------- |
| 17.5% |  263 KiB |       126 | `FunctionCodeBlock`              |
|  7.8% |  117 KiB |       934 | `FunctionExecutable`             |
|  6.2% | 92.5 KiB |       125 | `UnlinkedFunctionCodeBlock`      |
|  5.8% |   87 KiB |       928 | `UnlinkedFunctionExecutable`     |
|  3.4% |   51 KiB |       653 | `NativeExecutable`               |
|  1.8% | 27.8 KiB |         4 | `ModuleRecord`                   |
|  0.3% | 4.96 KiB |         1 | `ModuleProgramCodeBlock`         |
|  0.1% | 1.77 KiB |         2 | `UnlinkedModuleProgramCodeBlock` |
| <0.1% |    224 B |         2 | `ModuleProgramExecutable`        |
| <0.1% |    128 B |         4 | `JSSourceCode`                   |

##### Object shape

|     % |    Size | Instances | Constructor |
| ----: | ------: | --------: | ----------- |
| 13.7% | 205 KiB |     1,878 | `Structure` |

##### Object

|     % |     Size | Instances | Constructor                        |
| ----: | -------: | --------: | ---------------------------------- |
|  6.5% |   97 KiB |     1,373 | `Object`                           |
|  0.7% | 10.3 KiB |         1 | `GlobalObject`                     |
|  0.1% | 1.19 KiB |         1 | `InternalModuleRegistry`           |
|  0.1% | 1.14 KiB |         2 | `NodeJSFS`                         |
|  0.1% |    829 B |         4 | `FileSink`                         |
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
|  1.2% | 18.3 KiB |       390 | `PropertyTable`              |
|  1.1% | 17.2 KiB |        10 | `Cell Butterfly`             |
|  1.1% | 16.4 KiB |       210 | `FunctionRareData`           |
|  0.8% | 12.7 KiB |       170 | `JSLexicalEnvironment`       |
|  0.8% | 11.6 KiB |       185 | `SymbolTable`                |
|  0.7% | 9.84 KiB |       105 | `StructureRareData`          |
|  0.3% | 4.59 KiB |       147 | `GetterSetter`               |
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
|  4.2% | 62.6 KiB |     1,737 | `Function`               |
|  0.2% | 2.29 KiB |        70 | `AsyncFunction`          |
| <0.1% |    128 B |         4 | `Callee`                 |
| <0.1% |    102 B |         3 | `GeneratorFunction`      |
| <0.1% |     70 B |         2 | `AsyncGeneratorFunction` |

##### Array

|     % |     Size | Instances | Constructor           |
| ----: | -------: | --------: | --------------------- |
|  1.1% | 16.9 KiB |     1,079 | `Array`               |
|  0.1% | 1.06 KiB |        34 | `SparseArrayValueMap` |
| <0.1% |     18 B |         1 | `Array Iterator`      |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's self size.

##### `FunctionCodeBlock`

|     % |     Size | Nodes | Path                                                                                                                                                                  |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 62.9% |  166 KiB |    61 | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                                                                   |
| 11.1% | 29.3 KiB |     2 | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– (GC root)`                                                                                                  |
|  2.8% |  7.4 KiB |     1 | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)` |
|  2.4% | 6.35 KiB |     1 | `FunctionCodeBlock ← FunctionExecutable ← FunctionExecutable ← Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                 |
|  2.4% | 6.26 KiB |     7 | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                          |

##### `Structure`

|     % |     Size | Nodes | Path                                                                        |
| ----: | -------: | ----: | --------------------------------------------------------------------------- |
| 12.4% | 25.4 KiB |   232 | `Structure ←(several paths)– GlobalObject ← (GC root)`                      |
|  5.8% | 11.8 KiB |   108 | `Structure ← GlobalObject ← (GC root)`                                      |
|  4.0% | 8.31 KiB |    76 | `Structure ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)` |
|  2.4% | 4.92 KiB |    45 | `Structure ← (GC root)`                                                     |
|  2.1% | 4.27 KiB |    39 | `Structure ← Function ← GlobalObject ← (GC root)`                           |

##### `FunctionExecutable`

|     % |     Size | Nodes | Path                                                                                         |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------- |
| 48.8% |   57 KiB |   456 | `FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                              |
| 21.8% | 25.5 KiB |   204 | `FunctionExecutable ← Function ← GlobalObject ← (GC root)`                                   |
|  9.5% | 11.1 KiB |    89 | `FunctionExecutable ←(several paths)– (GC root)`                                             |
|  1.4% | 1.63 KiB |    13 | `FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ←(several paths)– (GC root)`    |
|  1.4% | 1.63 KiB |    13 | `FunctionExecutable ←(several paths)– ReadStream ←(several paths)– GlobalObject ← (GC root)` |

##### `Object`

|    % |     Size | Nodes | Path                                                         |
| ---: | -------: | ----: | ------------------------------------------------------------ |
| 3.0% | 2.86 KiB |    26 | `Object ←(several paths)– GlobalObject ← (GC root)`          |
| 1.7% | 1.64 KiB |    17 | `Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |
| 0.6% |    640 B |     4 | `Object (unreachable)`                                       |
| 0.2% |    225 B |     1 | `Object ←.versions– Process ← GlobalObject ← (GC root)`      |
| 0.2% |    182 B |     1 | `Object ← GlobalObject ← (GC root)`                          |

##### `UnlinkedFunctionCodeBlock`

|     % |     Size | Nodes | Path                                                                                                                                        |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 40.7% | 37.6 KiB |    30 | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                 |
| 25.0% | 23.2 KiB |    40 | `UnlinkedFunctionCodeBlock ←(several paths)– GlobalObject ← (GC root)`                                                                      |
| 15.0% | 13.8 KiB |    31 | `UnlinkedFunctionCodeBlock ←(several paths)– (GC root)`                                                                                     |
| 10.4% | 9.64 KiB |    10 | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several paths)– (GC root)`                                                |
|  1.7% | 1.62 KiB |     3 | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ← FunctionExecutable ← Function ←(several paths)– GlobalObject ← (GC root)` |

##### `UnlinkedFunctionExecutable`

|     % |     Size | Nodes | Path                                                                                         |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------- |
| 47.4% | 41.3 KiB |   440 | `UnlinkedFunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                      |
| 20.0% | 17.4 KiB |   186 | `UnlinkedFunctionExecutable ← FunctionExecutable ← Function ← GlobalObject ← (GC root)`      |
| 10.7% | 9.28 KiB |    99 | `UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                     |
|  9.8% | 8.53 KiB |    91 | `UnlinkedFunctionExecutable ← (GC root)`                                                     |
|  2.5% | 2.16 KiB |    23 | `UnlinkedFunctionExecutable ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)` |

##### `Function`

|     % |     Size | Nodes | Path                                                                                    |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------- |
| 14.4% | 9.01 KiB |   264 | `Function ← GlobalObject ← (GC root)`                                                   |
| 13.6% | 8.55 KiB |   261 | `Function ←(several paths)– GlobalObject ← (GC root)`                                   |
|  1.1% |    735 B |    19 | `Function ←(several paths)– (GC root)`                                                  |
|  0.8% |    510 B |    15 | `Function ← GetterSetter ← GlobalObject ← (GC root)`                                    |
|  0.6% |    406 B |    12 | `Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `NativeExecutable`

|     % |     Size | Nodes | Path                                                                                                                       |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------- |
| 20.8% | 10.6 KiB |   136 | `NativeExecutable ← Function ←(several paths)– GlobalObject ← (GC root)`                                                   |
|  3.7% | 1.88 KiB |    24 | `NativeExecutable ← Function ← GlobalObject ← (GC root)`                                                                   |
|  1.8% |    960 B |    12 | `NativeExecutable ← Function ←(several paths)– (GC root)`                                                                  |
|  1.7% |    880 B |    11 | `NativeExecutable ← Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                 |
|  1.7% |    880 B |    11 | `NativeExecutable ← Function ←(several paths)– Object ←.win32– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `ModuleRecord`

|      % |     Size | Nodes | Path                         |
| -----: | -------: | ----: | ---------------------------- |
| 100.0% | 27.8 KiB |     4 | `ModuleRecord (unreachable)` |

##### `PropertyTable`

|     % |     Size | Nodes | Path                                                                                                                                          |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 16.7% | 3.05 KiB |    65 | `PropertyTable ← Structure ←(several paths)– GlobalObject ← (GC root)`                                                                        |
| 10.0% | 1.83 KiB |    39 | `PropertyTable ← Structure ← Function ← GlobalObject ← (GC root)`                                                                             |
|  4.6% |    864 B |    18 | `PropertyTable ← Structure ←(several paths)– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
|  3.6% |    672 B |    14 | `PropertyTable ← Structure ← Object ←(several paths)– GlobalObject ← (GC root)`                                                               |
|  3.3% |    624 B |    13 | `PropertyTable ← Structure ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                                      |

##### `Cell Butterfly`

|     % |   Size | Nodes | Path                                                                         |
| ----: | -----: | ----: | ---------------------------------------------------------------------------- |
| 93.5% | 16 KiB |     1 | `Cell Butterfly ← Map ←.byId– Object ←.__retained– GlobalObject ← (GC root)` |
|  3.6% |  640 B |     2 | `Cell Butterfly (unreachable)`                                               |
|  1.8% |  320 B |     1 | `Cell Butterfly ← Map ←.registry– ModuleLoader ← GlobalObject ← (GC root)`   |
|  0.7% |  128 B |     4 | `Cell Butterfly ←(several paths)– (GC root)`                                 |
|  0.2% |   32 B |     1 | `Cell Butterfly ←(several paths)– GlobalObject ← (GC root)`                  |

##### `Array`

|    % | Size | Nodes | Path                                                                                           |
| ---: | ---: | ----: | ---------------------------------------------------------------------------------------------- |
| 0.5% | 80 B |     5 | `Array (unreachable)`                                                                          |
| 0.4% | 66 B |     1 | `Array ← GlobalObject ← (GC root)`                                                             |
| 0.3% | 48 B |     3 | `Array ←.customPromisifyArgs– Function ←(several paths)– GlobalObject ← (GC root)`             |
| 0.2% | 32 B |     2 | `Array ←.kConstruct– Object ←._events– WriteStream ←(several paths)– GlobalObject ← (GC root)` |
| 0.2% | 32 B |     2 | `Array ← Process ← GlobalObject ← (GC root)`                                                   |

##### `FunctionRareData`

|     % |     Size | Nodes | Path                                                                                                                                                           |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 12.4% | 2.03 KiB |    26 | `FunctionRareData ← Function ←(several paths)– GlobalObject ← (GC root)`                                                                                       |
|  7.6% | 1.25 KiB |    16 | `FunctionRareData ← AsyncFunction ←(several paths)– GlobalObject ← (GC root)`                                                                                  |
|  0.5% |     80 B |     1 | `FunctionRareData ← Function ←.Symbol.iterator– Object ←.prototype– Function ←(several paths)– GlobalObject ← (GC root)`                                       |
|  0.5% |     80 B |     1 | `FunctionRareData ← Function ←.Symbol.iterator– Object ←.prototype– Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |
|  0.5% |     80 B |     1 | `FunctionRareData ← Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                                                 |

##### `JSLexicalEnvironment`

|     % |     Size | Nodes | Path                                                                                     |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------- |
| 38.3% | 4.84 KiB |    25 | `JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)`                        |
|  5.9% |    768 B |     5 | `JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)` |
|  4.3% |    560 B |     8 | `JSLexicalEnvironment ← Function ←(several paths)– GlobalObject ← (GC root)`             |
|  3.7% |    480 B |    10 | `JSLexicalEnvironment ← AsyncFunction ←(several paths)– GlobalObject ← (GC root)`        |
|  3.1% |    400 B |     7 | `JSLexicalEnvironment (unreachable)`                                                     |

##### `SymbolTable`

|     % |     Size | Nodes | Path                                                                                |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------- |
| 47.0% | 5.44 KiB |    87 | `SymbolTable ←(several paths)– GlobalObject ← (GC root)`                            |
| 14.6% | 1.69 KiB |    27 | `SymbolTable ←(several paths)– (GC root)`                                           |
|  7.6% |    896 B |    14 | `SymbolTable ←(several paths)– Function ←(several paths)– GlobalObject ← (GC root)` |
|  7.0% |    832 B |    13 | `SymbolTable ← SymbolTable ←(several paths)– GlobalObject ← (GC root)`              |
|  3.8% |    448 B |     7 | `SymbolTable ← SymbolTable ←(several paths)– (GC root)`                             |

##### `GlobalObject`

|      % |     Size | Nodes | Path                       |
| -----: | -------: | ----: | -------------------------- |
| 100.0% | 10.3 KiB |     1 | `GlobalObject ← (GC root)` |

##### `StructureRareData`

|     % |     Size | Nodes | Path                                                                                                       |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------- |
| 26.7% | 2.63 KiB |    28 | `StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                 |
|  6.7% |    672 B |     7 | `StructureRareData ← Structure ← Function ← GlobalObject ← (GC root)`                                      |
|  3.8% |    384 B |     4 | `StructureRareData ← Structure ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)` |
|  1.9% |    192 B |     2 | `StructureRareData ← Structure ← GlobalObject ← (GC root)`                                                 |
|  1.9% |    192 B |     2 | `StructureRareData ← Structure ← StructureRareData ← Structure ← Function ← GlobalObject ← (GC root)`      |

##### `ModuleProgramCodeBlock`

|      % |     Size | Nodes | Path                                   |
| -----: | -------: | ----: | -------------------------------------- |
| 100.0% | 4.96 KiB |     1 | `ModuleProgramCodeBlock (unreachable)` |

##### `GetterSetter`

|     % |  Size | Nodes | Path                                                                          |
| ----: | ----: | ----: | ----------------------------------------------------------------------------- |
| 10.2% | 480 B |    15 | `GetterSetter ← GlobalObject ← (GC root)`                                     |
|  3.4% | 160 B |     5 | `GetterSetter ←.destroyed– Object ←(several paths)– GlobalObject ← (GC root)` |
|  2.7% | 128 B |     4 | `GetterSetter ←.closed– Object ←(several paths)– GlobalObject ← (GC root)`    |
|  2.7% | 128 B |     4 | `GetterSetter ←.errored– Object ←(several paths)– GlobalObject ← (GC root)`   |
|  2.0% |  96 B |     3 | `GetterSetter ←.Symbol.species– Function ← GlobalObject ← (GC root)`          |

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

|    % | Size | Nodes | Path                                                                                                                                  |
| ---: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------- |
| 5.9% | 64 B |     2 | `SparseArrayValueMap ← Function ←(several paths)– GlobalObject ← (GC root)`                                                           |
| 5.9% | 64 B |     2 | `SparseArrayValueMap ← Object ←.kEmptyObject– JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)`                        |
| 2.9% | 32 B |     1 | `SparseArrayValueMap ← Object ←.prototype– Function ←(several paths)– GlobalObject ← (GC root)`                                       |
| 2.9% | 32 B |     1 | `SparseArrayValueMap ← Object ←.prototype– Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |
| 2.9% | 32 B |     1 | `SparseArrayValueMap ← Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                     |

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

|     % |  Size | Nodes | Path                                                                                                                                                     |
| ----: | ----: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 38.9% | 128 B |     4 | `Map (unreachable)`                                                                                                                                      |
| 12.5% |  41 B |     1 | `Map ←(several paths)– GlobalObject ← (GC root)`                                                                                                         |
|  9.7% |  32 B |     1 | `Map ←.registry– ModuleLoader ← GlobalObject ← (GC root)`                                                                                                |
|  9.7% |  32 B |     1 | `Map ← GlobalObject ← (GC root)`                                                                                                                         |
|  9.7% |  32 B |     1 | `Map ←.dummy– JSLexicalEnvironment ←(several paths)– Object ←.prototype– Function ←.SafeMap– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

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
| 30.8% | 64 B |     4 | `StructureChain ←(several paths)– GlobalObject ← (GC root)`                                    |
| 23.1% | 48 B |     3 | `StructureChain ← Structure ← Structure ←(several paths)– GlobalObject ← (GC root)`            |
|  7.7% | 16 B |     1 | `StructureChain ← Structure ← Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`      |
|  7.7% | 16 B |     1 | `StructureChain ← Structure ← Structure ← Function ←(several paths)– GlobalObject ← (GC root)` |
|  7.7% | 16 B |     1 | `StructureChain ← Structure ←(several paths)– GlobalObject ← (GC root)`                        |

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

|     % | Size | Nodes | Path                                                                                                                           |
| ----: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------ |
| 40.7% | 44 B |     1 | `Set ←(several paths)– GlobalObject ← (GC root)`                                                                               |
| 29.6% | 32 B |     1 | `Set ←.dummy– JSLexicalEnvironment ←(several paths)– Object ←.homeObject– Function ←(several paths)– GlobalObject ← (GC root)` |
| 29.6% | 32 B |     1 | `Set ←.allowedNodeEnvironmentFlags– Process ← GlobalObject ← (GC root)`                                                        |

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
| 88.8% |  1.3 MiB |         1 | `GlobalObject`               |
| 44.2% |  663 KiB |     1,737 | `Function`                   |
| 43.7% |  656 KiB |     1,373 | `Object`                     |
| 37.1% |  557 KiB |       934 | `FunctionExecutable`         |
| 29.9% |  449 KiB |     1,079 | `Array`                      |
| 17.9% |  269 KiB |       126 | `FunctionCodeBlock`          |
| 16.0% |  240 KiB |     1,878 | `Structure`                  |
|  6.2% | 92.5 KiB |       125 | `UnlinkedFunctionCodeBlock`  |
|  5.8% | 87.3 KiB |       928 | `UnlinkedFunctionExecutable` |
|  3.4% |   51 KiB |       653 | `NativeExecutable`           |
|  3.3% | 49.5 KiB |         1 | `InternalModuleRegistry`     |
|  1.8% | 27.8 KiB |         4 | `ModuleRecord`               |
|  1.8% | 27.3 KiB |       170 | `JSLexicalEnvironment`       |
|  1.5% | 22.4 KiB |         1 | `ModuleLoader`               |
|  1.4% | 20.8 KiB |       105 | `StructureRareData`          |
|  1.3% | 18.9 KiB |         1 | `Process`                    |
|  1.2% | 18.3 KiB |       390 | `PropertyTable`              |
|  1.2% | 17.5 KiB |       210 | `FunctionRareData`           |
|  1.1% | 17.2 KiB |        10 | `Cell Butterfly`             |
|  1.1% |   17 KiB |        10 | `Map`                        |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Code

|     % |     Size | Instances | Constructor                      |
| ----: | -------: | --------: | -------------------------------- |
| 37.1% |  557 KiB |       934 | `FunctionExecutable`             |
| 17.9% |  269 KiB |       126 | `FunctionCodeBlock`              |
|  6.2% | 92.5 KiB |       125 | `UnlinkedFunctionCodeBlock`      |
|  5.8% | 87.3 KiB |       928 | `UnlinkedFunctionExecutable`     |
|  3.4% |   51 KiB |       653 | `NativeExecutable`               |
|  1.8% | 27.8 KiB |         4 | `ModuleRecord`                   |
|  0.3% | 4.96 KiB |         1 | `ModuleProgramCodeBlock`         |
|  0.2% | 3.05 KiB |         2 | `UnlinkedModuleProgramCodeBlock` |
| <0.1% |    224 B |         2 | `ModuleProgramExecutable`        |
| <0.1% |    128 B |         4 | `JSSourceCode`                   |

##### Object shape

|     % |    Size | Instances | Constructor |
| ----: | ------: | --------: | ----------- |
| 16.0% | 240 KiB |     1,878 | `Structure` |

##### Object

|     % |     Size | Instances | Constructor                        |
| ----: | -------: | --------: | ---------------------------------- |
| 88.8% |  1.3 MiB |         1 | `GlobalObject`                     |
| 43.7% |  656 KiB |     1,373 | `Object`                           |
|  3.3% | 49.5 KiB |         1 | `InternalModuleRegistry`           |
|  1.3% | 18.9 KiB |         1 | `Process`                          |
|  1.1% |   17 KiB |        10 | `Map`                              |
|  1.1% | 16.7 KiB |         2 | `WriteStream`                      |
|  1.0% | 15.6 KiB |         1 | `ReadStream`                       |
|  0.6% | 9.41 KiB |         3 | `ReadableStream`                   |
|  0.3% | 4.89 KiB |         1 | `console`                          |
|  0.3% | 4.88 KiB |         1 | `Prototype`                        |
|  0.3% | 4.86 KiB |         1 | `Math`                             |
|  0.3% | 4.45 KiB |         1 | `String`                           |
|  0.2% | 2.98 KiB |         2 | `Iterator`                         |
|  0.2% | 2.95 KiB |         2 | `NodeJSFS`                         |
|  0.2% | 2.41 KiB |         4 | `FileSink`                         |
|  0.2% | 2.38 KiB |         2 | `Blob`                             |
|  0.2% | 2.35 KiB |         2 | `ArrayBuffer`                      |
|  0.1% | 2.17 KiB |         1 | `EventEmitter`                     |
|  0.1% | 1.89 KiB |         2 | `FileInternalReadableStreamSource` |
|  0.1% | 1.46 KiB |         2 | `Stats`                            |

##### Internal

|     % |     Size | Instances | Constructor                  |
| ----: | -------: | --------: | ---------------------------- |
|  1.8% | 27.3 KiB |       170 | `JSLexicalEnvironment`       |
|  1.4% | 20.8 KiB |       105 | `StructureRareData`          |
|  1.2% | 18.3 KiB |       390 | `PropertyTable`              |
|  1.2% | 17.5 KiB |       210 | `FunctionRareData`           |
|  1.1% | 17.2 KiB |        10 | `Cell Butterfly`             |
|  1.1% | 16.3 KiB |       147 | `GetterSetter`               |
|  0.8% | 11.6 KiB |       185 | `SymbolTable`                |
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
| 44.2% |  663 KiB |     1,737 | `Function`               |
|  0.5% | 8.05 KiB |        70 | `AsyncFunction`          |
| <0.1% |    488 B |         3 | `GeneratorFunction`      |
| <0.1% |    466 B |         2 | `AsyncGeneratorFunction` |
| <0.1% |    128 B |         4 | `Callee`                 |

##### Array

|     % |     Size | Instances | Constructor           |
| ----: | -------: | --------: | --------------------- |
| 29.9% |  449 KiB |     1,079 | `Array`               |
|  0.1% | 1.06 KiB |        34 | `SparseArrayValueMap` |
| <0.1% |    464 B |         1 | `Array Iterator`      |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's retained size.

##### `GlobalObject`

|      % |    Size | Nodes | Path                       |
| -----: | ------: | ----: | -------------------------- |
| 100.0% | 1.3 MiB |     1 | `GlobalObject ← (GC root)` |

##### `Function`

|     % |     Size | Nodes | Path                                                                                    |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------- |
| 10.7% | 71.2 KiB |   264 | `Function ← GlobalObject ← (GC root)`                                                   |
|  8.4% | 55.7 KiB |   261 | `Function ←(several paths)– GlobalObject ← (GC root)`                                   |
|  1.7% | 11.4 KiB |    22 | `JSLexicalEnvironment ←(several Function paths)– GlobalObject ← (GC root)`              |
|  1.5% | 9.63 KiB |    12 | `Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |
|  1.2% | 8.24 KiB |     3 | `Object ←(several Function paths)– GlobalObject ← (GC root)`                            |

##### `Object`

|     % |     Size | Nodes | Path                                                                            |
| ----: | -------: | ----: | ------------------------------------------------------------------------------- |
| 69.9% |  458 KiB |     1 | `Object ←.__retained– GlobalObject ← (GC root)`                                 |
| 67.3% |  442 KiB |     1 | `Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
| 11.3% | 74.3 KiB |    26 | `Object ←(several paths)– GlobalObject ← (GC root)`                             |
|  7.4% | 48.2 KiB |    17 | `Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                    |
|  2.1% | 13.9 KiB |     1 | `Object ← GlobalObject ← (GC root)`                                             |

##### `FunctionExecutable`

|     % |     Size | Nodes | Path                                                                                                         |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------ |
| 52.5% |  293 KiB |   456 | `FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                              |
| 10.6% | 58.9 KiB |    89 | `FunctionExecutable ←(several paths)– (GC root)`                                                             |
|  8.5% | 47.2 KiB |   204 | `FunctionExecutable ← Function ← GlobalObject ← (GC root)`                                                   |
|  2.7% | 14.9 KiB |     9 | `FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`     |
|  1.5% | 8.18 KiB |     1 | `FunctionExecutable ← Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |

##### `Array`

|     % |     Size | Nodes | Path                                                                                                                                              |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 98.3% |  442 KiB |     1 | `Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                                                |
| 97.9% |  440 KiB |     1 | `Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                 |
|  1.2% | 5.28 KiB |     1 | `Array ← GlobalObject ← (GC root)`                                                                                                                |
|  0.3% | 1.51 KiB |     1 | `Array ←.media– Object ←.entities– Object ←[64]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
|  0.2% | 1.08 KiB |     1 | `Array ←.media– Object ←.entities– Object ←[98]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |

##### `FunctionCodeBlock`

|     % |     Size | Nodes | Path                                                                                                                                                                  |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 67.0% |  181 KiB |    61 | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                                                                   |
| 13.3% | 35.7 KiB |     2 | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– (GC root)`                                                                                                  |
|  5.1% | 13.8 KiB |     7 | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                          |
|  2.7% |  7.4 KiB |     1 | `FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ← FunctionCodeBlock ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)` |
|  2.4% | 6.35 KiB |     1 | `FunctionCodeBlock ← FunctionExecutable ← FunctionExecutable ← Function ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                 |

##### `Structure`

|     % |     Size | Nodes | Path                                                                                                |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------- |
| 24.5% |   59 KiB |   232 | `Structure ←(several paths)– GlobalObject ← (GC root)`                                              |
| 12.9% |   31 KiB |    14 | `Structure ← Object ←(several paths)– GlobalObject ← (GC root)`                                     |
| 12.0% | 28.8 KiB |     8 | `Structure ← Structure ← Object ←(several paths)– GlobalObject ← (GC root)`                         |
| 11.6% | 27.9 KiB |     8 | `Structure ← Structure ← Structure ← Object ←(several paths)– GlobalObject ← (GC root)`             |
| 11.2% |   27 KiB |     7 | `Structure ← Structure ← Structure ← Structure ← Object ←(several paths)– GlobalObject ← (GC root)` |

##### `UnlinkedFunctionCodeBlock`

|     % |     Size | Nodes | Path                                                                                                                                        |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 40.7% | 37.6 KiB |    30 | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                 |
| 25.0% | 23.2 KiB |    40 | `UnlinkedFunctionCodeBlock ←(several paths)– GlobalObject ← (GC root)`                                                                      |
| 15.0% | 13.8 KiB |    31 | `UnlinkedFunctionCodeBlock ←(several paths)– (GC root)`                                                                                     |
| 10.4% | 9.64 KiB |    10 | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ←(several paths)– (GC root)`                                                |
|  1.7% | 1.62 KiB |     3 | `UnlinkedFunctionCodeBlock ←(several paths)– FunctionExecutable ← FunctionExecutable ← Function ←(several paths)– GlobalObject ← (GC root)` |

##### `UnlinkedFunctionExecutable`

|     % |     Size | Nodes | Path                                                                                         |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------- |
| 47.2% | 41.3 KiB |   440 | `UnlinkedFunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                      |
| 20.0% | 17.4 KiB |   186 | `UnlinkedFunctionExecutable ← FunctionExecutable ← Function ← GlobalObject ← (GC root)`      |
| 10.6% | 9.28 KiB |    99 | `UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                     |
|  9.8% | 8.53 KiB |    91 | `UnlinkedFunctionExecutable ← (GC root)`                                                     |
|  2.5% | 2.16 KiB |    23 | `UnlinkedFunctionExecutable ← FunctionExecutable ←(several paths)– GlobalObject ← (GC root)` |

##### `NativeExecutable`

|     % |     Size | Nodes | Path                                                                                                                       |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------- |
| 20.8% | 10.6 KiB |   136 | `NativeExecutable ← Function ←(several paths)– GlobalObject ← (GC root)`                                                   |
|  3.7% | 1.88 KiB |    24 | `NativeExecutable ← Function ← GlobalObject ← (GC root)`                                                                   |
|  1.8% |    960 B |    12 | `NativeExecutable ← Function ←(several paths)– (GC root)`                                                                  |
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

|     % |     Size | Nodes | Path                                                                                                                                            |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| 50.2% | 13.7 KiB |    25 | `JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)`                                                                               |
|  9.0% | 2.44 KiB |     8 | `JSLexicalEnvironment ← Function ←(several paths)– GlobalObject ← (GC root)`                                                                    |
|  5.6% | 1.53 KiB |     5 | `JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)`                                                        |
|  2.3% |    630 B |     1 | `JSLexicalEnvironment ← Function ←.entries– Object ←.prototype– Function ←.SafeMap– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |
|  2.3% |    630 B |     1 | `JSLexicalEnvironment ← Function ←.keys– Object ←.prototype– Function ←.SafeMap– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`    |

##### `ModuleLoader`

|      % |     Size | Nodes | Path                                      |
| -----: | -------: | ----: | ----------------------------------------- |
| 100.0% | 22.4 KiB |     1 | `ModuleLoader ← GlobalObject ← (GC root)` |

##### `StructureRareData`

|     % |     Size | Nodes | Path                                                                                                                                                    |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 45.6% | 9.47 KiB |    28 | `StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                                                              |
| 18.0% | 3.75 KiB |     1 | `StructureRareData ← Structure ← ReadStream ←(several paths)– GlobalObject ← (GC root)`                                                                 |
| 17.1% | 3.55 KiB |     1 | `StructureRareData ← Structure ← StructureRareData ← Structure ← ReadStream ←(several paths)– GlobalObject ← (GC root)`                                 |
| 16.6% | 3.45 KiB |     4 | `StructureRareData ← Structure ← StructureRareData ← Structure ←(several paths)– GlobalObject ← (GC root)`                                              |
| 16.1% | 3.34 KiB |     1 | `StructureRareData ← Structure ← StructureRareData ← Structure ← StructureRareData ← Structure ← ReadStream ←(several paths)– GlobalObject ← (GC root)` |

##### `Process`

|      % |     Size | Nodes | Path                                 |
| -----: | -------: | ----: | ------------------------------------ |
| 100.0% | 18.9 KiB |     1 | `Process ← GlobalObject ← (GC root)` |

##### `PropertyTable`

|     % |     Size | Nodes | Path                                                                                                                                          |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 16.7% | 3.05 KiB |    65 | `PropertyTable ← Structure ←(several paths)– GlobalObject ← (GC root)`                                                                        |
| 10.0% | 1.83 KiB |    39 | `PropertyTable ← Structure ← Function ← GlobalObject ← (GC root)`                                                                             |
|  4.6% |    864 B |    18 | `PropertyTable ← Structure ←(several paths)– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
|  3.6% |    672 B |    14 | `PropertyTable ← Structure ← Object ←(several paths)– GlobalObject ← (GC root)`                                                               |
|  3.3% |    624 B |    13 | `PropertyTable ← Structure ←(several paths)– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                                      |

##### `FunctionRareData`

|     % |     Size | Nodes | Path                                                                                                                                                           |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 17.7% | 3.09 KiB |    26 | `FunctionRareData ← Function ←(several paths)– GlobalObject ← (GC root)`                                                                                       |
|  7.2% | 1.25 KiB |    16 | `FunctionRareData ← AsyncFunction ←(several paths)– GlobalObject ← (GC root)`                                                                                  |
|  0.4% |     80 B |     1 | `FunctionRareData ← Function ←.Symbol.iterator– Object ←.prototype– Function ←(several paths)– GlobalObject ← (GC root)`                                       |
|  0.4% |     80 B |     1 | `FunctionRareData ← Function ←.Symbol.iterator– Object ←.prototype– Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |
|  0.4% |     80 B |     1 | `FunctionRareData ← Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                                                 |

##### `Cell Butterfly`

|     % |   Size | Nodes | Path                                                                         |
| ----: | -----: | ----: | ---------------------------------------------------------------------------- |
| 93.5% | 16 KiB |     1 | `Cell Butterfly ← Map ←.byId– Object ←.__retained– GlobalObject ← (GC root)` |
|  3.6% |  640 B |     2 | `Cell Butterfly (unreachable)`                                               |
|  1.8% |  320 B |     1 | `Cell Butterfly ← Map ←.registry– ModuleLoader ← GlobalObject ← (GC root)`   |
|  0.7% |  128 B |     4 | `Cell Butterfly ←(several paths)– (GC root)`                                 |
|  0.2% |   32 B |     1 | `Cell Butterfly ←(several paths)– GlobalObject ← (GC root)`                  |

##### `Map`

|     % |     Size | Nodes | Path                                                        |
| ----: | -------: | ----: | ----------------------------------------------------------- |
| 94.8% | 16.1 KiB |     1 | `Map ←.byId– Object ←.__retained– GlobalObject ← (GC root)` |
|  2.0% |    352 B |     1 | `Map ←.registry– ModuleLoader ← GlobalObject ← (GC root)`   |
|  1.9% |    329 B |     1 | `Map ←(several paths)– GlobalObject ← (GC root)`            |
|  0.7% |    128 B |     4 | `Map (unreachable)`                                         |
|  0.2% |     32 B |     1 | `Map ← GlobalObject ← (GC root)`                            |

##### `WriteStream`

|     % |     Size | Nodes | Path                                                            |
| ----: | -------: | ----: | --------------------------------------------------------------- |
| 54.9% | 9.16 KiB |     2 | `WriteStream ←(several paths)– GlobalObject ← (GC root)`        |
|  0.4% |     60 B |     3 | `string ←(several WriteStream paths)– GlobalObject ← (GC root)` |

##### `GetterSetter`

|     % |     Size | Nodes | Path                                                                                   |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------- |
| 13.0% | 2.13 KiB |    15 | `GetterSetter ← GlobalObject ← (GC root)`                                              |
|  3.4% |    576 B |     5 | `GetterSetter ←.destroyed– Object ←(several paths)– GlobalObject ← (GC root)`          |
|  2.8% |    460 B |    12 | `Function ←(several GetterSetter paths)– GlobalObject ← (GC root)`                     |
|  2.5% |    416 B |     4 | `GetterSetter ←.closed– Object ←(several paths)– GlobalObject ← (GC root)`             |
|  2.0% |    342 B |     2 | `GetterSetter ←.maxByteLength– ArrayBuffer ←(several paths)– GlobalObject ← (GC root)` |

##### `ReadStream`

|      % |     Size | Nodes | Path                                                    |
| -----: | -------: | ----: | ------------------------------------------------------- |
| 100.0% | 15.6 KiB |     1 | `ReadStream ←(several paths)– GlobalObject ← (GC root)` |

##### `SymbolTable`

|     % |     Size | Nodes | Path                                                                                |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------- |
| 54.1% | 6.25 KiB |    87 | `SymbolTable ←(several paths)– GlobalObject ← (GC root)`                            |
| 18.4% | 2.13 KiB |    27 | `SymbolTable ←(several paths)– (GC root)`                                           |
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

|    % | Size | Nodes | Path                                                                                                                                  |
| ---: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------- |
| 5.9% | 64 B |     2 | `SparseArrayValueMap ← Function ←(several paths)– GlobalObject ← (GC root)`                                                           |
| 5.9% | 64 B |     2 | `SparseArrayValueMap ← Object ←.kEmptyObject– JSLexicalEnvironment ←(several paths)– GlobalObject ← (GC root)`                        |
| 2.9% | 32 B |     1 | `SparseArrayValueMap ← Object ←.prototype– Function ←(several paths)– GlobalObject ← (GC root)`                                       |
| 2.9% | 32 B |     1 | `SparseArrayValueMap ← Object ←.prototype– Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)` |
| 2.9% | 32 B |     1 | `SparseArrayValueMap ← Function ←.SafeStringIterator– Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`                     |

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
| 30.8% | 64 B |     4 | `StructureChain ←(several paths)– GlobalObject ← (GC root)`                                    |
| 23.1% | 48 B |     3 | `StructureChain ← Structure ← Structure ←(several paths)– GlobalObject ← (GC root)`            |
|  7.7% | 16 B |     1 | `StructureChain ← Structure ← Object ← InternalModuleRegistry ← GlobalObject ← (GC root)`      |
|  7.7% | 16 B |     1 | `StructureChain ← Structure ← Structure ← Function ←(several paths)– GlobalObject ← (GC root)` |
|  7.7% | 16 B |     1 | `StructureChain ← Structure ←(several paths)– GlobalObject ← (GC root)`                        |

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
|  0.3% | 4.32 KiB |       260 |     1 | `string ← (GC root)`                                                                                                                                                                 |
|  0.2% | 2.27 KiB |       137 |     1 | `string ←(several paths)– GlobalObject ← (GC root)`                                                                                                                                  |
|  0.1% | 1.41 KiB |        85 |     1 | `string ←(several paths)– (GC root)`                                                                                                                                                 |
|  0.1% | 1.23 KiB |        74 |     1 | `string ←.name– Function ←(several paths)– GlobalObject ← (GC root)`                                                                                                                 |
|  0.1% |    884 B |        52 |     1 | `string ←(several paths)– FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                                                                             |
| <0.1% |    492 B |        12 |     1 | `string ←(several paths)– FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                                                                             |
| <0.1% |    450 B |        25 |     1 | `string ←(several paths)– FunctionExecutable ←(several paths)– GlobalObject ← (GC root)`                                                                                             |
| <0.1% |    442 B |        26 |     1 | `string ←(several paths)– FunctionExecutable ←(several paths)– (GC root)`                                                                                                            |
| <0.1% |    374 B |         1 |     1 | `string ←.expanded_url– Object ←[0]– Array ←.urls– Object ←.entities– Object ←[42]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)` |
| <0.1% |    336 B |         1 |     1 | `string ←.description– Object ←.user– Object ←[25]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                 |
| <0.1% |    334 B |         1 |     1 | `string ←.description– Object ←.user– Object ←.retweeted_status– Object ←[12]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`      |
| <0.1% |    334 B |         1 |     1 | `string ←.description– Object ←.user– Object ←.retweeted_status– Object ←[17]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`      |
| <0.1% |    332 B |         1 |     1 | `string ←.description– Object ←.user– Object ←[41]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                 |
| <0.1% |    326 B |         1 |     1 | `string ←.description– Object ←.user– Object ←[8]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                  |
| <0.1% |    314 B |         1 |     1 | `string ←.description– Object ←.user– Object ←[99]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                 |
| <0.1% |    306 B |        17 |     1 | `string ←(several paths)– GlobalObject ← (GC root)`                                                                                                                                  |
| <0.1% |    306 B |         1 |     1 | `string ←.description– Object ←.user– Object ←[57]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                 |
| <0.1% |    304 B |         1 |     1 | `string ←.text– Object ←[0]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                        |
| <0.1% |    304 B |         1 |     1 | `string ←.description– Object ←.user– Object ←[6]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                  |
| <0.1% |    298 B |         1 |     1 | `string ←.text– Object ←[8]– Array ←.statuses– Object ←[0]– Array ←.documents– Object ←.__retained– GlobalObject ← (GC root)`                                                        |
