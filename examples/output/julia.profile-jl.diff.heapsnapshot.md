# Heap snapshot diff

Held 135 MiB → 136 MiB (+1.2 MiB, +0.9%) over 1,716,917 → 1,715,213 nodes and 5,635,607 → 5,824,331 edges.

| Category           | Change |        Delta |             % |                Size |             Nodes |
| ------------------ | -----: | -----------: | ------------: | ------------------: | ----------------: |
| String             |  -0.4% | -211.859 KiB | 35.4% → 35.0% | 47.7 MiB → 47.5 MiB | 294,016 → 293,772 |
| Array              |  +4.0% |   +1.454 MiB | 27.1% → 28.0% |   36.5 MiB → 38 MiB | 578,376 → 577,614 |
| Code               |  -0.1% |  -34.617 KiB | 22.9% → 22.7% |            30.8 MiB | 450,216 → 449,739 |
| Internal           |  -0.1% |  -13.281 KiB | 10.8% → 10.7% |            14.6 MiB | 256,752 → 256,531 |
| Object             |    ~0% |       -260 B |          3.2% |            4.34 MiB |   97,462 → 97,463 |
| Symbol             |    ~0% |        -34 B |          0.4% |             618 KiB |   28,696 → 28,695 |
| Function           |   0.0% |          0 B |         <0.1% |              66 KiB |             8,396 |
| Number             |   0.0% |          0 B |         <0.1% |            42.6 KiB |             2,938 |
| Regular expression |   0.0% |          0 B |         <0.1% |            1.34 KiB |                43 |
| Native             |   0.0% |          0 B |         <0.1% |                48 B |                 3 |
| Synthetic          |   0.0% |          0 B |         <0.1% |                16 B |                19 |

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

#### Regressions

Constructors with the largest increase in instance bytes, excluding referenced nodes. Categories account for at least 1.0% of self size on the base or the current side.

##### Array

| Change |     Delta |             % |                Size |         Instances | Constructor     |
| -----: | --------: | ------------: | ------------------: | ----------------: | --------------- |
|  +9.6% | +1.47 MiB | 11.3% → 12.3% | 15.3 MiB → 16.7 MiB | 323,091 → 322,597 | `SimpleVector`  |
|    ~0% |    +104 B |          0.2% |             240 KiB |     9,092 → 9,087 | `Memory{UInt8}` |

#### Improvements

Constructors with the largest decrease in instance bytes, excluding referenced nodes. Categories account for at least 1.0% of self size on the base or the current side.

| Change |       Delta |           % |                Size |         Instances | Constructor                                            |
| -----: | ----------: | ----------: | ------------------: | ----------------: | ------------------------------------------------------ |
|  -0.2% | -19.921 KiB | 8.8% → 8.7% |            11.8 MiB |   91,065 → 90,915 | `Core.CodeInstance`                                    |
|  -0.1% |  -12.75 KiB | 7.4% → 7.3% |  9.91 MiB → 9.9 MiB | 162,385 → 162,181 | `jl_datatype_t`                                        |
|  -0.1% | -12.632 KiB | 9.2% → 9.1% |            12.4 MiB | 113,284 → 113,154 | `Memory{Any}`                                          |
|  -0.1% |  -7.968 KiB | 5.3% → 5.2% |  7.1 MiB → 7.09 MiB | 186,161 → 185,957 | `Core.DebugInfo`                                       |
|  -0.2% |  -6.726 KiB |        3.1% |            4.17 MiB |   78,140 → 78,017 | `Core.MethodInstance`                                  |
|  -0.1% |  -3.046 KiB |        1.7% |             2.3 MiB | 100,509 → 100,379 | `Array{Any, 1}`                                        |
|  -0.1% |      -384 B |        0.3% |             356 KiB |   11,395 → 11,383 | `TypeVar`                                              |
|    ~0% |      -164 B |        0.6% |             884 KiB |   14,861 → 14,864 | `<foreign memory - malloc>`                            |
|    ~0% |       -96 B |        2.0% |            2.73 MiB |   59,719 → 59,717 | `Core.BindingPartition`                                |
|    ~0% |       -72 B |        1.6% |            2.17 MiB |   31,553 → 31,552 | `Core.TypeMapEntry`                                    |
|    ~0% |       -72 B |        0.2% |   345 KiB → 344 KiB |   14,699 → 14,696 | `Union`                                                |
|    ~0% |       -48 B |        3.6% |            4.91 MiB |             3,108 | `Memory{UInt64}`                                       |
|    ~0% |       -34 B |        0.4% |             618 KiB |   28,696 → 28,695 | `jl_sym_t`                                             |
|    ~0% |       -24 B |        0.1% | 86.3 KiB → 86.2 KiB |     3,680 → 3,679 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}}` |
|    ~0% |       -24 B |        0.1% |            73.3 KiB |     3,128 → 3,127 | `Array{Union{Nothing, Bool}, 1}`                       |
|    ~0% |       -24 B |        0.1% |            73.4 KiB |     3,129 → 3,128 | `Memory{Union{Nothing, Bool}}`                         |
|    ~0% |       -16 B |       <0.1% |            35.5 KiB |     2,270 → 2,269 | `Core.Const`                                           |

##### Array

| Change |       Delta |           % |                Size |         Instances | Constructor                                            |
| -----: | ----------: | ----------: | ------------------: | ----------------: | ------------------------------------------------------ |
|  -0.1% | -12.632 KiB | 9.2% → 9.1% |            12.4 MiB | 113,284 → 113,154 | `Memory{Any}`                                          |
|  -0.1% |  -3.046 KiB |        1.7% |             2.3 MiB | 100,509 → 100,379 | `Array{Any, 1}`                                        |
|    ~0% |       -48 B |        3.6% |            4.91 MiB |             3,108 | `Memory{UInt64}`                                       |
|    ~0% |       -24 B |        0.1% | 86.3 KiB → 86.2 KiB |     3,680 → 3,679 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}}` |
|    ~0% |       -24 B |        0.1% |            73.3 KiB |     3,128 → 3,127 | `Array{Union{Nothing, Bool}, 1}`                       |
|    ~0% |       -24 B |        0.1% |            73.4 KiB |     3,129 → 3,128 | `Memory{Union{Nothing, Bool}}`                         |

##### Code

| Change |       Delta |           % |               Size |         Instances | Constructor           |
| -----: | ----------: | ----------: | -----------------: | ----------------: | --------------------- |
|  -0.2% | -19.921 KiB | 8.8% → 8.7% |           11.8 MiB |   91,065 → 90,915 | `Core.CodeInstance`   |
|  -0.1% |  -7.968 KiB | 5.3% → 5.2% | 7.1 MiB → 7.09 MiB | 186,161 → 185,957 | `Core.DebugInfo`      |
|  -0.2% |  -6.726 KiB |        3.1% |           4.17 MiB |   78,140 → 78,017 | `Core.MethodInstance` |

##### Internal

| Change |      Delta |           % |               Size |         Instances | Constructor         |
| -----: | ---------: | ----------: | -----------------: | ----------------: | ------------------- |
|  -0.1% | -12.75 KiB | 7.4% → 7.3% | 9.91 MiB → 9.9 MiB | 162,385 → 162,181 | `jl_datatype_t`     |
|  -0.1% |     -384 B |        0.3% |            356 KiB |   11,395 → 11,383 | `TypeVar`           |
|    ~0% |      -72 B |        1.6% |           2.17 MiB |   31,553 → 31,552 | `Core.TypeMapEntry` |
|    ~0% |      -72 B |        0.2% |  345 KiB → 344 KiB |   14,699 → 14,696 | `Union`             |
|    ~0% |      -16 B |       <0.1% |           35.5 KiB |     2,270 → 2,269 | `Core.Const`        |

##### Object

| Change |  Delta |    % |     Size |       Instances | Constructor                 |
| -----: | -----: | ---: | -------: | --------------: | --------------------------- |
|    ~0% | -164 B | 0.6% |  884 KiB | 14,861 → 14,864 | `<foreign memory - malloc>` |
|    ~0% |  -96 B | 2.0% | 2.73 MiB | 59,719 → 59,717 | `Core.BindingPartition`     |

#### Retainer paths

Retainer paths with the largest change in contribution to each constructor's self size.

##### `SimpleVector`

|  Change |       Delta |             % |                Size |           Nodes | Path                                                                                              |
| ------: | ----------: | ------------: | ------------------: | --------------: | ------------------------------------------------------------------------------------------------- |
| +201.8% |    +1.5 MiB |  4.9% → 13.4% |  761 KiB → 2.24 MiB |             617 | `SimpleVector ←.cache– Core.TypeName ←(several paths)– (GC root)`                                 |
|   -0.3% | -11.492 KiB | 24.5% → 22.3% | 3.74 MiB → 3.73 MiB | 66,561 → 66,425 | `SimpleVector ←.edges– Core.CodeInstance ←(several paths)– (GC root)`                             |
|   -0.2% |  -2.281 KiB |   8.6% → 7.9% |            1.32 MiB | 18,499 → 18,442 | `SimpleVector ←.edges– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)` |
|   -0.5% |  -1.796 KiB |   2.5% → 2.2% |   384 KiB → 383 KiB | 14,663 → 14,603 | `SimpleVector ←.sparam_vals– Core.MethodInstance ←(several paths)– (GC root)`                     |
|   -0.1% |      -832 B |   6.6% → 6.0% |    1.01 MiB → 1 MiB | 29,501 → 29,486 | `SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                |

##### `Memory{UInt8}`

|  Change |  Delta |            % |          Size |         Nodes | Path                                                                                                                                                                                                                                                                                                                               |
| ------: | -----: | -----------: | ------------: | ------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +84.2% | +128 B |         0.1% | 152 B → 280 B |             1 | `Memory{UInt8} ←.idxs– Base.IdSet{Base.Dict{String, Any}} ←.defined_tables– Base.TOML.Parser{nothing} ←.p– Base.TOMLCache{nothing} ←(several paths)– (GC root)`                                                                                                                                                                    |
|     ~0% |  -24 B |        58.7% |       141 KiB | 5,051 → 5,046 | `Memory{UInt8} ←.speckeyset– Method ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                   |
| removed |  -24 B | <0.1% → 0.0% |    24 B → 0 B |         1 → 0 | `Memory{UInt8} ←.slots– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←[5]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.docs– Base.Docs.MultiDoc ←[51]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[15]– SimpleVector ←.bindings– JSON3 ←(several paths)– (GC root)` |
| removed |  -24 B | <0.1% → 0.0% |    24 B → 0 B |         1 → 0 | `Memory{UInt8} ←.slots– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←[5]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.docs– Base.Docs.MultiDoc ←[25]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[15]– SimpleVector ←.bindings– JSON3 ←(several paths)– (GC root)` |
| removed |  -24 B | <0.1% → 0.0% |    24 B → 0 B |         1 → 0 | `Memory{UInt8} ←.speckeyset– Method ←.func– Core.TypeMapEntry ←[14015]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                                                                |

##### `Core.CodeInstance`

|  Change |       Delta |            % |                Size |           Nodes | Path                                                                                                                                                                                                    |
| ------: | ----------: | -----------: | ------------------: | --------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -0.2% | -20.187 KiB |        91.8% |            10.8 MiB | 83,569 → 83,417 | `Core.CodeInstance ←(several paths)– (GC root)`                                                                                                                                                         |
|   +0.3% |      +136 B |         0.4% | 47.7 KiB → 47.8 KiB |       359 → 360 | `Core.CodeInstance ←.cache– Core.MethodInstance ←.specializations– Method ←(several paths)– (GC root)`                                                                                                  |
|   +0.4% |      +136 B |         0.3% | 37.5 KiB → 37.6 KiB |       282 → 283 | `Core.CodeInstance ←[0]– SimpleVector ←.edges– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                           |
| removed |      -136 B | <0.1% → 0.0% |         136 B → 0 B |           1 → 0 | `Core.CodeInstance ←.cache– Core.MethodInstance ←[102]– SimpleVector ←.specializations– Method ←(several paths)– (GC root)`                                                                             |
| removed |      -136 B | <0.1% → 0.0% |         136 B → 0 B |           1 → 0 | `Core.CodeInstance ←.cache– Core.MethodInstance ←.unspecialized– Method ←.func– Core.TypeMapEntry ←[24785]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |

##### `jl_datatype_t`

|  Change |      Delta |            % |                Size |           Nodes | Path                                                                                                                                                                                                   |
| ------: | ---------: | -----------: | ------------------: | --------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|   -0.8% | -7.187 KiB |         9.4% |   957 KiB → 950 KiB | 15,314 → 15,199 | `jl_datatype_t ←.specTypes– Core.MethodInstance ←(several paths)– (GC root)`                                                                                                                           |
|     ~0% |  -2.25 KiB |        57.0% | 5.65 MiB → 5.64 MiB | 92,515 → 92,479 | `jl_datatype_t ←(several paths)– (GC root)`                                                                                                                                                            |
|   -3.3% |     -704 B |         0.2% | 21.1 KiB → 20.4 KiB |       337 → 326 | `jl_datatype_t ←[2]– SimpleVector ←.edges– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                              |
| removed |     -384 B | <0.1% → 0.0% |         384 B → 0 B |           6 → 0 | `jl_datatype_t ←(several paths)– Core.TypeMapLevel ←[11]– Memory{Any} ←.name1– Core.TypeMapLevel ←[27189]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|     new |     +384 B | 0.0% → <0.1% |         0 B → 384 B |           0 → 6 | `jl_datatype_t ←(several paths)– Core.TypeMapLevel ←[11]– Memory{Any} ←.name1– Core.TypeMapLevel ←[31575]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |

##### `Memory{Any}`

|  Change |      Delta |            % |                Size |           Nodes | Path                                                                                                                  |
| ------: | ---------: | -----------: | ------------------: | --------------: | --------------------------------------------------------------------------------------------------------------------- |
|   -0.1% | -9.507 KiB |        56.8% | 7.06 MiB → 7.05 MiB | 68,675 → 68,550 | `Memory{Any} ←.ref.mem– Array{Any, 1} ←.backedges– Core.MethodInstance ←(several paths)– (GC root)`                   |
|   -0.1% | -2.375 KiB |        13.3% |            1.65 MiB |          14,265 | `Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                    |
| removed |     -528 B | <0.1% → 0.0% |         528 B → 0 B |           1 → 0 | `Memory{Any} ←.ref.mem– Array{Any, 1} ←[1825]– Memory{Any} ←.backedges– Core.MethodTable ←(several paths)– (GC root)` |
|     new |     +528 B | 0.0% → <0.1% |         0 B → 528 B |           0 → 1 | `Memory{Any} ←.ref.mem– Array{Any, 1} ←[1893]– Memory{Any} ←.backedges– Core.MethodTable ←(several paths)– (GC root)` |
| removed |     -360 B | <0.1% → 0.0% |         360 B → 0 B |           1 → 0 | `Memory{Any} ←.ref.mem– Array{Any, 1} ←[519]– Memory{Any} ←.backedges– Core.MethodTable ←(several paths)– (GC root)`  |

##### `Core.DebugInfo`

| Change |      Delta |     % |                Size |           Nodes | Path                                                                                                                   |
| -----: | ---------: | ----: | ------------------: | --------------: | ---------------------------------------------------------------------------------------------------------------------- |
|  -0.3% | -3.593 KiB | 19.5% | 1.39 MiB → 1.38 MiB | 36,362 → 36,270 | `Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                            |
|    ~0% | -1.054 KiB | 29.2% |            2.07 MiB | 54,377 → 54,350 | `Core.DebugInfo ←(several paths)– (GC root)`                                                                           |
|  -0.3% |     -640 B |  3.0% |             215 KiB |   5,508 → 5,492 | `Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)` |
|  -0.5% |     -640 B |  1.7% |   124 KiB → 123 KiB |   3,162 → 3,146 | `Core.DebugInfo ←[2]– SimpleVector ←.edges– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)` |
|  -0.5% |     -560 B |  1.6% |             114 KiB |   2,924 → 2,910 | `Core.DebugInfo ←[3]– SimpleVector ←.edges– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Core.MethodInstance`

|  Change |      Delta |            % |       Size |           Nodes | Path                                                                                                                                                                           |
| ------: | ---------: | -----------: | ---------: | --------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|   -0.2% | -6.781 KiB |        94.7% |   3.95 MiB | 73,996 → 73,872 | `Core.MethodInstance ←(several paths)– (GC root)`                                                                                                                              |
|   +0.3% |      +56 B |         0.5% |     20 KiB |       365 → 366 | `Core.MethodInstance ←.specializations– Method ←(several paths)– (GC root)`                                                                                                    |
| removed |      -56 B | <0.1% → 0.0% | 56 B → 0 B |           1 → 0 | `Core.MethodInstance ←[102]– SimpleVector ←.specializations– Method ←(several paths)– (GC root)`                                                                               |
| removed |      -56 B | <0.1% → 0.0% | 56 B → 0 B |           1 → 0 | `Core.MethodInstance ←.specializations– Method ←.func– Core.TypeMapEntry ←[24785]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
| removed |      -56 B | <0.1% → 0.0% | 56 B → 0 B |           1 → 0 | `Core.MethodInstance ←.unspecialized– Method ←.func– Core.TypeMapEntry ←[24785]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`   |

##### `Array{Any, 1}`

|  Change |      Delta |            % |       Size |           Nodes | Path                                                                                                                                                                                                                                                                                                              |
| ------: | ---------: | -----------: | ---------: | --------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -0.2% | -2.929 KiB |        68.3% |   1.57 MiB | 68,675 → 68,550 | `Array{Any, 1} ←.backedges– Core.MethodInstance ←(several paths)– (GC root)`                                                                                                                                                                                                                                      |
| removed |      -72 B | <0.1% → 0.0% | 72 B → 0 B |           3 → 0 | `Array{Any, 1} ←.roots– Method ←(several paths)– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1387]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|     new |      +72 B | 0.0% → <0.1% | 0 B → 72 B |           0 → 3 | `Array{Any, 1} ←.roots– Method ←(several paths)– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1483]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
| removed |      -48 B | <0.1% → 0.0% | 48 B → 0 B |           2 → 0 | `Array{Any, 1} ←.roots– Method ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                     |
| removed |      -48 B | <0.1% → 0.0% | 48 B → 0 B |           2 → 0 | `Array{Any, 1} ←.roots– Method ←(several paths)– Core.TypeMapLevel ←[11]– Memory{Any} ←.name1– Core.TypeMapLevel ←[27189]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                            |

##### `TypeVar`

|  Change |  Delta |            % |                Size |     Nodes | Path                                                                                                                                                                                                                                                                                           |
| ------: | -----: | -----------: | ------------------: | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -8.5% | -384 B |  1.2% → 1.1% | 4.44 KiB → 4.06 KiB | 142 → 130 | `TypeVar ←[1]– SimpleVector ←.sparam_vals– Core.MethodInstance ←(several paths)– (GC root)`                                                                                                                                                                                                    |
| removed | -128 B | <0.1% → 0.0% |         128 B → 0 B |     4 → 0 | `TypeVar ←.var– UnionAll ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                        |
|     new | +128 B | 0.0% → <0.1% |         0 B → 128 B |     0 → 4 | `TypeVar ←.var– UnionAll ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[2051]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                         |
| removed |  -96 B | <0.1% → 0.0% |          96 B → 0 B |     3 → 0 | `TypeVar ←.var– UnionAll ←.body– UnionAll ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                       |
| removed |  -96 B | <0.1% → 0.0% |          96 B → 0 B |     3 → 0 | `TypeVar ←.var– UnionAll ←(several paths)– Core.TypeMapEntry ←.next– Core.TypeMapEntry ←.next– Core.TypeMapEntry ←.next– Core.TypeMapEntry ←[13]– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |

##### `<foreign memory - malloc>`

|  Change |  Delta |             % |       Size |         Nodes | Path                                                                                                                                                                                                                                                                                                                                                                             |
| ------: | -----: | ------------: | ---------: | ------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -0.1% | -160 B | 19.8% → 19.7% |    175 KiB | 4,712 → 4,716 | `<foreign memory - malloc> ← Memory{UInt8} ←.speckeyset– Method ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                     |
| removed |  -96 B |  <0.1% → 0.0% | 96 B → 0 B |         3 → 0 | `<foreign memory - malloc> ← Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1387]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|     new |  +96 B |  0.0% → <0.1% | 0 B → 96 B |         0 → 3 | `<foreign memory - malloc> ← Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1483]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
| removed |  -64 B |  <0.1% → 0.0% | 64 B → 0 B |         2 → 0 | `<foreign memory - malloc> ← Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                     |
| removed |  -64 B |  <0.1% → 0.0% | 64 B → 0 B |         2 → 0 | `<foreign memory - malloc> ← Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapLevel ←[11]– Memory{Any} ←.name1– Core.TypeMapLevel ←[27189]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                            |

##### `Core.BindingPartition`

|  Change | Delta |            % |       Size | Nodes | Path                                                                                                                                                |
| ------: | ----: | -----------: | ---------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -48 B | <0.1% → 0.0% | 48 B → 0 B | 1 → 0 | `Core.BindingPartition ←.next– Core.BindingPartition ←.partitions– Core.Binding ←[384]– SimpleVector ←.bindings– JSON3 ←(several paths)– (GC root)` |
| removed | -48 B | <0.1% → 0.0% | 48 B → 0 B | 1 → 0 | `Core.BindingPartition ←.next– Core.BindingPartition ←.partitions– Core.Binding ←[146]– SimpleVector ←.bindings– JSON3 ←(several paths)– (GC root)` |

##### `Core.TypeMapEntry`

|  Change | Delta |            % |       Size | Nodes | Path                                 |
| ------: | ----: | -----------: | ---------: | ----: | ------------------------------------ |
| removed | -72 B | <0.1% → 0.0% | 72 B → 0 B | 1 → 0 | `Core.TypeMapEntry ←[184]– UnionAll` |
| removed | -72 B | <0.1% → 0.0% | 72 B → 0 B | 1 → 0 | `Core.TypeMapEntry ←[396]– UnionAll` |
| removed | -72 B | <0.1% → 0.0% | 72 B → 0 B | 1 → 0 | `Core.TypeMapEntry ←[582]– UnionAll` |
| removed | -72 B | <0.1% → 0.0% | 72 B → 0 B | 1 → 0 | `Core.TypeMapEntry ←[618]– UnionAll` |
| removed | -72 B | <0.1% → 0.0% | 72 B → 0 B | 1 → 0 | `Core.TypeMapEntry ←[724]– UnionAll` |

##### `Union`

|  Change | Delta |            % |       Size |         Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------: | ----: | -----------: | ---------: | ------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -0.1% | -24 B |         9.2% |   31.8 KiB | 1,357 → 1,356 | `Union ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                                                 |
|     ~0% | -24 B |        30.0% |    103 KiB | 4,414 → 4,413 | `Union ←.rettype– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                    |
|   -0.1% | -24 B |  5.2% → 5.1% |   17.7 KiB |     757 → 756 | `Union ←.b– Union ←.rettype– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                         |
| removed | -24 B | <0.1% → 0.0% | 24 B → 0 B |         1 → 0 | `Union ←[3]– SimpleVector ←.parameters– Tuple{JSON3.var"##write#77", Base.Pairs{Symbol, V, Nothing, NT} where NT<:(NamedTuple{names, T} where T<:Tuple where names) where V, typeof(JSON3.write), Union{StructTypes.Mutable, StructTypes.Struct}, Any, Any, Any, T} ←.body– UnionAll ←.sig– Core.TypeMapEntry ←[30707]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
| removed | -24 B | <0.1% → 0.0% | 24 B → 0 B |         1 → 0 | `Union ←[1]– SimpleVector ←.parameters– Tuple{typeof(JSON3.defaultminimum), Union{Tuple, Base.AbstractSet{T} where T}} ←(several paths)– Core.TypeMapLevel ←[27273]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                                                    |

##### `Memory{UInt64}`

|  Change | Delta |            % |       Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                 |
| ------: | ----: | -----------: | ---------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -72 B | <0.1% → 0.0% | 72 B → 0 B | 3 → 0 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1387]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|     new | +72 B | 0.0% → <0.1% | 0 B → 72 B | 0 → 3 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1483]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|   -0.1% | -48 B |         1.1% |   56.4 KiB | 1,425 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– (GC root)`                                                                                                                                                                                                                                                       |
| removed | -48 B | <0.1% → 0.0% | 48 B → 0 B | 2 → 0 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                     |
| removed | -48 B | <0.1% → 0.0% | 48 B → 0 B | 2 → 0 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapLevel ←[11]– Memory{Any} ←.name1– Core.TypeMapLevel ←[27189]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                            |

##### `jl_sym_t`

|  Change | Delta |            % |       Size |           Nodes | Path                                                                                                                                                                                                                                                                                                                                             |
| ------: | ----: | -----------: | ---------: | --------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|     ~0% | -34 B |        79.4% |    491 KiB | 22,362 → 22,361 | `jl_sym_t ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                           |
| removed | -19 B | <0.1% → 0.0% | 19 B → 0 B |           1 → 0 | `module_name ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←.func– Core.TypeMapEntry ←[1889]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                             |
| removed | -19 B | <0.1% → 0.0% | 19 B → 0 B |           1 → 0 | `parsequoted ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←.func– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1387]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|     new | +19 B | 0.0% → <0.1% | 0 B → 19 B |           0 → 1 | `module_name ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←.func– Core.TypeMapEntry ←[1623]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                             |
|     new | +19 B | 0.0% → <0.1% | 0 B → 19 B |           0 → 1 | `parsequoted ←[0]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←.func– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1483]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |

##### `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}}`

| Change | Delta |     % |                Size |         Nodes | Path                                                                                                                  |
| -----: | ----: | ----: | ------------------: | ------------: | --------------------------------------------------------------------------------------------------------------------- |
|    ~0% | -24 B | 99.0% | 85.4 KiB → 85.3 KiB | 3,642 → 3,641 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Array{Union{Nothing, Bool}, 1}`

| Change | Delta |             % |     Size |         Nodes | Path                                                                                                                                                        |
| -----: | ----: | ------------: | -------: | ------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    ~0% | -24 B | 72.2% → 72.1% | 52.9 KiB | 2,257 → 2,256 | `Array{Union{Nothing, Bool}, 1} ←.[0]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Memory{Union{Nothing, Bool}}`

| Change | Delta |     % |              Size |         Nodes | Path                                                                                                                                                                                                |
| -----: | ----: | ----: | ----------------: | ------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    ~0% | -24 B | 72.1% | 53 KiB → 52.9 KiB | 2,257 → 2,256 | `Memory{Union{Nothing, Bool}} ←.ref.mem– Array{Union{Nothing, Bool}, 1} ←.[0]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Core.Const`

| Change | Delta |     % |                Size |     Nodes | Path                                                                                                                                                                               |
| -----: | ----: | ----: | ------------------: | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -0.2% | -16 B | 23.9% | 8.48 KiB → 8.47 KiB | 543 → 542 | `Core.Const ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

### Retained size

#### Regressions

Constructors with the largest increase in instance bytes, including nodes only the instances keep alive. Categories account for at least 1.0% of self size on the base or the current side.

| Change |      Delta |             % |                Size |         Instances | Constructor                          |
| -----: | ---------: | ------------: | ------------------: | ----------------: | ------------------------------------ |
| +52.7% |   +1.5 MiB |   2.1% → 3.2% | 2.85 MiB → 4.35 MiB |             9,991 | `Core.TypeName`                      |
|  +3.0% | +1.405 MiB | 34.3% → 35.0% | 46.2 MiB → 47.6 MiB | 323,091 → 322,597 | `SimpleVector`                       |
|  +0.1% |     +128 B |          0.1% |   102 KiB → 103 KiB |                 1 | `Base.TOMLCache{nothing}`            |
|  +4.4% |     +128 B |         <0.1% | 2.86 KiB → 2.98 KiB |                 1 | `Base.TOML.Parser{nothing}`          |
|  +9.0% |     +128 B |         <0.1% | 1.39 KiB → 1.52 KiB |                 3 | `Base.IdSet{Base.Dict{String, Any}}` |

##### Array

| Change |      Delta |             % |                Size |         Instances | Constructor    |
| -----: | ---------: | ------------: | ------------------: | ----------------: | -------------- |
|  +3.0% | +1.405 MiB | 34.3% → 35.0% | 46.2 MiB → 47.6 MiB | 323,091 → 322,597 | `SimpleVector` |

##### Internal

| Change |    Delta |           % |                Size | Instances | Constructor     |
| -----: | -------: | ----------: | ------------------: | --------: | --------------- |
| +52.7% | +1.5 MiB | 2.1% → 3.2% | 2.85 MiB → 4.35 MiB |     9,991 | `Core.TypeName` |

##### Object

| Change |  Delta |     % |                Size | Instances | Constructor                          |
| -----: | -----: | ----: | ------------------: | --------: | ------------------------------------ |
|  +0.1% | +128 B |  0.1% |   102 KiB → 103 KiB |         1 | `Base.TOMLCache{nothing}`            |
|  +4.4% | +128 B | <0.1% | 2.86 KiB → 2.98 KiB |         1 | `Base.TOML.Parser{nothing}`          |
|  +9.0% | +128 B | <0.1% | 1.39 KiB → 1.52 KiB |         3 | `Base.IdSet{Base.Dict{String, Any}}` |

#### Improvements

Constructors with the largest decrease in instance bytes, including nodes only the instances keep alive. Categories account for at least 1.0% of self size on the base or the current side.

| Change |        Delta |             % |                Size |         Instances | Constructor                                            |
| -----: | -----------: | ------------: | ------------------: | ----------------: | ------------------------------------------------------ |
|  -0.4% | -261.566 KiB | 45.0% → 44.4% | 60.6 MiB → 60.4 MiB |   91,065 → 90,915 | `Core.CodeInstance`                                    |
|  -0.8% | -245.044 KiB | 23.1% → 22.7% | 31.1 MiB → 30.9 MiB |   78,140 → 78,017 | `Core.MethodInstance`                                  |
|  -0.5% | -230.421 KiB | 34.0% → 33.6% | 45.9 MiB → 45.6 MiB | 113,284 → 113,154 | `Memory{Any}`                                          |
|  -0.3% |  -108.12 KiB | 22.7% → 22.5% | 30.6 MiB → 30.5 MiB | 186,161 → 185,957 | `Core.DebugInfo`                                       |
|  -0.2% |  -25.609 KiB | 12.2% → 12.1% |            16.4 MiB | 162,385 → 162,181 | `jl_datatype_t`                                        |
|  -0.1% |  -15.695 KiB |   9.3% → 9.2% | 12.6 MiB → 12.5 MiB | 100,509 → 100,379 | `Array{Any, 1}`                                        |
|    ~0% |   -2.999 KiB | 15.8% → 15.6% |            21.2 MiB |            27,230 | `Method`                                               |
|    ~0% |       -886 B |         10.1% |            13.7 MiB |                 1 | `Core.MethodTable`                                     |
|  -0.1% |       -384 B |          0.4% |   579 KiB → 578 KiB |   11,395 → 11,383 | `TypeVar`                                              |
|    ~0% |       -164 B |          0.6% |             884 KiB |   14,861 → 14,864 | `<foreign memory - malloc>`                            |
|    ~0% |       -156 B |          0.4% |   619 KiB → 618 KiB |     3,680 → 3,679 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}}` |
|    ~0% |       -112 B |          7.9% |            10.7 MiB |            32,451 | `Core.Binding`                                         |
|    ~0% |        -96 B |   8.2% → 8.1% |              11 MiB |               105 | `jl_module_t`                                          |
|    ~0% |        -96 B |   5.9% → 5.8% |            7.92 MiB |   59,719 → 59,717 | `Core.BindingPartition`                                |
|    ~0% |        -78 B |   9.5% → 9.4% |            12.8 MiB |   31,553 → 31,552 | `Core.TypeMapEntry`                                    |
|    ~0% |        -72 B |          0.9% |            1.26 MiB |   14,699 → 14,696 | `Union`                                                |
|    ~0% |        -72 B |          0.6% |             793 KiB |                 1 | `Core.MethodCache`                                     |
|    ~0% |        -56 B |          0.4% |             500 KiB |     9,092 → 9,087 | `Memory{UInt8}`                                        |
|    ~0% |        -52 B |          0.1% |   165 KiB → 164 KiB |     3,128 → 3,127 | `Array{Union{Nothing, Bool}, 1}`                       |
|    ~0% |        -48 B |          3.7% |            5.05 MiB |             2,778 | `Array{UInt64, 1}`                                     |

##### Array

| Change |        Delta |             % |                Size |         Instances | Constructor                                            |
| -----: | -----------: | ------------: | ------------------: | ----------------: | ------------------------------------------------------ |
|  -0.5% | -230.421 KiB | 34.0% → 33.6% | 45.9 MiB → 45.6 MiB | 113,284 → 113,154 | `Memory{Any}`                                          |
|  -0.1% |  -15.695 KiB |   9.3% → 9.2% | 12.6 MiB → 12.5 MiB | 100,509 → 100,379 | `Array{Any, 1}`                                        |
|    ~0% |       -156 B |          0.4% |   619 KiB → 618 KiB |     3,680 → 3,679 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}}` |
|    ~0% |        -56 B |          0.4% |             500 KiB |     9,092 → 9,087 | `Memory{UInt8}`                                        |
|    ~0% |        -52 B |          0.1% |   165 KiB → 164 KiB |     3,128 → 3,127 | `Array{Union{Nothing, Bool}, 1}`                       |
|    ~0% |        -48 B |          3.7% |            5.05 MiB |             2,778 | `Array{UInt64, 1}`                                     |
|    ~0% |        -48 B |          3.7% |            5.01 MiB |             3,108 | `Memory{UInt64}`                                       |
|    ~0% |        -28 B |          0.1% |            91.2 KiB |     3,129 → 3,128 | `Memory{Union{Nothing, Bool}}`                         |

##### Code

| Change |        Delta |             % |                Size |         Instances | Constructor           |
| -----: | -----------: | ------------: | ------------------: | ----------------: | --------------------- |
|  -0.4% | -261.566 KiB | 45.0% → 44.4% | 60.6 MiB → 60.4 MiB |   91,065 → 90,915 | `Core.CodeInstance`   |
|  -0.8% | -245.044 KiB | 23.1% → 22.7% | 31.1 MiB → 30.9 MiB |   78,140 → 78,017 | `Core.MethodInstance` |
|  -0.3% |  -108.12 KiB | 22.7% → 22.5% | 30.6 MiB → 30.5 MiB | 186,161 → 185,957 | `Core.DebugInfo`      |
|    ~0% |   -2.999 KiB | 15.8% → 15.6% |            21.2 MiB |            27,230 | `Method`              |
|    ~0% |       -112 B |          7.9% |            10.7 MiB |            32,451 | `Core.Binding`        |

##### Internal

| Change |       Delta |             % |              Size |         Instances | Constructor         |
| -----: | ----------: | ------------: | ----------------: | ----------------: | ------------------- |
|  -0.2% | -25.609 KiB | 12.2% → 12.1% |          16.4 MiB | 162,385 → 162,181 | `jl_datatype_t`     |
|    ~0% |      -886 B |         10.1% |          13.7 MiB |                 1 | `Core.MethodTable`  |
|  -0.1% |      -384 B |          0.4% | 579 KiB → 578 KiB |   11,395 → 11,383 | `TypeVar`           |
|    ~0% |       -96 B |   8.2% → 8.1% |            11 MiB |               105 | `jl_module_t`       |
|    ~0% |       -78 B |   9.5% → 9.4% |          12.8 MiB |   31,553 → 31,552 | `Core.TypeMapEntry` |
|    ~0% |       -72 B |          0.9% |          1.26 MiB |   14,699 → 14,696 | `Union`             |
|    ~0% |       -16 B |         <0.1% |          36.8 KiB |     2,270 → 2,269 | `Core.Const`        |
|    ~0% |        -6 B |          9.9% |          13.4 MiB |               904 | `Core.TypeMapLevel` |

##### Object

| Change |  Delta |           % |     Size |       Instances | Constructor                 |
| -----: | -----: | ----------: | -------: | --------------: | --------------------------- |
|    ~0% | -164 B |        0.6% |  884 KiB | 14,861 → 14,864 | `<foreign memory - malloc>` |
|    ~0% |  -96 B | 5.9% → 5.8% | 7.92 MiB | 59,719 → 59,717 | `Core.BindingPartition`     |
|    ~0% |  -72 B |        0.6% |  793 KiB |               1 | `Core.MethodCache`          |

#### Retainer paths

Retainer paths with the largest change in contribution to each constructor's retained size.

##### `Core.TypeName`

| Change |    Delta |             % |                Size | Nodes | Path                                        |
| -----: | -------: | ------------: | ------------------: | ----: | ------------------------------------------- |
| +52.8% | +1.5 MiB | 99.7% → 99.8% | 2.84 MiB → 4.34 MiB | 9,940 | `Core.TypeName ←(several paths)– (GC root)` |

##### `SimpleVector`

|  Change |       Delta |            % |                Size |           Nodes | Path                                                                                                                                                                                                |
| ------: | ----------: | -----------: | ------------------: | --------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +137.7% |    +1.5 MiB |  2.4% → 5.4% | 1.09 MiB → 2.59 MiB |             617 | `SimpleVector ←.cache– Core.TypeName ←(several paths)– (GC root)`                                                                                                                                   |
|   -1.2% | -47.055 KiB |  8.2% → 7.9% | 3.81 MiB → 3.76 MiB | 29,501 → 29,486 | `SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                                  |
|   -8.2% | -35.374 KiB |  0.9% → 0.8% |   431 KiB → 396 KiB |   1,912 → 1,910 | `SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                                                                       |
|  -88.0% | -30.108 KiB | 0.1% → <0.1% | 34.2 KiB → 4.09 KiB |              28 | `SimpleVector ←.edges– Core.DebugInfo ←[2]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                            |
|  -97.6% | -24.971 KiB | 0.1% → <0.1% |    25.6 KiB → 640 B |               3 | `SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[2]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)` |

##### `Base.TOMLCache{nothing}`

| Change |  Delta |      % |              Size | Nodes | Path                                                  |
| -----: | -----: | -----: | ----------------: | ----: | ----------------------------------------------------- |
|  +0.1% | +128 B | 100.0% | 102 KiB → 103 KiB |     1 | `Base.TOMLCache{nothing} ←(several paths)– (GC root)` |

##### `Base.TOML.Parser{nothing}`

| Change |  Delta |      % |                Size | Nodes | Path                                                                                 |
| -----: | -----: | -----: | ------------------: | ----: | ------------------------------------------------------------------------------------ |
|  +4.4% | +128 B | 100.0% | 2.86 KiB → 2.98 KiB |     1 | `Base.TOML.Parser{nothing} ←.p– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |

##### `Base.IdSet{Base.Dict{String, Any}}`

| Change |  Delta |             % |                Size | Nodes | Path                                                                                                                                      |
| -----: | -----: | ------------: | ------------------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------- |
|  +9.5% | +128 B | 94.4% → 94.8% | 1.31 KiB → 1.44 KiB |     1 | `Base.IdSet{Base.Dict{String, Any}} ←.defined_tables– Base.TOML.Parser{nothing} ←.p– Base.TOMLCache{nothing} ←(several paths)– (GC root)` |

##### `Core.CodeInstance`

|  Change |        Delta |            % |                Size |           Nodes | Path                                                                                                   |
| ------: | -----------: | -----------: | ------------------: | --------------: | ------------------------------------------------------------------------------------------------------ |
|   -0.4% | -187.025 KiB |        84.0% | 50.9 MiB → 50.7 MiB | 83,569 → 83,417 | `Core.CodeInstance ←(several paths)– (GC root)`                                                        |
|   -0.8% |  -73.951 KiB |        14.9% | 9.04 MiB → 8.97 MiB | 42,285 → 42,260 | `Core.DebugInfo ←(several Core.CodeInstance paths)– (GC root)`                                         |
|   +0.4% |       +284 B |         0.1% | 73.6 KiB → 73.9 KiB |       359 → 360 | `Core.CodeInstance ←.cache– Core.MethodInstance ←.specializations– Method ←(several paths)– (GC root)` |
| removed |       -192 B | <0.1% → 0.0% |         192 B → 0 B |           2 → 0 | `Tuple{Any, String} ←(several Core.CodeInstance paths)– (GC root)`                                     |
| removed |       -192 B | <0.1% → 0.0% |         192 B → 0 B |           2 → 0 | `Tuple{Any, Nothing} ←(several Core.CodeInstance paths)– (GC root)`                                    |

##### `Core.MethodInstance`

|  Change |        Delta |             % |                Size |           Nodes | Path                                                                                             |
| ------: | -----------: | ------------: | ------------------: | --------------: | ------------------------------------------------------------------------------------------------ |
|   -1.0% | -134.801 KiB | 43.2% → 43.1% | 13.4 MiB → 13.3 MiB | 21,933 → 21,866 | `Core.CodeInstance ←(several Core.MethodInstance paths)– (GC root)`                              |
|   -3.5% |  -72.356 KiB |   6.4% → 6.3% | 2.01 MiB → 1.93 MiB |   8,853 → 8,837 | `Core.DebugInfo ←(several Core.MethodInstance paths)– (GC root)`                                 |
|   -0.2% |  -37.601 KiB | 47.4% → 47.7% | 14.8 MiB → 14.7 MiB | 73,996 → 73,872 | `Core.MethodInstance ←(several paths)– (GC root)`                                                |
| removed |       -352 B |  <0.1% → 0.0% |         352 B → 0 B |           1 → 0 | `Core.MethodInstance ←[102]– SimpleVector ←.specializations– Method ←(several paths)– (GC root)` |
|     new |       +352 B |  0.0% → <0.1% |         0 B → 352 B |           0 → 1 | `Core.MethodInstance ←[101]– SimpleVector ←.specializations– Method ←(several paths)– (GC root)` |

##### `Memory{Any}`

|  Change |        Delta |             % |                Size |         Nodes | Path                                                                                                                                                                                                                                      |
| ------: | -----------: | ------------: | ------------------: | ------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -1.5% | -139.174 KiB | 19.6% → 19.4% | 8.98 MiB → 8.85 MiB | 9,596 → 9,546 | `Core.CodeInstance ←(several Memory{Any} paths)– (GC root)`                                                                                                                                                                               |
|   -3.4% |  -70.156 KiB |   4.5% → 4.3% | 2.04 MiB → 1.97 MiB |         6,419 | `Core.DebugInfo ←(several Memory{Any} paths)– (GC root)`                                                                                                                                                                                  |
| removed |  -26.524 KiB |   0.1% → 0.0% |      26.5 KiB → 0 B |         1 → 0 | `Memory{Any} ←.arg1– Core.TypeMapLevel ←[923]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`  |
|     new |  +26.524 KiB |   0.0% → 0.1% |      0 B → 26.5 KiB |         0 → 1 | `Memory{Any} ←.arg1– Core.TypeMapLevel ←[1733]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
| removed |   -13.88 KiB |  <0.1% → 0.0% |      13.9 KiB → 0 B |         1 → 0 | `Memory{Any} ←.arg1– Core.TypeMapLevel ←[1387]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |

##### `Core.DebugInfo`

| Change |       Delta |             % |                Size |           Nodes | Path                                                                                                                                                                          |
| -----: | ----------: | ------------: | ------------------: | --------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -0.7% | -74.104 KiB | 33.6% → 33.5% | 10.3 MiB → 10.2 MiB | 54,377 → 54,350 | `Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                                  |
|  -3.5% | -41.021 KiB |   3.7% → 3.6% |  1.14 MiB → 1.1 MiB |   9,985 → 9,978 | `Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                                                                       |
| -73.4% | -35.233 KiB |  0.2% → <0.1% |   48 KiB → 12.7 KiB |             120 | `Core.DebugInfo ←[2]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                            |
|  -0.2% | -34.221 KiB | 61.7% → 61.9% |            18.9 MiB | 36,362 → 36,270 | `Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                   |
| -96.5% | -30.108 KiB |  0.1% → <0.1% |  31.2 KiB → 1.1 KiB |               7 | `Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[2]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)` |

##### `jl_datatype_t`

|  Change |      Delta |             % |                Size |           Nodes | Path                                                                                                                                                                                                            |
| ------: | ---------: | ------------: | ------------------: | --------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -0.9% | -16.21 KiB | 10.2% → 10.1% | 1.68 MiB → 1.66 MiB | 15,314 → 15,199 | `jl_datatype_t ←.specTypes– Core.MethodInstance ←(several paths)– (GC root)`                                                                                                                                    |
|     ~0% | -3.898 KiB | 57.1% → 57.2% | 9.37 MiB → 9.36 MiB | 92,515 → 92,479 | `jl_datatype_t ←(several paths)– (GC root)`                                                                                                                                                                     |
| removed | -1.296 KiB |  <0.1% → 0.0% |       1.3 KiB → 0 B |           2 → 0 | `jl_datatype_t ←.body– UnionAll ←.body– UnionAll ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|     new | +1.296 KiB |  0.0% → <0.1% |       0 B → 1.3 KiB |           0 → 2 | `jl_datatype_t ←.body– UnionAll ←.body– UnionAll ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[2051]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`  |
|   -3.4% | -1.195 KiB |          0.2% | 35.7 KiB → 34.5 KiB |       337 → 326 | `jl_datatype_t ←[2]– SimpleVector ←.edges– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                                       |

##### `Array{Any, 1}`

|  Change |       Delta |            % |                Size |           Nodes | Path                                                                                                                                                                                                                  |
| ------: | ----------: | -----------: | ------------------: | --------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -0.1% | -12.437 KiB |        68.7% | 8.64 MiB → 8.62 MiB | 68,675 → 68,550 | `Array{Any, 1} ←.backedges– Core.MethodInstance ←(several paths)– (GC root)`                                                                                                                                          |
|   -0.1% |  -2.375 KiB |        17.2% |            2.16 MiB |          14,265 | `Array{Any, 1} ←.roots– Method ←(several paths)– (GC root)`                                                                                                                                                           |
| removed |  -2.289 KiB | <0.1% → 0.0% |      2.29 KiB → 0 B |           1 → 0 | `Array{Any, 1} ←.roots– Method ←.func– Core.TypeMapEntry ←[1915]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                         |
|     new |  +2.289 KiB | 0.0% → <0.1% |      0 B → 2.29 KiB |           0 → 1 | `Array{Any, 1} ←.roots– Method ←.func– Core.TypeMapEntry ←[20205]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                        |
| removed |  -2.187 KiB | <0.1% → 0.0% |      2.19 KiB → 0 B |           1 → 0 | `Array{Any, 1} ←.args– Expr ←[2]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.roots– Method ←.func– Core.TypeMapEntry ←[1915]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |

##### `Method`

|  Change |      Delta |            % |           Size | Nodes | Path                                                                                                                                                                                            |
| ------: | ---------: | -----------: | -------------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -6.838 KiB | <0.1% → 0.0% | 6.84 KiB → 0 B | 1 → 0 | `Method ←.func– Core.TypeMapEntry ←[31717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                         |
|     new | +6.838 KiB | 0.0% → <0.1% | 0 B → 6.84 KiB | 0 → 1 | `Method ←.func– Core.TypeMapEntry ←[22271]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                         |
| removed | -6.431 KiB | <0.1% → 0.0% | 6.43 KiB → 0 B | 1 → 0 | `Method ←.func– Core.TypeMapEntry ←[23967]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                         |
|     new | +6.427 KiB | 0.0% → <0.1% | 0 B → 6.43 KiB | 0 → 1 | `Method ←.func– Core.TypeMapEntry ←[12219]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                         |
| removed | -4.852 KiB | <0.1% → 0.0% | 4.85 KiB → 0 B | 6 → 0 | `Method ←(several paths)– Core.TypeMapLevel ←[11]– Memory{Any} ←.name1– Core.TypeMapLevel ←[27189]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |

##### `Core.MethodTable`

| Change |  Delta |      % |     Size | Nodes | Path                                           |
| -----: | -----: | -----: | -------: | ----: | ---------------------------------------------- |
|    ~0% | -886 B | 100.0% | 13.7 MiB |     1 | `Core.MethodTable ←(several paths)– (GC root)` |

##### `TypeVar`

|  Change |  Delta |            % |                Size |     Nodes | Path                                                                                                                                                                                                                                                                                           |
| ------: | -----: | -----------: | ------------------: | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -7.8% | -384 B |         0.8% | 4.84 KiB → 4.46 KiB | 142 → 130 | `TypeVar ←[1]– SimpleVector ←.sparam_vals– Core.MethodInstance ←(several paths)– (GC root)`                                                                                                                                                                                                    |
| removed | -128 B | <0.1% → 0.0% |         128 B → 0 B |     4 → 0 | `TypeVar ←.var– UnionAll ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                        |
|     new | +128 B | 0.0% → <0.1% |         0 B → 128 B |     0 → 4 | `TypeVar ←.var– UnionAll ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[2051]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                         |
| removed |  -96 B | <0.1% → 0.0% |          96 B → 0 B |     3 → 0 | `TypeVar ←.var– UnionAll ←.body– UnionAll ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                       |
| removed |  -96 B | <0.1% → 0.0% |          96 B → 0 B |     3 → 0 | `TypeVar ←.var– UnionAll ←(several paths)– Core.TypeMapEntry ←.next– Core.TypeMapEntry ←.next– Core.TypeMapEntry ←.next– Core.TypeMapEntry ←[13]– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |

##### `<foreign memory - malloc>`

|  Change |  Delta |             % |       Size |         Nodes | Path                                                                                                                                                                                                                                                                                                                                                                             |
| ------: | -----: | ------------: | ---------: | ------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -0.1% | -160 B | 19.8% → 19.7% |    175 KiB | 4,712 → 4,716 | `<foreign memory - malloc> ← Memory{UInt8} ←.speckeyset– Method ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                     |
| removed |  -96 B |  <0.1% → 0.0% | 96 B → 0 B |         3 → 0 | `<foreign memory - malloc> ← Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1387]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|     new |  +96 B |  0.0% → <0.1% | 0 B → 96 B |         0 → 3 | `<foreign memory - malloc> ← Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1483]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
| removed |  -64 B |  <0.1% → 0.0% | 64 B → 0 B |         2 → 0 | `<foreign memory - malloc> ← Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                     |
| removed |  -64 B |  <0.1% → 0.0% | 64 B → 0 B |         2 → 0 | `<foreign memory - malloc> ← Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapLevel ←[11]– Memory{Any} ←.name1– Core.TypeMapLevel ←[27189]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                            |

##### `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}}`

| Change |  Delta |     % |    Size |         Nodes | Path                                                                                                                  |
| -----: | -----: | ----: | ------: | ------------: | --------------------------------------------------------------------------------------------------------------------- |
|    ~0% | -156 B | 92.3% | 571 KiB | 3,642 → 3,641 | `Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Core.Binding`

| Change | Delta |     % |          Size | Nodes | Path                                                                              |
| -----: | ----: | ----: | ------------: | ----: | --------------------------------------------------------------------------------- |
| -27.3% | -48 B | <0.1% | 176 B → 128 B |     1 | `Core.Binding ←[146]– SimpleVector ←.bindings– JSON3 ←(several paths)– (GC root)` |
| -27.3% | -48 B | <0.1% | 176 B → 128 B |     1 | `Core.Binding ←[384]– SimpleVector ←.bindings– JSON3 ←(several paths)– (GC root)` |
|    ~0% | -16 B |  7.9% |       868 KiB | 3,667 | `Core.Binding ←(several paths)– (GC root)`                                        |

##### `jl_module_t`

| Change | Delta |     % |     Size | Nodes | Path                                      |
| -----: | ----: | ----: | -------: | ----: | ----------------------------------------- |
|    ~0% | -96 B | 95.3% | 10.5 MiB |   105 | `jl_module_t ←(several paths)– (GC root)` |

##### `Core.BindingPartition`

|  Change | Delta |            % |        Size | Nodes | Path                                                                                                                                                |
| ------: | ----: | -----------: | ----------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -50.0% | -48 B |        <0.1% | 96 B → 48 B |     1 | `Core.BindingPartition ←.partitions– Core.Binding ←[384]– SimpleVector ←.bindings– JSON3 ←(several paths)– (GC root)`                               |
|  -50.0% | -48 B |        <0.1% | 96 B → 48 B |     1 | `Core.BindingPartition ←.partitions– Core.Binding ←[146]– SimpleVector ←.bindings– JSON3 ←(several paths)– (GC root)`                               |
| removed | -48 B | <0.1% → 0.0% |  48 B → 0 B | 1 → 0 | `Core.BindingPartition ←.next– Core.BindingPartition ←.partitions– Core.Binding ←[384]– SimpleVector ←.bindings– JSON3 ←(several paths)– (GC root)` |
| removed | -48 B | <0.1% → 0.0% |  48 B → 0 B | 1 → 0 | `Core.BindingPartition ←.next– Core.BindingPartition ←.partitions– Core.Binding ←[146]– SimpleVector ←.bindings– JSON3 ←(several paths)– (GC root)` |

##### `Core.TypeMapEntry`

|  Change |      Delta |            % |           Size | Nodes | Path                                                                                                                                                                   |
| ------: | ---------: | -----------: | -------------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -7.198 KiB |  0.1% → 0.0% |  7.2 KiB → 0 B | 1 → 0 | `Core.TypeMapEntry ←[31717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                               |
|     new | +7.198 KiB |  0.0% → 0.1% |  0 B → 7.2 KiB | 0 → 1 | `Core.TypeMapEntry ←[22271]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                               |
| removed | -6.798 KiB |  0.1% → 0.0% |  6.8 KiB → 0 B | 1 → 0 | `Core.TypeMapEntry ←[23967]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                               |
|     new | +6.794 KiB |  0.0% → 0.1% | 0 B → 6.79 KiB | 0 → 1 | `Core.TypeMapEntry ←[12219]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                               |
| removed | -5.383 KiB | <0.1% → 0.0% | 5.38 KiB → 0 B | 1 → 0 | `Core.TypeMapEntry ←[13]– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |

##### `Union`

|  Change | Delta |            % |       Size |         Nodes | Path                                                                                                                                                                                                                                                                                           |
| ------: | ----: | -----------: | ---------: | ------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -72 B | <0.1% → 0.0% | 72 B → 0 B |         1 → 0 | `Union ←[1]– SimpleVector ←.parameters– Tuple{typeof(JSON3.regularstride), Union{Type{Bool}, Type{Float64}, Type{Int64}, Type{Nothing}}} ←(several paths)– Core.TypeMapEntry ←[25795]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`             |
| removed | -72 B | <0.1% → 0.0% | 72 B → 0 B |         1 → 0 | `Union ←[1]– SimpleVector ←.parameters– Tuple{typeof(JSON3.gettapelen), Union{Type{Bool}, Type{Float64}, Type{Int64}, Type{Nothing}}} ←.sig– Core.TypeMapEntry ←.next– Core.TypeMapEntry ←[14853]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|     new | +72 B | 0.0% → <0.1% | 0 B → 72 B |         0 → 1 | `Union ←[1]– SimpleVector ←.parameters– Tuple{typeof(JSON3.regularstride), Union{Type{Bool}, Type{Float64}, Type{Int64}, Type{Nothing}}} ←(several paths)– Core.TypeMapEntry ←[18397]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`             |
|     new | +72 B | 0.0% → <0.1% | 0 B → 72 B |         0 → 1 | `Union ←[1]– SimpleVector ←.parameters– Tuple{typeof(JSON3.gettapelen), Union{Type{Bool}, Type{Float64}, Type{Int64}, Type{Nothing}}} ←.sig– Core.TypeMapEntry ←.next– Core.TypeMapEntry ←[1615]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`  |
|     ~0% | -48 B |        14.1% |    181 KiB | 4,414 → 4,413 | `Union ←.rettype– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                                                                                                                                               |

##### `Core.MethodCache`

| Change | Delta |      % |    Size | Nodes | Path                                                                     |
| -----: | ----: | -----: | ------: | ----: | ------------------------------------------------------------------------ |
|    ~0% | -72 B | 100.0% | 793 KiB |     1 | `Core.MethodCache ←.cache– Core.MethodTable ←(several paths)– (GC root)` |

##### `Memory{UInt8}`

|  Change |  Delta |            % |          Size |         Nodes | Path                                                                                                                                                                                                                                                                                                                               |
| ------: | -----: | -----------: | ------------: | ------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -0.1% | -184 B |        63.2% |       316 KiB | 5,051 → 5,046 | `Memory{UInt8} ←.speckeyset– Method ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                   |
|  +84.2% | +128 B | <0.1% → 0.1% | 152 B → 280 B |             1 | `Memory{UInt8} ←.idxs– Base.IdSet{Base.Dict{String, Any}} ←.defined_tables– Base.TOML.Parser{nothing} ←.p– Base.TOMLCache{nothing} ←(several paths)– (GC root)`                                                                                                                                                                    |
| removed |  -56 B | <0.1% → 0.0% |    56 B → 0 B |         1 → 0 | `Memory{UInt8} ←.speckeyset– Method ←.func– Core.TypeMapEntry ←[14015]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                                                                |
|     new |  +56 B | 0.0% → <0.1% |    0 B → 56 B |         0 → 1 | `Memory{UInt8} ←.speckeyset– Method ←.func– Core.TypeMapEntry ←[18269]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                                                                |
| removed |  -40 B | <0.1% → 0.0% |    40 B → 0 B |         1 → 0 | `Memory{UInt8} ←.slots– Base.Dict{Symbol, Any} ←.data– Base.Docs.DocStr ←[5]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.docs– Base.Docs.MultiDoc ←[51]– Memory{Any} ←.ht– Base.IdDict{Any, Any} ←.restriction– Core.BindingPartition ←.partitions– Core.Binding ←[15]– SimpleVector ←.bindings– JSON3 ←(several paths)– (GC root)` |

##### `Array{Union{Nothing, Bool}, 1}`

| Change | Delta |     % |    Size |         Nodes | Path                                                                                                                                                        |
| -----: | ----: | ----: | ------: | ------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    ~0% | -52 B | 71.3% | 117 KiB | 2,257 → 2,256 | `Array{Union{Nothing, Bool}, 1} ←.[0]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Array{UInt64, 1}`

|  Change |  Delta |            % |        Size | Nodes | Path                                                                                                                                                                                                                                                                                                                       |
| ------: | -----: | -----------: | ----------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -240 B | <0.1% → 0.0% | 240 B → 0 B | 3 → 0 | `Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1387]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|     new | +240 B | 0.0% → <0.1% | 0 B → 240 B | 0 → 3 | `Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1483]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
| removed | -160 B | <0.1% → 0.0% | 160 B → 0 B | 2 → 0 | `Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                     |
| removed | -160 B | <0.1% → 0.0% | 160 B → 0 B | 2 → 0 | `Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapLevel ←[11]– Memory{Any} ←.name1– Core.TypeMapLevel ←[27189]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                            |
| removed | -160 B | <0.1% → 0.0% | 160 B → 0 B | 2 → 0 | `Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapLevel ←[1349]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                             |

##### `Memory{UInt64}`

|  Change |  Delta |            % |        Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                 |
| ------: | -----: | -----------: | ----------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -168 B | <0.1% → 0.0% | 168 B → 0 B | 3 → 0 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1387]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|     new | +168 B | 0.0% → <0.1% | 0 B → 168 B | 0 → 3 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapEntry ←[1]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[1483]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
| removed | -112 B | <0.1% → 0.0% | 112 B → 0 B | 2 → 0 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Memory{Any} ←.tname– Core.TypeMapLevel ←[27717]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                     |
| removed | -112 B | <0.1% → 0.0% | 112 B → 0 B | 2 → 0 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapLevel ←[11]– Memory{Any} ←.name1– Core.TypeMapLevel ←[27189]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                            |
| removed | -112 B | <0.1% → 0.0% | 112 B → 0 B | 2 → 0 | `Memory{UInt64} ←.ref.mem– Array{UInt64, 1} ←.root_blocks– Method ←(several paths)– Core.TypeMapLevel ←[1349]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                             |

##### `Memory{Union{Nothing, Bool}}`

| Change | Delta |     % |                Size |         Nodes | Path                                                                                                                                                                                                |
| -----: | ----: | ----: | ------------------: | ------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    ~0% | -28 B | 70.7% | 64.5 KiB → 64.4 KiB | 2,257 → 2,256 | `Memory{Union{Nothing, Bool}} ←.ref.mem– Array{Union{Nothing, Bool}, 1} ←.[0]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Core.Const`

| Change | Delta |     % |                Size |     Nodes | Path                                                                                                                                                                               |
| -----: | ----: | ----: | ------------------: | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -0.2% | -16 B | 24.5% | 9.04 KiB → 9.02 KiB | 543 → 542 | `Core.Const ←[1]– Memory{Any} ←.ref.mem– Array{Any, 1} ←.[1]– Tuple{Array{Union{Nothing, Bool}, 1}, Array{Any, 1}} ←.rettype_const– Core.CodeInstance ←(several paths)– (GC root)` |

##### `Core.TypeMapLevel`

|  Change |       Delta |           % |           Size | Nodes | Path                                                                                                                                                                                                                  |
| ------: | ----------: | ----------: | -------------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -31.161 KiB | 0.2% → 0.0% | 31.2 KiB → 0 B | 1 → 0 | `Core.TypeMapLevel ←[923]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`  |
|     new | +31.161 KiB | 0.0% → 0.2% | 0 B → 31.2 KiB | 0 → 1 | `Core.TypeMapLevel ←[1733]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
| removed | -21.168 KiB | 0.2% → 0.0% | 21.2 KiB → 0 B | 1 → 0 | `Core.TypeMapLevel ←[1387]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
|     new | +21.168 KiB | 0.0% → 0.2% | 0 B → 21.2 KiB | 0 → 1 | `Core.TypeMapLevel ←[1483]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)` |
| removed | -15.615 KiB | 0.1% → 0.0% | 15.6 KiB → 0 B | 1 → 0 | `Core.TypeMapLevel ←[5017]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                               |

## Largest strings

### Regressions

Strings with the largest increase in bytes. Categories account for at least 1.0% of self size on the base or the current side.

#### String

| Change | Delta |     % |                Size |     Instances | Paths | Value        | Example path                                                                                                                                                                                                                        |
| -----: | ----: | ----: | ------------------: | ------------: | ----: | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    ~0% | +90 B |  0.3% |             351 KiB | 5,601 → 5,603 |   486 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                            |
|  +1.1% | +81 B | <0.1% | 7.29 KiB → 7.37 KiB |     125 → 126 |     1 | `<redacted>` | `<redacted> ←.inferred– Core.CodeInstance ←.cache– Core.MethodInstance ←.specializations– Method ←(several paths)– (GC root)`                                                                                                       |
|  +0.1% | +68 B |  0.1% |             126 KiB | 3,699 → 3,701 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Method ←(several paths)– (GC root)`                                                                                                                                             |
|    ~0% | +46 B |  0.1% |             172 KiB | 3,392 → 3,394 |   662 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←[2]– SimpleVector ←.edges– Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)` |
|  +0.8% | +27 B | <0.1% | 3.13 KiB → 3.16 KiB |     136 → 137 |     1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←.cache– Core.MethodInstance ←.specializations– Method ←(several paths)– (GC root)`                                                                           |

### Improvements

Strings with the largest decrease in bytes. Categories account for at least 1.0% of self size on the base or the current side.

#### String

| Change |        Delta |             % |                Size |       Instances |   Paths | Value        | Example path                                                                                                                                                                                                                                                                                                                                                                                                                |
| -----: | -----------: | ------------: | ------------------: | --------------: | ------: | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -0.7% | -115.487 KiB | 11.4% → 11.2% | 15.3 MiB → 15.2 MiB | 49,194 → 49,147 |       1 | `<redacted>` | `<redacted> ←.inferred– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                      |
|  -0.6% |  -25.994 KiB |   3.3% → 3.2% | 4.39 MiB → 4.36 MiB | 54,263 → 54,236 |       1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                         |
|  -0.2% |  -23.657 KiB |          8.2% |            11.1 MiB | 26,138 → 26,052 |       1 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                          |
|  -0.9% |   -7.981 KiB |          0.6% |   896 KiB → 888 KiB | 20,480 → 20,464 |      64 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                              |
|  -2.1% |   -7.325 KiB |          0.2% |   343 KiB → 335 KiB |           3,531 |      95 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←[4]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                   |
| -57.4% |   -5.689 KiB |         <0.1% | 9.91 KiB → 4.22 KiB |         81 → 79 | 48 → 47 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[5]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                            |
|  -2.4% |   -5.136 KiB |   0.2% → 0.1% |   211 KiB → 206 KiB |           1,508 |     182 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                                                                                                                        |
| -15.9% |   -5.128 KiB |         <0.1% | 32.3 KiB → 27.1 KiB |             319 |     108 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                                  |
| -10.5% |   -5.125 KiB |         <0.1% | 48.6 KiB → 43.5 KiB |             739 |     169 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←[2]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                                                                                                                                                             |
| -27.4% |   -5.123 KiB |         <0.1% | 18.7 KiB → 13.6 KiB |             252 |     108 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←[3]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)`                                                                                       |
| -52.3% |   -3.077 KiB |         <0.1% |  5.88 KiB → 2.8 KiB |         41 → 31 | 29 → 24 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←[1]– SimpleVector ←.edges– Core.DebugInfo ←[2]– SimpleVector ←.edges– Core.DebugInfo ←[8]– SimpleVector ←.edges– Core.DebugInfo ←(several paths)– (GC root)` |
|  -0.1% |   -2.353 KiB |          1.3% |            1.77 MiB | 37,478 → 37,414 |     163 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←[0]– SimpleVector ←.edges– Core.DebugInfo ←.debuginfo– Core.CodeInstance ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                               |
|    ~0% |        -81 B |          3.6% |            4.86 MiB |          16,241 |       1 | `<redacted>` | `<redacted> ←.source– Method ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                                   |
|    ~0% |         -3 B |          0.1% |             171 KiB |           2,517 |   2,517 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Method ←.func– Core.TypeMapEntry ←[32753]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                                                                                                                                  |
|    ~0% |         -1 B |          0.8% |             1.1 MiB |           2,607 |   2,607 | `<redacted>` | `<redacted> ←.source– Method ←.func– Core.TypeMapEntry ←[32753]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                |
|    ~0% |         -1 B |         <0.1% |            13.4 KiB |              59 |      17 | `<redacted>` | `<redacted> ←.source– Method ←(several paths)– Core.TypeMapLevel ←[1751]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                                                         |
|    ~0% |         -1 B |         <0.1% |            2.14 KiB |              59 |      17 | `<redacted>` | `<redacted> ←.codelocs– Core.DebugInfo ←.debuginfo– Method ←(several paths)– Core.TypeMapLevel ←[1751]– Memory{Any} ←.arg1– Core.TypeMapLevel ←[15]– Memory{Any} ←.name1– Core.TypeMapLevel ←[14543]– Memory{Any} ←.arg1– Core.TypeMapLevel ←.defs– Core.MethodTable ←(several paths)– (GC root)`                                                                                                                           |
