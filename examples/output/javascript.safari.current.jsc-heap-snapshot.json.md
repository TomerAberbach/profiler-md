# Heap snapshot

Held 10.4 MiB over 109,640 nodes and 307,962 edges, including 26.8 KiB from 394 unreachable nodes.

| Category           |     % |     Size |  Nodes |
| ------------------ | ----: | -------: | -----: |
| String             | 32.5% | 3.39 MiB | 19,426 |
| Code               | 28.9% | 3.01 MiB | 16,246 |
| Object shape       | 12.5% |  1.3 MiB | 12,177 |
| Internal           |  9.8% | 1.03 MiB | 20,174 |
| Object             |  8.6% |  920 KiB | 16,441 |
| Function           |  4.1% |  436 KiB | 13,484 |
| Array              |  2.5% |  270 KiB | 11,204 |
| Regular expression |  1.0% |  108 KiB |    453 |
| Symbol             | <0.1% |    448 B |     28 |
| Native             | <0.1% |    231 B |      7 |

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

Constructors with the most instance bytes, excluding referenced nodes.

|     % |     Size | Instances | Constructor                  |
| ----: | -------: | --------: | ---------------------------- |
| 12.5% |  1.3 MiB |    12,177 | `Structure`                  |
|  9.0% |  961 KiB |     1,658 | `UnlinkedFunctionCodeBlock`  |
|  8.9% |  950 KiB |     7,600 | `FunctionExecutable`         |
|  6.5% |  697 KiB |    11,833 | `Object`                     |
|  5.3% |  566 KiB |     6,041 | `UnlinkedFunctionExecutable` |
|  5.1% |  545 KiB |       165 | `FunctionCodeBlock`          |
|  4.5% |  479 KiB |    10,225 | `DOMAttributeGetterSetter`   |
|  4.1% |  434 KiB |    13,414 | `Function`                   |
|  1.4% |  154 KiB |     3,780 | `Immutable Butterfly`        |
|  1.2% |  124 KiB |     2,030 | `JSLexicalEnvironment`       |
|  1.1% |  116 KiB |     7,409 | `Array`                      |
|  1.0% |  108 KiB |       453 | `RegExp`                     |
|  1.0% |  104 KiB |     2,226 | `PropertyTable`              |
|  0.8% | 85.3 KiB |     1,364 | `SymbolTable`                |
|  0.8% | 83.7 KiB |       893 | `StructureRareData`          |
|  0.6% | 67.5 KiB |     2,159 | `CustomGetterSetter`         |
|  0.6% | 59.9 KiB |       767 | `NativeExecutable`           |
|  0.4% | 41.6 KiB |     1,330 | `DOMRect`                    |
|  0.3% | 32.4 KiB |        87 | `UnlinkedEvalCodeBlock`      |
|  0.2% | 24.9 KiB |        14 | `Window`                     |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Code

|     % |     Size | Instances | Constructor                  |
| ----: | -------: | --------: | ---------------------------- |
|  9.0% |  961 KiB |     1,658 | `UnlinkedFunctionCodeBlock`  |
|  8.9% |  950 KiB |     7,600 | `FunctionExecutable`         |
|  5.3% |  566 KiB |     6,041 | `UnlinkedFunctionExecutable` |
|  5.1% |  545 KiB |       165 | `FunctionCodeBlock`          |
|  0.6% | 59.9 KiB |       767 | `NativeExecutable`           |
| <0.1% | 1.64 KiB |        15 | `ProgramExecutable`          |

##### Object shape

|     % |    Size | Instances | Constructor |
| ----: | ------: | --------: | ----------- |
| 12.5% | 1.3 MiB |    12,177 | `Structure` |

##### Internal

|     % |     Size | Instances | Constructor                  |
| ----: | -------: | --------: | ---------------------------- |
|  4.5% |  479 KiB |    10,225 | `DOMAttributeGetterSetter`   |
|  1.2% |  124 KiB |     2,030 | `JSLexicalEnvironment`       |
|  1.0% |  104 KiB |     2,226 | `PropertyTable`              |
|  0.8% | 85.3 KiB |     1,364 | `SymbolTable`                |
|  0.8% | 83.7 KiB |       893 | `StructureRareData`          |
|  0.6% | 67.5 KiB |     2,159 | `CustomGetterSetter`         |
|  0.3% | 32.4 KiB |        87 | `UnlinkedEvalCodeBlock`      |
|  0.2% | 21.1 KiB |       270 | `FunctionRareData`           |
|  0.2% | 17.5 KiB |       160 | `EvalExecutable`             |
|  0.1% | 15.7 KiB |        14 | `UnlinkedProgramCodeBlock`   |
|  0.1% | 9.28 KiB |       297 | `GetterSetter`               |
| <0.1% | 4.73 KiB |       101 | `JSPropertyNameEnumerator`   |
| <0.1% | 4.39 KiB |       281 | `StructureChain`             |
| <0.1% | 1.02 KiB |        29 | `HashMapBucket`              |
| <0.1% |    448 B |         7 | `JSGlobalLexicalEnvironment` |
| <0.1% |    402 B |        12 | `InjectedScriptHost`         |
| <0.1% |    336 B |        12 | `CommandLineAPIHost`         |
| <0.1% |    192 B |         6 | `JSWindowProxy`              |

##### Object

|     % |     Size | Instances | Constructor           |
| ----: | -------: | --------: | --------------------- |
|  6.5% |  697 KiB |    11,833 | `Object`              |
|  0.4% | 41.6 KiB |     1,330 | `DOMRect`             |
|  0.2% | 24.9 KiB |        14 | `Window`              |
|  0.2% | 22.2 KiB |       468 | `HTMLSpanElement`     |
|  0.2% | 19.7 KiB |       418 | `HTMLDivElement`      |
|  0.1% | 13.4 KiB |       283 | `HTMLLIElement`       |
|  0.1% | 10.5 KiB |       205 | `HTMLElement`         |
|  0.1% | 9.29 KiB |       108 | `HTMLCollection`      |
|  0.1% | 8.05 KiB |       170 | `HTMLAnchorElement`   |
|  0.1% |  6.3 KiB |        20 | `CSSStyleDeclaration` |
| <0.1% |  5.1 KiB |       160 | `Text`                |
| <0.1% | 4.45 KiB |        95 | `jQuery`              |
| <0.1% | 4.38 KiB |       140 | `DOMTokenList`        |
| <0.1% | 3.83 KiB |        77 | `HTMLInputElement`    |
| <0.1% | 3.66 KiB |        76 | `HTMLButtonElement`   |
| <0.1% | 3.61 KiB |        78 | `HTMLUListElement`    |
| <0.1% |  2.3 KiB |        51 | `HTMLLabelElement`    |
| <0.1% | 2.03 KiB |        26 | `TooltippedElement`   |
| <0.1% | 1.95 KiB |         9 | `Set`                 |
| <0.1% | 1.78 KiB |         9 | `Document`            |

##### Function

|     % |    Size | Instances | Constructor              |
| ----: | ------: | --------: | ------------------------ |
|  4.1% | 434 KiB |    13,414 | `Function`               |
| <0.1% |   490 B |        14 | `GeneratorFunction`      |
| <0.1% |   490 B |        14 | `AsyncGeneratorFunction` |
| <0.1% |   483 B |        14 | `AsyncFunction`          |
| <0.1% |   450 B |        14 | `CallbackObject`         |
| <0.1% |   448 B |        14 | `Callee`                 |

##### Array

|     % |    Size | Instances | Constructor           |
| ----: | ------: | --------: | --------------------- |
|  1.4% | 154 KiB |     3,780 | `Immutable Butterfly` |
|  1.1% | 116 KiB |     7,409 | `Array`               |
| <0.1% |   256 B |         8 | `SparseArrayValueMap` |
| <0.1% |   126 B |         7 | `Array Iterator`      |

##### Regular expression

|    % |    Size | Instances | Constructor |
| ---: | ------: | --------: | ----------- |
| 1.0% | 108 KiB |       453 | `RegExp`    |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's self size.

##### `Structure`

|    % |     Size | Nodes | Path                                             |
| ---: | -------: | ----: | ------------------------------------------------ |
| 4.3% |   57 KiB |   521 | `Structure ←(several paths)– (GC root)`          |
| 2.4% | 31.6 KiB |   289 | `Structure ← Window ←(several paths)– (GC root)` |
| 1.4% | 18.6 KiB |   170 | `Structure ← Object ←(several paths)– (GC root)` |
| 1.2% | 15.9 KiB |   145 | `Structure ← (GC root)`                          |
| 1.2% | 15.5 KiB |   142 | `Structure ← Window ← (GC root)`                 |

##### `UnlinkedFunctionCodeBlock`

|     % |     Size | Nodes | Path                                                                                                                                                                                                   |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 67.2% |  646 KiB | 1,194 | `UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                                                                                   |
| 15.2% |  146 KiB |   265 | `UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                          |
|  8.0% | 77.2 KiB |    73 | `UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)` |
|  4.4% | 41.9 KiB |    82 | `UnlinkedFunctionCodeBlock ←(several paths)– (GC root)`                                                                                                                                                |
|  3.3% |   32 KiB |    10 | `UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedProgramCodeBlock ← (GC root)`                                                                                                        |

##### `FunctionExecutable`

|    % |     Size | Nodes | Path                                                                           |
| ---: | -------: | ----: | ------------------------------------------------------------------------------ |
| 8.5% | 80.4 KiB |   643 | `FunctionExecutable ← Function ← Window ←(several paths)– (GC root)`           |
| 5.7% | 53.9 KiB |   431 | `FunctionExecutable ← Function ←(several paths)– (GC root)`                    |
| 2.5% | 23.9 KiB |   191 | `FunctionExecutable ← Function ← Window ← (GC root)`                           |
| 2.0% | 18.8 KiB |   150 | `FunctionExecutable ←(several paths)– (GC root)`                               |
| 1.0% | 9.13 KiB |    73 | `FunctionExecutable ← FunctionRareData ← Function ←(several paths)– (GC root)` |

##### `Object`

|    % |     Size | Nodes | Path                                                                                                                                                    |
| ---: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.8% | 26.3 KiB |   295 | `Object ←(several paths)– (GC root)`                                                                                                                    |
| 0.4% | 3.06 KiB |     4 | `Object ←(several paths)– Object ←.mediawiki.base– Object ←(several paths)– (GC root)`                                                                  |
| 0.4% | 2.76 KiB |     2 | `Object ←.languages– Object ←.data– Object ←.uls– Function ←(several paths)– (GC root)`                                                                 |
| 0.4% | 2.69 KiB |    28 | `Object ←.files– Object ←.script– Object ←(several paths)– (GC root)`                                                                                   |
| 0.3% | 2.11 KiB |    27 | `Object ←[0]– Array ←.mouseover– Object ←.events– Object ←.jQuery37102850593049792911– HTMLElement ←.elem– JSLexicalEnvironment ← Function ← (GC root)` |

##### `UnlinkedFunctionExecutable`

|     % |     Size | Nodes | Path                                                                                                                                                                       |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 53.1% |  301 KiB | 3,207 | `UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                                                                                   |
|  7.3% | 41.5 KiB |   443 | `UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                          |
|  3.4% | 19.1 KiB |   204 | `UnlinkedFunctionExecutable ← FunctionExecutable ← Function ←(several paths)– (GC root)`                                                                                   |
|  1.8% | 10.1 KiB |   108 | `UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)` |
|  0.6% | 3.28 KiB |    35 | `UnlinkedFunctionExecutable ← FunctionExecutable ←(several paths)– (GC root)`                                                                                              |

##### `FunctionCodeBlock`

|     % |     Size | Nodes | Path                                                                                                                                 |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------ |
| 21.4% |  117 KiB |    39 | `FunctionCodeBlock ←(several paths)– (GC root)`                                                                                      |
| 17.6% | 95.9 KiB |    30 | `FunctionCodeBlock ← (GC root)`                                                                                                      |
| 16.2% | 88.1 KiB |     1 | `FunctionCodeBlock ← FunctionExecutable ← FunctionRareData ← Function ←.articleTitleInformation– Object ←(several paths)– (GC root)` |
| 14.5% | 78.9 KiB |    29 | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– (GC root)`                                                                 |
|  3.3% | 18.3 KiB |     9 | `FunctionCodeBlock ← FunctionExecutable ← Function ←(several paths)– (GC root)`                                                      |

##### `DOMAttributeGetterSetter`

|     % |  Size | Nodes | Path                                                                                                                    |
| ----: | ----: | ----: | ----------------------------------------------------------------------------------------------------------------------- |
|  0.1% | 576 B |    12 | `DOMAttributeGetterSetter ←(several paths)– (GC root)`                                                                  |
| <0.1% | 192 B |     4 | `DOMAttributeGetterSetter ←.onwebkitmouseforcewillbegin– Document ←(several paths)– Window ←(several paths)– (GC root)` |
| <0.1% | 192 B |     4 | `DOMAttributeGetterSetter ←.onwebkitmouseforceup– Document ←(several paths)– Window ←(several paths)– (GC root)`        |
| <0.1% | 192 B |     4 | `DOMAttributeGetterSetter ←.onanimationstart– Document ←(several paths)– Window ←(several paths)– (GC root)`            |
| <0.1% | 192 B |     4 | `DOMAttributeGetterSetter ←.onanimationiteration– Document ←(several paths)– Window ←(several paths)– (GC root)`        |

##### `Function`

|    % |     Size | Nodes | Path                                                                          |
| ---: | -------: | ----: | ----------------------------------------------------------------------------- |
| 5.7% | 24.9 KiB |   743 | `Function ←(several paths)– (GC root)`                                        |
| 5.7% | 24.7 KiB |   762 | `Function ← Window ←(several paths)– (GC root)`                               |
| 2.7% | 11.6 KiB |   282 | `Function ← (GC root)`                                                        |
| 1.9% | 8.19 KiB |   253 | `Function ← Window ← (GC root)`                                               |
| 0.5% |  2.1 KiB |    67 | `Function ←(several paths)– JSLexicalEnvironment ←(several paths)– (GC root)` |

##### `Immutable Butterfly`

|     % |     Size | Nodes | Path                                                                                                                                                                |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 38.4% |   59 KiB | 1,401 | `Immutable Butterfly ←(several paths)– (GC root)`                                                                                                                   |
| 21.6% | 33.1 KiB |   920 | `Immutable Butterfly ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedProgramCodeBlock ← (GC root)`                                               |
|  1.0% | 1.61 KiB |    37 | `Immutable Butterfly ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                          |
|  0.5% |    832 B |    15 | `Immutable Butterfly ← Array ←(several paths)– (GC root)`                                                                                                           |
|  0.4% |    704 B |    15 | `Immutable Butterfly ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)` |

##### `JSLexicalEnvironment`

|     % |     Size | Nodes | Path                                                                        |
| ----: | -------: | ----: | --------------------------------------------------------------------------- |
| 16.5% | 20.5 KiB |   204 | `JSLexicalEnvironment ←(several paths)– (GC root)`                          |
|  7.6% | 9.41 KiB |    91 | `JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– (GC root)`   |
|  6.1% | 7.59 KiB |   152 | `JSLexicalEnvironment ← Function ← (GC root)`                               |
|  1.8% |  2.2 KiB |    39 | `JSLexicalEnvironment ← Function ←(several paths)– (GC root)`               |
|  1.5% | 1.88 KiB |    28 | `JSLexicalEnvironment ←(several paths)– Object ←(several paths)– (GC root)` |

##### `Array`

|    % |    Size | Nodes | Path                                                                                                                                       |
| ---: | ------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 0.9% | 1,017 B |    51 | `Array ←(several paths)– (GC root)`                                                                                                        |
| 0.4% |   459 B |    27 | `Array ←.mouseover– Object ←.events– Object ←.jQuery37102850593049792911– HTMLElement ←.elem– JSLexicalEnvironment ← Function ← (GC root)` |
| 0.4% |   459 B |    27 | `Array ←.mouseout– Object ←.events– Object ←.jQuery37102850593049792911– HTMLElement ←.elem– JSLexicalEnvironment ← Function ← (GC root)`  |
| 0.4% |   448 B |    28 | `Array ←.dependencies– Object ←(several paths)– (GC root)`                                                                                 |
| 0.3% |   374 B |    22 | `Array ←.click– Object ←.events– Object ←.jQuery37102850593049792911– HTMLAnchorElement ← (GC root)`                                       |

##### `RegExp`

|     % |     Size | Nodes | Path                                                                                                                                                   |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 47.3% | 50.9 KiB |   127 | `RegExp ←(several paths)– (GC root)`                                                                                                                   |
| 21.0% | 22.6 KiB |    32 | `RegExp ← (GC root)`                                                                                                                                   |
| 19.4% | 20.8 KiB |    70 | `RegExp ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                          |
|  2.7% | 2.88 KiB |     8 | `RegExp ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)` |
|  1.4% | 1.52 KiB |     3 | `RegExp ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedProgramCodeBlock ← (GC root)`                                               |

##### `PropertyTable`

|    % |     Size | Nodes | Path                                                               |
| ---: | -------: | ----: | ------------------------------------------------------------------ |
| 7.4% | 7.69 KiB |   164 | `PropertyTable ← Structure ←(several paths)– (GC root)`            |
| 6.2% | 6.47 KiB |   138 | `PropertyTable ← Structure ← Object ←(several paths)– (GC root)`   |
| 2.4% | 2.48 KiB |    53 | `PropertyTable (unreachable)`                                      |
| 2.3% | 2.44 KiB |    52 | `PropertyTable ← Structure ← (GC root)`                            |
| 2.2% |  2.3 KiB |    49 | `PropertyTable ← Structure ← Function ←(several paths)– (GC root)` |

##### `SymbolTable`

|     % |     Size | Nodes | Path                                                                                                                                                        |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 28.2% | 24.1 KiB |   385 | `SymbolTable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                          |
| 11.7% | 9.94 KiB |   159 | `SymbolTable ← JSLexicalEnvironment ←(several paths)– (GC root)`                                                                                            |
|  9.2% | 7.81 KiB |   125 | `SymbolTable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)` |
|  6.7% | 5.69 KiB |    91 | `SymbolTable ← JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– (GC root)`                                                                     |
|  3.4% | 2.88 KiB |    46 | `SymbolTable ←(several paths)– (GC root)`                                                                                                                   |

##### `StructureRareData`

|     % |     Size | Nodes | Path                                                                                      |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------- |
| 15.6% |   13 KiB |   139 | `StructureRareData ← Structure ←(several paths)– (GC root)`                               |
|  6.5% | 5.44 KiB |    58 | `StructureRareData ← Structure ← (GC root)`                                               |
|  2.6% | 2.16 KiB |    23 | `StructureRareData ← Structure ← Object ←(several paths)– (GC root)`                      |
|  1.8% |  1.5 KiB |    16 | `StructureRareData ← Structure ← Object ←.messages– Object ←(several paths)– (GC root)`   |
|  1.3% | 1.13 KiB |    12 | `StructureRareData ← Structure ← FunctionRareData ← Function ←(several paths)– (GC root)` |

##### `CustomGetterSetter`

|    % |  Size | Nodes | Path                                                                             |
| ---: | ----: | ----: | -------------------------------------------------------------------------------- |
| 0.5% | 320 B |    10 | `CustomGetterSetter ←.RTCSessionDescription– Window ←(several paths)– (GC root)` |
| 0.3% | 224 B |     7 | `CustomGetterSetter ←.arguments– Function ←(several paths)– (GC root)`           |
| 0.3% | 224 B |     7 | `CustomGetterSetter ←.caller– Function ←(several paths)– (GC root)`              |
| 0.3% | 224 B |     7 | `CustomGetterSetter ←.constructor– EventTarget ←(several paths)– (GC root)`      |
| 0.2% | 160 B |     5 | `CustomGetterSetter ←.AudioBufferSourceNode– Window ←(several paths)– (GC root)` |

##### `NativeExecutable`

|     % |     Size | Nodes | Path                                                                                            |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------- |
| 92.8% | 55.6 KiB |   712 | `NativeExecutable ←(several paths)– (GC root)`                                                  |
|  0.1% |     80 B |     1 | `NativeExecutable ← (GC root)`                                                                  |
|  0.1% |     80 B |     1 | `NativeExecutable ← Function ←.next– URLSearchParams Iterator ← Structure ← Window ← (GC root)` |
|  0.1% |     80 B |     1 | `NativeExecutable ← Function ←.item– DOMRectList ←(several paths)– (GC root)`                   |
|  0.1% |     80 B |     1 | `NativeExecutable ← Function ←.abort– AbortController ←(several paths)– (GC root)`              |

##### `DOMRect`

|    % | Size | Nodes | Path                                                                                                    |
| ---: | ---: | ----: | ------------------------------------------------------------------------------------------------------- |
| 0.1% | 52 B |     1 | `DOMRect ← Window ←(several paths)– (GC root)`                                                          |
| 0.1% | 32 B |     1 | `DOMRect ←._cachedElementBoundingRect– HTMLDivElement ←(several paths)– (GC root)`                      |
| 0.1% | 32 B |     1 | `DOMRect ←._cachedElementBoundingRect– HTMLTableElement ←[1]– Array ←(several paths)– (GC root)`        |
| 0.1% | 32 B |     1 | `DOMRect ←._cachedElementBoundingRect– HTMLTableSectionElement ←[2]– Array ←(several paths)– (GC root)` |
| 0.1% | 32 B |     1 | `DOMRect ←._cachedElementBoundingRect– HTMLTableElement ←[3]– Array ←(several paths)– (GC root)`        |

##### `UnlinkedEvalCodeBlock`

|      % |     Size | Nodes | Path                                |
| -----: | -------: | ----: | ----------------------------------- |
| 100.0% | 32.4 KiB |    87 | `UnlinkedEvalCodeBlock ← (GC root)` |

##### `Window`

|     % |     Size | Nodes | Path                                      |
| ----: | -------: | ----: | ----------------------------------------- |
| 71.2% | 17.7 KiB |    11 | `Window ←(several paths)– (GC root)`      |
| 28.7% | 7.14 KiB |     2 | `Window ← (GC root)`                      |
|  0.1% |     17 B |     1 | `Window ← Structure ← Window ← (GC root)` |

##### `HTMLSpanElement`

|     % |     Size | Nodes | Path                                                                                                                                 |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------ |
| 16.1% | 3.56 KiB |    76 | `HTMLSpanElement ← (GC root)`                                                                                                        |
|  1.9% |    432 B |     9 | `HTMLSpanElement ←[0]– jQuery ←.prevObject– jQuery ←.prevObject– jQuery ←.$toggle– JSLexicalEnvironment ←(several paths)– (GC root)` |
|  0.2% |     54 B |     3 | `HTMLSpanElement ←(several paths)– (GC root)`                                                                                        |
|  0.2% |     49 B |     1 | `HTMLSpanElement ←[556]– Array ←(several paths)– (GC root)`                                                                          |
|  0.2% |     49 B |     1 | `HTMLSpanElement ←[558]– Array ←(several paths)– (GC root)`                                                                          |

##### `FunctionRareData`

|     % |    Size | Nodes | Path                                                                                   |
| ----: | ------: | ----: | -------------------------------------------------------------------------------------- |
| 32.2% | 6.8 KiB |    87 | `FunctionRareData ← Function ←(several paths)– (GC root)`                              |
|  2.6% |   560 B |     7 | `FunctionRareData ← Function ←(several paths)– InjectedScript ← (GC root)`             |
|  1.5% |   320 B |     4 | `FunctionRareData ← Function ←.init– Object ←(several paths)– (GC root)`               |
|  0.7% |   160 B |     2 | `FunctionRareData ← Function ←.load– Object ←(several paths)– (GC root)`               |
|  0.7% |   160 B |     2 | `FunctionRareData ← Function ←.Data– JSLexicalEnvironment ←(several paths)– (GC root)` |

##### `HTMLDivElement`

|     % |     Size | Nodes | Path                                                                           |
| ----: | -------: | ----: | ------------------------------------------------------------------------------ |
| 33.5% | 6.61 KiB |   141 | `HTMLDivElement ← (GC root)`                                                   |
|  7.6% |  1.5 KiB |    34 | `HTMLDivElement ←(several paths)– (GC root)`                                   |
|  0.7% |    144 B |     3 | `HTMLDivElement ←.header– JSLexicalEnvironment ←(several paths)– (GC root)`    |
|  0.5% |     96 B |     2 | `HTMLDivElement ←.container– JSLexicalEnvironment ←(several paths)– (GC root)` |
|  0.5% |     96 B |     2 | `HTMLDivElement ←.div– JSLexicalEnvironment ←(several paths)– (GC root)`       |

##### `EvalExecutable`

|     % |   Size | Nodes | Path                                                                                                                             |
| ----: | -----: | ----: | -------------------------------------------------------------------------------------------------------------------------------- |
| 74.4% | 13 KiB |   119 | `EvalExecutable ←(several paths)– (GC root)`                                                                                     |
|  1.3% |  224 B |     2 | `EvalExecutable ←(several paths)– Object ←.ext.checkUser.clientHints– Object ←(several paths)– (GC root)`                        |
|  1.3% |  224 B |     2 | `EvalExecutable ←(several paths)– Object ←.wikibase.client.vector-2022– Object ←(several paths)– (GC root)`                      |
|  1.3% |  224 B |     2 | `EvalExecutable ← FunctionExecutable ← Function ←.declarator– Object ←.mediawiki.ForeignApi– Object ←(several paths)– (GC root)` |
|  1.3% |  224 B |     2 | `EvalExecutable ←(several paths)– Object ←.mediawiki.visibleTimeout– Object ←(several paths)– (GC root)`                         |

##### `UnlinkedProgramCodeBlock`

|      % |     Size | Nodes | Path                                   |
| -----: | -------: | ----: | -------------------------------------- |
| 100.0% | 15.7 KiB |    14 | `UnlinkedProgramCodeBlock ← (GC root)` |

##### `HTMLLIElement`

|    % |  Size | Nodes | Path                                                                                         |
| ---: | ----: | ----: | -------------------------------------------------------------------------------------------- |
| 2.8% | 384 B |     8 | `HTMLLIElement ← (GC root)`                                                                  |
| 0.8% | 116 B |     3 | `HTMLLIElement ←(several paths)– (GC root)`                                                  |
| 0.7% |  96 B |     2 | `HTMLLIElement ←[0]– Array ←.handledLinks– JSLexicalEnvironment ←(several paths)– (GC root)` |
| 0.7% |  96 B |     2 | `HTMLLIElement ←[1]– Array ←.handledLinks– JSLexicalEnvironment ←(several paths)– (GC root)` |
| 0.7% |  96 B |     2 | `HTMLLIElement ←.t– JSLexicalEnvironment ←(several paths)– (GC root)`                        |

##### `HTMLElement`

|     % |     Size | Nodes | Path                                                                      |
| ----: | -------: | ----: | ------------------------------------------------------------------------- |
| 12.3% | 1.29 KiB |    27 | `HTMLElement ←.elem– JSLexicalEnvironment ← Function ← (GC root)`         |
|  6.3% |    675 B |     5 | `HTMLElement ←(several paths)– (GC root)`                                 |
|  4.3% |    468 B |     3 | `HTMLElement ←(several paths)– Window ←(several paths)– (GC root)`        |
|  1.8% |    192 B |     4 | `HTMLElement ← (GC root)`                                                 |
|  0.9% |     96 B |     2 | `HTMLElement ←[0]– jQuery ←.$content– Object ←(several paths)– (GC root)` |

##### `HTMLCollection`

|     % |     Size | Nodes | Path                                                                  |
| ----: | -------: | ----: | --------------------------------------------------------------------- |
| 98.8% | 9.18 KiB |   103 | `HTMLCollection ← (GC root)`                                          |
|  0.5% |     44 B |     2 | `HTMLCollection ← Structure ←(several paths)– (GC root)`              |
|  0.5% |     44 B |     2 | `HTMLCollection ← Structure ← Window ←(several paths)– (GC root)`     |
|  0.2% |     22 B |     1 | `HTMLCollection ←(several paths)– Window ←(several paths)– (GC root)` |

##### `GetterSetter`

|     % |     Size | Nodes | Path                                                                                       |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------ |
| 12.1% | 1.13 KiB |    36 | `GetterSetter ←(several paths)– (GC root)`                                                 |
|  9.1% |    864 B |    27 | `GetterSetter ← Window ←(several paths)– (GC root)`                                        |
|  4.0% |    384 B |    12 | `GetterSetter (unreachable)`                                                               |
|  2.4% |    224 B |     7 | `GetterSetter ←.__proto__– Object ←(several paths)– (GC root)`                             |
|  2.0% |    192 B |     6 | `GetterSetter ←.evaluate– InjectedScriptHost ← Structure ← InjectedScriptHost ← (GC root)` |

##### `HTMLAnchorElement`

|     % |     Size | Nodes | Path                                                                                                |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------- |
| 57.4% | 4.62 KiB |    98 | `HTMLAnchorElement ← (GC root)`                                                                     |
|  5.3% |    441 B |     9 | `HTMLAnchorElement ←.elem– JSLexicalEnvironment ← Function ← (GC root)`                             |
|  4.1% |    334 B |     7 | `HTMLAnchorElement ←(several paths)– (GC root)`                                                     |
|  1.2% |     96 B |     2 | `HTMLAnchorElement ←.originAnchor– JSLexicalEnvironment ←(several paths)– (GC root)`                |
|  1.2% |     96 B |     2 | `HTMLAnchorElement ←[0]– jQuery ←.$permanentLink– JSLexicalEnvironment ←(several paths)– (GC root)` |

##### `CSSStyleDeclaration`

|     % |     Size | Nodes | Path                                                                                 |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------ |
| 69.1% | 4.35 KiB |     3 | `CSSStyleDeclaration ← Structure ←(several paths)– (GC root)`                        |
| 23.0% | 1.45 KiB |     1 | `CSSStyleDeclaration ← Structure ← Window ←(several paths)– (GC root)`               |
|  6.4% |    416 B |    13 | `CSSStyleDeclaration ← (GC root)`                                                    |
|  1.0% |     64 B |     2 | `CSSStyleDeclaration ←.emptyStyle– JSLexicalEnvironment ←(several paths)– (GC root)` |
|  0.5% |     32 B |     1 | `CSSStyleDeclaration ←._cachedContentTextStyle– Object ←(several paths)– (GC root)`  |

##### `Text`

|    % |  Size | Nodes | Path                                                                                 |
| ---: | ----: | ----: | ------------------------------------------------------------------------------------ |
| 5.5% | 288 B |     9 | `Text ← (GC root)`                                                                   |
| 0.8% |  42 B |     2 | `Text ← Structure ←(several paths)– (GC root)`                                       |
| 0.8% |  42 B |     2 | `Text ←(several paths)– (GC root)`                                                   |
| 0.6% |  33 B |     1 | `Text ←[1]– Array ←.textNodes– Object ←.article– Object ←(several paths)– (GC root)` |
| 0.6% |  33 B |     1 | `Text ←[2]– Array ←.textNodes– Object ←.article– Object ←(several paths)– (GC root)` |

##### `JSPropertyNameEnumerator`

|     % |  Size | Nodes | Path                                                                                                                                                                                                                                                                                                       |
| ----: | ----: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 15.8% | 768 B |    16 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ← Object ←.messages– Object ←(several paths)– (GC root)`                                                                                                                                                                                         |
|  6.9% | 336 B |     7 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ←(several paths)– (GC root)`                                                                                                                                                                                                                     |
|  5.9% | 288 B |     6 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ← Structure ← Structure ← Structure ← Structure ← Structure ← Structure ← StructureRareData ← Structure ← Object ←.methods– Function ←.CommandLineAPI– JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– InjectedScript ← (GC root)` |
|  5.9% | 288 B |     6 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ← Object ←.methods– Function ←.CommandLineAPI– JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– InjectedScript ← (GC root)`                                                                                                         |
|  4.0% | 192 B |     4 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ← Object ←(several paths)– Object ←.mediawiki.base– Object ←(several paths)– (GC root)`                                                                                                                                                          |

##### `jQuery`

|     % |  Size | Nodes | Path                                                                                                                                                                                                              |
| ----: | ----: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14.7% | 672 B |    14 | `jQuery ←.$originalElement– TooltippedElement ←.te– JSLexicalEnvironment ←(several paths)– Object ←.events– Object ←.jQuery37102850593049792911– HTMLElement ←.elem– JSLexicalEnvironment ← Function ← (GC root)` |
| 12.6% | 576 B |    12 | `jQuery ←.$element– TooltippedElement ←.te– JSLexicalEnvironment ←(several paths)– Object ←.events– Object ←.jQuery37102850593049792911– HTMLElement ←.elem– JSLexicalEnvironment ← Function ← (GC root)`         |
|  9.5% | 432 B |     9 | `jQuery ←.$collapsible– JSLexicalEnvironment ←(several paths)– (GC root)`                                                                                                                                         |
|  9.5% | 432 B |     9 | `jQuery ←.prevObject– jQuery ←.prevObject– jQuery ←.$toggle– JSLexicalEnvironment ←(several paths)– (GC root)`                                                                                                    |
|  9.5% | 432 B |     9 | `jQuery ←.prevObject– jQuery ←.$toggle– JSLexicalEnvironment ←(several paths)– (GC root)`                                                                                                                         |

##### `StructureChain`

|    % |  Size | Nodes | Path                                                                                 |
| ---: | ----: | ----: | ------------------------------------------------------------------------------------ |
| 7.5% | 336 B |    21 | `StructureChain ←(several paths)– (GC root)`                                         |
| 6.0% | 272 B |    17 | `StructureChain ← Structure ← Object ←(several paths)– (GC root)`                    |
| 5.7% | 256 B |    16 | `StructureChain ← Structure ← Function ←(several paths)– (GC root)`                  |
| 5.7% | 256 B |    16 | `StructureChain ← Structure ← Object ←.messages– Object ←(several paths)– (GC root)` |
| 5.0% | 224 B |    14 | `StructureChain ← Structure ←(several paths)– (GC root)`                             |

##### `DOMTokenList`

|     % |     Size | Nodes | Path                                                                |
| ----: | -------: | ----: | ------------------------------------------------------------------- |
| 97.8% | 4.28 KiB |   137 | `DOMTokenList ← (GC root)`                                          |
|  1.5% |     66 B |     2 | `DOMTokenList ← Structure ←(several paths)– (GC root)`              |
|  0.7% |     33 B |     1 | `DOMTokenList ←(several paths)– Window ←(several paths)– (GC root)` |

##### `HTMLInputElement`

|     % |  Size | Nodes | Path                                                                                             |
| ----: | ----: | ----: | ------------------------------------------------------------------------------------------------ |
| 22.0% | 864 B |    18 | `HTMLInputElement ← (GC root)`                                                                   |
| 19.2% | 751 B |    15 | `HTMLInputElement ←(several paths)– (GC root)`                                                   |
|  9.5% | 371 B |     7 | `HTMLInputElement ←(several paths)– Object ←.FormMetadataJS– Window ←(several paths)– (GC root)` |
|  4.0% | 158 B |     2 | `HTMLInputElement ← Structure ←(several paths)– (GC root)`                                       |
|  2.0% |  79 B |     1 | `HTMLInputElement ←(several paths)– Window ←(several paths)– (GC root)`                          |

##### `HTMLButtonElement`

|     % |     Size | Nodes | Path                                                                                                                                  |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------- |
| 28.2% | 1.03 KiB |    20 | `HTMLButtonElement ←(several paths)– Object ←.FormMetadataJS– Window ←(several paths)– (GC root)`                                     |
| 20.5% |    768 B |    16 | `HTMLButtonElement ← (GC root)`                                                                                                       |
| 13.8% |    517 B |    11 | `HTMLButtonElement ←(several paths)– (GC root)`                                                                                       |
|  1.4% |     51 B |     1 | `HTMLButtonElement ← Window ←(several paths)– (GC root)`                                                                              |
|  1.4% |     51 B |     1 | `HTMLButtonElement ←[2]– Array ←._controls– Object ←[0]– Array ←._forms– Object ←.FormMetadataJS– Window ←(several paths)– (GC root)` |

##### `HTMLUListElement`

|     % |  Size | Nodes | Path                                                         |
| ----: | ----: | ----: | ------------------------------------------------------------ |
| 14.3% | 528 B |    11 | `HTMLUListElement ← (GC root)`                               |
|  1.3% |  49 B |     1 | `HTMLUListElement ←[47]– Array ←(several paths)– (GC root)`  |
|  1.3% |  49 B |     1 | `HTMLUListElement ←[54]– Array ←(several paths)– (GC root)`  |
|  1.3% |  49 B |     1 | `HTMLUListElement ←[60]– Array ←(several paths)– (GC root)`  |
|  1.3% |  49 B |     1 | `HTMLUListElement ←[125]– Array ←(several paths)– (GC root)` |

##### `HTMLLabelElement`

|     % |  Size | Nodes | Path                                                         |
| ----: | ----: | ----: | ------------------------------------------------------------ |
| 32.6% | 768 B |    16 | `HTMLLabelElement ← (GC root)`                               |
| 29.4% | 693 B |    15 | `HTMLLabelElement ←(several paths)– (GC root)`               |
|  2.2% |  51 B |     1 | `HTMLLabelElement ← Window ←(several paths)– (GC root)`      |
|  2.1% |  49 B |     1 | `HTMLLabelElement ←[253]– Array ←(several paths)– (GC root)` |
|  2.1% |  49 B |     1 | `HTMLLabelElement ←[330]– Array ←(several paths)– (GC root)` |

##### `TooltippedElement`

|      % |     Size | Nodes | Path                                                                                                                                                                                   |
| -----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 2.03 KiB |    26 | `TooltippedElement ←.te– JSLexicalEnvironment ←(several paths)– Object ←.events– Object ←.jQuery37102850593049792911– HTMLElement ←.elem– JSLexicalEnvironment ← Function ← (GC root)` |

##### `Set`

|     % |  Size | Nodes | Path                                                                                                                                                                                                           |
| ----: | ----: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 41.4% | 824 B |     1 | `Set ←.SetOfCandidateTagNamesToIgnore– JSGlobalLexicalEnvironment ←(several paths)– (GC root)`                                                                                                                 |
| 31.3% | 624 B |     2 | `Set ←.stacks– JSLexicalEnvironment ← Function ←.isFirst– JSLexicalEnvironment ← Function ←.maybeLog– JSLexicalEnvironment ←(several paths)– GetterSetter ←.eventInSample– Object ←(several paths)– (GC root)` |
|  9.2% | 184 B |     1 | `Set ←.exposuresThisPage– ExposureLogTracker ←.exposureLogTracker– JSLexicalEnvironment ←(several paths)– Object ←.testKitchen– Object ←(several paths)– (GC root)`                                            |
|  9.2% | 184 B |     1 | `Set ←.exposuresThisPage– ExposureLogTracker ←.exposureLogTracker– JSLexicalEnvironment ←(several paths)– Object ←.tk– Object ←(several paths)– (GC root)`                                                     |
|  6.6% | 132 B |     3 | `Set ←(several paths)– (GC root)`                                                                                                                                                                              |

##### `Document`

|     % |  Size | Nodes | Path                                                            |
| ----: | ----: | ----: | --------------------------------------------------------------- |
| 53.9% | 980 B |     4 | `Document ←(several paths)– Window ←(several paths)– (GC root)` |
| 40.4% | 735 B |     3 | `Document ←(several paths)– (GC root)`                          |
|  5.7% | 104 B |     2 | `Document ← Window ← (GC root)`                                 |

##### `ProgramExecutable`

|     % |  Size | Nodes | Path                                                                                                                      |
| ----: | ----: | ----: | ------------------------------------------------------------------------------------------------------------------------- |
| 53.3% | 896 B |     8 | `ProgramExecutable ←(several paths)– (GC root)`                                                                           |
| 13.3% | 224 B |     2 | `ProgramExecutable ←(several paths)– Object ←.user.options– Object ←(several paths)– (GC root)`                           |
| 13.3% | 224 B |     2 | `ProgramExecutable ←(several paths)– Object ←.hooks– JSLexicalEnvironment ←(several paths)– (GC root)`                    |
| 13.3% | 224 B |     2 | `ProgramExecutable ←(several paths)– Window ←(several paths)– (GC root)`                                                  |
|  6.7% | 112 B |     1 | `ProgramExecutable ← FunctionExecutable ← Function ←.extractMediaServiceSubscription– Window ←(several paths)– (GC root)` |

##### `HashMapBucket`

|     % |  Size | Nodes | Path                                                                                                                                                                                                                           |
| ----: | ----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 33.8% | 352 B |    11 | `HashMapBucket ←(several paths)– Set ←.SetOfCandidateTagNamesToIgnore– JSGlobalLexicalEnvironment ←(several paths)– (GC root)`                                                                                                 |
| 12.3% | 128 B |     4 | `HashMapBucket ← Set ←.stacks– JSLexicalEnvironment ← Function ←.isFirst– JSLexicalEnvironment ← Function ←.maybeLog– JSLexicalEnvironment ←(several paths)– GetterSetter ←.eventInSample– Object ←(several paths)– (GC root)` |
|  9.2% |  96 B |     2 | `HashMapBucket ← Map ←.state– Object ←(several paths)– (GC root)`                                                                                                                                                              |
|  9.2% |  96 B |     2 | `HashMapBucket ← Map ←._mapOfUniqueIDToOriginalElement– Object ←(several paths)– (GC root)`                                                                                                                                    |
|  9.2% |  96 B |     2 | `HashMapBucket ← Map ←.queues– JSLexicalEnvironment ←(several paths)– (GC root)`                                                                                                                                               |

##### `GeneratorFunction`

|     % |  Size | Nodes | Path                                                                                      |
| ----: | ----: | ----: | ----------------------------------------------------------------------------------------- |
| 52.0% | 255 B |     5 | `GeneratorFunction ←.constructor– GeneratorFunction ← Window ←(several paths)– (GC root)` |
| 20.8% | 102 B |     2 | `GeneratorFunction ←.constructor– GeneratorFunction ← Window ← (GC root)`                 |
| 19.4% |  95 B |     5 | `GeneratorFunction ← Window ←(several paths)– (GC root)`                                  |
|  7.8% |  38 B |     2 | `GeneratorFunction ← Window ← (GC root)`                                                  |

##### `AsyncGeneratorFunction`

|     % |  Size | Nodes | Path                                                                                                |
| ----: | ----: | ----: | --------------------------------------------------------------------------------------------------- |
| 52.0% | 255 B |     5 | `AsyncGeneratorFunction ←.constructor– AsyncGeneratorFunction ← Window ←(several paths)– (GC root)` |
| 20.8% | 102 B |     2 | `AsyncGeneratorFunction ←.constructor– AsyncGeneratorFunction ← Window ← (GC root)`                 |
| 19.4% |  95 B |     5 | `AsyncGeneratorFunction ← Window ←(several paths)– (GC root)`                                       |
|  7.8% |  38 B |     2 | `AsyncGeneratorFunction ← Window ← (GC root)`                                                       |

##### `AsyncFunction`

|     % |  Size | Nodes | Path                                                                              |
| ----: | ----: | ----: | --------------------------------------------------------------------------------- |
| 52.8% | 255 B |     5 | `AsyncFunction ←.constructor– AsyncFunction ← Window ←(several paths)– (GC root)` |
| 21.1% | 102 B |     2 | `AsyncFunction ←.constructor– AsyncFunction ← Window ← (GC root)`                 |
| 18.6% |  90 B |     5 | `AsyncFunction ← Window ←(several paths)– (GC root)`                              |
|  7.5% |  36 B |     2 | `AsyncFunction ← Window ← (GC root)`                                              |

##### `CallbackObject`

|     % | Size | Nodes | Path                                                                                                                                                           |
| ----: | ---: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14.2% | 64 B |     2 | `CallbackObject ←.browser– Window ← (GC root)`                                                                                                                 |
| 14.2% | 64 B |     2 | `CallbackObject ← Structure ← CallbackObject ←.browser– Window ← (GC root)`                                                                                    |
| 14.2% | 64 B |     2 | `CallbackObject ←.pushNotification– Object ←.safari– Window ← (GC root)`                                                                                       |
| 14.2% | 64 B |     2 | `CallbackObject ← Structure ← CallbackObject ←.pushNotification– Object ←.safari– Window ← (GC root)`                                                          |
|  7.3% | 33 B |     1 | `CallbackObject ← Structure ← CallbackObject ←[0]– Array ←._oneTimeCodeFieldLabelPatternMatchers– Object ←.FormMetadataJS– Window ←(several paths)– (GC root)` |

##### `JSGlobalLexicalEnvironment`

|     % |  Size | Nodes | Path                                                              |
| ----: | ----: | ----: | ----------------------------------------------------------------- |
| 57.1% | 256 B |     4 | `JSGlobalLexicalEnvironment ←(several paths)– (GC root)`          |
| 42.9% | 192 B |     3 | `JSGlobalLexicalEnvironment ← Window ←(several paths)– (GC root)` |

##### `Callee`

|     % |  Size | Nodes | Path                                          |
| ----: | ----: | ----: | --------------------------------------------- |
| 71.4% | 320 B |    10 | `Callee ← Window ←(several paths)– (GC root)` |
| 28.6% | 128 B |     4 | `Callee ← Window ← (GC root)`                 |

##### `InjectedScriptHost`

|     % |  Size | Nodes | Path                                                              |
| ----: | ----: | ----: | ----------------------------------------------------------------- |
| 52.2% | 210 B |     6 | `InjectedScriptHost ← Structure ← InjectedScriptHost ← (GC root)` |
| 47.8% | 192 B |     6 | `InjectedScriptHost ← (GC root)`                                  |

##### `CommandLineAPIHost`

|     % |  Size | Nodes | Path                                                              |
| ----: | ----: | ----: | ----------------------------------------------------------------- |
| 57.1% | 192 B |     6 | `CommandLineAPIHost ← (GC root)`                                  |
| 42.9% | 144 B |     6 | `CommandLineAPIHost ← Structure ← CommandLineAPIHost ← (GC root)` |

##### `SparseArrayValueMap`

|     % | Size | Nodes | Path                                                                                                                                                          |
| ----: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 25.0% | 64 B |     2 | `SparseArrayValueMap ← Object ←(several paths)– (GC root)`                                                                                                    |
| 25.0% | 64 B |     2 | `SparseArrayValueMap ← Object ←.xhrSuccessStatus– JSLexicalEnvironment ←(several paths)– (GC root)`                                                           |
| 25.0% | 64 B |     2 | `SparseArrayValueMap ← Object ←.ENTRYPOINT_TYPE– Object ←.exports– Object ←.module– Object ←.ext.uls.rewrite.entrypoints– Object ←(several paths)– (GC root)` |
| 25.0% | 64 B |     2 | `SparseArrayValueMap ← Object ←.ULS_MODE– Object ←.exports– Object ←.module– Object ←.ext.uls.rewrite.entrypoints– Object ←(several paths)– (GC root)`        |

##### `JSWindowProxy`

|     % |  Size | Nodes | Path                                        |
| ----: | ----: | ----: | ------------------------------------------- |
| 83.3% | 160 B |     5 | `JSWindowProxy ←(several paths)– (GC root)` |
| 16.7% |  32 B |     1 | `JSWindowProxy ← (GC root)`                 |

##### `Array Iterator`

|     % | Size | Nodes | Path                                                  |
| ----: | ---: | ----: | ----------------------------------------------------- |
| 71.4% | 90 B |     5 | `Array Iterator ← Window ←(several paths)– (GC root)` |
| 28.6% | 36 B |     2 | `Array Iterator ← Window ← (GC root)`                 |

### Retained size

Constructors with the most instance bytes, including nodes only the instances keep alive.

|     % |      Size | Instances | Constructor                  |
| ----: | --------: | --------: | ---------------------------- |
| 58.7% |  6.12 MiB |    11,833 | `Object`                     |
| 34.0% |  3.54 MiB |    13,414 | `Function`                   |
| 20.3% |  2.11 MiB |     7,600 | `FunctionExecutable`         |
| 19.2% |  2.01 MiB |    12,177 | `Structure`                  |
| 15.6% |  1.62 MiB |     6,041 | `UnlinkedFunctionExecutable` |
| 11.2% |  1.17 MiB |     1,658 | `UnlinkedFunctionCodeBlock`  |
| 10.0% |  1.04 MiB |        14 | `Window`                     |
|  9.4% | 1,000 KiB |     2,030 | `JSLexicalEnvironment`       |
|  7.1% |   754 KiB |     7,409 | `Array`                      |
|  5.1% |   547 KiB |       165 | `FunctionCodeBlock`          |
|  4.5% |   479 KiB |    10,225 | `DOMAttributeGetterSetter`   |
|  4.4% |   473 KiB |       893 | `StructureRareData`          |
|  2.6% |   273 KiB |        20 | `CSSStyleDeclaration`        |
|  2.5% |   271 KiB |         6 | `InjectedScript`             |
|  2.0% |   210 KiB |       270 | `FunctionRareData`           |
|  1.4% |   154 KiB |     3,780 | `Immutable Butterfly`        |
|  1.0% |   108 KiB |       453 | `RegExp`                     |
|  1.0% |   104 KiB |     2,226 | `PropertyTable`              |
|  1.0% |   104 KiB |        14 | `UnlinkedProgramCodeBlock`   |
|  0.8% |  88.2 KiB |       205 | `HTMLElement`                |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Code

|     % |     Size | Instances | Constructor                  |
| ----: | -------: | --------: | ---------------------------- |
| 20.3% | 2.11 MiB |     7,600 | `FunctionExecutable`         |
| 15.6% | 1.62 MiB |     6,041 | `UnlinkedFunctionExecutable` |
| 11.2% | 1.17 MiB |     1,658 | `UnlinkedFunctionCodeBlock`  |
|  5.1% |  547 KiB |       165 | `FunctionCodeBlock`          |
|  0.6% | 59.9 KiB |       767 | `NativeExecutable`           |
| <0.1% | 1.64 KiB |        15 | `ProgramExecutable`          |

##### Object shape

|     % |     Size | Instances | Constructor |
| ----: | -------: | --------: | ----------- |
| 19.2% | 2.01 MiB |    12,177 | `Structure` |

##### Internal

|     % |      Size | Instances | Constructor                  |
| ----: | --------: | --------: | ---------------------------- |
|  9.4% | 1,000 KiB |     2,030 | `JSLexicalEnvironment`       |
|  4.5% |   479 KiB |    10,225 | `DOMAttributeGetterSetter`   |
|  4.4% |   473 KiB |       893 | `StructureRareData`          |
|  2.0% |   210 KiB |       270 | `FunctionRareData`           |
|  1.0% |   104 KiB |     2,226 | `PropertyTable`              |
|  1.0% |   104 KiB |        14 | `UnlinkedProgramCodeBlock`   |
|  0.8% |  85.3 KiB |     1,364 | `SymbolTable`                |
|  0.6% |  67.5 KiB |     2,159 | `CustomGetterSetter`         |
|  0.5% |  57.8 KiB |       297 | `GetterSetter`               |
|  0.4% |  37.9 KiB |       101 | `JSPropertyNameEnumerator`   |
|  0.3% |  32.4 KiB |        87 | `UnlinkedEvalCodeBlock`      |
|  0.2% |  17.5 KiB |       160 | `EvalExecutable`             |
|  0.1% |  10.7 KiB |        12 | `InjectedScriptHost`         |
|  0.1% |  6.73 KiB |         7 | `JSGlobalLexicalEnvironment` |
| <0.1% |  4.77 KiB |        12 | `CommandLineAPIHost`         |
| <0.1% |  4.39 KiB |       281 | `StructureChain`             |
| <0.1% |  1.45 KiB |        29 | `HashMapBucket`              |
| <0.1% |  1.22 KiB |         6 | `JSWindowProxy`              |

##### Object

|     % |     Size | Instances | Constructor                 |
| ----: | -------: | --------: | --------------------------- |
| 58.7% | 6.12 MiB |    11,833 | `Object`                    |
| 10.0% | 1.04 MiB |        14 | `Window`                    |
|  2.6% |  273 KiB |        20 | `CSSStyleDeclaration`       |
|  2.5% |  271 KiB |         6 | `InjectedScript`            |
|  0.8% | 88.2 KiB |       205 | `HTMLElement`               |
|  0.8% | 86.1 KiB |         9 | `Document`                  |
|  0.6% | 60.8 KiB |        10 | `Element`                   |
|  0.4% | 43.4 KiB |     1,330 | `DOMRect`                   |
|  0.4% | 37.5 KiB |       418 | `HTMLDivElement`            |
|  0.3% | 34.9 KiB |       468 | `HTMLSpanElement`           |
|  0.3% | 34.2 KiB |        20 | `Map`                       |
|  0.3% |   29 KiB |       170 | `HTMLAnchorElement`         |
|  0.2% | 25.9 KiB |         7 | `String`                    |
|  0.2% | 22.5 KiB |       283 | `HTMLLIElement`             |
|  0.2% |   20 KiB |        77 | `HTMLInputElement`          |
|  0.2% | 16.4 KiB |        76 | `HTMLButtonElement`         |
|  0.1% | 15.4 KiB |        14 | `Node`                      |
|  0.1% | 14.8 KiB |        20 | `Promise`                   |
|  0.1% | 14.5 KiB |         2 | `MultimediaViewerBootstrap` |
|  0.1% |   13 KiB |        16 | `HTMLDocument`              |

##### Function

|     % |     Size | Instances | Constructor              |
| ----: | -------: | --------: | ------------------------ |
| 34.0% | 3.54 MiB |    13,414 | `Function`               |
| <0.1% |  4.1 KiB |        14 | `AsyncFunction`          |
| <0.1% | 3.19 KiB |        14 | `AsyncGeneratorFunction` |
| <0.1% | 3.12 KiB |        14 | `GeneratorFunction`      |
| <0.1% | 3.03 KiB |        14 | `CallbackObject`         |
| <0.1% |    448 B |        14 | `Callee`                 |

##### Array

|     % |     Size | Instances | Constructor           |
| ----: | -------: | --------: | --------------------- |
|  7.1% |  754 KiB |     7,409 | `Array`               |
|  1.4% |  154 KiB |     3,780 | `Immutable Butterfly` |
|  0.1% | 8.17 KiB |         7 | `Array Iterator`      |
| <0.1% |    294 B |         8 | `SparseArrayValueMap` |

##### Regular expression

|    % |    Size | Instances | Constructor |
| ---: | ------: | --------: | ----------- |
| 1.0% | 108 KiB |       453 | `RegExp`    |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's retained size.

##### `Object`

|     % |     Size | Nodes | Path                                                                |
| ----: | -------: | ----: | ------------------------------------------------------------------- |
| 79.7% | 4.88 MiB |   295 | `Object ←(several paths)– (GC root)`                                |
| 35.3% | 2.16 MiB |     2 | `Object ←.items– Object ←(several paths)– (GC root)`                |
|  6.6% |  414 KiB |     2 | `Object ←.jquery– Object ←(several paths)– (GC root)`               |
|  3.4% |  210 KiB |     2 | `Object ←.uls– Function ←(several paths)– (GC root)`                |
|  3.3% |  210 KiB |     2 | `Object ←.data– Object ←.uls– Function ←(several paths)– (GC root)` |

##### `Function`

|     % |    Size | Nodes | Path                                                                         |
| ----: | ------: | ----: | ---------------------------------------------------------------------------- |
| 15.4% | 558 KiB |   743 | `Function ←(several paths)– (GC root)`                                       |
| 12.7% | 461 KiB |   200 | `JSLexicalEnvironment ←(several Function paths)– (GC root)`                  |
| 11.4% | 413 KiB |     2 | `Function ←.declarator– Object ←.jquery– Object ←(several paths)– (GC root)` |
|  3.9% | 140 KiB |    84 | `Object ←(several Function paths)– (GC root)`                                |
|  3.4% | 125 KiB |   762 | `Function ← Window ←(several paths)– (GC root)`                              |

##### `FunctionExecutable`

|     % |     Size | Nodes | Path                                                                                                             |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------- |
| 19.1% |  413 KiB |     2 | `FunctionExecutable ← Function ←.declarator– Object ←.jquery– Object ←(several paths)– (GC root)`                |
|  4.7% |  101 KiB |   150 | `FunctionExecutable ←(several paths)– (GC root)`                                                                 |
|  4.2% | 91.3 KiB |   431 | `FunctionExecutable ← Function ←(several paths)– (GC root)`                                                      |
|  4.2% |   91 KiB |     1 | `FunctionExecutable ← FunctionRareData ← Function ←.articleTitleInformation– Object ←(several paths)– (GC root)` |
|  4.0% | 85.9 KiB |     2 | `FunctionExecutable ← Function ←.declarator– Object ←.jquery.uls.data– Object ←(several paths)– (GC root)`       |

##### `Structure`

|     % |    Size | Nodes | Path                                                                                 |
| ----: | ------: | ----: | ------------------------------------------------------------------------------------ |
| 20.1% | 412 KiB |   521 | `Structure ←(several paths)– (GC root)`                                              |
| 10.4% | 213 KiB |   170 | `Structure ← Object ←(several paths)– (GC root)`                                     |
|  7.1% | 145 KiB |   113 | `Structure ← Structure ← Object ←(several paths)– (GC root)`                         |
|  6.4% | 132 KiB |    85 | `Structure ← Structure ← Structure ← Object ←(several paths)– (GC root)`             |
|  6.0% | 123 KiB |    68 | `Structure ← Structure ← Structure ← Structure ← Object ←(several paths)– (GC root)` |

##### `UnlinkedFunctionExecutable`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 82.1% | 1.33 MiB | 3,207 | `UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                                                                                                                                            |
| 19.5% |  324 KiB |   443 | `UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                                                                                   |
|  6.9% |  115 KiB |   108 | `UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                          |
|  5.3% | 87.7 KiB |    12 | `UnlinkedFunctionExecutable ← UnlinkedProgramCodeBlock ← (GC root)`                                                                                                                                                                 |
|  1.3% | 22.4 KiB |    25 | `UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)` |

##### `UnlinkedFunctionCodeBlock`

|     % |     Size | Nodes | Path                                                                                                                                                                                                   |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 89.1% | 1.04 MiB | 1,194 | `UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                                                                                   |
| 23.6% |  282 KiB |   265 | `UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                          |
|  8.8% |  105 KiB |    73 | `UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)` |
|  7.2% | 86.6 KiB |    10 | `UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedProgramCodeBlock ← (GC root)`                                                                                                        |
|  3.5% | 42.4 KiB |    82 | `UnlinkedFunctionCodeBlock ←(several paths)– (GC root)`                                                                                                                                                |

##### `Window`

|     % |     Size | Nodes | Path                                             |
| ----: | -------: | ----: | ------------------------------------------------ |
| 69.6% |  740 KiB |    11 | `Window ←(several paths)– (GC root)`             |
| 25.8% |  274 KiB |     2 | `Window ← (GC root)`                             |
|  0.1% | 1.15 KiB |     3 | `EventTarget ←(several Window paths)– (GC root)` |
| <0.1% |    536 B |     1 | `Window ← Structure ← Window ← (GC root)`        |
| <0.1% |    183 B |     2 | `string ←(several Window paths)– (GC root)`      |

##### `JSLexicalEnvironment`

|     % |     Size | Nodes | Path                                                                                       |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------ |
| 51.4% |  514 KiB |   204 | `JSLexicalEnvironment ←(several paths)– (GC root)`                                         |
| 14.7% |  147 KiB |    91 | `JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– (GC root)`                  |
| 11.4% |  114 KiB |    18 | `JSLexicalEnvironment ←(several paths)– InjectedScript ← (GC root)`                        |
| 11.0% |  110 KiB |    12 | `JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– InjectedScript ← (GC root)` |
|  3.9% | 38.8 KiB |   152 | `JSLexicalEnvironment ← Function ← (GC root)`                                              |

##### `Array`

|     % |     Size | Nodes | Path                                                                                        |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------- |
| 18.1% |  137 KiB |    51 | `Array ←(several paths)– (GC root)`                                                         |
|  6.8% | 51.1 KiB |     2 | `Array ←.choiceData– Object ←(several paths)– (GC root)`                                    |
|  4.6% | 34.3 KiB |     2 | `Array ←.css– Object ←.style– Object ←.mmv.codex– Object ←(several paths)– (GC root)`       |
|  4.1% | 30.7 KiB |     2 | `Array ←(several paths)– Object ←(several paths)– (GC root)`                                |
|  3.3% | 25.2 KiB |     2 | `Array ←.css– Object ←.style– Object ←.ext.popups.main– Object ←(several paths)– (GC root)` |

##### `FunctionCodeBlock`

|     % |     Size | Nodes | Path                                                                                                                                 |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------ |
| 21.4% |  117 KiB |    39 | `FunctionCodeBlock ←(several paths)– (GC root)`                                                                                      |
| 17.7% | 96.9 KiB |    30 | `FunctionCodeBlock ← (GC root)`                                                                                                      |
| 16.6% | 90.8 KiB |     1 | `FunctionCodeBlock ← FunctionExecutable ← FunctionRareData ← Function ←.articleTitleInformation– Object ←(several paths)– (GC root)` |
| 14.4% |   79 KiB |    29 | `FunctionCodeBlock ← FunctionExecutable ←(several paths)– (GC root)`                                                                 |
|  3.3% | 18.3 KiB |     9 | `FunctionCodeBlock ← FunctionExecutable ← Function ←(several paths)– (GC root)`                                                      |

##### `DOMAttributeGetterSetter`

|     % |  Size | Nodes | Path                                                                                                                    |
| ----: | ----: | ----: | ----------------------------------------------------------------------------------------------------------------------- |
|  0.1% | 576 B |    12 | `DOMAttributeGetterSetter ←(several paths)– (GC root)`                                                                  |
| <0.1% | 192 B |     4 | `DOMAttributeGetterSetter ←.onwebkitmouseforcewillbegin– Document ←(several paths)– Window ←(several paths)– (GC root)` |
| <0.1% | 192 B |     4 | `DOMAttributeGetterSetter ←.onwebkitmouseforceup– Document ←(several paths)– Window ←(several paths)– (GC root)`        |
| <0.1% | 192 B |     4 | `DOMAttributeGetterSetter ←.onanimationstart– Document ←(several paths)– Window ←(several paths)– (GC root)`            |
| <0.1% | 192 B |     4 | `DOMAttributeGetterSetter ←.onanimationiteration– Document ←(several paths)– Window ←(several paths)– (GC root)`        |

##### `StructureRareData`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                            |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 25.8% |  122 KiB |     4 | `StructureRareData ← Structure ← Object ←(several paths)– Object ←.mediawiki.base– Object ←(several paths)– (GC root)`                                                                                                                                                          |
| 11.6% | 55.1 KiB |   139 | `StructureRareData ← Structure ←(several paths)– (GC root)`                                                                                                                                                                                                                     |
|  9.0% | 42.6 KiB |    23 | `StructureRareData ← Structure ← Object ←(several paths)– (GC root)`                                                                                                                                                                                                            |
|  6.3% | 29.8 KiB |     6 | `StructureRareData ← Structure ← Object ←.methods– Function ←.CommandLineAPI– JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– InjectedScript ← (GC root)`                                                                                                         |
|  5.2% | 24.4 KiB |     6 | `StructureRareData ← Structure ← Structure ← Structure ← Structure ← Structure ← Structure ← Structure ← StructureRareData ← Structure ← Object ←.methods– Function ←.CommandLineAPI– JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– InjectedScript ← (GC root)` |

##### `CSSStyleDeclaration`

|     % |     Size | Nodes | Path                                                                                 |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------ |
| 74.7% |  204 KiB |     3 | `CSSStyleDeclaration ← Structure ←(several paths)– (GC root)`                        |
| 24.9% | 67.9 KiB |     1 | `CSSStyleDeclaration ← Structure ← Window ←(several paths)– (GC root)`               |
|  0.1% |    416 B |    13 | `CSSStyleDeclaration ← (GC root)`                                                    |
| <0.1% |     64 B |     2 | `CSSStyleDeclaration ←.emptyStyle– JSLexicalEnvironment ←(several paths)– (GC root)` |
| <0.1% |     32 B |     1 | `CSSStyleDeclaration ←._cachedContentTextStyle– Object ←(several paths)– (GC root)`  |

##### `InjectedScript`

|      % |    Size | Nodes | Path                         |
| -----: | ------: | ----: | ---------------------------- |
| 100.0% | 271 KiB |     6 | `InjectedScript ← (GC root)` |

##### `FunctionRareData`

|     % |     Size | Nodes | Path                                                                                                  |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------- |
| 43.3% |   91 KiB |     1 | `FunctionRareData ← Function ←.articleTitleInformation– Object ←(several paths)– (GC root)`           |
| 13.3% |   28 KiB |    87 | `FunctionRareData ← Function ←(several paths)– (GC root)`                                             |
|  5.8% | 12.2 KiB |     1 | `FunctionRareData ← Function ←.stringsMatchAnyRegularExpressions– Window ←(several paths)– (GC root)` |
|  4.7% | 9.88 KiB |     1 | `FunctionRareData ← Function ←.findCandidateElements– Object ←(several paths)– (GC root)`             |
|  4.4% | 9.27 KiB |     1 | `FunctionRareData ← Function ←.findExtraArticleCandidateElements– Object ←(several paths)– (GC root)` |

##### `Immutable Butterfly`

|     % |     Size | Nodes | Path                                                                                                                                                                |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 38.4% |   59 KiB | 1,401 | `Immutable Butterfly ←(several paths)– (GC root)`                                                                                                                   |
| 21.6% | 33.1 KiB |   920 | `Immutable Butterfly ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedProgramCodeBlock ← (GC root)`                                               |
|  1.0% | 1.61 KiB |    37 | `Immutable Butterfly ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                          |
|  0.5% |    832 B |    15 | `Immutable Butterfly ← Array ←(several paths)– (GC root)`                                                                                                           |
|  0.4% |    704 B |    15 | `Immutable Butterfly ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)` |

##### `RegExp`

|     % |     Size | Nodes | Path                                                                                                                                                   |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 47.3% | 50.9 KiB |   127 | `RegExp ←(several paths)– (GC root)`                                                                                                                   |
| 21.0% | 22.6 KiB |    32 | `RegExp ← (GC root)`                                                                                                                                   |
| 19.4% | 20.8 KiB |    70 | `RegExp ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                          |
|  2.7% | 2.88 KiB |     8 | `RegExp ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)` |
|  1.4% | 1.52 KiB |     3 | `RegExp ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedProgramCodeBlock ← (GC root)`                                               |

##### `PropertyTable`

|    % |     Size | Nodes | Path                                                               |
| ---: | -------: | ----: | ------------------------------------------------------------------ |
| 7.4% | 7.69 KiB |   164 | `PropertyTable ← Structure ←(several paths)– (GC root)`            |
| 6.2% | 6.47 KiB |   138 | `PropertyTable ← Structure ← Object ←(several paths)– (GC root)`   |
| 2.4% | 2.48 KiB |    53 | `PropertyTable (unreachable)`                                      |
| 2.3% | 2.44 KiB |    52 | `PropertyTable ← Structure ← (GC root)`                            |
| 2.2% |  2.3 KiB |    49 | `PropertyTable ← Structure ← Function ←(several paths)– (GC root)` |

##### `UnlinkedProgramCodeBlock`

|      % |    Size | Nodes | Path                                   |
| -----: | ------: | ----: | -------------------------------------- |
| 100.0% | 104 KiB |    14 | `UnlinkedProgramCodeBlock ← (GC root)` |

##### `HTMLElement`

|     % |     Size | Nodes | Path                                                               |
| ----: | -------: | ----: | ------------------------------------------------------------------ |
| 31.3% | 27.6 KiB |     5 | `HTMLElement ←(several paths)– (GC root)`                          |
| 24.2% | 21.3 KiB |    27 | `HTMLElement ←.elem– JSLexicalEnvironment ← Function ← (GC root)`  |
| 23.2% | 20.5 KiB |     3 | `HTMLElement ←(several paths)– Window ←(several paths)– (GC root)` |
|  1.1% |    976 B |     1 | `JSLexicalEnvironment ←(several HTMLElement paths)– (GC root)`     |
|  0.6% |    574 B |     1 | `HTMLElement ← Window ←(several paths)– (GC root)`                 |

##### `Document`

|     % |     Size | Nodes | Path                                                            |
| ----: | -------: | ----: | --------------------------------------------------------------- |
| 54.2% | 46.7 KiB |     4 | `Document ←(several paths)– Window ←(several paths)– (GC root)` |
| 40.0% | 34.5 KiB |     3 | `Document ←(several paths)– (GC root)`                          |
|  0.7% |    578 B |     2 | `Document ← Window ← (GC root)`                                 |

##### `SymbolTable`

|     % |     Size | Nodes | Path                                                                                                                                                        |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 28.2% | 24.1 KiB |   385 | `SymbolTable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)`                                                          |
| 11.7% | 9.94 KiB |   159 | `SymbolTable ← JSLexicalEnvironment ←(several paths)– (GC root)`                                                                                            |
|  9.2% | 7.81 KiB |   125 | `SymbolTable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ← UnlinkedFunctionCodeBlock ← UnlinkedFunctionExecutable ←(several paths)– (GC root)` |
|  6.7% | 5.69 KiB |    91 | `SymbolTable ← JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– (GC root)`                                                                     |
|  3.4% | 2.88 KiB |    46 | `SymbolTable ←(several paths)– (GC root)`                                                                                                                   |

##### `CustomGetterSetter`

|    % |  Size | Nodes | Path                                                                             |
| ---: | ----: | ----: | -------------------------------------------------------------------------------- |
| 0.5% | 320 B |    10 | `CustomGetterSetter ←.RTCSessionDescription– Window ←(several paths)– (GC root)` |
| 0.3% | 224 B |     7 | `CustomGetterSetter ←.arguments– Function ←(several paths)– (GC root)`           |
| 0.3% | 224 B |     7 | `CustomGetterSetter ←.caller– Function ←(several paths)– (GC root)`              |
| 0.3% | 224 B |     7 | `CustomGetterSetter ←.constructor– EventTarget ←(several paths)– (GC root)`      |
| 0.2% | 160 B |     5 | `CustomGetterSetter ←.AudioBufferSourceNode– Window ←(several paths)– (GC root)` |

##### `Element`

|     % |     Size | Nodes | Path                                                           |
| ----: | -------: | ----: | -------------------------------------------------------------- |
| 50.5% | 30.7 KiB |     4 | `Element ←(several paths)– (GC root)`                          |
| 40.2% | 24.4 KiB |     3 | `Element ←(several paths)– Window ←(several paths)– (GC root)` |
|  1.8% | 1.11 KiB |     2 | `Element ← Window ←(several paths)– (GC root)`                 |
|  0.8% |    522 B |     1 | `Element ← Window ← (GC root)`                                 |

##### `NativeExecutable`

|     % |     Size | Nodes | Path                                                                                            |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------- |
| 92.8% | 55.6 KiB |   712 | `NativeExecutable ←(several paths)– (GC root)`                                                  |
|  0.1% |     80 B |     1 | `NativeExecutable ← (GC root)`                                                                  |
|  0.1% |     80 B |     1 | `NativeExecutable ← Function ←.next– URLSearchParams Iterator ← Structure ← Window ← (GC root)` |
|  0.1% |     80 B |     1 | `NativeExecutable ← Function ←.item– DOMRectList ←(several paths)– (GC root)`                   |
|  0.1% |     80 B |     1 | `NativeExecutable ← Function ←.abort– AbortController ←(several paths)– (GC root)`              |

##### `GetterSetter`

|    % |     Size | Nodes | Path                                                                               |
| ---: | -------: | ----: | ---------------------------------------------------------------------------------- |
| 6.4% | 3.67 KiB |    36 | `GetterSetter ←(several paths)– (GC root)`                                         |
| 4.8% | 2.75 KiB |    27 | `GetterSetter ← Window ←(several paths)– (GC root)`                                |
| 4.4% | 2.55 KiB |     2 | `GetterSetter ←.eventInSample– Object ←(several paths)– (GC root)`                 |
| 2.5% | 1.43 KiB |     2 | `GetterSetter ←.getCrossSite– Object ←.cookie– Object ←(several paths)– (GC root)` |
| 2.3% | 1.35 KiB |     2 | `GetterSetter ←.jqueryMsg– Object ←(several paths)– (GC root)`                     |

##### `DOMRect`

|    % |  Size | Nodes | Path                                                                               |
| ---: | ----: | ----: | ---------------------------------------------------------------------------------- |
| 1.7% | 751 B |     1 | `DOMRect ←(several paths)– Window ←(several paths)– (GC root)`                     |
| 1.1% | 477 B |     1 | `DOMRect ←(several paths)– (GC root)`                                              |
| 1.0% | 429 B |     1 | `DOMRect ← Structure ← Window ← (GC root)`                                         |
| 0.8% | 367 B |     1 | `DOMRect ← Window ←(several paths)– (GC root)`                                     |
| 0.1% |  32 B |     1 | `DOMRect ←._cachedElementBoundingRect– HTMLDivElement ←(several paths)– (GC root)` |

##### `JSPropertyNameEnumerator`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                       |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 47.2% | 17.9 KiB |     4 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ← Object ←(several paths)– Object ←.mediawiki.base– Object ←(several paths)– (GC root)`                                                                                                                                                          |
| 10.2% | 3.86 KiB |    16 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ← Object ←.messages– Object ←(several paths)– (GC root)`                                                                                                                                                                                         |
|  9.2% | 3.47 KiB |     6 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ← Structure ← Structure ← Structure ← Structure ← Structure ← Structure ← StructureRareData ← Structure ← Object ←.methods– Function ←.CommandLineAPI– JSLexicalEnvironment ← JSLexicalEnvironment ←(several paths)– InjectedScript ← (GC root)` |
|  5.4% | 2.04 KiB |     2 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ← Object ←.RLCONF– Window ← (GC root)`                                                                                                                                                                                                           |
|  2.8% | 1.04 KiB |     3 | `JSPropertyNameEnumerator ← StructureRareData ← Structure ← Object ←(several paths)– (GC root)`                                                                                                                                                                                                            |

##### `HTMLDivElement`

|     % |     Size | Nodes | Path                                                                           |
| ----: | -------: | ----: | ------------------------------------------------------------------------------ |
| 23.3% | 8.72 KiB |   141 | `HTMLDivElement ← (GC root)`                                                   |
| 22.5% | 8.44 KiB |    34 | `HTMLDivElement ←(several paths)– (GC root)`                                   |
|  0.4% |    144 B |     3 | `HTMLDivElement ←.header– JSLexicalEnvironment ←(several paths)– (GC root)`    |
|  0.3% |     96 B |     2 | `HTMLDivElement ←.container– JSLexicalEnvironment ←(several paths)– (GC root)` |
|  0.3% |     96 B |     2 | `HTMLDivElement ←.div– JSLexicalEnvironment ←(several paths)– (GC root)`       |

##### `HTMLSpanElement`

|     % |     Size | Nodes | Path                                                                                                                                 |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------ |
| 10.2% | 3.56 KiB |    76 | `HTMLSpanElement ← (GC root)`                                                                                                        |
|  2.0% |    723 B |     3 | `HTMLSpanElement ←(several paths)– (GC root)`                                                                                        |
|  1.2% |    432 B |     9 | `HTMLSpanElement ←[0]– jQuery ←.prevObject– jQuery ←.prevObject– jQuery ←.$toggle– JSLexicalEnvironment ←(several paths)– (GC root)` |
|  0.7% |    241 B |     1 | `HTMLSpanElement ← Structure ←(several paths)– (GC root)`                                                                            |
|  0.2% |     81 B |     1 | `HTMLSpanElement ←[556]– Array ←(several paths)– (GC root)`                                                                          |

##### `Map`

|     % |     Size | Nodes | Path                                                               |
| ----: | -------: | ----: | ------------------------------------------------------------------ |
| 51.2% | 17.5 KiB |     7 | `Map ←(several paths)– (GC root)`                                  |
| 31.5% | 10.8 KiB |     2 | `Map ←.en– Object ←.data– Object ←(several paths)– (GC root)`      |
|  3.8% |  1.3 KiB |     2 | `Map ←.tokens– Object ←.user– Object ←(several paths)– (GC root)`  |
|  3.8% | 1.28 KiB |     2 | `Map ←.options– Object ←.user– Object ←(several paths)– (GC root)` |
|  1.4% |    496 B |     2 | `Map ←.state– Object ←(several paths)– (GC root)`                  |

##### `UnlinkedEvalCodeBlock`

|      % |     Size | Nodes | Path                                |
| -----: | -------: | ----: | ----------------------------------- |
| 100.0% | 32.4 KiB |    87 | `UnlinkedEvalCodeBlock ← (GC root)` |

##### `HTMLAnchorElement`

|     % |     Size | Nodes | Path                                                                    |
| ----: | -------: | ----: | ----------------------------------------------------------------------- |
| 41.5% |   12 KiB |    98 | `HTMLAnchorElement ← (GC root)`                                         |
| 28.9% | 8.39 KiB |     7 | `HTMLAnchorElement ←(several paths)– (GC root)`                         |
|  9.6% | 2.78 KiB |     9 | `HTMLAnchorElement ←.elem– JSLexicalEnvironment ← Function ← (GC root)` |
|  2.3% |    691 B |     3 | `Function ←(several HTMLAnchorElement paths)– (GC root)`                |
|  1.8% |    532 B |     1 | `HTMLAnchorElement ← Window ← (GC root)`                                |

##### `String`

|     % |     Size | Nodes | Path                                          |
| ----: | -------: | ----: | --------------------------------------------- |
| 46.3% |   12 KiB |     4 | `String ← Window ←(several paths)– (GC root)` |
| 43.7% | 11.3 KiB |     3 | `String ←(several paths)– (GC root)`          |

##### `HTMLLIElement`

|    % |  Size | Nodes | Path                                                                                         |
| ---: | ----: | ----: | -------------------------------------------------------------------------------------------- |
| 2.9% | 674 B |     2 | `HTMLLIElement ← Structure ←(several paths)– (GC root)`                                      |
| 1.9% | 433 B |     3 | `HTMLLIElement ←(several paths)– (GC root)`                                                  |
| 1.7% | 384 B |     8 | `HTMLLIElement ← (GC root)`                                                                  |
| 1.5% | 337 B |     1 | `HTMLLIElement ← Structure ← Window ←(several paths)– (GC root)`                             |
| 0.4% |  96 B |     2 | `HTMLLIElement ←[0]– Array ←.handledLinks– JSLexicalEnvironment ←(several paths)– (GC root)` |

##### `HTMLInputElement`

|     % |     Size | Nodes | Path                                                                    |
| ----: | -------: | ----: | ----------------------------------------------------------------------- |
| 30.9% | 6.18 KiB |     2 | `HTMLInputElement ← Structure ←(several paths)– (GC root)`              |
| 18.7% | 3.75 KiB |    15 | `HTMLInputElement ←(several paths)– (GC root)`                          |
| 14.7% | 2.93 KiB |     1 | `HTMLInputElement ←(several paths)– Window ←(several paths)– (GC root)` |
|  4.2% |    864 B |    18 | `HTMLInputElement ← (GC root)`                                          |
|  3.3% |    675 B |     1 | `HTMLInputElement ← Window ←(several paths)– (GC root)`                 |

##### `EvalExecutable`

|     % |   Size | Nodes | Path                                                                                                                             |
| ----: | -----: | ----: | -------------------------------------------------------------------------------------------------------------------------------- |
| 74.4% | 13 KiB |   119 | `EvalExecutable ←(several paths)– (GC root)`                                                                                     |
|  1.3% |  224 B |     2 | `EvalExecutable ←(several paths)– Object ←.ext.checkUser.clientHints– Object ←(several paths)– (GC root)`                        |
|  1.3% |  224 B |     2 | `EvalExecutable ←(several paths)– Object ←.wikibase.client.vector-2022– Object ←(several paths)– (GC root)`                      |
|  1.3% |  224 B |     2 | `EvalExecutable ← FunctionExecutable ← Function ←.declarator– Object ←.mediawiki.ForeignApi– Object ←(several paths)– (GC root)` |
|  1.3% |  224 B |     2 | `EvalExecutable ←(several paths)– Object ←.mediawiki.visibleTimeout– Object ←(several paths)– (GC root)`                         |

##### `HTMLButtonElement`

|     % |     Size | Nodes | Path                                                                                              |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------- |
| 41.9% | 6.86 KiB |    11 | `HTMLButtonElement ←(several paths)– (GC root)`                                                   |
| 11.8% | 1.93 KiB |    20 | `HTMLButtonElement ←(several paths)– Object ←.FormMetadataJS– Window ←(several paths)– (GC root)` |
|  7.1% | 1.16 KiB |     1 | `HTMLButtonElement ← Structure ←(several paths)– (GC root)`                                       |
|  6.1% |    1 KiB |     1 | `HTMLButtonElement ←(several paths)– Window ←(several paths)– (GC root)`                          |
|  4.6% |    768 B |    16 | `HTMLButtonElement ← (GC root)`                                                                   |

##### `Node`

|     % |     Size | Nodes | Path                                                        |
| ----: | -------: | ----: | ----------------------------------------------------------- |
| 47.5% | 7.31 KiB |     4 | `Node ←(several paths)– (GC root)`                          |
| 32.7% | 5.03 KiB |     3 | `Node ←(several paths)– Window ←(several paths)– (GC root)` |
|  9.1% |  1.4 KiB |     5 | `Node ← Window ←(several paths)– (GC root)`                 |
|  3.2% |    498 B |     2 | `Node ← Window ← (GC root)`                                 |

##### `Promise`

|     % |     Size | Nodes | Path                                                                                                                                                      |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 44.8% | 6.61 KiB |     1 | `Promise ←.promise– Object ←.preview– Object ←.u– JSLexicalEnvironment ←(several paths)– (GC root)`                                                       |
| 40.9% | 6.05 KiB |     1 | `Promise ←.i– JSLexicalEnvironment ← Function ←.abort– Promise ←.promise– Object ←.preview– Object ←.u– JSLexicalEnvironment ←(several paths)– (GC root)` |
| 19.5% | 2.88 KiB |     1 | `Promise ←.capturedPromise– JSLexicalEnvironment ← Function ←.t– JSLexicalEnvironment ← Function ← (GC root)`                                             |
| 10.5% | 1.55 KiB |     1 | `Object ←(several Promise paths)– (GC root)`                                                                                                              |
| 10.3% | 1.52 KiB |     2 | `Promise ←(several paths)– (GC root)`                                                                                                                     |

##### `MultimediaViewerBootstrap`

|      % |     Size | Nodes | Path                                                    |
| -----: | -------: | ----: | ------------------------------------------------------- |
| 100.0% | 14.5 KiB |     2 | `MultimediaViewerBootstrap ←(several paths)– (GC root)` |

##### `HTMLDocument`

|     % |     Size | Nodes | Path                                                            |
| ----: | -------: | ----: | --------------------------------------------------------------- |
| 81.3% | 10.6 KiB |     5 | `HTMLDocument ←(several paths)– (GC root)`                      |
|  8.3% | 1.08 KiB |     2 | `HTMLDocument ← Window ← (GC root)`                             |
|  7.1% |    952 B |     4 | `HTMLDocument ← Structure ← Window ←(several paths)– (GC root)` |
|  1.8% |    238 B |     1 | `HTMLDocument ← Structure ←(several paths)– (GC root)`          |
|  1.4% |    192 B |     4 | `HTMLDocument ←.document– Window ←(several paths)– (GC root)`   |

##### `InjectedScriptHost`

|     % |     Size | Nodes | Path                                                              |
| ----: | -------: | ----: | ----------------------------------------------------------------- |
| 86.1% | 9.18 KiB |     6 | `InjectedScriptHost ← (GC root)`                                  |
| 78.2% | 8.34 KiB |     6 | `InjectedScriptHost ← Structure ← InjectedScriptHost ← (GC root)` |

##### `Array Iterator`

|     % |     Size | Nodes | Path                                                  |
| ----: | -------: | ----: | ----------------------------------------------------- |
| 77.5% | 6.33 KiB |     5 | `Array Iterator ← Window ←(several paths)– (GC root)` |
| 14.3% | 1.17 KiB |     2 | `Array Iterator ← Window ← (GC root)`                 |
|  2.2% |    183 B |     2 | `string ←(several Array Iterator paths)– (GC root)`   |

##### `JSGlobalLexicalEnvironment`

|     % |     Size | Nodes | Path                                                              |
| ----: | -------: | ----: | ----------------------------------------------------------------- |
| 89.5% | 6.02 KiB |     4 | `JSGlobalLexicalEnvironment ←(several paths)– (GC root)`          |
| 10.5% |    720 B |     3 | `JSGlobalLexicalEnvironment ← Window ←(several paths)– (GC root)` |

##### `CommandLineAPIHost`

|     % |     Size | Nodes | Path                                                              |
| ----: | -------: | ----: | ----------------------------------------------------------------- |
| 88.5% | 4.22 KiB |     6 | `CommandLineAPIHost ← (GC root)`                                  |
| 70.9% | 3.38 KiB |     6 | `CommandLineAPIHost ← Structure ← CommandLineAPIHost ← (GC root)` |

##### `StructureChain`

|    % |  Size | Nodes | Path                                                                                 |
| ---: | ----: | ----: | ------------------------------------------------------------------------------------ |
| 7.5% | 336 B |    21 | `StructureChain ←(several paths)– (GC root)`                                         |
| 6.0% | 272 B |    17 | `StructureChain ← Structure ← Object ←(several paths)– (GC root)`                    |
| 5.7% | 256 B |    16 | `StructureChain ← Structure ← Function ←(several paths)– (GC root)`                  |
| 5.7% | 256 B |    16 | `StructureChain ← Structure ← Object ←.messages– Object ←(several paths)– (GC root)` |
| 5.0% | 224 B |    14 | `StructureChain ← Structure ←(several paths)– (GC root)`                             |

##### `AsyncFunction`

|     % |     Size | Nodes | Path                                                                              |
| ----: | -------: | ----: | --------------------------------------------------------------------------------- |
| 72.2% | 2.96 KiB |     5 | `AsyncFunction ← Window ←(several paths)– (GC root)`                              |
| 28.6% | 1.17 KiB |     5 | `AsyncFunction ←.constructor– AsyncFunction ← Window ←(several paths)– (GC root)` |
| 27.8% | 1.14 KiB |     2 | `AsyncFunction ← Window ← (GC root)`                                              |
| 11.4% |    480 B |     2 | `AsyncFunction ←.constructor– AsyncFunction ← Window ← (GC root)`                 |

##### `AsyncGeneratorFunction`

|     % |     Size | Nodes | Path                                                                                                |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------- |
| 71.4% | 2.28 KiB |     5 | `AsyncGeneratorFunction ← Window ←(several paths)– (GC root)`                                       |
| 38.2% | 1.22 KiB |     5 | `AsyncGeneratorFunction ←.constructor– AsyncGeneratorFunction ← Window ←(several paths)– (GC root)` |
| 28.6% |    932 B |     2 | `AsyncGeneratorFunction ← Window ← (GC root)`                                                       |
| 15.3% |    498 B |     2 | `AsyncGeneratorFunction ←.constructor– AsyncGeneratorFunction ← Window ← (GC root)`                 |

##### `GeneratorFunction`

|     % |     Size | Nodes | Path                                                                                      |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------- |
| 71.4% | 2.23 KiB |     5 | `GeneratorFunction ← Window ←(several paths)– (GC root)`                                  |
| 38.2% | 1.19 KiB |     5 | `GeneratorFunction ←.constructor– GeneratorFunction ← Window ←(several paths)– (GC root)` |
| 28.6% |    912 B |     2 | `GeneratorFunction ← Window ← (GC root)`                                                  |
| 15.3% |    488 B |     2 | `GeneratorFunction ←.constructor– GeneratorFunction ← Window ← (GC root)`                 |

##### `CallbackObject`

|     % |  Size | Nodes | Path                                                                                                                                                           |
| ----: | ----: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 27.5% | 854 B |     1 | `CallbackObject ←.ReaderArticleFinderJSController– Window ←(several paths)– (GC root)`                                                                         |
| 23.9% | 742 B |     1 | `CallbackObject ←[0]– Array ←._oneTimeCodeFieldLabelPatternMatchers– Object ←.FormMetadataJS– Window ←(several paths)– (GC root)`                              |
| 21.4% | 662 B |     1 | `CallbackObject ← Structure ← CallbackObject ←.ReaderArticleFinderJSController– Window ←(several paths)– (GC root)`                                            |
| 17.7% | 550 B |     1 | `CallbackObject ← Structure ← CallbackObject ←[0]– Array ←._oneTimeCodeFieldLabelPatternMatchers– Object ←.FormMetadataJS– Window ←(several paths)– (GC root)` |
| 14.5% | 448 B |     2 | `CallbackObject ←.browser– Window ← (GC root)`                                                                                                                 |

##### `ProgramExecutable`

|     % |  Size | Nodes | Path                                                                                                                      |
| ----: | ----: | ----: | ------------------------------------------------------------------------------------------------------------------------- |
| 53.3% | 896 B |     8 | `ProgramExecutable ←(several paths)– (GC root)`                                                                           |
| 13.3% | 224 B |     2 | `ProgramExecutable ←(several paths)– Object ←.user.options– Object ←(several paths)– (GC root)`                           |
| 13.3% | 224 B |     2 | `ProgramExecutable ←(several paths)– Object ←.hooks– JSLexicalEnvironment ←(several paths)– (GC root)`                    |
| 13.3% | 224 B |     2 | `ProgramExecutable ←(several paths)– Window ←(several paths)– (GC root)`                                                  |
|  6.7% | 112 B |     1 | `ProgramExecutable ← FunctionExecutable ← Function ←.extractMediaServiceSubscription– Window ←(several paths)– (GC root)` |

##### `HashMapBucket`

|     % |  Size | Nodes | Path                                                                                                                                                                                                                                           |
| ----: | ----: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 27.3% | 406 B |     4 | `HashMapBucket ← Set ←.stacks– JSLexicalEnvironment ← Function ←.isFirst– JSLexicalEnvironment ← Function ←.maybeLog– JSLexicalEnvironment ←(several paths)– GetterSetter ←.eventInSample– Object ←(several paths)– (GC root)`                 |
| 23.7% | 352 B |    11 | `HashMapBucket ←(several paths)– Set ←.SetOfCandidateTagNamesToIgnore– JSGlobalLexicalEnvironment ←(several paths)– (GC root)`                                                                                                                 |
| 15.7% | 234 B |     2 | `HashMapBucket ←(several paths)– Set ←.stacks– JSLexicalEnvironment ← Function ←.isFirst– JSLexicalEnvironment ← Function ←.maybeLog– JSLexicalEnvironment ←(several paths)– GetterSetter ←.eventInSample– Object ←(several paths)– (GC root)` |
|  6.5% |  96 B |     2 | `HashMapBucket ← Map ←.state– Object ←(several paths)– (GC root)`                                                                                                                                                                              |
|  6.5% |  96 B |     2 | `HashMapBucket ← Map ←._mapOfUniqueIDToOriginalElement– Object ←(several paths)– (GC root)`                                                                                                                                                    |

##### `JSWindowProxy`

|     % |  Size | Nodes | Path                                        |
| ----: | ----: | ----: | ------------------------------------------- |
| 76.9% | 960 B |     5 | `JSWindowProxy ←(several paths)– (GC root)` |
| 23.1% | 288 B |     1 | `JSWindowProxy ← (GC root)`                 |

##### `Callee`

|     % |  Size | Nodes | Path                                          |
| ----: | ----: | ----: | --------------------------------------------- |
| 71.4% | 320 B |    10 | `Callee ← Window ←(several paths)– (GC root)` |
| 28.6% | 128 B |     4 | `Callee ← Window ← (GC root)`                 |

##### `SparseArrayValueMap`

|     % |  Size | Nodes | Path                                                                                                                                                          |
| ----: | ----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 34.7% | 102 B |     2 | `SparseArrayValueMap ← Object ←(several paths)– (GC root)`                                                                                                    |
| 21.8% |  64 B |     2 | `SparseArrayValueMap ← Object ←.xhrSuccessStatus– JSLexicalEnvironment ←(several paths)– (GC root)`                                                           |
| 21.8% |  64 B |     2 | `SparseArrayValueMap ← Object ←.ENTRYPOINT_TYPE– Object ←.exports– Object ←.module– Object ←.ext.uls.rewrite.entrypoints– Object ←(several paths)– (GC root)` |
| 21.8% |  64 B |     2 | `SparseArrayValueMap ← Object ←.ULS_MODE– Object ←.exports– Object ←.module– Object ←.ext.uls.rewrite.entrypoints– Object ←(several paths)– (GC root)`        |

## Largest strings

Strings with the most bytes.

### Categories

Categories accounting for at least 1.0% of self size.

#### String

|    % |     Size | Instances | Paths | Example path                                                                                                        |
| ---: | -------: | --------: | ----: | ------------------------------------------------------------------------------------------------------------------- |
| 2.6% |  275 KiB |         1 |     1 | `string ← FunctionExecutable ← Function ←.declarator– Object ←.jquery– Object ←(several paths)– (GC root)`          |
| 1.7% |  186 KiB |         2 |     1 | `string ←.ext.popups.main@4i3g7– Object ←.items– Object ←(several paths)– (GC root)`                                |
| 1.6% |  169 KiB |         2 |     1 | `string ←.ext.wikimediaEvents@1o9qe– Object ←.items– Object ←(several paths)– (GC root)`                            |
| 1.3% |  140 KiB |         2 |     1 | `string ←.mmv.codex@1inu8– Object ←.items– Object ←(several paths)– (GC root)`                                      |
| 1.3% |  137 KiB |         1 |     1 | `string ← FunctionExecutable ← Function ←.declarator– Object ←.jquery– Object ←(several paths)– (GC root)`          |
| 1.2% |  123 KiB |         2 |     1 | `string ←.skins.vector.js@1s6hs– Object ←.items– Object ←(several paths)– (GC root)`                                |
| 0.9% | 94.9 KiB |         2 |     1 | `string ←.ext.uls.interface@1u7jd– Object ←.items– Object ←(several paths)– (GC root)`                              |
| 0.8% | 86.1 KiB |         1 |     1 | `string ←.jquery.uls.data@1150b– Object ←.items– Object ←(several paths)– (GC root)`                                |
| 0.8% | 85.5 KiB |         1 |     1 | `string ← FunctionExecutable ← Function ←.declarator– Object ←.jquery.uls.data– Object ←(several paths)– (GC root)` |
| 0.6% |   65 KiB |         2 |     1 | `string ←.ext.testKitchen@18ncf– Object ←.items– Object ←(several paths)– (GC root)`                                |
| 0.6% | 63.3 KiB |         2 |     1 | `string ←.ext.visualEditor.desktopArticleTarget.init@l0sa4– Object ←.items– Object ←(several paths)– (GC root)`     |
| 0.6% | 61.8 KiB |         2 |     1 | `string ←.ext.centralNotice.choiceData@1mnos– Object ←.items– Object ←(several paths)– (GC root)`                   |
| 0.6% | 61.6 KiB |         2 |     1 | `string ←.ext.centralNotice.display@1jbsp– Object ←.items– Object ←(several paths)– (GC root)`                      |
| 0.6% | 61.4 KiB |         2 |     1 | `string ←.ext.eventLogging@9dgqc– Object ←.items– Object ←(several paths)– (GC root)`                               |
| 0.6% | 60.3 KiB |         2 |     1 | `string ←.mediawiki.jqueryMsg@1i0ih– Object ←.items– Object ←(several paths)– (GC root)`                            |
| 0.5% | 56.4 KiB |         2 |     1 | `string ←.mediawiki.base@cuzyq– Object ←.items– Object ←(several paths)– (GC root)`                                 |
| 0.5% | 54.6 KiB |         2 |     1 | `string ←.mediawiki.api@11jn3– Object ←.items– Object ←(several paths)– (GC root)`                                  |
| 0.5% |   54 KiB |         2 |     1 | `string ←.ext.cite.referencePreviews@msl9m– Object ←.items– Object ←(several paths)– (GC root)`                     |
| 0.5% |   51 KiB |         2 |     1 | `string ←.mmv.bootstrap@sr95q– Object ←.items– Object ←(several paths)– (GC root)`                                  |
| 0.5% | 50.7 KiB |         1 |     1 | `string ←.ext.quicksurveys.lib@1to1x– Object ←.items– Object ←(several paths)– (GC root)`                           |
