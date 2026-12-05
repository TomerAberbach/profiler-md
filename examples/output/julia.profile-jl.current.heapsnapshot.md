# Heap snapshot

Held 136 MiB over 1,715,213 nodes and 5,824,331 edges.

| Category           |     % |     Size |   Nodes |
| ------------------ | ----: | -------: | ------: |
| String             | 35.0% | 47.5 MiB | 293,772 |
| Array              | 28.0% |   38 MiB | 577,614 |
| Code               | 22.7% | 30.8 MiB | 449,739 |
| Internal           | 10.7% | 14.6 MiB | 256,531 |
| Object             |  3.2% | 4.34 MiB |  97,463 |
| Symbol             |  0.4% |  618 KiB |  28,695 |
| Function           | <0.1% |   66 KiB |   8,396 |
| Number             | <0.1% | 42.6 KiB |   2,938 |
| Regular expression | <0.1% | 1.34 KiB |      43 |
| Native             | <0.1% |     48 B |       3 |
| Synthetic          | <0.1% |     16 B |      19 |

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

Constructors with the most instance bytes, excluding referenced nodes.

|     % |      Size | Instances | Constructor                 |
| ----: | --------: | --------: | --------------------------- |
| 12.3% |  16.7 MiB |   322,597 | `SimpleVector`              |
|  9.1% |  12.4 MiB |   113,154 | `Memory{Any}`               |
|  8.7% |  11.8 MiB |    90,915 | `Core.CodeInstance`         |
|  7.3% |   9.9 MiB |   162,181 | `jl_datatype_t`             |
|  5.2% |  7.09 MiB |   185,957 | `Core.DebugInfo`            |
|  3.8% |  5.19 MiB |    27,230 | `Method`                    |
|  3.6% |  4.91 MiB |     3,108 | `Memory{UInt64}`            |
|  3.1% |  4.17 MiB |    78,017 | `Core.MethodInstance`       |
|  2.0% |  2.73 MiB |    59,717 | `Core.BindingPartition`     |
|  1.7% |   2.3 MiB |   100,379 | `Array{Any, 1}`             |
|  1.6% |  2.17 MiB |    31,552 | `Core.TypeMapEntry`         |
|  1.1% |  1.49 MiB |    32,451 | `Core.Binding`              |
|  0.8% |  1.14 MiB |     9,991 | `Core.TypeName`             |
|  0.7% | 1,014 KiB |    32,451 | `GlobalRef`                 |
|  0.6% |   884 KiB |    14,864 | `<foreign memory - malloc>` |
|  0.4% |   618 KiB |    28,695 | `jl_sym_t`                  |
|  0.4% |   525 KiB |     3,494 | `Memory{Symbol}`            |
|  0.4% |   494 KiB |    21,095 | `UnionAll`                  |
|  0.3% |   356 KiB |    11,383 | `TypeVar`                   |
|  0.2% |   344 KiB |    14,696 | `Union`                     |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Array

|     % |     Size | Instances | Constructor                                            |
| ----: | -------: | --------: | ------------------------------------------------------ |
| 12.3% | 16.7 MiB |   322,597 | `SimpleVector`                                         |
|  9.1% | 12.4 MiB |   113,154 | `Memory{Any}`                                          |
|  3.6% | 4.91 MiB |     3,108 | `Memory{UInt64}`                                       |
|  1.7% |  2.3 MiB |   100,379 | `Array{Any, 1}`                                        |
|  0.4% |  525 KiB |     3,494 | `Memory{Symbol}`                                       |
|  0.2% |  240 KiB |     9,087 | `Memory{UInt8}`                                        |
|  0.1% |  139 KiB |     2,927 | `Memory{Type}`                                         |
|  0.1% |  107 KiB |       272 | `Memory{String}`                                       |
|  0.1% | 86.2 KiB |     3,679 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}}` |
|  0.1% | 73.4 KiB |     3,128 | `Memory{Union{Nothing, Bool}}`                         |
|  0.1% | 73.3 KiB |     3,127 | `Array{Union{Nothing, Bool}, 1}`                       |
| <0.1% | 68.6 KiB |     2,925 | `Array{Type, 1}`                                       |
| <0.1% | 65.1 KiB |     2,778 | `Array{UInt64, 1}`                                     |
| <0.1% | 22.3 KiB |     1,429 | `Tuple{Symbol}`                                        |
| <0.1% | 20.1 KiB |         3 | `Memory{StyledStrings.Face}`                           |
| <0.1% | 18.4 KiB |        60 | `Memory{UInt16}`                                       |
| <0.1% | 11.7 KiB |         4 | `Memory{Base.TermCapability}`                          |
| <0.1% | 10.7 KiB |       456 | `Tuple{Symbol, Symbol}`                                |
| <0.1% | 10.2 KiB |         2 | `Memory{Tuple{Module, String}}`                        |
| <0.1% | 10.1 KiB |       429 | `Memory{Base.Compiler.EscapeAnalysis.ArgEscapeInfo}`   |

##### Code

|     % |      Size | Instances | Constructor           |
| ----: | --------: | --------: | --------------------- |
|  8.7% |  11.8 MiB |    90,915 | `Core.CodeInstance`   |
|  5.2% |  7.09 MiB |   185,957 | `Core.DebugInfo`      |
|  3.8% |  5.19 MiB |    27,230 | `Method`              |
|  3.1% |  4.17 MiB |    78,017 | `Core.MethodInstance` |
|  1.1% |  1.49 MiB |    32,451 | `Core.Binding`        |
|  0.7% | 1,014 KiB |    32,451 | `GlobalRef`           |
| <0.1% |  44.2 KiB |     1,886 | `Expr`                |
| <0.1% |  12.3 KiB |       524 | `LineNumberNode`      |
| <0.1% |  4.67 KiB |       299 | `QuoteNode`           |
| <0.1% |     136 B |         1 | `Core.CodeInfo`       |
| <0.1% |      48 B |         3 | `Core.ReturnNode`     |
| <0.1% |      48 B |         3 | `Core.SSAValue`       |
| <0.1% |      32 B |         2 | `Core.UpsilonNode`    |

##### Internal

|     % |     Size | Instances | Constructor            |
| ----: | -------: | --------: | ---------------------- |
|  7.3% |  9.9 MiB |   162,181 | `jl_datatype_t`        |
|  1.6% | 2.17 MiB |    31,552 | `Core.TypeMapEntry`    |
|  0.8% | 1.14 MiB |     9,991 | `Core.TypeName`        |
|  0.4% |  494 KiB |    21,095 | `UnionAll`             |
|  0.3% |  356 KiB |    11,383 | `TypeVar`              |
|  0.2% |  344 KiB |    14,696 | `Union`                |
| <0.1% | 49.4 KiB |       904 | `Core.TypeMapLevel`    |
| <0.1% |   41 KiB |       105 | `jl_module_t`          |
| <0.1% | 38.9 KiB |     1,660 | `Core.TypeofVararg`    |
| <0.1% | 35.5 KiB |     2,269 | `Core.Const`           |
| <0.1% | 21.6 KiB |       690 | `Core.PartialStruct`   |
| <0.1% |    696 B |         3 | `Task`                 |
| <0.1% |     48 B |         1 | `Core.MethodTable`     |
| <0.1% |      9 B |         1 | `Core.AddrSpace{Core}` |

##### Object

|     % |     Size | Instances | Constructor                                            |
| ----: | -------: | --------: | ------------------------------------------------------ |
|  2.0% | 2.73 MiB |    59,717 | `Core.BindingPartition`                                |
|  0.6% |  884 KiB |    14,864 | `<foreign memory - malloc>`                            |
|  0.2% |  261 KiB |     3,705 | `Base.Dict{Symbol, Any}`                               |
|  0.1% |  147 KiB |     6,280 | `Base.Docs.Binding`                                    |
|  0.1% |  107 KiB |     3,414 | `Base.Docs.DocStr`                                     |
|  0.1% | 93.9 KiB |     3,004 | `Base.IdDict{Any, Any}`                                |
| <0.1% | 68.6 KiB |     2,925 | `Base.Docs.MultiDoc`                                   |
| <0.1% | 13.3 KiB |       426 | `Core.InterConditional`                                |
| <0.1% | 10.1 KiB |       429 | `Base.Compiler.AnalysisResults`                        |
| <0.1% |   10 KiB |       428 | `Base.Compiler.EscapeAnalysis.ArgEscapeCache`          |
| <0.1% | 9.84 KiB |       140 | `Base.Dict{String, Any}`                               |
| <0.1% |    3 KiB |        96 | `Base.SubString{String}`                               |
| <0.1% | 2.95 KiB |       275 | `NamedTuple{(:r, :g, :b), Tuple{UInt8, UInt8, UInt8}}` |
| <0.1% | 1.97 KiB |        36 | `Base.Compiler.CallMeta`                               |
| <0.1% | 1.63 KiB |        26 | `Base.ReentrantLock`                                   |
| <0.1% | 1.58 KiB |       135 | `Core.IntrinsicFunction`                               |
| <0.1% | 1.45 KiB |        37 | `Base.VersionNumber`                                   |
| <0.1% | 1.41 KiB |        20 | `Base.Dict{UInt32, Nothing}`                           |
| <0.1% | 1.33 KiB |        85 | `Core.EvalInto`                                        |
| <0.1% |  1.3 KiB |        83 | `Base.IncludeInto`                                     |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's self size.

##### `SimpleVector`

|     % |     Size |  Nodes | Path                                                                                              |
| ----: | -------: | -----: | ------------------------------------------------------------------------------------------------- |
| 22.3% | 3.73 MiB | 66,425 | `SimpleVector ←.edges– Core.CodeInstance ←(several paths)– (GC root)`                             |
| 13.4% | 2.24 MiB |    617 | `SimpleVector ←.cache– Core.TypeName ←(several paths)– (GC root)`                                 |
|  7.9% | 1.32 MiB | 18,442 | `SimpleVector ←.edges– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)` |
|  6.0% |    1 MiB | 29,486 | `SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                |
|  4.8% |  823 KiB |  5,078 | `SimpleVector ←.specializations– Method ←(several paths)– (GC root)`                              |

##### `Memory{Any}`

|     % |     Size |  Nodes | Path                                                                                                                                                              |
| ----: | -------: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 56.8% | 7.05 MiB | 68,550 | `Memory{Any} ←.ref.mem– Array{Any, 1} ←.backedges– Core.MethodInstance ←(several paths)– (GC root)`                                                               |
| 13.3% | 1.65 MiB | 14,265 | `Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                                                |
|  2.0% |  256 KiB |      1 | `Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                      |
|  1.4% |  179 KiB |  2,445 | `Memory{Any} ←.interferences– Method ←(several paths)– (GC root)`                                                                                                 |
|  1.4% |  174 KiB |  3,641 | `Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Core.CodeInstance`

|     % |     Size |  Nodes | Path                                                                                                   |
| ----: | -------: | -----: | ------------------------------------------------------------------------------------------------------ |
| 91.8% | 10.8 MiB | 83,417 | `Core.CodeInstance ←(several paths)– (GC root)`                                                        |
|  2.8% |  333 KiB |  2,509 | `Core.CodeInstance ←.cache– Core.MethodInstance ←.unspecialized– Method ←(several paths)– (GC root)`   |
|  2.5% |  297 KiB |  2,236 | `Core.CodeInstance ←.next– Core.CodeInstance ←(several paths)– (GC root)`                              |
|  0.4% | 47.8 KiB |    360 | `Core.CodeInstance ←.cache– Core.MethodInstance ←.specializations– Method ←(several paths)– (GC root)` |
|  0.3% | 37.6 KiB |    283 | `Core.CodeInstance ←[0]– SimpleVector ←.edges– Core.CodeInstance ←(several paths)– (GC root)`          |

##### `jl_datatype_t`

|     % |     Size |  Nodes | Path                                                                                      |
| ----: | -------: | -----: | ----------------------------------------------------------------------------------------- |
| 57.0% | 5.64 MiB | 92,479 | `jl_datatype_t ←(several paths)– (GC root)`                                               |
|  9.4% |  950 KiB | 15,199 | `jl_datatype_t ←.specTypes– Core.MethodInstance ←(several paths)– (GC root)`              |
|  4.1% |  412 KiB |  6,596 | `jl_datatype_t ←.Typeofwrapper– Core.TypeName ←(several paths)– (GC root)`                |
|  1.9% |  191 KiB |  3,058 | `jl_datatype_t ←.body– UnionAll ←(several paths)– (GC root)`                              |
|  0.5% | 48.8 KiB |    780 | `jl_datatype_t ←[1]– SimpleVector ←.edges– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Core.DebugInfo`

|     % |     Size |  Nodes | Path                                                                                                                   |
| ----: | -------: | -----: | ---------------------------------------------------------------------------------------------------------------------- |
| 29.2% | 2.07 MiB | 54,350 | `Core.DebugInfo ←(several paths)– (GC root)`                                                                           |
| 19.5% | 1.38 MiB | 36,270 | `Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                            |
|  5.4% |  390 KiB |  9,978 | `Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                |
|  3.0% |  215 KiB |  5,492 | `Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)` |
|  2.3% |  165 KiB |  4,222 | `Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Method`

|     % |     Size |  Nodes | Path                                                                                                                                                                                            |
| ----: | -------: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 59.7% |  3.1 MiB | 16,249 | `Method ←(several paths)– (GC root)`                                                                                                                                                            |
|  0.6% |   34 KiB |    174 | `Method ←(several paths)– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                         |
|  0.3% | 14.5 KiB |     74 | `Method ←(several paths)– Memory{Any} ←.name1– Core.TypeMapLevel ←[24747]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                          |
|  0.2% | 11.7 KiB |     60 | `Method ←(several paths)– Memory{Any} ←.name1– Core.TypeMapLevel ←[28669]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                          |
|  0.2% | 8.59 KiB |     44 | `Method ←(several paths)– Core.TypeMapLevel ←[11]– Memory{Any} ←.name1– Core.TypeMapLevel ←[16725]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |

##### `Memory{UInt64}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 68.7% | 3.37 MiB |     7 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←[<unknown>]– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |
|  9.8% |  493 KiB |     1 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←[7]– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task`         |
|  9.8% |  493 KiB |     1 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←[4]– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task`         |
|  9.8% |  493 KiB |     1 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←[1]– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task`         |
|  1.1% | 56.4 KiB | 1,425 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                           |

##### `Core.MethodInstance`

|     % |     Size |  Nodes | Path                                                                                                         |
| ----: | -------: | -----: | ------------------------------------------------------------------------------------------------------------ |
| 94.7% | 3.95 MiB | 73,872 | `Core.MethodInstance ←(several paths)– (GC root)`                                                            |
|  3.2% |  137 KiB |  2,509 | `Core.MethodInstance ←.unspecialized– Method ←(several paths)– (GC root)`                                    |
|  0.5% |   20 KiB |    366 | `Core.MethodInstance ←.specializations– Method ←(several paths)– (GC root)`                                  |
|  0.2% | 10.4 KiB |    191 | `Core.MethodInstance ←(several paths)– Core.MethodTable ←(several paths)– (GC root)`                         |
|  0.1% | 5.52 KiB |    101 | `Core.MethodInstance ←.unspecialized– Method ←(several paths)– Core.MethodTable ←(several paths)– (GC root)` |

##### `Core.BindingPartition`

|     % |     Size | Nodes | Path                                                                                                                                                                     |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|  6.1% |  172 KiB | 3,666 | `Core.BindingPartition ←.partitions– Core.Binding ←(several paths)– (GC root)`                                                                                           |
|  5.9% |  164 KiB | 3,506 | `Core.BindingPartition ←.next– Core.BindingPartition ←.partitions– Core.Binding ←(several paths)– (GC root)`                                                             |
|  1.9% | 52.2 KiB | 1,114 | `Core.BindingPartition ←.next– Core.BindingPartition ←.next– Core.BindingPartition ←.partitions– Core.Binding ←(several paths)– (GC root)`                               |
|  0.4% | 10.1 KiB |   216 | `Core.BindingPartition ←.next– Core.BindingPartition ←.next– Core.BindingPartition ←.next– Core.BindingPartition ←.partitions– Core.Binding ←(several paths)– (GC root)` |
| <0.1% |     96 B |     2 | `Core.BindingPartition ←.partitions– Core.Binding ←[26]– SimpleVector ←.bindings– Libdl ←(several paths)– (GC root)`                                                     |

##### `Array{Any, 1}`

|     % |     Size |  Nodes | Path                                                                                                                                                                                                               |
| ----: | -------: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 68.3% | 1.57 MiB | 68,550 | `Array{Any, 1} ←.backedges– Core.MethodInstance ←(several paths)– (GC root)`                                                                                                                                       |
| 14.2% |  334 KiB | 14,265 | `Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                                                                                                                        |
|  3.6% | 85.3 KiB |  3,641 | `Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                         |
|  1.7% | 39.2 KiB |  1,671 | `Array{Any, 1} ←.backedges– Core.Binding ←(several paths)– (GC root)`                                                                                                                                              |
|  0.4% | 8.44 KiB |    360 | `Array{Any, 1} ←.fields– Core.PartialStruct ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Core.TypeMapEntry`

|     % |     Size | Nodes | Path                                            |
| ----: | -------: | ----: | ----------------------------------------------- |
|  0.2% | 4.43 KiB |    63 | `Core.TypeMapEntry ←(several paths)– (GC root)` |
| <0.1% |     72 B |     1 | `Core.TypeMapEntry ←[204]– UnionAll`            |
| <0.1% |     72 B |     1 | `Core.TypeMapEntry ←[254]– UnionAll`            |
| <0.1% |     72 B |     1 | `Core.TypeMapEntry ←[390]– UnionAll`            |
| <0.1% |     72 B |     1 | `Core.TypeMapEntry ←[426]– UnionAll`            |

##### `Core.Binding`

|     % |    Size | Nodes | Path                                                                             |
| ----: | ------: | ----: | -------------------------------------------------------------------------------- |
| 11.3% | 172 KiB | 3,667 | `Core.Binding ←(several paths)– (GC root)`                                       |
| <0.1% |    96 B |     2 | `Core.Binding ←[0]– SimpleVector ←.bindings– Libdl ←(several paths)– (GC root)`  |
| <0.1% |    96 B |     2 | `Core.Binding ←[1]– SimpleVector ←.bindings– Libdl ←(several paths)– (GC root)`  |
| <0.1% |    96 B |     2 | `Core.Binding ←[2]– SimpleVector ←.bindings– Libdl ←(several paths)– (GC root)`  |
| <0.1% |    96 B |     2 | `Core.Binding ←[26]– SimpleVector ←.bindings– Libdl ←(several paths)– (GC root)` |

##### `Core.TypeName`

|     % |     Size | Nodes | Path                                                                                |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------- |
| 99.5% | 1.14 MiB | 9,940 | `Core.TypeName ←(several paths)– (GC root)`                                         |
| <0.1% |    120 B |     1 | `Core.TypeName ←.name– Core.WrappedException ←(several paths)– (GC root)`           |
| <0.1% |    120 B |     1 | `Core.TypeName ←.name– Core.MethodCache ←(several paths)– (GC root)`                |
| <0.1% |    120 B |     1 | `Core.TypeName ←.name– Base.Multimedia.AbstractDisplay ←(several paths)– (GC root)` |
| <0.1% |    120 B |     1 | `Core.TypeName ←.name– Base.Terminals.UnixTerminal ←(several paths)– (GC root)`     |

##### `GlobalRef`

|     % |    Size | Nodes | Path                                                                                                    |
| ----: | ------: | ----: | ------------------------------------------------------------------------------------------------------- |
| 11.3% | 114 KiB | 3,652 | `GlobalRef ←.globalref– Core.Binding ←(several paths)– (GC root)`                                       |
| <0.1% |   480 B |    15 | `GlobalRef ←(several paths)– (GC root)`                                                                 |
| <0.1% |    64 B |     2 | `GlobalRef ←.globalref– Core.Binding ←[26]– SimpleVector ←.bindings– Libdl ←(several paths)– (GC root)` |
| <0.1% |    64 B |     2 | `GlobalRef ←.globalref– Core.Binding ←[2]– SimpleVector ←.bindings– Libdl ←(several paths)– (GC root)`  |
| <0.1% |    64 B |     2 | `GlobalRef ←.globalref– Core.Binding ←[1]– SimpleVector ←.bindings– Libdl ←(several paths)– (GC root)`  |

##### `<foreign memory - malloc>`

|     % |     Size | Nodes | Path                                                                                                                                               |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 20.9% |  185 KiB |     2 | `<foreign memory - malloc> ← Memory{Tuple{UInt64, UInt64, UInt64}} ←.ref.mem– Array{Tuple{UInt64, UInt64, UInt64}, 1} ←(several paths)– (GC root)` |
| 19.7% |  175 KiB | 4,716 | `<foreign memory - malloc> ← Memory{UInt8} ←.speckeyset– Method ←(several paths)– (GC root)`                                                       |
|  8.4% |   74 KiB |    17 | `<foreign memory - malloc> ← Memory{UInt16} ←.speckeyset– Method ←(several paths)– (GC root)`                                                      |
|  7.2% |   64 KiB |     1 | `<foreign memory - malloc> ← Memory{UInt16} ←.bindingkeyset– Base ←(several paths)– (GC root)`                                                     |
|  2.8% | 24.9 KiB |   796 | `<foreign memory - malloc> ← Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– (GC root)`                         |

##### `jl_sym_t`

|     % |     Size |  Nodes | Path                                                                                                                      |
| ----: | -------: | -----: | ------------------------------------------------------------------------------------------------------------------------- |
| 79.4% |  491 KiB | 22,361 | `jl_sym_t ←(several paths)– (GC root)`                                                                                    |
|  1.7% | 10.3 KiB |    651 | `jl_sym_t ←[<unknown>]– Memory{Base.TermCapability} ←.ref.mem– Array{Base.TermCapability, 1} ←(several paths)– (GC root)` |
|  0.4% | 2.38 KiB |     97 | `jl_sym_t ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                         |
|  0.3% | 1.96 KiB |     81 | `jl_sym_t ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                         |
|  0.2% | 1.33 KiB |     52 | `jl_sym_t ←(several paths)– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`   |

##### `Memory{Symbol}`

|    % |     Size | Nodes | Path                                                                                                                                                                       |
| ---: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.4% | 2.02 KiB |     1 | `Memory{Symbol} ←.keys– Base.Dict{Symbol, Nothing} ←.dict– Base.Set{Symbol} ←.value– Core.Binding ←[79]– SimpleVector ←.bindings– CoreLogging ←(several paths)– (GC root)` |
| 0.4% | 2.02 KiB |     1 | `Memory{Symbol} ←.keys– Base.Dict{Symbol, Base.Docs.DocStr} ←(several paths)– (GC root)`                                                                                   |
| 0.3% | 1.62 KiB |     5 | `Memory{Symbol} ←.keys– Base.Dict{Symbol, Nothing} ←.dict– Base.Set{Symbol} ←(several paths)– (GC root)`                                                                   |
| 0.3% | 1.32 KiB |     3 | `Memory{Symbol} ←.keys– Base.Dict{Symbol, Symbol} ←(several paths)– (GC root)`                                                                                             |
| 0.3% | 1.32 KiB |     3 | `Memory{Symbol} ←.vals– Base.Dict{Symbol, Symbol} ←(several paths)– (GC root)`                                                                                             |

##### `UnionAll`

|     % |     Size | Nodes | Path                                                                                      |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------- |
| 23.1% |  114 KiB | 4,865 | `UnionAll ←(several paths)– (GC root)`                                                    |
|  5.8% | 28.5 KiB | 1,214 | `UnionAll ←.body– UnionAll ←(several paths)– (GC root)`                                   |
|  1.9% | 9.61 KiB |   410 | `UnionAll ←.body– UnionAll ←.body– UnionAll ←(several paths)– (GC root)`                  |
|  1.5% | 7.43 KiB |   317 | `UnionAll ←.specTypes– Core.MethodInstance ←(several paths)– (GC root)`                   |
|  0.8% | 4.08 KiB |   174 | `UnionAll ←.body– UnionAll ←.body– UnionAll ←.body– UnionAll ←(several paths)– (GC root)` |

##### `TypeVar`

|     % |     Size | Nodes | Path                                                                                        |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------- |
| 26.3% | 93.4 KiB | 2,989 | `TypeVar ←.var– UnionAll ←(several paths)– (GC root)`                                       |
|  9.8% | 34.7 KiB | 1,110 | `TypeVar ←(several paths)– (GC root)`                                                       |
|  6.3% | 22.4 KiB |   717 | `TypeVar ←.var– UnionAll ←.body– UnionAll ←(several paths)– (GC root)`                      |
|  2.2% | 7.91 KiB |   253 | `TypeVar ←[0]– SimpleVector ←.sparam_vals– Core.MethodInstance ←(several paths)– (GC root)` |
|  1.8% | 6.47 KiB |   207 | `TypeVar ←.var– UnionAll ←.body– UnionAll ←.body– UnionAll ←(several paths)– (GC root)`     |

##### `Union`

|     % |     Size | Nodes | Path                                                                        |
| ----: | -------: | ----: | --------------------------------------------------------------------------- |
| 30.0% |  103 KiB | 4,413 | `Union ←.rettype– Core.CodeInstance ←(several paths)– (GC root)`            |
|  9.2% | 31.8 KiB | 1,356 | `Union ←(several paths)– (GC root)`                                         |
|  5.1% | 17.7 KiB |   756 | `Union ←.b– Union ←.rettype– Core.CodeInstance ←(several paths)– (GC root)` |
|  2.1% | 7.36 KiB |   314 | `Union ←.exctype– Core.CodeInstance ←(several paths)– (GC root)`            |
|  2.0% | 6.94 KiB |   296 | `Union ←.b– Union ←(several paths)– (GC root)`                              |

##### `Base.Dict{Symbol, Any}`

|    % |  Size | Nodes | Path                                                                                                                                                                                                                                                  |
| ---: | ----: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.2% | 504 B |     7 | `Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[21]– SimpleVector ←.bindings– Dates ←(several paths)– (GC root)`         |
| 0.2% | 504 B |     7 | `Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[7956]– SimpleVector ←.bindings– Base ←(several paths)– (GC root)`        |
| 0.1% | 288 B |     4 | `Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[51]– SimpleVector ←.bindings– MathConstants ←(several paths)– (GC root)` |
| 0.1% | 216 B |     3 | `Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[548]– SimpleVector ←.bindings– Filesystem ←(several paths)– (GC root)`   |
| 0.1% | 144 B |     2 | `Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[3223]– SimpleVector ←.bindings– Compiler ←(several paths)– (GC root)`    |

##### `Memory{UInt8}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                 |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 58.7% |  141 KiB | 5,046 | `Memory{UInt8} ←.speckeyset– Method ←(several paths)– (GC root)`                                                                                                                                                                                                     |
|  0.6% | 1.42 KiB |     7 | `Memory{UInt8} ←.ref.mem– Array{UInt8, 1} ←.ios– Base.IOStream ←(several paths)– (GC root)`                                                                                                                                                                          |
|  0.2% |    384 B |    16 | `Memory{UInt8} ←.speckeyset– Method ←(several paths)– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                                                                  |
|  0.1% |    280 B |     1 | `Memory{UInt8} ←.slots– Base.Dict{String, Any} ←[7]– Memory{Any} ←.vals– Base.Dict{String, Any} ←.d– Base.CachedTOMLDict ←[52]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |
|  0.1% |    280 B |     1 | `Memory{UInt8} ←.idxs– Base.IdSet{Base.Dict{String, Any}} ←.defined_tables– Base.TOML.Parser{nothing} ←.p– Base.TOMLCache{nothing} ←(several paths)– (GC root)`                                                                                                      |

##### `Base.Docs.Binding`

|     % |  Size | Nodes | Path                                                                                                                                                                                                                                                                                              |
| ----: | ----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  0.1% | 168 B |     7 | `Base.Docs.Binding ←[5]– Memory{Any} ←.vals– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[21]– SimpleVector ←.bindings– Dates ←(several paths)– (GC root)`         |
|  0.1% | 168 B |     7 | `Base.Docs.Binding ←[5]– Memory{Any} ←.vals– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[7956]– SimpleVector ←.bindings– Base ←(several paths)– (GC root)`        |
|  0.1% |  96 B |     4 | `Base.Docs.Binding ←[5]– Memory{Any} ←.vals– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[51]– SimpleVector ←.bindings– MathConstants ←(several paths)– (GC root)` |
| <0.1% |  72 B |     3 | `Base.Docs.Binding ←[5]– Memory{Any} ←.vals– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[548]– SimpleVector ←.bindings– Filesystem ←(several paths)– (GC root)`   |
| <0.1% |  48 B |     2 | `Base.Docs.Binding ←[5]– Memory{Any} ←.vals– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[3223]– SimpleVector ←.bindings– Compiler ←(several paths)– (GC root)`    |

##### `Memory{Type}`

|    % |  Size | Nodes | Path                                                                                                                                                                                                                                                             |
| ---: | ----: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.2% | 280 B |     1 | `Memory{Type} ←.vals– Base.Dict{Char, Type} ←(several paths)– (GC root)`                                                                                                                                                                                         |
| 0.1% |  96 B |     1 | `Memory{Type} ←.ref.mem– Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[379]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[105]– SimpleVector ←.bindings– BaseDocs ←(several paths)– (GC root)`       |
| 0.1% |  96 B |     1 | `Memory{Type} ←.ref.mem– Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[1551]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)` |
| 0.1% |  96 B |     1 | `Memory{Type} ←.ref.mem– Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[1483]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)` |
| 0.1% |  96 B |     1 | `Memory{Type} ←.ref.mem– Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[721]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)`  |

##### `Memory{String}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                 |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 30.0% |   32 KiB |     1 | `Memory{String} ←.keys– Base.Dict{String, UInt16} ←(several paths)– (GC root)`                                                                                                                                                                                       |
| 30.0% |   32 KiB |     1 | `Memory{String} ←.vals– Base.Dict{UInt16, String} ←(several paths)– (GC root)`                                                                                                                                                                                       |
|  7.5% | 8.02 KiB |     1 | `Memory{String} ←.vals– Base.Dict{Union{Int64, Symbol}, String} ←(several paths)– (GC root)`                                                                                                                                                                         |
|  2.0% | 2.09 KiB |     4 | `Memory{String} ←.keys– Base.Dict{String, Int64} ←(several paths)– (GC root)`                                                                                                                                                                                        |
|  1.9% | 2.02 KiB |     1 | `Memory{String} ←.keys– Base.Dict{String, Any} ←[7]– Memory{Any} ←.vals– Base.Dict{String, Any} ←.d– Base.CachedTOMLDict ←[52]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |

##### `Base.Docs.DocStr`

|    % |  Size | Nodes | Path                                                                                                                                                                                                                   |
| ---: | ----: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.2% | 224 B |     7 | `Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[21]– SimpleVector ←.bindings– Dates ←(several paths)– (GC root)`         |
| 0.2% | 224 B |     7 | `Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[7956]– SimpleVector ←.bindings– Base ←(several paths)– (GC root)`        |
| 0.1% | 128 B |     4 | `Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[51]– SimpleVector ←.bindings– MathConstants ←(several paths)– (GC root)` |
| 0.1% |  96 B |     3 | `Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[548]– SimpleVector ←.bindings– Filesystem ←(several paths)– (GC root)`   |
| 0.1% |  64 B |     2 | `Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[3223]– SimpleVector ←.bindings– Compiler ←(several paths)– (GC root)`    |

##### `Base.IdDict{Any, Any}`

|     % | Size | Nodes | Path                                                                                                                                                                                                                                |
| ----: | ---: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <0.1% | 32 B |     1 | `Base.IdDict{Any, Any} ←(several paths)– (GC root)`                                                                                                                                                                                 |
| <0.1% | 32 B |     1 | `Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)`                                                                           |
| <0.1% | 32 B |     1 | `Base.IdDict{Any, Any} ←.docs– Base.Docs.MultiDoc ←[31]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)` |
| <0.1% | 32 B |     1 | `Base.IdDict{Any, Any} ←.docs– Base.Docs.MultiDoc ←[25]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)` |
| <0.1% | 32 B |     1 | `Base.IdDict{Any, Any} ←.docs– Base.Docs.MultiDoc ←[17]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)` |

##### `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}}`

|     % |     Size | Nodes | Path                                                                                                                                                                                            |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 99.0% | 85.3 KiB | 3,641 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                           |
|  0.2% |    192 B |     8 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←.cache– Core.MethodInstance ←[0]– SimpleVector ←.specializations– Method ←(several paths)– (GC root)` |
|  0.2% |    144 B |     6 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←.cache– Core.MethodInstance ←[1]– SimpleVector ←.specializations– Method ←(several paths)– (GC root)` |
|  0.2% |    144 B |     6 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←.cache– Core.MethodInstance ←.specializations– Method ←(several paths)– (GC root)`                    |
|  0.1% |    120 B |     5 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←.cache– Core.MethodInstance ←[2]– SimpleVector ←.specializations– Method ←(several paths)– (GC root)` |

##### `Memory{Union{Nothing, Bool}}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                        |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 72.1% | 52.9 KiB | 2,256 | `Memory{Union{Nothing, Bool}} ←.ref.mem– Array{Union{Nothing, Bool}, 1} ←.[0]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                         |
| 17.6% | 12.9 KiB |   551 | `Memory{Union{Nothing, Bool}} ←.ref.mem– Array{Union{Nothing, Bool}, 1} ←(several paths)– (GC root)`                                                                                                                                                                        |
|  6.5% | 4.75 KiB |   202 | `Memory{Union{Nothing, Bool}} ←.ref.mem– Array{Union{Nothing, Bool}, 1} ←.undefs– Core.PartialStruct ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  0.8% |    624 B |    26 | `Memory{Union{Nothing, Bool}} ←.ref.mem– Array{Union{Nothing, Bool}, 1} ←.undefs– Core.PartialStruct ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  0.6% |    432 B |    18 | `Memory{Union{Nothing, Bool}} ←.ref.mem– Array{Union{Nothing, Bool}, 1} ←.undefs– Core.PartialStruct ←.thentype– Core.InterConditional ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                      |

##### `Array{Union{Nothing, Bool}, 1}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 72.1% | 52.9 KiB | 2,256 | `Array{Union{Nothing, Bool}, 1} ←.[0]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                         |
| 17.6% | 12.9 KiB |   551 | `Array{Union{Nothing, Bool}, 1} ←(several paths)– (GC root)`                                                                                                                                                                        |
|  6.5% | 4.73 KiB |   202 | `Array{Union{Nothing, Bool}, 1} ←.undefs– Core.PartialStruct ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  0.8% |    624 B |    26 | `Array{Union{Nothing, Bool}, 1} ←.undefs– Core.PartialStruct ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  0.6% |    432 B |    18 | `Array{Union{Nothing, Bool}, 1} ←.undefs– Core.PartialStruct ←.thentype– Core.InterConditional ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                      |

##### `Array{Type, 1}`

|     % | Size | Nodes | Path                                                                                                                                                                                                                          |
| ----: | ---: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <0.1% | 24 B |     1 | `Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[31]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)` |
| <0.1% | 24 B |     1 | `Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[25]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)` |
| <0.1% | 24 B |     1 | `Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[17]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)` |
| <0.1% | 24 B |     1 | `Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[11]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)` |
| <0.1% | 24 B |     1 | `Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[7]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)`  |

##### `Base.Docs.MultiDoc`

|     % | Size | Nodes | Path                                                                                                                                                                                                  |
| ----: | ---: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <0.1% | 24 B |     1 | `Base.Docs.MultiDoc ←[5]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)`  |
| <0.1% | 24 B |     1 | `Base.Docs.MultiDoc ←[7]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)`  |
| <0.1% | 24 B |     1 | `Base.Docs.MultiDoc ←[11]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)` |
| <0.1% | 24 B |     1 | `Base.Docs.MultiDoc ←[17]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)` |
| <0.1% | 24 B |     1 | `Base.Docs.MultiDoc ←[25]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[17]– SimpleVector ←.bindings– UUIDs ←(several paths)– (GC root)` |

##### `Array{UInt64, 1}`

|     % |     Size | Nodes | Path                                                                                                                                                                              |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 51.3% | 33.4 KiB | 1,425 | `Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– (GC root)`                                                                                                              |
|  0.9% |    576 B |    24 | `Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapLevel ←[1653]– Memory{Any} ←.targ– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`  |
|  0.8% |    528 B |    22 | `Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapLevel ←[989]– Memory{Any} ←.targ– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`   |
|  0.4% |    264 B |    11 | `Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapLevel ←[26771]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|  0.4% |    240 B |    10 | `Array{UInt64, 1} ←(several paths)– (GC root)`                                                                                                                                    |

##### `Core.TypeMapLevel`

|    % | Size | Nodes | Path                                                                                                                                              |
| ---: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.1% | 56 B |     1 | `Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                          |
| 0.1% | 56 B |     1 | `Core.TypeMapLevel ←.cache– Core.MethodCache ←.cache– Core.MethodTable ←(several paths)– (GC root)`                                               |
| 0.1% | 56 B |     1 | `Core.TypeMapLevel ←[5]– Memory{Any} ←.tname– Core.TypeMapLevel ←.cache– Core.MethodCache ←.cache– Core.MethodTable ←(several paths)– (GC root)`  |
| 0.1% | 56 B |     1 | `Core.TypeMapLevel ←[81]– Memory{Any} ←.targ– Core.TypeMapLevel ←.cache– Core.MethodCache ←.cache– Core.MethodTable ←(several paths)– (GC root)`  |
| 0.1% | 56 B |     1 | `Core.TypeMapLevel ←[185]– Memory{Any} ←.targ– Core.TypeMapLevel ←.cache– Core.MethodCache ←.cache– Core.MethodTable ←(several paths)– (GC root)` |

##### `Expr`

|    % |  Size | Nodes | Path                                                                                                                                                  |
| ---: | ----: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.6% | 744 B |    31 | `Expr ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                         |
| 1.1% | 480 B |    20 | `Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 1.0% | 456 B |    19 | `Expr ←[3]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                         |
| 1.0% | 456 B |    19 | `Expr ←[4]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                         |
| 0.9% | 408 B |    17 | `Expr ←[5]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                         |

##### `jl_module_t`

|      % |   Size | Nodes | Path                                      |
| -----: | -----: | ----: | ----------------------------------------- |
| 100.0% | 41 KiB |   105 | `jl_module_t ←(several paths)– (GC root)` |

##### `Core.TypeofVararg`

|    % |     Size | Nodes | Path                                                                                                                                |
| ---: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------- |
| 5.5% | 2.13 KiB |    91 | `Core.TypeofVararg ←(several paths)– (GC root)`                                                                                     |
| 2.7% | 1.03 KiB |    44 | `Core.TypeofVararg ←[0]– SimpleVector ←.parameters– Tuple{Vararg{Symbol}} ←.rettype– Core.CodeInstance ←(several paths)– (GC root)` |
| 0.6% |    240 B |    10 | `Core.TypeofVararg ←[0]– SimpleVector ←.parameters– Tuple{Vararg{Int64}} ←(several paths)– (GC root)`                               |
| 0.5% |    216 B |     9 | `Core.TypeofVararg ←[0]– SimpleVector ←.parameters– Tuple{Vararg{Symbol}} ←(several paths)– (GC root)`                              |
| 0.4% |    168 B |     7 | `Core.TypeofVararg ←[0]– SimpleVector ←.parameters– Tuple{Vararg{Bool}} ←(several paths)– (GC root)`                                |

##### `Core.Const`

|     % |     Size | Nodes | Path                                                                                                                                                                               |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 31.2% | 11.1 KiB |   709 | `Core.Const ←(several paths)– (GC root)`                                                                                                                                           |
| 23.9% | 8.47 KiB |   542 | `Core.Const ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
| 12.2% | 4.33 KiB |   277 | `Core.Const ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  7.7% | 2.72 KiB |   174 | `Core.Const ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  5.9% | 2.08 KiB |   133 | `Core.Const ←[3]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Tuple{Symbol}`

|     % |     Size | Nodes | Path                                                                                                   |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------ |
| 12.0% | 2.69 KiB |   172 | `Tuple{Symbol} ←(several paths)– (GC root)`                                                            |
| 10.1% | 2.25 KiB |   144 | `Tuple{Symbol} ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
|  5.7% | 1.28 KiB |    82 | `Tuple{Symbol} ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
|  5.2% | 1.16 KiB |    74 | `Tuple{Symbol} ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
|  3.6% |    816 B |    51 | `Tuple{Symbol} ←[3]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |

##### `Core.PartialStruct`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                               |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 52.2% | 11.3 KiB |   360 | `Core.PartialStruct ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                         |
| 16.1% | 3.47 KiB |   111 | `Core.PartialStruct ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                         |
|  7.2% | 1.56 KiB |    50 | `Core.PartialStruct ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                         |
|  4.8% | 1.03 KiB |    33 | `Core.PartialStruct ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.fields– Core.PartialStruct ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  2.9% |    640 B |    20 | `Core.PartialStruct ←[3]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                         |

##### `Memory{StyledStrings.Face}`

|     % |   Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                          |
| ----: | -----: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 49.9% | 10 KiB |     1 | `Memory{StyledStrings.Face} ←.vals– Base.Dict{Symbol, StyledStrings.Face} ←.default– Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}} ←.[1]– NamedTuple{(:default, :current, :lock), Tuple{Base.Dict{Symbol, StyledStrings.Face}, Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}}, Base.ReentrantLock}} ←(several paths)– (GC root)` |
| 49.9% | 10 KiB |     1 | `Memory{StyledStrings.Face} ←.vals– Base.Dict{Symbol, StyledStrings.Face} ←.[0]– NamedTuple{(:default, :current, :lock), Tuple{Base.Dict{Symbol, StyledStrings.Face}, Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}}, Base.ReentrantLock}} ←(several paths)– (GC root)`                                                                                 |
|  0.1% |   24 B |     1 | `Memory{StyledStrings.Face} ←.instance– Memory{StyledStrings.Face} ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                               |

##### `Memory{UInt16}`

|     % |     Size | Nodes | Path                                                                     |
| ----: | -------: | ----: | ------------------------------------------------------------------------ |
| 95.5% | 17.6 KiB |    25 | `Memory{UInt16} ←.speckeyset– Method ←(several paths)– (GC root)`        |
|  0.4% |     72 B |     3 | `Memory{UInt16} ←.ref.mem– Array{UInt16, 1} ←(several paths)– (GC root)` |
|  0.1% |     24 B |     1 | `Memory{UInt16} ← (GC root)`                                             |
|  0.1% |     24 B |     1 | `Memory{UInt16} ←.bindingkeyset– Core ←(several paths)– (GC root)`       |
|  0.1% |     24 B |     1 | `Memory{UInt16} ←.bindingkeyset– Libc ←(several paths)– (GC root)`       |

##### `Core.InterConditional`

|     % |     Size | Nodes | Path                                                                                                                                                              |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 95.1% | 12.7 KiB |   405 | `Core.InterConditional ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                            |
|  1.2% |    160 B |     5 | `Core.InterConditional ←.rettype_const– Core.CodeInstance ←.cache– Core.MethodInstance ←(several paths)– (GC root)`                                               |
|  1.2% |    160 B |     5 | `Core.InterConditional ←.rettype_const– Core.CodeInstance ←.next– Core.CodeInstance ←(several paths)– (GC root)`                                                  |
|  0.7% |     96 B |     3 | `Core.InterConditional ←.rettype_const– Core.CodeInstance ←.cache– Core.MethodInstance ←.specializations– Method ←(several paths)– (GC root)`                     |
|  0.2% |     32 B |     1 | `Core.InterConditional ←.rettype_const– Core.CodeInstance ←.cache– Core.MethodInstance ←[11]– SimpleVector ←.specializations– Method ←(several paths)– (GC root)` |

##### `LineNumberNode`

|    % | Size | Nodes | Path                                                                                                                                                                                                                     |
| ---: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0.6% | 72 B |     3 | `LineNumberNode ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[14]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 0.4% | 48 B |     2 | `LineNumberNode ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[5]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`  |
| 0.4% | 48 B |     2 | `LineNumberNode ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[11]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 0.4% | 48 B |     2 | `LineNumberNode ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[4]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`  |
| 0.4% | 48 B |     2 | `LineNumberNode ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[22]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |

##### `Memory{Base.TermCapability}`

|     % |     Size | Nodes | Path                                                                                               |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------- |
| 99.8% | 11.7 KiB |     3 | `Memory{Base.TermCapability} ←.ref.mem– Array{Base.TermCapability, 1} ←(several paths)– (GC root)` |
|  0.2% |     24 B |     1 | `Memory{Base.TermCapability} ←.instance– Memory{Base.TermCapability} ←(several paths)– (GC root)`  |

##### `Tuple{Symbol, Symbol}`

|     % |    Size | Nodes | Path                                                                                                           |
| ----: | ------: | ----: | -------------------------------------------------------------------------------------------------------------- |
| 20.6% | 2.2 KiB |    94 | `Tuple{Symbol, Symbol} ←(several paths)– (GC root)`                                                            |
|  6.4% |   696 B |    29 | `Tuple{Symbol, Symbol} ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
|  5.7% |   624 B |    26 | `Tuple{Symbol, Symbol} ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
|  4.6% |   504 B |    21 | `Tuple{Symbol, Symbol} ←[3]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
|  4.4% |   480 B |    20 | `Tuple{Symbol, Symbol} ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |

##### `Memory{Tuple{Module, String}}`

|     % |     Size | Nodes | Path                                                                                                   |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------ |
| 99.8% | 10.2 KiB |     1 | `Memory{Tuple{Module, String}} ←.ref.mem– Array{Tuple{Module, String}, 1} ←(several paths)– (GC root)` |
|  0.2% |     24 B |     1 | `Memory{Tuple{Module, String}} ←.instance– Memory{Tuple{Module, String}} ←(several paths)– (GC root)`  |

##### `Memory{Base.Compiler.EscapeAnalysis.ArgEscapeInfo}`

|     % |   Size | Nodes | Path                                                                                                                                                                                                                                                                                                               |
| ----: | -----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 99.3% | 10 KiB |   426 | `Memory{Base.Compiler.EscapeAnalysis.ArgEscapeInfo} ←.ref.mem– Array{Base.Compiler.EscapeAnalysis.ArgEscapeInfo, 1} ←.argescapes– Base.Compiler.EscapeAnalysis.ArgEscapeCache ←.result– Base.Compiler.AnalysisResults ←.analysis_results– Core.CodeInstance ←(several paths)– (GC root)`                           |
|  0.5% |   48 B |     2 | `Memory{Base.Compiler.EscapeAnalysis.ArgEscapeInfo} ←.ref.mem– Array{Base.Compiler.EscapeAnalysis.ArgEscapeInfo, 1} ←.argescapes– Base.Compiler.EscapeAnalysis.ArgEscapeCache ←.result– Base.Compiler.AnalysisResults ←.analysis_results– Core.CodeInstance ←.next– Core.CodeInstance ←(several paths)– (GC root)` |
|  0.2% |   24 B |     1 | `Memory{Base.Compiler.EscapeAnalysis.ArgEscapeInfo} ←.instance– Memory{Base.Compiler.EscapeAnalysis.ArgEscapeInfo} ←(several paths)– (GC root)`                                                                                                                                                                    |

##### `Base.Compiler.AnalysisResults`

|     % |     Size | Nodes | Path                                                                                                                        |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------- |
| 99.3% | 9.98 KiB |   426 | `Base.Compiler.AnalysisResults ←.analysis_results– Core.CodeInstance ←(several paths)– (GC root)`                           |
|  0.5% |     48 B |     2 | `Base.Compiler.AnalysisResults ←.analysis_results– Core.CodeInstance ←.next– Core.CodeInstance ←(several paths)– (GC root)` |
|  0.2% |     24 B |     1 | `Base.Compiler.AnalysisResults ←(several paths)– (GC root)`                                                                 |

##### `Base.Compiler.EscapeAnalysis.ArgEscapeCache`

|     % |     Size | Nodes | Path                                                                                                                                                                              |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 99.5% | 9.98 KiB |   426 | `Base.Compiler.EscapeAnalysis.ArgEscapeCache ←.result– Base.Compiler.AnalysisResults ←.analysis_results– Core.CodeInstance ←(several paths)– (GC root)`                           |
|  0.5% |     48 B |     2 | `Base.Compiler.EscapeAnalysis.ArgEscapeCache ←.result– Base.Compiler.AnalysisResults ←.analysis_results– Core.CodeInstance ←.next– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Base.Dict{String, Any}`

|    % |  Size | Nodes | Path                                                                                                                                                                                                                                          |
| ---: | ----: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.1% | 216 B |     3 | `Base.Dict{String, Any} ←(several paths)– Base.TOMLCache{nothing} ←(several paths)– (GC root)`                                                                                                                                                |
| 0.7% |  72 B |     1 | `Base.Dict{String, Any} ←(several paths)– (GC root)`                                                                                                                                                                                          |
| 0.7% |  72 B |     1 | `Base.Dict{String, Any} ←.value– Core.Binding ←[49]– SimpleVector ←.bindings– __precompile_script ←(several paths)– (GC root)`                                                                                                                |
| 0.7% |  72 B |     1 | `Base.Dict{String, Any} ←.d– Base.CachedTOMLDict ←[61]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)`                                                  |
| 0.7% |  72 B |     1 | `Base.Dict{String, Any} ←[6]– Memory{Any} ←.vals– Base.Dict{String, Any} ←.d– Base.CachedTOMLDict ←[61]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |

##### `QuoteNode`

|    % |  Size | Nodes | Path                                                                                                                                                                                                               |
| ---: | ----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 3.3% | 160 B |    10 | `QuoteNode ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 1.7% |  80 B |     5 | `QuoteNode ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[9]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 1.3% |  64 B |     4 | `QuoteNode ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                         |
| 1.3% |  64 B |     4 | `QuoteNode ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[3]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 1.3% |  64 B |     4 | `QuoteNode ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[4]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |

##### `Base.SubString{String}`

|    % | Size | Nodes | Path                                                                                                             |
| ---: | ---: | ----: | ---------------------------------------------------------------------------------------------------------------- |
| 3.1% | 96 B |     3 | `Base.SubString{String} ←[54]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 3.1% | 96 B |     3 | `Base.SubString{String} ←[55]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 2.1% | 64 B |     2 | `Base.SubString{String} ←[14]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 2.1% | 64 B |     2 | `Base.SubString{String} ←[52]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 2.1% | 64 B |     2 | `Base.SubString{String} ←[53]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |

##### `NamedTuple{(:r, :g, :b), Tuple{UInt8, UInt8, UInt8}}`

|    % | Size | Nodes | Path                                                                                                                                                                      |
| ---: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.4% | 11 B |     1 | `NamedTuple{(:r, :g, :b), Tuple{UInt8, UInt8, UInt8}} ←[0]– Memory{StyledStrings.SimpleColor} ←.ref.mem– Array{StyledStrings.SimpleColor, 1} ←(several paths)– (GC root)` |
| 0.4% | 11 B |     1 | `NamedTuple{(:r, :g, :b), Tuple{UInt8, UInt8, UInt8}} ←[1]– Memory{StyledStrings.SimpleColor} ←.ref.mem– Array{StyledStrings.SimpleColor, 1} ←(several paths)– (GC root)` |
| 0.4% | 11 B |     1 | `NamedTuple{(:r, :g, :b), Tuple{UInt8, UInt8, UInt8}} ←[2]– Memory{StyledStrings.SimpleColor} ←.ref.mem– Array{StyledStrings.SimpleColor, 1} ←(several paths)– (GC root)` |
| 0.4% | 11 B |     1 | `NamedTuple{(:r, :g, :b), Tuple{UInt8, UInt8, UInt8}} ←[3]– Memory{StyledStrings.SimpleColor} ←.ref.mem– Array{StyledStrings.SimpleColor, 1} ←(several paths)– (GC root)` |
| 0.4% | 11 B |     1 | `NamedTuple{(:r, :g, :b), Tuple{UInt8, UInt8, UInt8}} ←[4]– Memory{StyledStrings.SimpleColor} ←.ref.mem– Array{StyledStrings.SimpleColor, 1} ←(several paths)– (GC root)` |

##### `Base.Compiler.CallMeta`

|    % |  Size | Nodes | Path                                                 |
| ---: | ----: | ----: | ---------------------------------------------------- |
| 8.3% | 168 B |     3 | `Base.Compiler.CallMeta ←(several paths)– (GC root)` |
| 2.8% |  56 B |     1 | `Base.Compiler.CallMeta ←[894]– Memory{Any}`         |
| 2.8% |  56 B |     1 | `Base.Compiler.CallMeta ←[895]– Memory{Any}`         |
| 2.8% |  56 B |     1 | `Base.Compiler.CallMeta ←[896]– Memory{Any}`         |
| 2.8% |  56 B |     1 | `Base.Compiler.CallMeta ←[899]– Memory{Any}`         |

##### `Base.ReentrantLock`

|     % |  Size | Nodes | Path                                                                                                                                                                                                                                    |
| ----: | ----: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 30.8% | 512 B |     8 | `Base.ReentrantLock ←(several paths)– (GC root)`                                                                                                                                                                                        |
| 11.5% | 192 B |     3 | `Base.ReentrantLock ←.lock– Base.IOStream ←(several paths)– (GC root)`                                                                                                                                                                  |
|  3.8% |  64 B |     1 | `Base.ReentrantLock ←.lock– Base.CoreLogging.ConsoleLogger ←.logger– Base.CoreLogging.LogState ←.value– Core.Binding ←(several paths)– (GC root)`                                                                                       |
|  3.8% |  64 B |     1 | `Base.ReentrantLock ←.lock– Base.Lockable{Base.Dict{Base.GMP.BigInt, Random.DSFMT.GF2X}, Base.ReentrantLock} ←(several paths)– SimpleVector ←.bindings– DSFMT ←(several paths)– (GC root)`                                              |
|  3.8% |  64 B |     1 | `Base.ReentrantLock ←.[2]– NamedTuple{(:default, :current, :lock), Tuple{Base.Dict{Symbol, StyledStrings.Face}, Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}}, Base.ReentrantLock}} ←(several paths)– (GC root)` |

##### `Core.IntrinsicFunction`

|     % |     Size | Nodes | Path                                                                                            |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------- |
| 67.4% | 1.07 KiB |    91 | `Core.IntrinsicFunction ←(several paths)– (GC root)`                                            |
|  1.5% |     24 B |     2 | `Core.IntrinsicFunction ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←(several paths)– (GC root)` |
|  1.5% |     24 B |     2 | `Core.IntrinsicFunction ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←(several paths)– (GC root)` |
|  1.5% |     24 B |     2 | `Core.IntrinsicFunction ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←(several paths)– (GC root)` |
|  1.5% |     24 B |     2 | `Core.IntrinsicFunction ←[3]– Memory{Any} ←.ref.mem– Array{Any, 1} ←(several paths)– (GC root)` |

##### `Base.VersionNumber`

|    % |  Size | Nodes | Path                                                                                                         |
| ---: | ----: | ----: | ------------------------------------------------------------------------------------------------------------ |
| 8.1% | 120 B |     3 | `Base.VersionNumber ←(several paths)– (GC root)`                                                             |
| 5.4% |  80 B |     2 | `Base.VersionNumber ←[7]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`  |
| 5.4% |  80 B |     2 | `Base.VersionNumber ←[10]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 2.7% |  40 B |     1 | `Base.VersionNumber ←[3512]– Memory{Any}`                                                                    |
| 2.7% |  40 B |     1 | `Base.VersionNumber ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                          |

##### `Base.Dict{UInt32, Nothing}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 80.0% | 1.13 KiB |    16 | `Base.Dict{UInt32, Nothing} ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                              |
|  5.0% |     72 B |     1 | `Base.Dict{UInt32, Nothing} ←[<unknown>]– Memory{Pair{String, Base.BinaryPlatforms.CPUID.ISA}} ←.ref.mem– Array{Pair{String, Base.BinaryPlatforms.CPUID.ISA}, 1} ←[13]– Memory{Array{Pair{String, Base.BinaryPlatforms.CPUID.ISA}, 1}} ←.vals– Base.Dict{String, Array{Pair{String, Base.BinaryPlatforms.CPUID.ISA}, 1}} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←(several paths)– (GC root)` |
|  5.0% |     72 B |     1 | `Base.Dict{UInt32, Nothing} ←[3]– Memory{Pair{String, Base.BinaryPlatforms.CPUID.ISA}} ←.ref.mem– Array{Pair{String, Base.BinaryPlatforms.CPUID.ISA}, 1} ←[8]– Memory{Array{Pair{String, Base.BinaryPlatforms.CPUID.ISA}, 1}} ←.vals– Base.Dict{String, Array{Pair{String, Base.BinaryPlatforms.CPUID.ISA}, 1}} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←(several paths)– (GC root)`          |
|  5.0% |     72 B |     1 | `Base.Dict{UInt32, Nothing} ←[5]– Memory{Pair{String, Base.BinaryPlatforms.CPUID.ISA}} ←.ref.mem– Array{Pair{String, Base.BinaryPlatforms.CPUID.ISA}, 1} ←[8]– Memory{Array{Pair{String, Base.BinaryPlatforms.CPUID.ISA}, 1}} ←.vals– Base.Dict{String, Array{Pair{String, Base.BinaryPlatforms.CPUID.ISA}, 1}} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←(several paths)– (GC root)`          |
|  5.0% |     72 B |     1 | `Base.Dict{UInt32, Nothing} ←[<unknown>]– Memory{Pair{String, Base.BinaryPlatforms.CPUID.ISA}} ←.ref.mem– Array{Pair{String, Base.BinaryPlatforms.CPUID.ISA}, 1} ←[8]– Memory{Array{Pair{String, Base.BinaryPlatforms.CPUID.ISA}, 1}} ←.vals– Base.Dict{String, Array{Pair{String, Base.BinaryPlatforms.CPUID.ISA}, 1}} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←(several paths)– (GC root)`  |

##### `Core.EvalInto`

|    % | Size | Nodes | Path                                                                                                                                                     |
| ---: | ---: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.4% | 32 B |     2 | `Core.EvalInto ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[2]– SimpleVector ←.bindings– Libdl ←(several paths)– (GC root)`         |
| 2.4% | 32 B |     2 | `Core.EvalInto ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[2]– SimpleVector ←.bindings– TOML ←(several paths)– (GC root)`          |
| 1.2% | 16 B |     1 | `Core.EvalInto ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[2]– SimpleVector ←.bindings– BlasFlag ←(several paths)– (GC root)`      |
| 1.2% | 16 B |     1 | `Core.EvalInto ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[2]– SimpleVector ←.bindings– MathConstants ←(several paths)– (GC root)` |
| 1.2% | 16 B |     1 | `Core.EvalInto ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[2]– SimpleVector ←.bindings– BaseDocs ←(several paths)– (GC root)`      |

##### `Base.IncludeInto`

|    % | Size | Nodes | Path                                                                                                                                                        |
| ---: | ---: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.4% | 32 B |     2 | `Base.IncludeInto ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[1]– SimpleVector ←.bindings– Libdl ←(several paths)– (GC root)`         |
| 2.4% | 32 B |     2 | `Base.IncludeInto ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[1]– SimpleVector ←.bindings– TOML ←(several paths)– (GC root)`          |
| 1.2% | 16 B |     1 | `Base.IncludeInto ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[1]– SimpleVector ←.bindings– BlasFlag ←(several paths)– (GC root)`      |
| 1.2% | 16 B |     1 | `Base.IncludeInto ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[1]– SimpleVector ←.bindings– MathConstants ←(several paths)– (GC root)` |
| 1.2% | 16 B |     1 | `Base.IncludeInto ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[1]– SimpleVector ←.bindings– BaseDocs ←(several paths)– (GC root)`      |

##### `Task`

|     % |  Size | Nodes | Path                                                                                                                                               |
| ----: | ----: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 33.3% | 232 B |     1 | `Task ← (GC root)`                                                                                                                                 |
| 33.3% | 232 B |     1 | `Task ←(several paths)– (GC root)`                                                                                                                 |
| 33.3% | 232 B |     1 | `Task ←.head– Base.IntrusiveLinkedList{Task} ←.waitq– Base.GenericCondition{Base.Threads.SpinLock} ←.donenotify– Task ←(several paths)– (GC root)` |

##### `Core.CodeInfo`

|      % |  Size | Nodes | Path                                                                                                                                                                                                                                                                                     |
| -----: | ----: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 136 B |     1 | `Core.CodeInfo ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |

##### `Core.ReturnNode`

|     % | Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                        |
| ----: | ---: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 33.3% | 16 B |     1 | `Core.ReturnNode ←[767]– Memory{Any}`                                                                                                                                                                                                                                                                                                                       |
| 33.3% | 16 B |     1 | `Core.ReturnNode ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                               |
| 33.3% | 16 B |     1 | `Core.ReturnNode ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.code– Core.CodeInfo ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |

##### `Core.SSAValue`

|     % | Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----: | ---: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 33.3% | 16 B |     1 | `Core.SSAValue ←.first– Pair{Any, Any} ←[835]– Memory{Any}`                                                                                                                                                                                                                                                                                                                                                       |
| 33.3% | 16 B |     1 | `Core.SSAValue ←.val– Core.ReturnNode ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.code– Core.CodeInfo ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task`                                  |
| 33.3% | 16 B |     1 | `Core.SSAValue ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.code– Core.CodeInfo ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |

##### `Core.MethodTable`

|      % | Size | Nodes | Path                                           |
| -----: | ---: | ----: | ---------------------------------------------- |
| 100.0% | 48 B |     1 | `Core.MethodTable ←(several paths)– (GC root)` |

##### `Core.UpsilonNode`

|     % | Size | Nodes | Path                                           |
| ----: | ---: | ----: | ---------------------------------------------- |
| 50.0% | 16 B |     1 | `Core.UpsilonNode ←[833]– Memory{Any}`         |
| 50.0% | 16 B |     1 | `Core.UpsilonNode ←(several paths)– (GC root)` |

##### `Core.AddrSpace{Core}`

|      % | Size | Nodes | Path                                               |
| -----: | ---: | ----: | -------------------------------------------------- |
| 100.0% |  9 B |     1 | `Core.AddrSpace{Core} ←(several paths)– (GC root)` |

### Retained size

Constructors with the most instance bytes, including nodes only the instances keep alive.

|     % |     Size | Instances | Constructor                                                             |
| ----: | -------: | --------: | ----------------------------------------------------------------------- |
| 44.4% | 60.4 MiB |    90,915 | `Core.CodeInstance`                                                     |
| 35.0% | 47.6 MiB |   322,597 | `SimpleVector`                                                          |
| 33.6% | 45.6 MiB |   113,154 | `Memory{Any}`                                                           |
| 22.7% | 30.9 MiB |    78,017 | `Core.MethodInstance`                                                   |
| 22.5% | 30.5 MiB |   185,957 | `Core.DebugInfo`                                                        |
| 15.6% | 21.2 MiB |    27,230 | `Method`                                                                |
| 12.1% | 16.4 MiB |   162,181 | `jl_datatype_t`                                                         |
| 10.1% | 13.7 MiB |         1 | `Core.MethodTable`                                                      |
|  9.9% | 13.4 MiB |       904 | `Core.TypeMapLevel`                                                     |
|  9.4% | 12.8 MiB |    31,552 | `Core.TypeMapEntry`                                                     |
|  9.2% | 12.5 MiB |   100,379 | `Array{Any, 1}`                                                         |
|  8.1% |   11 MiB |       105 | `jl_module_t`                                                           |
|  7.9% | 10.7 MiB |    32,451 | `Core.Binding`                                                          |
|  5.8% | 7.92 MiB |    59,717 | `Core.BindingPartition`                                                 |
|  4.0% | 5.45 MiB |         3 | `Task`                                                                  |
|  3.8% | 5.11 MiB |     3,004 | `Base.IdDict{Any, Any}`                                                 |
|  3.7% | 5.05 MiB |     2,778 | `Array{UInt64, 1}`                                                      |
|  3.7% | 5.01 MiB |     3,108 | `Memory{UInt64}`                                                        |
|  3.6% | 4.91 MiB |     2,925 | `Base.Docs.MultiDoc`                                                    |
|  3.5% | 4.82 MiB |         2 | `Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}}` |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Array

|     % |     Size | Instances | Constructor                                                               |
| ----: | -------: | --------: | ------------------------------------------------------------------------- |
| 35.0% | 47.6 MiB |   322,597 | `SimpleVector`                                                            |
| 33.6% | 45.6 MiB |   113,154 | `Memory{Any}`                                                             |
|  9.2% | 12.5 MiB |   100,379 | `Array{Any, 1}`                                                           |
|  3.7% | 5.05 MiB |     2,778 | `Array{UInt64, 1}`                                                        |
|  3.7% | 5.01 MiB |     3,108 | `Memory{UInt64}`                                                          |
|  3.5% | 4.82 MiB |         2 | `Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}}`   |
|  3.5% | 4.82 MiB |         1 | `Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1}` |
|  0.4% |  618 KiB |     3,679 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}}`                    |
|  0.4% |  525 KiB |     3,494 | `Memory{Symbol}`                                                          |
|  0.4% |  500 KiB |     9,087 | `Memory{UInt8}`                                                           |
|  0.2% |  293 KiB |        60 | `Memory{UInt16}`                                                          |
|  0.1% |  207 KiB |     2,925 | `Array{Type, 1}`                                                          |
|  0.1% |  185 KiB |         2 | `Array{Tuple{UInt64, UInt64, UInt64}, 1}`                                 |
|  0.1% |  185 KiB |         3 | `Memory{Tuple{UInt64, UInt64, UInt64}}`                                   |
|  0.1% |  164 KiB |     3,127 | `Array{Union{Nothing, Bool}, 1}`                                          |
|  0.1% |  141 KiB |       272 | `Memory{String}`                                                          |
|  0.1% |  139 KiB |     2,927 | `Memory{Type}`                                                            |
|  0.1% | 96.4 KiB |         2 | `Memory{Base.CachedTOMLDict}`                                             |
|  0.1% | 91.2 KiB |     3,128 | `Memory{Union{Nothing, Bool}}`                                            |
|  0.1% | 85.3 KiB |         1 | `Array{Tuple{Module, String}, 1}`                                         |

##### Code

|     % |     Size | Instances | Constructor           |
| ----: | -------: | --------: | --------------------- |
| 44.4% | 60.4 MiB |    90,915 | `Core.CodeInstance`   |
| 22.7% | 30.9 MiB |    78,017 | `Core.MethodInstance` |
| 22.5% | 30.5 MiB |   185,957 | `Core.DebugInfo`      |
| 15.6% | 21.2 MiB |    27,230 | `Method`              |
|  7.9% | 10.7 MiB |    32,451 | `Core.Binding`        |
|  0.8% | 1.06 MiB |    32,451 | `GlobalRef`           |
|  0.1% |  181 KiB |     1,886 | `Expr`                |
| <0.1% | 12.3 KiB |       524 | `LineNumberNode`      |
| <0.1% | 4.86 KiB |       299 | `QuoteNode`           |
| <0.1% |    508 B |         1 | `Core.CodeInfo`       |
| <0.1% |     64 B |         3 | `Core.ReturnNode`     |
| <0.1% |     48 B |         3 | `Core.SSAValue`       |
| <0.1% |     32 B |         2 | `Core.UpsilonNode`    |

##### Internal

|     % |     Size | Instances | Constructor            |
| ----: | -------: | --------: | ---------------------- |
| 12.1% | 16.4 MiB |   162,181 | `jl_datatype_t`        |
| 10.1% | 13.7 MiB |         1 | `Core.MethodTable`     |
|  9.9% | 13.4 MiB |       904 | `Core.TypeMapLevel`    |
|  9.4% | 12.8 MiB |    31,552 | `Core.TypeMapEntry`    |
|  8.1% |   11 MiB |       105 | `jl_module_t`          |
|  4.0% | 5.45 MiB |         3 | `Task`                 |
|  3.2% | 4.35 MiB |     9,991 | `Core.TypeName`        |
|  2.5% | 3.37 MiB |    21,095 | `UnionAll`             |
|  0.9% | 1.26 MiB |    14,696 | `Union`                |
|  0.4% |  578 KiB |    11,383 | `TypeVar`              |
|  0.1% | 90.9 KiB |       690 | `Core.PartialStruct`   |
| <0.1% | 57.7 KiB |     1,660 | `Core.TypeofVararg`    |
| <0.1% | 36.8 KiB |     2,269 | `Core.Const`           |
| <0.1% |      9 B |         1 | `Core.AddrSpace{Core}` |

##### Object

|     % |     Size | Instances | Constructor                                                                                                                                                                       |
| ----: | -------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  5.8% | 7.92 MiB |    59,717 | `Core.BindingPartition`                                                                                                                                                           |
|  3.8% | 5.11 MiB |     3,004 | `Base.IdDict{Any, Any}`                                                                                                                                                           |
|  3.6% | 4.91 MiB |     2,925 | `Base.Docs.MultiDoc`                                                                                                                                                              |
|  2.6% | 3.52 MiB |     3,414 | `Base.Docs.DocStr`                                                                                                                                                                |
|  1.3% | 1.76 MiB |     3,705 | `Base.Dict{Symbol, Any}`                                                                                                                                                          |
|  0.6% |  884 KiB |    14,864 | `<foreign memory - malloc>`                                                                                                                                                       |
|  0.6% |  793 KiB |         1 | `Core.MethodCache`                                                                                                                                                                |
|  0.1% |  147 KiB |     6,280 | `Base.Docs.Binding`                                                                                                                                                               |
|  0.1% |  103 KiB |         1 | `Base.TOMLCache{nothing}`                                                                                                                                                         |
|  0.1% | 97.8 KiB |         1 | `Base.Dict{String, Base.CachedTOMLDict}`                                                                                                                                          |
|  0.1% | 97.8 KiB |       140 | `Base.Dict{String, Any}`                                                                                                                                                          |
|  0.1% | 95.9 KiB |         9 | `Base.CachedTOMLDict`                                                                                                                                                             |
|  0.1% | 70.7 KiB |         1 | `Base.Dict{Symbol, Base.Docs.DocStr}`                                                                                                                                             |
| <0.1% | 57.2 KiB |       429 | `Base.Compiler.AnalysisResults`                                                                                                                                                   |
| <0.1% | 47.2 KiB |       428 | `Base.Compiler.EscapeAnalysis.ArgEscapeCache`                                                                                                                                     |
| <0.1% | 45.4 KiB |         1 | `Base.Dict{String, UInt16}`                                                                                                                                                       |
| <0.1% | 44.1 KiB |         1 | `Base.Dict{UInt16, String}`                                                                                                                                                       |
| <0.1% |   25 KiB |         1 | `NamedTuple{(:default, :current, :lock), Tuple{Base.Dict{Symbol, StyledStrings.Face}, Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}}, Base.ReentrantLock}}` |
| <0.1% | 24.9 KiB |         2 | `Base.Dict{Symbol, StyledStrings.Face}`                                                                                                                                           |
| <0.1% |   23 KiB |       426 | `Core.InterConditional`                                                                                                                                                           |

#### Retainer paths

Retainer paths with the largest contribution to each constructor's retained size.

##### `Core.CodeInstance`

|     % |     Size |  Nodes | Path                                                                                                   |
| ----: | -------: | -----: | ------------------------------------------------------------------------------------------------------ |
| 84.0% | 50.7 MiB | 83,417 | `Core.CodeInstance ←(several paths)– (GC root)`                                                        |
| 14.9% | 8.97 MiB | 42,260 | `Core.DebugInfo ←(several Core.CodeInstance paths)– (GC root)`                                         |
|  0.8% |  520 KiB |  2,236 | `Core.CodeInstance ←.next– Core.CodeInstance ←(several paths)– (GC root)`                              |
|  0.5% |  333 KiB |  2,509 | `Core.CodeInstance ←.cache– Core.MethodInstance ←.unspecialized– Method ←(several paths)– (GC root)`   |
|  0.1% | 73.9 KiB |    360 | `Core.CodeInstance ←.cache– Core.MethodInstance ←.specializations– Method ←(several paths)– (GC root)` |

##### `SimpleVector`

|     % |     Size |  Nodes | Path                                                                                              |
| ----: | -------: | -----: | ------------------------------------------------------------------------------------------------- |
| 13.3% | 6.32 MiB | 18,442 | `SimpleVector ←.edges– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)` |
| 11.1% | 5.27 MiB | 23,922 | `Core.CodeInstance ←(several SimpleVector paths)– (GC root)`                                      |
|  9.3% | 4.44 MiB | 66,425 | `SimpleVector ←.edges– Core.CodeInstance ←(several paths)– (GC root)`                             |
|  8.6% | 4.08 MiB | 21,381 | `Core.MethodInstance ←(several SimpleVector paths)– (GC root)`                                    |
|  7.9% | 3.76 MiB | 29,486 | `SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                |

##### `Memory{Any}`

|     % |     Size |  Nodes | Path                                                                                                |
| ----: | -------: | -----: | --------------------------------------------------------------------------------------------------- |
| 24.3% | 11.1 MiB |      1 | `Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`        |
| 19.4% | 8.85 MiB |  9,546 | `Core.CodeInstance ←(several Memory{Any} paths)– (GC root)`                                         |
| 15.5% | 7.05 MiB | 68,550 | `Memory{Any} ←.ref.mem– Array{Any, 1} ←.backedges– Core.MethodInstance ←(several paths)– (GC root)` |
| 10.9% | 4.99 MiB |  7,569 | `Method ←(several Memory{Any} paths)– (GC root)`                                                    |
|  4.3% | 1.97 MiB |  6,419 | `Core.DebugInfo ←(several Memory{Any} paths)– (GC root)`                                            |

##### `Core.MethodInstance`

|     % |     Size |  Nodes | Path                                                                        |
| ----: | -------: | -----: | --------------------------------------------------------------------------- |
| 47.7% | 14.7 MiB | 73,872 | `Core.MethodInstance ←(several paths)– (GC root)`                           |
| 43.1% | 13.3 MiB | 21,866 | `Core.CodeInstance ←(several Core.MethodInstance paths)– (GC root)`         |
|  6.3% | 1.93 MiB |  8,837 | `Core.DebugInfo ←(several Core.MethodInstance paths)– (GC root)`            |
|  1.5% |  470 KiB |  2,509 | `Core.MethodInstance ←.unspecialized– Method ←(several paths)– (GC root)`   |
|  0.3% |   96 KiB |    366 | `Core.MethodInstance ←.specializations– Method ←(several paths)– (GC root)` |

##### `Core.DebugInfo`

|     % |     Size |  Nodes | Path                                                                                                                   |
| ----: | -------: | -----: | ---------------------------------------------------------------------------------------------------------------------- |
| 61.9% | 18.9 MiB | 36,270 | `Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                            |
| 33.5% | 10.2 MiB | 54,350 | `Core.DebugInfo ←(several paths)– (GC root)`                                                                           |
|  3.6% |  1.1 MiB |  9,978 | `Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                |
|  2.3% |  733 KiB |  5,492 | `Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)` |
|  1.9% |  602 KiB |  1,487 | `Core.DebugInfo ←[3]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                |

##### `Method`

|     % |     Size |  Nodes | Path                                                                                                                                                                   |
| ----: | -------: | -----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 61.6% | 13.1 MiB | 16,249 | `Method ←(several paths)– (GC root)`                                                                                                                                   |
|  0.6% |  133 KiB |    174 | `Method ←(several paths)– Core.MethodTable ←(several paths)– (GC root)`                                                                                                |
|  0.4% | 76.8 KiB |    311 | `Core.CodeInstance ←(several Method paths)– (GC root)`                                                                                                                 |
|  0.3% | 58.9 KiB |     30 | `Method ←(several paths)– Core.TypeMapLevel ←[2087]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                       |
|  0.2% | 39.6 KiB |     74 | `Method ←(several paths)– Memory{Any} ←.name1– Core.TypeMapLevel ←[24747]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |

##### `jl_datatype_t`

|     % |     Size |  Nodes | Path                                                                          |
| ----: | -------: | -----: | ----------------------------------------------------------------------------- |
| 57.2% | 9.36 MiB | 92,479 | `jl_datatype_t ←(several paths)– (GC root)`                                   |
| 10.1% | 1.66 MiB | 15,199 | `jl_datatype_t ←.specTypes– Core.MethodInstance ←(several paths)– (GC root)`  |
|  4.0% |  675 KiB |  3,058 | `jl_datatype_t ←.body– UnionAll ←(several paths)– (GC root)`                  |
|  3.4% |  567 KiB |  6,596 | `jl_datatype_t ←.Typeofwrapper– Core.TypeName ←(several paths)– (GC root)`    |
|  1.0% |  170 KiB |    667 | `jl_datatype_t ←.body– UnionAll ←.body– UnionAll ←(several paths)– (GC root)` |

##### `Core.MethodTable`

|      % |     Size | Nodes | Path                                           |
| -----: | -------: | ----: | ---------------------------------------------- |
| 100.0% | 13.7 MiB |     1 | `Core.MethodTable ←(several paths)– (GC root)` |

##### `Core.TypeMapLevel`

|     % |     Size | Nodes | Path                                                                                                                                                                   |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 94.1% | 12.6 MiB |     1 | `Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                               |
|  7.2% |  991 KiB |     1 | `Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                               |
|  7.2% |  991 KiB |     1 | `Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|  4.6% |  628 KiB |     1 | `Core.TypeMapLevel ←.cache– Core.MethodCache ←.cache– Core.MethodTable ←(several paths)– (GC root)`                                                                    |
|  1.0% |  131 KiB |   170 | `Method ←(several Core.TypeMapLevel paths)– Core.MethodTable ←(several paths)– (GC root)`                                                                              |

##### `Core.TypeMapEntry`

|    % |     Size | Nodes | Path                                                                                                                                                                         |
| ---: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.0% |  131 KiB |   170 | `Method ←(several Core.TypeMapEntry paths)– Core.MethodTable ←(several paths)– (GC root)`                                                                                    |
| 0.4% | 58.9 KiB |    30 | `Method ←(several Core.TypeMapEntry paths)– Core.TypeMapLevel ←[2087]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`           |
| 0.4% | 50.4 KiB |     1 | `Core.TypeMapEntry ←.list– Core.TypeMapLevel ←[13201]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                           |
| 0.3% | 45.6 KiB |     1 | `Core.TypeMapEntry ←[11365]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                     |
| 0.3% | 43.7 KiB |     1 | `Core.TypeMapEntry ←.next– Core.TypeMapEntry ←.list– Core.TypeMapLevel ←[13201]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |

##### `Array{Any, 1}`

|     % |     Size |  Nodes | Path                                                                                                                                       |
| ----: | -------: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 68.7% | 8.62 MiB | 68,550 | `Array{Any, 1} ←.backedges– Core.MethodInstance ←(several paths)– (GC root)`                                                               |
| 17.2% | 2.16 MiB | 14,265 | `Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                                                |
|  2.9% |  368 KiB |  3,641 | `Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  1.4% |  177 KiB |  1,671 | `Array{Any, 1} ←.backedges– Core.Binding ←(several paths)– (GC root)`                                                                      |
|  0.4% | 46.2 KiB |      2 | `Array{Any, 1} ←.<binding>– Base ←(several paths)– (GC root)`                                                                              |

##### `jl_module_t`

|     % |     Size | Nodes | Path                                                   |
| ----: | -------: | ----: | ------------------------------------------------------ |
| 95.3% | 10.5 MiB |   105 | `jl_module_t ←(several paths)– (GC root)`              |
|  4.6% |  522 KiB | 2,330 | `Core.Binding ←(several jl_module_t paths)– (GC root)` |
| <0.1% | 2.59 KiB |   166 | `Int64 ←(several jl_module_t paths)– (GC root)`        |
| <0.1% |  1.3 KiB |     4 | `<redacted> ←(several jl_module_t paths)– (GC root)`   |
| <0.1% | 1.13 KiB |     3 | `UnionAll ←(several jl_module_t paths)– (GC root)`     |

##### `Core.Binding`

|     % |     Size | Nodes | Path                                                                                      |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------- |
| 17.9% | 1.91 MiB |     1 | `Core.Binding ←[7956]– SimpleVector ←.bindings– Base ←(several paths)– (GC root)`         |
|  7.9% |  868 KiB | 3,667 | `Core.Binding ←(several paths)– (GC root)`                                                |
|  5.3% |  577 KiB |     1 | `Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)` |
|  2.1% |  235 KiB |     1 | `Core.Binding ←[21]– SimpleVector ←.bindings– Dates ←(several paths)– (GC root)`          |
|  1.9% |  205 KiB |     1 | `Core.Binding ←[105]– SimpleVector ←.bindings– BaseDocs ←(several paths)– (GC root)`      |

##### `Core.BindingPartition`

|     % |     Size | Nodes | Path                                                                                                                          |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------- |
| 24.1% | 1.91 MiB |     1 | `Core.BindingPartition ←.partitions– Core.Binding ←[7956]– SimpleVector ←.bindings– Base ←(several paths)– (GC root)`         |
|  7.1% |  577 KiB |     1 | `Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)` |
|  5.0% |  404 KiB | 3,666 | `Core.BindingPartition ←.partitions– Core.Binding ←(several paths)– (GC root)`                                                |
|  2.9% |  235 KiB |     1 | `Core.BindingPartition ←.partitions– Core.Binding ←[21]– SimpleVector ←.bindings– Dates ←(several paths)– (GC root)`          |
|  2.8% |  227 KiB | 3,506 | `Core.BindingPartition ←.next– Core.BindingPartition ←.partitions– Core.Binding ←(several paths)– (GC root)`                  |

##### `Task`

|      % |     Size | Nodes | Path                                                                                                                                               |
| -----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 5.45 MiB |     1 | `Task ← (GC root)`                                                                                                                                 |
|  <0.1% |    624 B |     1 | `Task ←(several paths)– (GC root)`                                                                                                                 |
|  <0.1% |    312 B |     1 | `Task ←.head– Base.IntrusiveLinkedList{Task} ←.waitq– Base.GenericCondition{Base.Threads.SpinLock} ←.donenotify– Task ←(several paths)– (GC root)` |

##### `Base.IdDict{Any, Any}`

|     % |     Size | Nodes | Path                                                                                                                                                               |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 37.4% | 1.91 MiB |     1 | `Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[7956]– SimpleVector ←.bindings– Base ←(several paths)– (GC root)`         |
| 11.0% |  577 KiB |     1 | `Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)` |
|  4.5% |  234 KiB |     1 | `Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[21]– SimpleVector ←.bindings– Dates ←(several paths)– (GC root)`          |
|  3.9% |  204 KiB |     1 | `Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[105]– SimpleVector ←.bindings– BaseDocs ←(several paths)– (GC root)`      |
|  3.7% |  194 KiB |     1 | `Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[3223]– SimpleVector ←.bindings– Compiler ←(several paths)– (GC root)`     |

##### `Array{UInt64, 1}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                           |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 66.8% | 3.37 MiB |     7 | `Array{UInt64, 1} ←[<unknown>]– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |
|  9.5% |  493 KiB |     1 | `Array{UInt64, 1} ←[1]– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task`         |
|  9.5% |  493 KiB |     1 | `Array{UInt64, 1} ←[4]– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task`         |
|  9.5% |  493 KiB |     1 | `Array{UInt64, 1} ←[7]– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task`         |
|  2.2% |  115 KiB | 1,425 | `Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                           |

##### `Memory{UInt64}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 67.3% | 3.37 MiB |     7 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←[<unknown>]– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |
|  9.6% |  493 KiB |     1 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←[7]– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task`         |
|  9.6% |  493 KiB |     1 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←[4]– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task`         |
|  9.6% |  493 KiB |     1 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←[1]– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task`         |
|  1.6% | 81.3 KiB | 1,425 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                           |

##### `Base.Docs.MultiDoc`

|    % |     Size | Nodes | Path                                                                                                                                                                                                             |
| ---: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.3% | 14.1 KiB |     1 | `Base.Docs.MultiDoc ←[6087]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[7956]– SimpleVector ←.bindings– Base ←(several paths)– (GC root)`         |
| 0.2% | 11.5 KiB |     1 | `Base.Docs.MultiDoc ←[571]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)`  |
| 0.2% | 11.1 KiB |     1 | `Base.Docs.MultiDoc ←[1483]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)` |
| 0.2% | 9.66 KiB |     1 | `Base.Docs.MultiDoc ←[79]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[21]– SimpleVector ←.bindings– Dates ←(several paths)– (GC root)`            |
| 0.2% | 9.35 KiB |     1 | `Base.Docs.MultiDoc ←[3163]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[7956]– SimpleVector ←.bindings– Base ←(several paths)– (GC root)`         |

##### `Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}}`

|      % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                            |
| -----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.82 MiB |     1 | `Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.ref.mem– Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |
|  <0.1% |     24 B |     1 | `Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←.instance– Memory{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}} ←(several paths)– (GC root)`                                                                                                                                                           |

##### `Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1}`

|      % |     Size | Nodes | Path                                                                                                                                                                                                                                                           |
| -----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 4.82 MiB |     1 | `Array{JSON3.Object{Base.CodeUnits{UInt8, String}, Array{UInt64, 1}}, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |

##### `Core.TypeName`

|     % |     Size | Nodes | Path                                                                            |
| ----: | -------: | ----: | ------------------------------------------------------------------------------- |
| 99.8% | 4.34 MiB | 9,940 | `Core.TypeName ←(several paths)– (GC root)`                                     |
| <0.1% |    384 B |     1 | `Core.TypeName ←.name– Core.TypeMapEntry ←(several paths)– (GC root)`           |
| <0.1% |    272 B |     1 | `Core.TypeName ←.name– Core.TypeMapLevel ←(several paths)– (GC root)`           |
| <0.1% |    240 B |     1 | `Core.TypeName ←.name– Union ←(several paths)– (GC root)`                       |
| <0.1% |    208 B |     1 | `Core.TypeName ←.name– Base.Terminals.UnixTerminal ←(several paths)– (GC root)` |

##### `Base.Docs.DocStr`

|    % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                |
| ---: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.4% | 13.7 KiB |     1 | `Base.Docs.DocStr ←[17]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.docs– Base.Docs.MultiDoc ←[6087]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[7956]– SimpleVector ←.bindings– Base ←(several paths)– (GC root)`    |
| 0.2% |  6.7 KiB |     7 | `Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[7956]– SimpleVector ←.bindings– Base ←(several paths)– (GC root)`                                                                     |
| 0.2% | 6.22 KiB |     1 | `Base.Docs.DocStr ←[17]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.docs– Base.Docs.MultiDoc ←[3]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[169]– SimpleVector ←.bindings– Threads ←(several paths)– (GC root)`     |
| 0.2% | 5.67 KiB |     1 | `Base.Docs.DocStr ←[29]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.docs– Base.Docs.MultiDoc ←[309]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[3223]– SimpleVector ←.bindings– Compiler ←(several paths)– (GC root)` |
| 0.1% | 5.17 KiB |     7 | `Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[21]– SimpleVector ←.bindings– Dates ←(several paths)– (GC root)`                                                                      |

##### `UnionAll`

|     % |     Size | Nodes | Path                                                                                      |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------- |
| 36.8% | 1.24 MiB | 4,865 | `UnionAll ←(several paths)– (GC root)`                                                    |
| 10.3% |  356 KiB | 1,214 | `UnionAll ←.body– UnionAll ←(several paths)– (GC root)`                                   |
|  3.4% |  118 KiB |   410 | `UnionAll ←.body– UnionAll ←.body– UnionAll ←(several paths)– (GC root)`                  |
|  1.8% | 63.8 KiB |   317 | `UnionAll ←.specTypes– Core.MethodInstance ←(several paths)– (GC root)`                   |
|  1.7% | 57.6 KiB |   174 | `UnionAll ←.body– UnionAll ←.body– UnionAll ←.body– UnionAll ←(several paths)– (GC root)` |

##### `Base.Dict{Symbol, Any}`

|    % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                                |
| ---: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.2% | 3.77 KiB |     7 | `Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[21]– SimpleVector ←.bindings– Dates ←(several paths)– (GC root)`                                                                       |
| 0.2% | 3.15 KiB |     7 | `Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[7956]– SimpleVector ←.bindings– Base ←(several paths)– (GC root)`                                                                      |
| 0.1% | 2.69 KiB |   172 | `Int64 ←(several Base.Dict{Symbol, Any} paths)– (GC root)`                                                                                                                                                                                                                                                          |
| 0.1% | 1.81 KiB |     4 | `Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[51]– SimpleVector ←.bindings– MathConstants ←(several paths)– (GC root)`                                                               |
| 0.1% | 1.38 KiB |     1 | `Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←[29]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.docs– Base.Docs.MultiDoc ←[29]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[110]– SimpleVector ←.bindings– StackTraces ←(several paths)– (GC root)` |

##### `Union`

|     % |     Size | Nodes | Path                                                                        |
| ----: | -------: | ----: | --------------------------------------------------------------------------- |
| 14.1% |  181 KiB | 4,413 | `Union ←.rettype– Core.CodeInstance ←(several paths)– (GC root)`            |
|  4.1% | 52.4 KiB |   756 | `Union ←.b– Union ←.rettype– Core.CodeInstance ←(several paths)– (GC root)` |
|  4.0% | 51.3 KiB | 1,356 | `Union ←(several paths)– (GC root)`                                         |
|  2.3% | 29.3 KiB |    22 | `Union ←.body– UnionAll ←(several paths)– (GC root)`                        |
|  1.7% | 22.4 KiB |    13 | `Union ←.b– Union ←.body– UnionAll ←(several paths)– (GC root)`             |

##### `GlobalRef`

|     % |    Size | Nodes | Path                                                                                                              |
| ----: | ------: | ----: | ----------------------------------------------------------------------------------------------------------------- |
| 10.5% | 114 KiB | 3,652 | `GlobalRef ←.globalref– Core.Binding ←(several paths)– (GC root)`                                                 |
| <0.1% |   480 B |    15 | `GlobalRef ←(several paths)– (GC root)`                                                                           |
| <0.1% |    79 B |     2 | `GlobalRef ←.globalref– Core.Binding ←[33]– SimpleVector ←.bindings– TOML ←(several paths)– (GC root)`            |
| <0.1% |    79 B |     1 | `GlobalRef ←.globalref– Core.Binding ←[140]– SimpleVector ←.bindings– ReinferUtils ←(several paths)– (GC root)`   |
| <0.1% |    79 B |     1 | `GlobalRef ←.globalref– Core.Binding ←[302]– SimpleVector ←.bindings– Precompilation ←(several paths)– (GC root)` |

##### `<foreign memory - malloc>`

|     % |     Size | Nodes | Path                                                                                                                                               |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 20.9% |  185 KiB |     2 | `<foreign memory - malloc> ← Memory{Tuple{UInt64, UInt64, UInt64}} ←.ref.mem– Array{Tuple{UInt64, UInt64, UInt64}, 1} ←(several paths)– (GC root)` |
| 19.7% |  175 KiB | 4,716 | `<foreign memory - malloc> ← Memory{UInt8} ←.speckeyset– Method ←(several paths)– (GC root)`                                                       |
|  8.4% |   74 KiB |    17 | `<foreign memory - malloc> ← Memory{UInt16} ←.speckeyset– Method ←(several paths)– (GC root)`                                                      |
|  7.2% |   64 KiB |     1 | `<foreign memory - malloc> ← Memory{UInt16} ←.bindingkeyset– Base ←(several paths)– (GC root)`                                                     |
|  2.8% | 24.9 KiB |   796 | `<foreign memory - malloc> ← Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– (GC root)`                         |

##### `Core.MethodCache`

|      % |    Size | Nodes | Path                                                                     |
| -----: | ------: | ----: | ------------------------------------------------------------------------ |
| 100.0% | 793 KiB |     1 | `Core.MethodCache ←.cache– Core.MethodTable ←(several paths)– (GC root)` |

##### `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}}`

|     % |     Size | Nodes | Path                                                                                                                                                                                            |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 92.3% |  571 KiB | 3,641 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                           |
|  4.8% | 29.7 KiB |   551 | `Array{Union{Nothing, Bool}, 1} ←(several Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} paths)– (GC root)`                                                                               |
|  1.8% | 11.3 KiB |   702 | `Core.Const ←(several Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} paths)– (GC root)`                                                                                                   |
|  0.2% | 1.44 KiB |     8 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←.cache– Core.MethodInstance ←[0]– SimpleVector ←.specializations– Method ←(several paths)– (GC root)` |
|  0.2% | 1.05 KiB |     6 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←.cache– Core.MethodInstance ←[1]– SimpleVector ←.specializations– Method ←(several paths)– (GC root)` |

##### `TypeVar`

|     % |     Size | Nodes | Path                                                                                        |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------- |
| 17.1% | 98.7 KiB | 2,989 | `TypeVar ←.var– UnionAll ←(several paths)– (GC root)`                                       |
|  6.9% | 40.1 KiB | 1,110 | `TypeVar ←(several paths)– (GC root)`                                                       |
|  4.9% | 28.4 KiB |   717 | `TypeVar ←.var– UnionAll ←.body– UnionAll ←(several paths)– (GC root)`                      |
|  1.7% | 9.86 KiB |   207 | `TypeVar ←.var– UnionAll ←.body– UnionAll ←.body– UnionAll ←(several paths)– (GC root)`     |
|  1.5% | 8.68 KiB |   253 | `TypeVar ←[0]– SimpleVector ←.sparam_vals– Core.MethodInstance ←(several paths)– (GC root)` |

##### `Memory{Symbol}`

|    % |     Size | Nodes | Path                                                                                                                                                                       |
| ---: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.4% | 2.02 KiB |     1 | `Memory{Symbol} ←.keys– Base.Dict{Symbol, Nothing} ←.dict– Base.Set{Symbol} ←.value– Core.Binding ←[79]– SimpleVector ←.bindings– CoreLogging ←(several paths)– (GC root)` |
| 0.4% | 2.02 KiB |     1 | `Memory{Symbol} ←.keys– Base.Dict{Symbol, Base.Docs.DocStr} ←(several paths)– (GC root)`                                                                                   |
| 0.3% | 1.62 KiB |     5 | `Memory{Symbol} ←.keys– Base.Dict{Symbol, Nothing} ←.dict– Base.Set{Symbol} ←(several paths)– (GC root)`                                                                   |
| 0.3% | 1.32 KiB |     3 | `Memory{Symbol} ←.keys– Base.Dict{Symbol, Symbol} ←(several paths)– (GC root)`                                                                                             |
| 0.3% | 1.32 KiB |     3 | `Memory{Symbol} ←.vals– Base.Dict{Symbol, Symbol} ←(several paths)– (GC root)`                                                                                             |

##### `Memory{UInt8}`

|     % |     Size | Nodes | Path                                                                                        |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------- |
| 63.2% |  316 KiB | 5,046 | `Memory{UInt8} ←.speckeyset– Method ←(several paths)– (GC root)`                            |
|  0.8% | 4.02 KiB |     1 | `Memory{UInt8} ←.slots– Base.Dict{String, UInt16} ←(several paths)– (GC root)`              |
|  0.8% | 4.02 KiB |     1 | `Memory{UInt8} ←.slots– Base.Dict{UInt16, String} ←(several paths)– (GC root)`              |
|  0.3% | 1.42 KiB |     7 | `Memory{UInt8} ←.ref.mem– Array{UInt8, 1} ←.ios– Base.IOStream ←(several paths)– (GC root)` |
|  0.2% | 1.02 KiB |     1 | `Memory{UInt8} ←.slots– Base.Dict{Char, Base.JuliaSyntax.Kind} ←(several paths)– (GC root)` |

##### `Memory{UInt16}`

|     % |     Size | Nodes | Path                                                                        |
| ----: | -------: | ----: | --------------------------------------------------------------------------- |
| 31.3% | 91.6 KiB |    25 | `Memory{UInt16} ←.speckeyset– Method ←(several paths)– (GC root)`           |
| 21.8% |   64 KiB |     1 | `Memory{UInt16} ←.bindingkeyset– Base ←(several paths)– (GC root)`          |
|  5.5% |   16 KiB |     1 | `Memory{UInt16} ← (GC root)`                                                |
|  5.5% |   16 KiB |     1 | `Memory{UInt16} ←.bindingkeyset– LinearAlgebra ←(several paths)– (GC root)` |
|  5.5% |   16 KiB |     1 | `Memory{UInt16} ←.bindingkeyset– Compiler ←(several paths)– (GC root)`      |

##### `Array{Type, 1}`

|    % |  Size | Nodes | Path                                                                                                                                                                                                                                     |
| ---: | ----: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.1% | 120 B |     1 | `Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[379]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[105]– SimpleVector ←.bindings– BaseDocs ←(several paths)– (GC root)`       |
| 0.1% | 120 B |     1 | `Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[1551]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)` |
| 0.1% | 120 B |     1 | `Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[1483]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)` |
| 0.1% | 120 B |     1 | `Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[721]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)`  |
| 0.1% | 120 B |     1 | `Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[703]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)`  |

##### `Array{Tuple{UInt64, UInt64, UInt64}, 1}`

|      % |    Size | Nodes | Path                                                                  |
| -----: | ------: | ----: | --------------------------------------------------------------------- |
| 100.0% | 185 KiB |     2 | `Array{Tuple{UInt64, UInt64, UInt64}, 1} ←(several paths)– (GC root)` |

##### `Memory{Tuple{UInt64, UInt64, UInt64}}`

|      % |    Size | Nodes | Path                                                                                                                   |
| -----: | ------: | ----: | ---------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 185 KiB |     2 | `Memory{Tuple{UInt64, UInt64, UInt64}} ←.ref.mem– Array{Tuple{UInt64, UInt64, UInt64}, 1} ←(several paths)– (GC root)` |
|  <0.1% |    24 B |     1 | `Memory{Tuple{UInt64, UInt64, UInt64}} ←.instance– Memory{Tuple{UInt64, UInt64, UInt64}} ←(several paths)– (GC root)`  |

##### `Expr`

|    % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.5% | 6.33 KiB |    31 | `Expr ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                                           |
| 3.4% | 6.16 KiB |    19 | `Expr ←[4]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                                           |
| 3.0% | 5.46 KiB |    17 | `Expr ←[8]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                                           |
| 2.8% | 5.05 KiB |     1 | `Expr ←[21]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task`                                                         |
| 2.7% | 4.86 KiB |     1 | `Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[21]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |

##### `Array{Union{Nothing, Bool}, 1}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                |
| ----: | -------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 71.3% |  117 KiB | 2,256 | `Array{Union{Nothing, Bool}, 1} ←.[0]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                         |
| 18.1% | 29.7 KiB |   551 | `Array{Union{Nothing, Bool}, 1} ←(several paths)– (GC root)`                                                                                                                                                                        |
|  6.4% | 10.5 KiB |   202 | `Array{Union{Nothing, Bool}, 1} ←.undefs– Core.PartialStruct ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  0.9% | 1.45 KiB |    26 | `Array{Union{Nothing, Bool}, 1} ←.undefs– Core.PartialStruct ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  0.7% | 1.22 KiB |    18 | `Array{Union{Nothing, Bool}, 1} ←.undefs– Core.PartialStruct ←.thentype– Core.InterConditional ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                      |

##### `Base.Docs.Binding`

|     % |  Size | Nodes | Path                                                                                                                                                                                                                                                                                              |
| ----: | ----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  0.1% | 168 B |     7 | `Base.Docs.Binding ←[5]– Memory{Any} ←.vals– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[21]– SimpleVector ←.bindings– Dates ←(several paths)– (GC root)`         |
|  0.1% | 168 B |     7 | `Base.Docs.Binding ←[5]– Memory{Any} ←.vals– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[7956]– SimpleVector ←.bindings– Base ←(several paths)– (GC root)`        |
|  0.1% |  96 B |     4 | `Base.Docs.Binding ←[5]– Memory{Any} ←.vals– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[51]– SimpleVector ←.bindings– MathConstants ←(several paths)– (GC root)` |
| <0.1% |  72 B |     3 | `Base.Docs.Binding ←[5]– Memory{Any} ←.vals– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[548]– SimpleVector ←.bindings– Filesystem ←(several paths)– (GC root)`   |
| <0.1% |  48 B |     2 | `Base.Docs.Binding ←[5]– Memory{Any} ←.vals– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←(several paths)– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[3223]– SimpleVector ←.bindings– Compiler ←(several paths)– (GC root)`    |

##### `Memory{String}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                 |
| ----: | -------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 23.6% | 33.3 KiB |     1 | `Memory{String} ←.keys– Base.Dict{String, UInt16} ←(several paths)– (GC root)`                                                                                                                                                                                       |
| 22.7% |   32 KiB |     1 | `Memory{String} ←.vals– Base.Dict{UInt16, String} ←(several paths)– (GC root)`                                                                                                                                                                                       |
|  9.2% |   13 KiB |     1 | `Memory{String} ←.vals– Base.Dict{Union{Int64, Symbol}, String} ←(several paths)– (GC root)`                                                                                                                                                                         |
|  6.7% | 9.42 KiB |   811 | `<redacted> ←(several Memory{String} paths)– (GC root)`                                                                                                                                                                                                              |
|  2.6% | 3.74 KiB |     1 | `Memory{String} ←.keys– Base.Dict{String, Any} ←[7]– Memory{Any} ←.vals– Base.Dict{String, Any} ←.d– Base.CachedTOMLDict ←[52]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |

##### `Memory{Type}`

|    % |  Size | Nodes | Path                                                                                                                                                                                                                                                             |
| ---: | ----: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.2% | 280 B |     1 | `Memory{Type} ←.vals– Base.Dict{Char, Type} ←(several paths)– (GC root)`                                                                                                                                                                                         |
| 0.1% |  96 B |     1 | `Memory{Type} ←.ref.mem– Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[379]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[105]– SimpleVector ←.bindings– BaseDocs ←(several paths)– (GC root)`       |
| 0.1% |  96 B |     1 | `Memory{Type} ←.ref.mem– Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[1551]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)` |
| 0.1% |  96 B |     1 | `Memory{Type} ←.ref.mem– Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[1483]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)` |
| 0.1% |  96 B |     1 | `Memory{Type} ←.ref.mem– Array{Type, 1} ←.order– Base.Docs.MultiDoc ←[721]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[269]– SimpleVector ←.bindings– LinearAlgebra ←(several paths)– (GC root)`  |

##### `Base.TOMLCache{nothing}`

|      % |    Size | Nodes | Path                                                  |
| -----: | ------: | ----: | ----------------------------------------------------- |
| 100.0% | 103 KiB |     1 | `Base.TOMLCache{nothing} ←(several paths)– (GC root)` |

##### `Base.Dict{String, Base.CachedTOMLDict}`

|      % |     Size | Nodes | Path                                                                                              |
| -----: | -------: | ----: | ------------------------------------------------------------------------------------------------- |
| 100.0% | 97.8 KiB |     1 | `Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |

##### `Base.Dict{String, Any}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                          |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 82.1% | 80.3 KiB |     1 | `Base.Dict{String, Any} ←.d– Base.CachedTOMLDict ←[52]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)`                                                  |
| 80.5% | 78.8 KiB |     1 | `Base.Dict{String, Any} ←[7]– Memory{Any} ←.vals– Base.Dict{String, Any} ←.d– Base.CachedTOMLDict ←[52]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |
|  2.8% | 2.77 KiB |     1 | `Base.Dict{String, Any} ←.d– Base.CachedTOMLDict ←[3]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)`                                                   |
|  2.7% | 2.67 KiB |     1 | `Base.Dict{String, Any} ←.d– Base.CachedTOMLDict ←[61]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)`                                                  |
|  2.2% | 2.13 KiB |     1 | `Base.Dict{String, Any} ←.d– Base.CachedTOMLDict ←[27]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)`                                                  |

##### `Memory{Base.CachedTOMLDict}`

|      % |     Size | Nodes | Path                                                                                                                                  |
| -----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 96.4 KiB |     1 | `Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |
|  <0.1% |     24 B |     1 | `Memory{Base.CachedTOMLDict} ←.instance– Memory{Base.CachedTOMLDict} ←(several paths)– (GC root)`                                     |

##### `Base.CachedTOMLDict`

|     % |     Size | Nodes | Path                                                                                                                                                             |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 83.8% | 80.3 KiB |     1 | `Base.CachedTOMLDict ←[52]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |
|  2.9% | 2.83 KiB |     1 | `Base.CachedTOMLDict ←[3]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)`  |
|  2.8% | 2.72 KiB |     1 | `Base.CachedTOMLDict ←[61]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |
|  2.3% | 2.18 KiB |     1 | `Base.CachedTOMLDict ←[27]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |
|  2.2% | 2.11 KiB |     1 | `Base.CachedTOMLDict ←[38]– Memory{Base.CachedTOMLDict} ←.vals– Base.Dict{String, Base.CachedTOMLDict} ←.d– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |

##### `Memory{Union{Nothing, Bool}}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                        |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 70.7% | 64.4 KiB | 2,256 | `Memory{Union{Nothing, Bool}} ←.ref.mem– Array{Union{Nothing, Bool}, 1} ←.[0]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                         |
| 18.5% | 16.8 KiB |   551 | `Memory{Union{Nothing, Bool}} ←.ref.mem– Array{Union{Nothing, Bool}, 1} ←(several paths)– (GC root)`                                                                                                                                                                        |
|  6.3% | 5.76 KiB |   202 | `Memory{Union{Nothing, Bool}} ←.ref.mem– Array{Union{Nothing, Bool}, 1} ←.undefs– Core.PartialStruct ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  0.9% |    856 B |    26 | `Memory{Union{Nothing, Bool}} ←.ref.mem– Array{Union{Nothing, Bool}, 1} ←.undefs– Core.PartialStruct ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  0.9% |    818 B |    18 | `Memory{Union{Nothing, Bool}} ←.ref.mem– Array{Union{Nothing, Bool}, 1} ←.undefs– Core.PartialStruct ←.thentype– Core.InterConditional ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                      |

##### `Core.PartialStruct`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                               |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 58.4% | 53.1 KiB |   360 | `Core.PartialStruct ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                         |
| 17.1% | 15.5 KiB |   111 | `Core.PartialStruct ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                         |
| 13.4% | 12.1 KiB |    50 | `Core.PartialStruct ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                         |
|  4.5% | 4.13 KiB |    18 | `Core.PartialStruct ←.thentype– Core.InterConditional ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                                                              |
|  4.3% | 3.95 KiB |    33 | `Core.PartialStruct ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.fields– Core.PartialStruct ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Array{Tuple{Module, String}, 1}`

|      % |     Size | Nodes | Path                                                          |
| -----: | -------: | ----: | ------------------------------------------------------------- |
| 100.0% | 85.3 KiB |     1 | `Array{Tuple{Module, String}, 1} ←(several paths)– (GC root)` |

##### `Base.Dict{Symbol, Base.Docs.DocStr}`

|      % |     Size | Nodes | Path                                                              |
| -----: | -------: | ----: | ----------------------------------------------------------------- |
| 100.0% | 70.7 KiB |     1 | `Base.Dict{Symbol, Base.Docs.DocStr} ←(several paths)– (GC root)` |

##### `Core.TypeofVararg`

|    % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                    |
| ---: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.7% | 2.16 KiB |    91 | `Core.TypeofVararg ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                         |
| 1.8% | 1.03 KiB |    44 | `Core.TypeofVararg ←[0]– SimpleVector ←.parameters– Tuple{Vararg{Symbol}} ←.rettype– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                                                                                                                                     |
| 1.2% |    704 B |     1 | `Core.TypeofVararg ←[0]– SimpleVector ←.parameters– Tuple{Vararg{Union{Real, Base.AbstractRange{var"#s126"} where var"#s126"<:Real, Array{var"#s125", N} where N where var"#s125"<:Union{Real, Base.AbstractCartesianIndex{N} where N}}}} ←.ub– TypeVar ←.var– UnionAll ←.body– UnionAll ←.body– UnionAll ←.body– UnionAll ←(several paths)– (GC root)` |
| 0.9% |    504 B |     1 | `Core.TypeofVararg ←[1]– SimpleVector ←.parameters– Tuple{typeof(Base.hcat), Vararg{LinearAlgebra.Transpose{T, Array{T, 1}}}} ←.body– UnionAll ←(several paths)– Core.TypeMapLevel ←[6559]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                 |
| 0.9% |    504 B |     1 | `Core.TypeofVararg ←[1]– SimpleVector ←.parameters– Tuple{typeof(Base.hcat), Vararg{LinearAlgebra.Adjoint{T, Array{T, 1}}}} ←.body– UnionAll ←(several paths)– Core.TypeMapLevel ←[6559]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                   |

##### `Base.Compiler.AnalysisResults`

|     % |   Size | Nodes | Path                                                                                                                        |
| ----: | -----: | ----: | --------------------------------------------------------------------------------------------------------------------------- |
| 99.5% | 57 KiB |   426 | `Base.Compiler.AnalysisResults ←.analysis_results– Core.CodeInstance ←(several paths)– (GC root)`                           |
|  0.4% |  245 B |     2 | `Base.Compiler.AnalysisResults ←.analysis_results– Core.CodeInstance ←.next– Core.CodeInstance ←(several paths)– (GC root)` |
| <0.1% |   24 B |     1 | `Base.Compiler.AnalysisResults ←(several paths)– (GC root)`                                                                 |

##### `Base.Compiler.EscapeAnalysis.ArgEscapeCache`

|     % |   Size | Nodes | Path                                                                                                                                                                              |
| ----: | -----: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 99.6% | 47 KiB |   426 | `Base.Compiler.EscapeAnalysis.ArgEscapeCache ←.result– Base.Compiler.AnalysisResults ←.analysis_results– Core.CodeInstance ←(several paths)– (GC root)`                           |
|  0.4% |  197 B |     2 | `Base.Compiler.EscapeAnalysis.ArgEscapeCache ←.result– Base.Compiler.AnalysisResults ←.analysis_results– Core.CodeInstance ←.next– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Base.Dict{String, UInt16}`

|      % |     Size | Nodes | Path                                                    |
| -----: | -------: | ----: | ------------------------------------------------------- |
| 100.0% | 45.4 KiB |     1 | `Base.Dict{String, UInt16} ←(several paths)– (GC root)` |

##### `Base.Dict{UInt16, String}`

|      % |     Size | Nodes | Path                                                    |
| -----: | -------: | ----: | ------------------------------------------------------- |
| 100.0% | 44.1 KiB |     1 | `Base.Dict{UInt16, String} ←(several paths)– (GC root)` |

##### `Core.Const`

|     % |     Size | Nodes | Path                                                                                                                                                                               |
| ----: | -------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 31.0% | 11.4 KiB |   709 | `Core.Const ←(several paths)– (GC root)`                                                                                                                                           |
| 24.5% | 9.02 KiB |   542 | `Core.Const ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
| 12.1% | 4.44 KiB |   277 | `Core.Const ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  7.9% | 2.89 KiB |   174 | `Core.Const ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |
|  5.8% | 2.13 KiB |   133 | `Core.Const ←[3]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

##### `NamedTuple{(:default, :current, :lock), Tuple{Base.Dict{Symbol, StyledStrings.Face}, Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}}, Base.ReentrantLock}}`

|      % |   Size | Nodes | Path                                                                                                                                                                                                          |
| -----: | -----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 25 KiB |     1 | `NamedTuple{(:default, :current, :lock), Tuple{Base.Dict{Symbol, StyledStrings.Face}, Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}}, Base.ReentrantLock}} ←(several paths)– (GC root)` |

##### `Base.Dict{Symbol, StyledStrings.Face}`

|     % |     Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                       |
| ----: | -------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 45.3% | 11.3 KiB |     1 | `Base.Dict{Symbol, StyledStrings.Face} ←.[0]– NamedTuple{(:default, :current, :lock), Tuple{Base.Dict{Symbol, StyledStrings.Face}, Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}}, Base.ReentrantLock}} ←(several paths)– (GC root)`                                                                                 |
| 45.3% | 11.3 KiB |     1 | `Base.Dict{Symbol, StyledStrings.Face} ←.default– Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}} ←.[1]– NamedTuple{(:default, :current, :lock), Tuple{Base.Dict{Symbol, StyledStrings.Face}, Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}}, Base.ReentrantLock}} ←(several paths)– (GC root)` |
|  7.3% | 1.83 KiB |    54 | `Array{Symbol, 1} ←(several Base.Dict{Symbol, StyledStrings.Face} paths)– NamedTuple{(:default, :current, :lock), Tuple{Base.Dict{Symbol, StyledStrings.Face}, Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}}, Base.ReentrantLock}} ←(several paths)– (GC root)`                                                     |
|  2.0% |    507 B |    31 | `StyledStrings.SimpleColor ←(several Base.Dict{Symbol, StyledStrings.Face} paths)– NamedTuple{(:default, :current, :lock), Tuple{Base.Dict{Symbol, StyledStrings.Face}, Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}}, Base.ReentrantLock}} ←(several paths)– (GC root)`                                            |
|  0.1% |     35 B |     2 | `<redacted> ←(several Base.Dict{Symbol, StyledStrings.Face} paths)– NamedTuple{(:default, :current, :lock), Tuple{Base.Dict{Symbol, StyledStrings.Face}, Base.ScopedValues.ScopedValue{Base.Dict{Symbol, StyledStrings.Face}}, Base.ReentrantLock}} ←(several paths)– (GC root)`                                                           |

##### `Core.InterConditional`

|     % |     Size | Nodes | Path                                                                                                                                          |
| ----: | -------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 93.2% | 21.4 KiB |   405 | `Core.InterConditional ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)`                                                        |
|  3.2% |    744 B |     7 | `Union ←(several Core.InterConditional paths)– (GC root)`                                                                                     |
|  1.2% |    280 B |     5 | `Core.InterConditional ←.rettype_const– Core.CodeInstance ←.next– Core.CodeInstance ←(several paths)– (GC root)`                              |
|  0.8% |    184 B |     5 | `Core.InterConditional ←.rettype_const– Core.CodeInstance ←.cache– Core.MethodInstance ←(several paths)– (GC root)`                           |
|  0.5% |    128 B |     3 | `Core.InterConditional ←.rettype_const– Core.CodeInstance ←.cache– Core.MethodInstance ←.specializations– Method ←(several paths)– (GC root)` |

##### `LineNumberNode`

|    % | Size | Nodes | Path                                                                                                                                                                                                                     |
| ---: | ---: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0.6% | 72 B |     3 | `LineNumberNode ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[14]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 0.4% | 48 B |     2 | `LineNumberNode ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[5]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`  |
| 0.4% | 48 B |     2 | `LineNumberNode ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[11]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 0.4% | 48 B |     2 | `LineNumberNode ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[4]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`  |
| 0.4% | 48 B |     2 | `LineNumberNode ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[22]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |

##### `QuoteNode`

|    % |  Size | Nodes | Path                                                                                                                                                                                                               |
| ---: | ----: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 3.2% | 160 B |    10 | `QuoteNode ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 1.6% |  80 B |     5 | `QuoteNode ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[9]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 1.3% |  64 B |     4 | `QuoteNode ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                         |
| 1.3% |  64 B |     4 | `QuoteNode ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[3]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |
| 1.3% |  64 B |     4 | `QuoteNode ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[4]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)` |

##### `Core.CodeInfo`

|      % |  Size | Nodes | Path                                                                                                                                                                                                                                                                                     |
| -----: | ----: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 100.0% | 508 B |     1 | `Core.CodeInfo ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |

##### `Core.ReturnNode`

|     % | Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                        |
| ----: | ---: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 50.0% | 32 B |     1 | `Core.ReturnNode ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.code– Core.CodeInfo ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |
| 25.0% | 16 B |     1 | `Core.ReturnNode ←[767]– Memory{Any}`                                                                                                                                                                                                                                                                                                                       |
| 25.0% | 16 B |     1 | `Core.ReturnNode ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                               |

##### `Core.SSAValue`

|     % | Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----: | ---: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 33.3% | 16 B |     1 | `Core.SSAValue ←.first– Pair{Any, Any} ←[835]– Memory{Any}`                                                                                                                                                                                                                                                                                                                                                       |
| 33.3% | 16 B |     1 | `Core.SSAValue ←.val– Core.ReturnNode ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.code– Core.CodeInfo ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task`                                  |
| 33.3% | 16 B |     1 | `Core.SSAValue ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.args– Expr ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.code– Core.CodeInfo ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |

##### `Core.UpsilonNode`

|     % | Size | Nodes | Path                                           |
| ----: | ---: | ----: | ---------------------------------------------- |
| 50.0% | 16 B |     1 | `Core.UpsilonNode ←[833]– Memory{Any}`         |
| 50.0% | 16 B |     1 | `Core.UpsilonNode ←(several paths)– (GC root)` |

##### `Core.AddrSpace{Core}`

|      % | Size | Nodes | Path                                               |
| -----: | ---: | ----: | -------------------------------------------------- |
| 100.0% |  9 B |     1 | `Core.AddrSpace{Core} ←(several paths)– (GC root)` |

## Largest strings

Strings with the most bytes.

### Categories

Categories accounting for at least 1.0% of self size.

#### String

|     % |     Size | Instances | Paths | Value        | Example path                                                                                                                                                                                      |
| ----: | -------: | --------: | ----: | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  0.4% |  617 KiB |         1 |     1 | `<redacted>` | `<redacted> ←.local var– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.next frame– (stack frame) ←.stack– Task` |
|  0.2% |  229 KiB |         6 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                |
|  0.1% |  169 KiB |     7,533 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                               |
|  0.1% |  121 KiB |     3,756 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                               |
|  0.1% |  110 KiB |         6 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                |
|  0.1% |  108 KiB |     4,791 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                                                                    |
|  0.1% |  104 KiB |     2,009 |     1 | `<redacted>` | `<redacted> ←.inferred– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                                            |
|  0.1% | 96.4 KiB |     3,657 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                               |
|  0.1% |   88 KiB |     3,005 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                               |
|  0.1% | 87.2 KiB |     3,720 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                               |
|  0.1% | 81.8 KiB |        19 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                |
|  0.1% | 81.4 KiB |         4 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                |
|  0.1% | 71.5 KiB |     1,627 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                               |
|  0.1% | 70.4 KiB |        22 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                |
| <0.1% | 69.3 KiB |     1,820 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                               |
| <0.1% | 68.7 KiB |         2 |     1 | `<redacted>` | `<redacted> ←.inferred– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                                            |
| <0.1% | 67.4 KiB |         2 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                |
| <0.1% | 67.4 KiB |         2 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                |
| <0.1% | 67.4 KiB |         2 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                |
| <0.1% |   67 KiB |     2,985 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                |
