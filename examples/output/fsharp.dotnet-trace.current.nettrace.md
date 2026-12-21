# Wall time profile

Spent 4.96s over 1,747 samples (2.8ms per sample).

| Category         |     % |    Time | Samples |
| ---------------- | ----: | ------: | ------: |
| Native           | 80.3% |   3.98s |   1,405 |
| Standard library | 12.1% | 600.1ms |     195 |
| Unknown          |  6.8% | 335.3ms |     126 |
| Third-party      |  0.8% |  41.3ms |      20 |
| Ours             | <0.1% |   1.6ms |       1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 4.85s (97.7%) main(String[]) at Profile
│   ├── 2.36s (47.5%) Invoke(BindingEnv) at Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965
│   │   ├── 1.43s (28.9%) Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>) at Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10
│   │   │   └── 1.43s (28.9%) getUnionCaseInfo(Type, String) at Microsoft.FSharp.Quotations.PatternsModule
│   │   │       ├── 1.39s (28.1%) GetUnionCases(Type, FSharpOption`1<BindingFlags>) at Microsoft.FSharp.Reflection.FSharpType
│   │   │       │   ├── 955.1ms (19.3%) getTypeOfReprType(Type, BindingFlags) at Microsoft.FSharp.Reflection.Impl
│   │   │       │   │   ├── … 769.8ms (15.5%) FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&) at System.Reflection.CustomAttribute
│   │   │       │   │   │   ├── … 716.5ms (14.4%, self 2.4%, self 6.3% globally) 0x109e044ec
│   │   │       │   │   │   │   └── 597.9ms (12.1%, self 80.3% globally) UNMANAGED_CODE_TIME
│   │   │       │   │   │   └── 53.3ms (1.1%) 3 more callees, led by (0.6%) ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[]) at System.ModuleHandle
│   │   │       │   │   └── 183.7ms (3.7%) get@472-1(BindingFlags, Type) …
│   │   │       │   ├── 222.8ms (4.5%) checkUnionType(Type, BindingFlags) at Microsoft.FSharp.Reflection.Impl …
│   │   │       │   ├── … 175.0ms (3.5%) FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&) at System.Reflection.CustomAttribute
│   │   │       │   │   ├── … 16.0ms (0.3%) 0x109e049e4
│   │   │       │   │   └── 159.0ms (3.2%) 3 more callees, led by (2.9%) ResolveType(int32, Type[], Type[]) at System.Reflection.RuntimeModule
│   │   │       │   └── 36.1ms (0.7%) getUnionTypeTagNameMap(Type, BindingFlags) at Microsoft.FSharp.Reflection.Impl
│   │   │       │       ├── 14.8ms (0.3%) Sort(!!0[], int32, int32, IComparer`1<!!0>) at System.Array
│   │   │       │       │   └── 14.8ms (0.3%) Sort(Span`1<!0>, IComparer`1<!0>) at System.Collections.Generic.ArraySortHelper`1[System.__Canon]
│   │   │       │       └── 10.3ms (0.2%) Add(!0) at System.RuntimeType+ListBuilder`1[System.__Canon]
│   │   │       │           └── 10.3ms (0.2%) StelemRef_Helper(Object&, void*, Object) at System.Runtime.CompilerServices.CastHelpers
│   │   │       ├── 32.0ms (0.6%) get_Name() at Microsoft.FSharp.Reflection.UnionCaseInfo …
│   │   │       └── 8.1ms (0.2%) find(IComparer`1<!!0>, !!0, MapTree`2<!!0, !!1>) at Microsoft.FSharp.Collections.MapTreeModule
│   │   │           └── 8.1ms (0.2%) tryGetValue(IComparer`1<!!0>, !!0, !!1&, MapTree`2<!!0, !!1>)
│   │   ├── … 762.8ms (15.4%, self 3.5%, self 4.3% globally) MakeGenericType(Type[]) at System.RuntimeType
│   │   │   └── 590.6ms (11.9%) 2 more callees, led by (10.4%) UNMANAGED_CODE_TIME
│   │   └── 157.1ms (3.2%) 4 more callees, led by (2.9%) Invoke(FSharpFunc`2<int32, Type>) at Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3
│   ├── … 776.3ms (15.6%) Invoke(BindingEnv) at Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5
│   │   ├── 287.8ms (5.8%) map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>) at Microsoft.FSharp.Primitives.Basics.List
│   │   │   ├── … 178.3ms (3.6%, self 0.6%) GetInstantiationInternal() at System.RuntimeTypeHandle
│   │   │   │   └── 147.0ms (3.0%) UNMANAGED_CODE_TIME
│   │   │   └── 102.8ms (2.1%) 3 more callees, led by (1.4%) Invoke(BindingEnv) at Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965
│   │   └── 488.5ms (9.8%) 2 more callees, led by (9.8%) Invoke(BindingEnv) at Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2
│   ├── 768.0ms (15.5%) .ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>) at Argu.ArgumentParser`1[System.__Canon]
│   │   ├── 586.1ms (11.8%) CreateValue() at System.Lazy`1[System.__Canon]
│   │   │   └── … 586.1ms (11.8%, self 0.8% globally) ExecutionAndPublication(LazyHelper, bool) at System.Lazy`1[System.__Canon]
│   │   │       └── 586.1ms (11.8%) ViaFactory(LazyThreadSafetyMode) …
│   │   └── 181.8ms (3.7%) 2 more callees, led by (3.2%) getDefaultCharacterWidth() at Argu.Utils
│   └── 926.8ms (18.7%) 12 more callees, led by (7.5%) deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[]) at Microsoft.FSharp.Quotations.PatternsModule
├── 47.0ms (0.9%) OnStart(String, String, int32, Guid&, Guid&, EventActivityOptions, bool) at System.Diagnostics.Tracing.ActivityTracker
└── 64.9ms (1.3%) 2 more root frames, led by (1.1%) StartAssemblyLoad(Guid&, Guid&) at System.Runtime.Loader.AssemblyLoadContext
```

## Hottest functions

### Self time

Functions with the most wall time spent within the function body, excluding callees.

|     % |    Time | Samples | Function                                                                                  | Location                                                         |
| ----: | ------: | ------: | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 80.3% |   3.98s |   1,405 | `UNMANAGED_CODE_TIME`                                                                     | `<unknown>`                                                      |
|  6.3% | 311.5ms |     114 | `0x109e044ec`                                                                             | `<unknown>`                                                      |
|  4.3% | 215.8ms |      88 | `MakeGenericType(Type[])`                                                                 | `System.RuntimeType`                                             |
|  0.9% |  47.0ms |       1 | `OnStart(String, String, int32, Guid&, Guid&, EventActivityOptions, bool)`                | `System.Diagnostics.Tracing.ActivityTracker`                     |
|  0.8% |  38.3ms |      11 | `ExecutionAndPublication(LazyHelper, bool)`                                               | ``System.Lazy`1[System.__Canon]``                                |
|  0.7% |  33.1ms |      10 | `GetInstantiationInternal()`                                                              | `System.RuntimeTypeHandle`                                       |
|  0.5% |  22.5ms |       6 | `StelemRef_Helper(Object&, void*, Object)`                                                | `System.Runtime.CompilerServices.CastHelpers`                    |
|  0.4% |  21.9ms |       4 | `getUnionTypeTagNameMap(Type, BindingFlags)`                                              | `Microsoft.FSharp.Reflection.Impl`                               |
|  0.3% |  15.9ms |       8 | `0x109e049e4`                                                                             | `<unknown>`                                                      |
|  0.3% |  15.8ms |       2 | ``tryGetValue(IComparer`1<!!0>, !!0, !!1&, MapTree`2<!!0, !!1>)``                         | `Microsoft.FSharp.Collections.MapTreeModule`                     |
|  0.3% |  15.5ms |       8 | `ToUnionParseResults()`                                                                   | `Argu.CliParser+CliParseResultAggregator`                        |
|  0.3% |  12.7ms |       5 | ``u_list_aux(FSharpFunc`2<InputState, !!0>, FSharpList`1<!!0>, InputState)``              | `Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle`      |
|  0.2% |  11.9ms |       2 | ``Sort(Span`1<!0>, IComparer`1<!0>)``                                                     | ``System.Collections.Generic.ArraySortHelper`1[System.__Canon]`` |
|  0.2% |  11.3ms |       3 | `ToArray()`                                                                               | ``System.Collections.Generic.List`1[System.__Canon]``            |
|  0.2% |  11.2ms |       2 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                           | `System.Reflection.CustomAttribute`                              |
|  0.2% |  11.1ms |       6 | `u_dtype(InputState)`                                                                     | `Microsoft.FSharp.Quotations.PatternsModule`                     |
|  0.2% |  10.2ms |       2 | ``TryParseBinaryIntegerStyle(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                                                  |
|  0.2% |   8.9ms |       4 | `GetNextToken(bool, UnionArgInfo)`                                                        | `Argu.CliParser+CliTokenReader`                                  |
|  0.2% |   8.2ms |       3 | `IsInstanceOfClass(void*, Object)`                                                        | `System.Runtime.CompilerServices.CastHelpers`                    |
|  0.2% |   7.9ms |       4 | `0x109e02040`                                                                             | `<unknown>`                                                      |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Native

|     % |  Time | Samples | Function              | Location    |
| ----: | ----: | ------: | --------------------- | ----------- |
| 80.3% | 3.98s |   1,405 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### Standard library

|    % |    Time | Samples | Function                                                                                  | Location                                                         |
| ---: | ------: | ------: | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 4.3% | 215.8ms |      88 | `MakeGenericType(Type[])`                                                                 | `System.RuntimeType`                                             |
| 0.9% |  47.0ms |       1 | `OnStart(String, String, int32, Guid&, Guid&, EventActivityOptions, bool)`                | `System.Diagnostics.Tracing.ActivityTracker`                     |
| 0.8% |  38.3ms |      11 | `ExecutionAndPublication(LazyHelper, bool)`                                               | ``System.Lazy`1[System.__Canon]``                                |
| 0.7% |  33.1ms |      10 | `GetInstantiationInternal()`                                                              | `System.RuntimeTypeHandle`                                       |
| 0.5% |  22.5ms |       6 | `StelemRef_Helper(Object&, void*, Object)`                                                | `System.Runtime.CompilerServices.CastHelpers`                    |
| 0.4% |  21.9ms |       4 | `getUnionTypeTagNameMap(Type, BindingFlags)`                                              | `Microsoft.FSharp.Reflection.Impl`                               |
| 0.3% |  15.8ms |       2 | ``tryGetValue(IComparer`1<!!0>, !!0, !!1&, MapTree`2<!!0, !!1>)``                         | `Microsoft.FSharp.Collections.MapTreeModule`                     |
| 0.3% |  12.7ms |       5 | ``u_list_aux(FSharpFunc`2<InputState, !!0>, FSharpList`1<!!0>, InputState)``              | `Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle`      |
| 0.2% |  11.9ms |       2 | ``Sort(Span`1<!0>, IComparer`1<!0>)``                                                     | ``System.Collections.Generic.ArraySortHelper`1[System.__Canon]`` |
| 0.2% |  11.3ms |       3 | `ToArray()`                                                                               | ``System.Collections.Generic.List`1[System.__Canon]``            |
| 0.2% |  11.2ms |       2 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                           | `System.Reflection.CustomAttribute`                              |
| 0.2% |  11.1ms |       6 | `u_dtype(InputState)`                                                                     | `Microsoft.FSharp.Quotations.PatternsModule`                     |
| 0.2% |  10.2ms |       2 | ``TryParseBinaryIntegerStyle(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                                                  |
| 0.2% |   8.2ms |       3 | `IsInstanceOfClass(void*, Object)`                                                        | `System.Runtime.CompilerServices.CastHelpers`                    |
| 0.2% |   7.7ms |       3 | `u_Expr(InputState)`                                                                      | `Microsoft.FSharp.Quotations.PatternsModule`                     |
| 0.1% |   7.0ms |       2 | ``IntroSort(Span`1<!0>, int32, Comparison`1<!0>)``                                        | ``System.Collections.Generic.ArraySortHelper`1[System.__Canon]`` |
| 0.1% |   5.5ms |       1 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)``                                | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2146-16` |
| 0.1% |   5.4ms |       2 | `GetSectionRecursive(String, bool, bool, bool, bool, Object&, Object&)`                   | `System.Configuration.BaseConfigurationRecord`                   |
| 0.1% |   5.4ms |       3 | `Invoke(BindingEnv)`                                                                      | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`         |
| 0.1% |   5.3ms |       2 | `Instantiate(Type[])`                                                                     | `System.RuntimeTypeHandle`                                       |

##### Unknown

|    % |    Time | Samples | Function      | Location    |
| ---: | ------: | ------: | ------------- | ----------- |
| 6.3% | 311.5ms |     114 | `0x109e044ec` | `<unknown>` |
| 0.3% |  15.9ms |       8 | `0x109e049e4` | `<unknown>` |
| 0.2% |   7.9ms |       4 | `0x109e02040` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `UNMANAGED_CODE_TIME` (`<unknown>`)

|     % |    Time | Samples | Caller                             | Location                          |
| ----: | ------: | ------: | ---------------------------------- | --------------------------------- |
| 40.3% |   1.60s |     632 | `0x109e044ec`                      | `<unknown>`                       |
| 20.0% | 795.1ms |     322 | `MakeGenericType(Type[])`          | `System.RuntimeType`              |
|  3.9% | 156.9ms |      67 | `GetInstantiationInternal()`       | `System.RuntimeTypeHandle`        |
|  3.8% | 152.4ms |      45 | `0x109e02040`                      | `<unknown>`                       |
|  2.4% |  93.6ms |      15 | `ViaFactory(LazyThreadSafetyMode)` | ``System.Lazy`1[System.__Canon]`` |

##### `0x109e044ec` (`<unknown>`)

|      % |    Time | Samples | Caller                                                               | Location              |
| -----: | ------: | ------: | -------------------------------------------------------------------- | --------------------- |
| 100.0% | 311.5ms |     114 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle` |

##### `MakeGenericType(Type[])` (`System.RuntimeType`)

|     % |    Time | Samples | Caller                                | Location                                                    |
| ----: | ------: | ------: | ------------------------------------- | ----------------------------------------------------------- |
| 88.4% | 190.8ms |      75 | `Invoke(BindingEnv)`                  | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`    |
|  6.6% |  14.2ms |       7 | `main(String[])`                      | `Profile`                                                   |
|  5.0% |  10.8ms |       6 | ``Invoke(FSharpFunc`2<int32, Type>)`` | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3` |

##### `ExecutionAndPublication(LazyHelper, bool)` (``System.Lazy`1[System.__Canon]``)

|      % |   Time | Samples | Caller          | Location                          |
| -----: | -----: | ------: | --------------- | --------------------------------- |
| 100.0% | 38.3ms |      11 | `CreateValue()` | ``System.Lazy`1[System.__Canon]`` |

##### `GetInstantiationInternal()` (`System.RuntimeTypeHandle`)

|      % |   Time | Samples | Caller                          | Location             |
| -----: | -----: | ------: | ------------------------------- | -------------------- |
| 100.0% | 33.1ms |      10 | `GetGenericArgumentsInternal()` | `System.RuntimeType` |

##### `StelemRef_Helper(Object&, void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % |   Time | Samples | Caller                                                          | Location                                             |
| ----: | -----: | ------: | --------------------------------------------------------------- | ---------------------------------------------------- |
| 64.8% | 14.6ms |       3 | `Add(!0)`                                                       | ``System.RuntimeType+ListBuilder`1[System.__Canon]`` |
| 27.8% |  6.3ms |       2 | ``mkNamedType(Type, FSharpList`1<Type>)``                       | `Microsoft.FSharp.Quotations.PatternsModule`         |
|  7.4% |  1.7ms |       1 | `filterViaMask(unsigned int32[], unsigned int32, int32, !!0[])` | `Microsoft.FSharp.Collections.ArrayModule+Filter`    |

##### `getUnionTypeTagNameMap(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|     % |   Time | Samples | Caller                                                | Location                                 |
| ----: | -----: | ------: | ----------------------------------------------------- | ---------------------------------------- |
| 50.2% | 11.0ms |       2 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpType` |
| 49.8% | 10.9ms |       2 | `getUnionTagConverter(Type, BindingFlags)`            | `Microsoft.FSharp.Reflection.Impl`       |

##### `0x109e049e4` (`<unknown>`)

|      % |   Time | Samples | Caller                                                                                          | Location              |
| -----: | -----: | ------: | ----------------------------------------------------------------------------------------------- | --------------------- |
| 100.0% | 15.9ms |       8 | ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` | `System.ModuleHandle` |

##### ``tryGetValue(IComparer`1<!!0>, !!0, !!1&, MapTree`2<!!0, !!1>)`` (`Microsoft.FSharp.Collections.MapTreeModule`)

|      % |   Time | Samples | Caller                                               | Location                                     |
| -----: | -----: | ------: | ---------------------------------------------------- | -------------------------------------------- |
| 100.0% | 15.8ms |       2 | ``find(IComparer`1<!!0>, !!0, MapTree`2<!!0, !!1>)`` | `Microsoft.FSharp.Collections.MapTreeModule` |

##### `ToUnionParseResults()` (`Argu.CliParser+CliParseResultAggregator`)

|      % |   Time | Samples | Caller                                                                                                                                      | Location                                  |
| -----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| 100.0% | 15.5ms |       8 | ``Parse(FSharpOption`1<String[]>, FSharpOption`1<IConfigurationReader>, FSharpOption`1<bool>, FSharpOption`1<bool>, FSharpOption`1<bool>)`` | ``Argu.ArgumentParser`1[System.__Canon]`` |

##### ``u_list_aux(FSharpFunc`2<InputState, !!0>, FSharpList`1<!!0>, InputState)`` (`Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle`)

|     % |  Time | Samples | Caller                                                                            | Location                                                    |
| ----: | ----: | ------: | --------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 67.6% | 8.6ms |       3 | `u_Expr(InputState)`                                                              | `Microsoft.FSharp.Quotations.PatternsModule`                |
| 16.8% | 2.1ms |       1 | ``unpickleObj(Assembly, Type[], FSharpFunc`2<InputState, !!0>, unsigned int8[])`` | `Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle` |
| 15.5% | 2.0ms |       1 | `Invoke(InputState)`                                                              | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-2` |

##### ``Sort(Span`1<!0>, IComparer`1<!0>)`` (``System.Collections.Generic.ArraySortHelper`1[System.__Canon]``)

|      % |   Time | Samples | Caller                                          | Location       |
| -----: | -----: | ------: | ----------------------------------------------- | -------------- |
| 100.0% | 11.9ms |       2 | ``Sort(!!0[], int32, int32, IComparer`1<!!0>)`` | `System.Array` |

##### `ToArray()` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |   Time | Samples | Caller                  | Location                                  |
| -----: | -----: | ------: | ----------------------- | ----------------------------------------- |
| 100.0% | 11.3ms |       3 | `ToUnionParseResults()` | `Argu.CliParser+CliParseResultAggregator` |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

|      % |   Time | Samples | Caller                                                | Location                            |
| -----: | -----: | ------: | ----------------------------------------------------- | ----------------------------------- |
| 100.0% | 11.2ms |       2 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |

##### `u_dtype(InputState)` (`Microsoft.FSharp.Quotations.PatternsModule`)

|      % |   Time | Samples | Caller                                                                       | Location                                                    |
| -----: | -----: | ------: | ---------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 100.0% | 11.1ms |       6 | ``u_list_aux(FSharpFunc`2<InputState, !!0>, FSharpList`1<!!0>, InputState)`` | `Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle` |

##### ``TryParseBinaryIntegerStyle(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

|      % |   Time | Samples | Caller                      | Location                                     |
| -----: | -----: | ------: | --------------------------- | -------------------------------------------- |
| 100.0% | 10.2ms |       2 | `u_tyconstSpec(InputState)` | `Microsoft.FSharp.Quotations.PatternsModule` |

##### `GetNextToken(bool, UnionArgInfo)` (`Argu.CliParser+CliTokenReader`)

|     % |  Time | Samples | Caller                                                                           | Location         |
| ----: | ----: | ------: | -------------------------------------------------------------------------------- | ---------------- |
| 54.6% | 4.8ms |       2 | `parseNextField@321(CliParseState, UnionArgInfo, FieldParserInfo)`               | `Argu.CliParser` |
| 45.4% | 4.0ms |       2 | `parseCommandLinePartial(CliParseState, UnionArgInfo, CliParseResultAggregator)` | `Argu.CliParser` |

##### `IsInstanceOfClass(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % |  Time | Samples | Caller                                                          | Location                                                                                                       |
| ----: | ----: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 62.6% | 5.2ms |       2 | `Invoke(BindingEnv)`                                            | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`                                                       |
| 37.4% | 3.1ms |       1 | ``InvokeFast(FSharpFunc`2<!0, FSharpFunc`2<!1, !!0>>, !0, !1)`` | ``Microsoft.FSharp.Core.FSharpFunc`2[System.__Canon,Microsoft.FSharp.Core.FSharpValueOption`1[System.Int32]]`` |

##### `0x109e02040` (`<unknown>`)

|      % |  Time | Samples | Caller                    | Location             |
| -----: | ----: | ------: | ------------------------- | -------------------- |
| 100.0% | 7.9ms |       4 | `MakeGenericType(Type[])` | `System.RuntimeType` |

##### `u_Expr(InputState)` (`Microsoft.FSharp.Quotations.PatternsModule`)

|     % |  Time | Samples | Caller                                                                       | Location                                                    |
| ----: | ----: | ------: | ---------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 52.6% | 4.1ms |       1 | `main(String[])`                                                             | `Profile`                                                   |
| 24.8% | 1.9ms |       1 | ``u_list_aux(FSharpFunc`2<InputState, !!0>, FSharpList`1<!!0>, InputState)`` | `Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle` |
| 22.5% | 1.7ms |       1 | `u_Expr(InputState)`                                                         | `Microsoft.FSharp.Quotations.PatternsModule`                |

##### ``IntroSort(Span`1<!0>, int32, Comparison`1<!0>)`` (``System.Collections.Generic.ArraySortHelper`1[System.__Canon]``)

|      % |  Time | Samples | Caller                                | Location                                                         |
| -----: | ----: | ------: | ------------------------------------- | ---------------------------------------------------------------- |
| 100.0% | 7.0ms |       2 | ``Sort(Span`1<!0>, IComparer`1<!0>)`` | ``System.Collections.Generic.ArraySortHelper`1[System.__Canon]`` |

##### ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2146-16`)

|      % |  Time | Samples | Caller               | Location                                                 |
| -----: | ----: | ------: | -------------------- | -------------------------------------------------------- |
| 100.0% | 5.5ms |       1 | `Invoke(BindingEnv)` | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |

##### `GetSectionRecursive(String, bool, bool, bool, bool, Object&, Object&)` (`System.Configuration.BaseConfigurationRecord`)

|     % |  Time | Samples | Caller                           | Location                                       |
| ----: | ----: | ------: | -------------------------------- | ---------------------------------------------- |
| 65.0% | 3.5ms |       1 | `GetSection(String)`             | `System.Configuration.ConfigurationManager`    |
| 35.0% | 1.9ms |       1 | `GetSection(String, bool, bool)` | `System.Configuration.BaseConfigurationRecord` |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)

|     % |  Time | Samples | Caller                                                                               | Location                                  |
| ----: | ----: | ------: | ------------------------------------------------------------------------------------ | ----------------------------------------- |
| 60.1% | 3.3ms |       2 | `main(String[])`                                                                     | `Profile`                                 |
| 39.9% | 2.2ms |       1 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` | `Microsoft.FSharp.Primitives.Basics.List` |

##### `Instantiate(Type[])` (`System.RuntimeTypeHandle`)

|      % |  Time | Samples | Caller                    | Location             |
| -----: | ----: | ------: | ------------------------- | -------------------- |
| 100.0% | 5.3ms |       2 | `MakeGenericType(Type[])` | `System.RuntimeType` |

### Total time

Functions with the most wall time spent within the function and its callees. Every value includes callees.

|     % |    Time | Samples | Function                                                                                                                                                                           | Location                                                         |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 97.7% |   4.85s |   1,722 | `main(String[])`                                                                                                                                                                   | `Profile`                                                        |
| 80.3% |   3.98s |   1,405 | `UNMANAGED_CODE_TIME`                                                                                                                                                              | `<unknown>`                                                      |
| 70.5% |   3.50s |   1,343 | `Invoke(BindingEnv)`                                                                                                                                                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`         |
| 43.5% |   2.16s |     821 | `getUnionCaseInfo(Type, String)`                                                                                                                                                   | `Microsoft.FSharp.Quotations.PatternsModule`                     |
| 43.5% |   2.16s |     821 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)``                                                                                                                         | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10` |
| 42.8% |   2.12s |     810 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)``                                                                                                                              | `Microsoft.FSharp.Reflection.FSharpType`                         |
| 41.2% |   2.04s |     795 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                                                                                                                    | `System.Reflection.CustomAttribute`                              |
| 41.1% |   2.04s |     792 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)`                                                                                                                              | `System.Reflection.CustomAttribute`                              |
| 40.9% |   2.03s |     793 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)``                                                                    | `System.Reflection.CustomAttribute`                              |
| 40.7% |   2.02s |     787 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute`                              |
| 38.6% |   1.92s |     746 | `0x109e044ec`                                                                                                                                                                      | `<unknown>`                                                      |
| 38.6% |   1.92s |     747 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])`                                                                                                               | `System.ModuleHandle`                                            |
| 37.2% |   1.85s |     714 | `ResolveType(int32, Type[], Type[])`                                                                                                                                               | `System.Reflection.RuntimeModule`                                |
| 30.9% |   1.54s |     605 | `getTypeOfReprType(Type, BindingFlags)`                                                                                                                                            | `Microsoft.FSharp.Reflection.Impl`                               |
| 28.7% |   1.42s |     559 | `MakeGenericType(Type[])`                                                                                                                                                          | `System.RuntimeType`                                             |
| 25.1% |   1.24s |     495 | `isExceptionRepr(Type, BindingFlags)`                                                                                                                                              | `Microsoft.FSharp.Reflection.Impl`                               |
| 23.5% |   1.17s |     415 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                                                                 | `Microsoft.FSharp.Quotations.PatternsModule`                     |
| 23.1% |   1.15s |     407 | `Invoke(BindingEnv)`                                                                                                                                                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`       |
| 21.4% |   1.06s |     406 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)``                                                                                               | `Microsoft.FSharp.Primitives.Basics.List`                        |
| 16.0% | 795.5ms |     286 | `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                                                               | `Microsoft.FSharp.Quotations.FSharpExpr`                         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Native

|     % |  Time | Samples | Function              | Location    |
| ----: | ----: | ------: | --------------------- | ----------- |
| 80.3% | 3.98s |   1,405 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### Standard library

|     % |    Time | Samples | Function                                                                                                                                                                           | Location                                                         |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 70.5% |   3.50s |   1,343 | `Invoke(BindingEnv)`                                                                                                                                                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`         |
| 43.5% |   2.16s |     821 | `getUnionCaseInfo(Type, String)`                                                                                                                                                   | `Microsoft.FSharp.Quotations.PatternsModule`                     |
| 43.5% |   2.16s |     821 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)``                                                                                                                         | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10` |
| 42.8% |   2.12s |     810 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)``                                                                                                                              | `Microsoft.FSharp.Reflection.FSharpType`                         |
| 41.2% |   2.04s |     795 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                                                                                                                    | `System.Reflection.CustomAttribute`                              |
| 41.1% |   2.04s |     792 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)`                                                                                                                              | `System.Reflection.CustomAttribute`                              |
| 40.9% |   2.03s |     793 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)``                                                                    | `System.Reflection.CustomAttribute`                              |
| 40.7% |   2.02s |     787 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute`                              |
| 38.6% |   1.92s |     747 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])`                                                                                                               | `System.ModuleHandle`                                            |
| 37.2% |   1.85s |     714 | `ResolveType(int32, Type[], Type[])`                                                                                                                                               | `System.Reflection.RuntimeModule`                                |
| 30.9% |   1.54s |     605 | `getTypeOfReprType(Type, BindingFlags)`                                                                                                                                            | `Microsoft.FSharp.Reflection.Impl`                               |
| 28.7% |   1.42s |     559 | `MakeGenericType(Type[])`                                                                                                                                                          | `System.RuntimeType`                                             |
| 25.1% |   1.24s |     495 | `isExceptionRepr(Type, BindingFlags)`                                                                                                                                              | `Microsoft.FSharp.Reflection.Impl`                               |
| 23.5% |   1.17s |     415 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                                                                 | `Microsoft.FSharp.Quotations.PatternsModule`                     |
| 23.1% |   1.15s |     407 | `Invoke(BindingEnv)`                                                                                                                                                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`       |
| 21.4% |   1.06s |     406 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)``                                                                                               | `Microsoft.FSharp.Primitives.Basics.List`                        |
| 16.0% | 795.5ms |     286 | `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                                                               | `Microsoft.FSharp.Quotations.FSharpExpr`                         |
| 15.8% | 784.3ms |     164 | `ExecutionAndPublication(LazyHelper, bool)`                                                                                                                                        | ``System.Lazy`1[System.__Canon]``                                |
| 15.8% | 784.3ms |     164 | `CreateValue()`                                                                                                                                                                    | ``System.Lazy`1[System.__Canon]``                                |
| 14.9% | 740.8ms |     151 | `ViaFactory(LazyThreadSafetyMode)`                                                                                                                                                 | ``System.Lazy`1[System.__Canon]``                                |

##### Unknown

|     % |    Time | Samples | Function      | Location    |
| ----: | ------: | ------: | ------------- | ----------- |
| 38.6% |   1.92s |     746 | `0x109e044ec` | `<unknown>` |
|  3.2% | 160.3ms |      49 | `0x109e02040` | `<unknown>` |
|  1.4% |  69.7ms |      28 | `0x109e049e4` | `<unknown>` |
| <0.1% |   1.8ms |       1 | `0x1076d83c4` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `UNMANAGED_CODE_TIME` (`<unknown>`)

|     % |    Time | Samples | Caller                             | Location                          |
| ----: | ------: | ------: | ---------------------------------- | --------------------------------- |
| 40.3% |   1.60s |     632 | `0x109e044ec`                      | `<unknown>`                       |
| 20.0% | 795.1ms |     322 | `MakeGenericType(Type[])`          | `System.RuntimeType`              |
|  3.9% | 156.9ms |      67 | `GetInstantiationInternal()`       | `System.RuntimeTypeHandle`        |
|  3.8% | 152.4ms |      45 | `0x109e02040`                      | `<unknown>`                       |
|  2.4% |  93.6ms |      15 | `ViaFactory(LazyThreadSafetyMode)` | ``System.Lazy`1[System.__Canon]`` |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)

|     % |    Time | Samples | Caller                                                                               | Location                                                   |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| 67.4% |   2.36s |     940 | `main(String[])`                                                                     | `Profile`                                                  |
| 30.4% |   1.06s |     406 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` | `Microsoft.FSharp.Primitives.Basics.List`                  |
| 20.8% | 726.2ms |     251 | `Invoke(BindingEnv)`                                                                 | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2` |
|  8.2% | 287.8ms |     108 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)``                                   | `Microsoft.FSharp.Primitives.Basics.List`                  |
|  3.6% | 125.4ms |      44 | `Invoke(BindingEnv)`                                                                 | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5` |

##### `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`)

|     % |    Time | Samples | Caller                                                     | Location                                                          |
| ----: | ------: | ------: | ---------------------------------------------------------- | ----------------------------------------------------------------- |
| 77.8% |   1.68s |     656 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`  |
| 22.2% | 479.6ms |     165 | ``Invoke(FSharpList`1<Type>)``                             | `Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017` |

##### ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`)

|      % |  Time | Samples | Caller               | Location                                                 |
| -----: | ----: | ------: | -------------------- | -------------------------------------------------------- |
| 100.0% | 2.16s |     821 | `Invoke(BindingEnv)` | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |

##### ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`)

|     % |   Time | Samples | Caller                           | Location                                     |
| ----: | -----: | ------: | -------------------------------- | -------------------------------------------- |
| 98.2% |  2.09s |     802 | `getUnionCaseInfo(Type, String)` | `Microsoft.FSharp.Quotations.PatternsModule` |
|  1.8% | 39.0ms |       8 | `Invoke(Unit)`                   | `Argu.PreCompute+caseInfo@574`               |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

|     % |   Time | Samples | Caller                                                         | Location                            |
| ----: | -----: | ------: | -------------------------------------------------------------- | ----------------------------------- |
| 99.3% |  2.03s |     788 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)`          | `System.Reflection.CustomAttribute` |
|  0.6% | 12.7ms |       6 | `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)`    | `System.Reflection.CustomAttribute` |
|  0.1% |  1.9ms |       1 | `tryFindCompilationMappingAttributeFromMemberInfo(MemberInfo)` | `Microsoft.FSharp.Reflection.Impl`  |

##### `GetCustomAttributes(RuntimeType, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|     % |    Time | Samples | Caller                                             | Location                           |
| ----: | ------: | ------: | -------------------------------------------------- | ---------------------------------- |
| 45.4% | 925.1ms |     385 | `isExceptionRepr(Type, BindingFlags)`              | `Microsoft.FSharp.Reflection.Impl` |
| 16.8% | 341.9ms |     128 | `tryFindCompilationMappingAttributeFromType(Type)` | `Microsoft.FSharp.Reflection.Impl` |
| 13.0% | 265.3ms |      92 | `isUnionType(Type, BindingFlags)`                  | `Microsoft.FSharp.Reflection.Impl` |
| 10.2% | 208.3ms |      87 | `get@472-1(BindingFlags, Type)`                    | `Microsoft.FSharp.Reflection.Impl` |
| 10.0% | 203.5ms |      75 | `get@481-2(BindingFlags, Type)`                    | `Microsoft.FSharp.Reflection.Impl` |

##### ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`)

|      % |  Time | Samples | Caller                                                          | Location                            |
| -----: | ----: | ------: | --------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 2.03s |     793 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` | `System.Reflection.CustomAttribute` |

##### ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`)

|      % |  Time | Samples | Caller                                                                                                          | Location                            |
| -----: | ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 2.02s |     787 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### `0x109e044ec` (`<unknown>`)

|      % |  Time | Samples | Caller                                                               | Location              |
| -----: | ----: | ------: | -------------------------------------------------------------------- | --------------------- |
| 100.0% | 1.92s |     746 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle` |

##### `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`)

|     % |   Time | Samples | Caller                                                                                                                                                                             | Location                            |
| ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 96.1% |  1.84s |     713 | `ResolveType(int32, Type[], Type[])`                                                                                                                                               | `System.Reflection.RuntimeModule`   |
|  3.9% | 73.8ms |      34 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute` |

##### `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`)

|      % |  Time | Samples | Caller                                                                                                                                                                             | Location                            |
| -----: | ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 1.85s |     714 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute` |

##### `getTypeOfReprType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|     % |   Time | Samples | Caller                                                | Location                                 |
| ----: | -----: | ------: | ----------------------------------------------------- | ---------------------------------------- |
| 96.6% |  1.48s |     593 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpType` |
|  3.4% | 52.5ms |      12 | ``IsUnion(Type, FSharpOption`1<BindingFlags>)``       | `Microsoft.FSharp.Reflection.FSharpType` |

##### `MakeGenericType(Type[])` (`System.RuntimeType`)

|     % |    Time | Samples | Caller                                             | Location                                                    |
| ----: | ------: | ------: | -------------------------------------------------- | ----------------------------------------------------------- |
| 64.8% | 922.9ms |     358 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`    |
| 13.1% | 186.8ms |      78 | ``Invoke(FSharpFunc`2<int32, Type>)``              | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3` |
| 13.0% | 185.0ms |      73 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` | `Microsoft.FSharp.Primitives.Basics.List`                   |
|  5.8% |  82.9ms |      35 | `main(String[])`                                   | `Profile`                                                   |
|  2.8% |  39.8ms |      13 | `cast(FSharpExpr)`                                 | `Microsoft.FSharp.Quotations.PatternsModule`                |

##### `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|      % |  Time | Samples | Caller                                  | Location                           |
| -----: | ----: | ------: | --------------------------------------- | ---------------------------------- |
| 100.0% | 1.24s |     495 | `getTypeOfReprType(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl` |

##### `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`)

|     % |    Time | Samples | Caller                                                               | Location                                 |
| ----: | ------: | ------: | -------------------------------------------------------------------- | ---------------------------------------- |
| 68.2% | 795.5ms |     286 | `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` | `Microsoft.FSharp.Quotations.FSharpExpr` |
| 31.8% | 370.2ms |     129 | `main(String[])`                                                     | `Profile`                                |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`)

|      % |  Time | Samples | Caller                                                             | Location                                     |
| -----: | ----: | ------: | ------------------------------------------------------------------ | -------------------------------------------- |
| 100.0% | 1.15s |     407 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` | `Microsoft.FSharp.Quotations.PatternsModule` |

##### ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`)

|     % |    Time | Samples | Caller                                             | Location                                                 |
| ----: | ------: | ------: | -------------------------------------------------- | -------------------------------------------------------- |
| 84.0% | 891.7ms |     343 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |
| 16.0% | 170.2ms |      63 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` | `Microsoft.FSharp.Primitives.Basics.List`                |

##### `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)

|      % |    Time | Samples | Caller           | Location  |
| -----: | ------: | ------: | ---------------- | --------- |
| 100.0% | 795.5ms |     286 | `main(String[])` | `Profile` |

##### `ExecutionAndPublication(LazyHelper, bool)` (``System.Lazy`1[System.__Canon]``)

|      % |    Time | Samples | Caller          | Location                          |
| -----: | ------: | ------: | --------------- | --------------------------------- |
| 100.0% | 784.3ms |     164 | `CreateValue()` | ``System.Lazy`1[System.__Canon]`` |

##### `CreateValue()` (``System.Lazy`1[System.__Canon]``)

|     % |    Time | Samples | Caller                                                                                                                          | Location                                                         |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 74.7% | 586.1ms |     120 | ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)`` | ``Argu.ArgumentParser`1[System.__Canon]``                        |
| 36.9% | 289.6ms |      46 | `Invoke(Unit)`                                                                                                                  | `<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]` |
| 29.1% | 228.5ms |      52 | `postProcess@648(UnionArgInfo)`                                                                                                 | `Argu.PreCompute`                                                |
| 14.7% | 115.0ms |      13 | `GetWindowSize(int32&, int32&)`                                                                                                 | `System.ConsolePal`                                              |
|  5.5% |  43.5ms |      13 | `AppendResultInner(UnionCaseParseResult)`                                                                                       | `Argu.CliParser+CliParseResultAggregator`                        |

##### `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``)

|      % |    Time | Samples | Caller                                      | Location                          |
| -----: | ------: | ------: | ------------------------------------------- | --------------------------------- |
| 100.0% | 740.8ms |     151 | `ExecutionAndPublication(LazyHelper, bool)` | ``System.Lazy`1[System.__Canon]`` |

##### `0x109e02040` (`<unknown>`)

|      % |    Time | Samples | Caller                    | Location             |
| -----: | ------: | ------: | ------------------------- | -------------------- |
| 100.0% | 160.3ms |      49 | `MakeGenericType(Type[])` | `System.RuntimeType` |

##### `0x109e049e4` (`<unknown>`)

|      % |   Time | Samples | Caller                                                                                          | Location              |
| -----: | -----: | ------: | ----------------------------------------------------------------------------------------------- | --------------------- |
| 100.0% | 69.7ms |      28 | ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` | `System.ModuleHandle` |

##### `0x1076d83c4` (`<unknown>`)

|      % |  Time | Samples | Caller                                   | Location                              |
| -----: | ----: | ------: | ---------------------------------------- | ------------------------------------- |
| 100.0% | 1.8ms |       1 | `InvokeWithNoArgs(Object, BindingFlags)` | `System.Reflection.MethodBaseInvoker` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main(String[])` (`Profile`)

|     % |    Time | Samples | Callee                                                                                                                                      | Location                                                 |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 48.6% |   2.36s |     940 | `Invoke(BindingEnv)`                                                                                                                        | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |
| 16.4% | 795.5ms |     286 | `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                        | `Microsoft.FSharp.Quotations.FSharpExpr`                 |
| 15.8% | 768.0ms |     142 | ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)``             | ``Argu.ArgumentParser`1[System.__Canon]``                |
|  7.6% | 370.2ms |     129 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                          | `Microsoft.FSharp.Quotations.PatternsModule`             |
|  6.4% | 309.9ms |     128 | ``Parse(FSharpOption`1<String[]>, FSharpOption`1<IConfigurationReader>, FSharpOption`1<bool>, FSharpOption`1<bool>, FSharpOption`1<bool>)`` | ``Argu.ArgumentParser`1[System.__Canon]``                |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)

|     % |    Time | Samples | Callee                                                                               | Location                                                         |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| 61.7% |   2.16s |     821 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)``                           | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10` |
| 26.4% | 922.9ms |     358 | `MakeGenericType(Type[])`                                                            | `System.RuntimeType`                                             |
| 25.5% | 891.7ms |     343 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` | `Microsoft.FSharp.Primitives.Basics.List`                        |
|  6.1% | 213.1ms |      87 | ``Invoke(FSharpFunc`2<int32, Type>)``                                                | `Microsoft.FSharp.Quotations.PatternsModule+b@1962-1`            |
|  5.0% | 174.5ms |      67 | ``Invoke(FSharpFunc`2<int32, Type>)``                                                | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3`      |

##### `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`)

|     % |   Time | Samples | Callee                                                | Location                                     |
| ----: | -----: | ------: | ----------------------------------------------------- | -------------------------------------------- |
| 96.7% |  2.09s |     802 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpType`     |
|  1.6% | 34.2ms |      11 | `get_Name()`                                          | `Microsoft.FSharp.Reflection.UnionCaseInfo`  |
|  1.3% | 28.9ms |       7 | ``TryFind(FSharpFunc`2<!!0, bool>, !!0[])``           | `Microsoft.FSharp.Collections.ArrayModule`   |
|  0.4% |  8.1ms |       1 | ``find(IComparer`1<!!0>, !!0, MapTree`2<!!0, !!1>)``  | `Microsoft.FSharp.Collections.MapTreeModule` |

##### ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`)

|     % |    Time | Samples | Callee                           | Location                                                          |
| ----: | ------: | ------: | -------------------------------- | ----------------------------------------------------------------- |
| 77.8% |   1.68s |     656 | `getUnionCaseInfo(Type, String)` | `Microsoft.FSharp.Quotations.PatternsModule`                      |
| 22.2% | 479.6ms |     165 | ``Invoke(FSharpList`1<Type>)``   | `Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017` |

##### ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`)

|     % |    Time | Samples | Callee                                                             | Location                                   |
| ----: | ------: | ------: | ------------------------------------------------------------------ | ------------------------------------------ |
| 69.8% |   1.48s |     593 | `getTypeOfReprType(Type, BindingFlags)`                            | `Microsoft.FSharp.Reflection.Impl`         |
| 15.0% | 318.2ms |     110 | `checkUnionType(Type, BindingFlags)`                               | `Microsoft.FSharp.Reflection.Impl`         |
| 11.2% | 237.1ms |      89 | `get@481-2(BindingFlags, Type)`                                    | `Microsoft.FSharp.Reflection.Impl`         |
|  2.9% |  60.8ms |      12 | `getUnionTypeTagNameMap(Type, BindingFlags)`                       | `Microsoft.FSharp.Reflection.Impl`         |
|  0.7% |  15.0ms |       4 | ``MapIndexed(FSharpFunc`2<int32, FSharpFunc`2<!!0, !!1>>, !!0[])`` | `Microsoft.FSharp.Collections.ArrayModule` |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

|     % |  Time | Samples | Callee                                                                                                          | Location                            |
| ----: | ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 99.5% | 2.03s |     793 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(RuntimeType, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|     % |   Time | Samples | Callee                                                                       | Location                                  |
| ----: | -----: | ------: | ---------------------------------------------------------------------------- | ----------------------------------------- |
| 99.5% |  2.03s |     788 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`              | `System.Reflection.CustomAttribute`       |
|  0.5% | 11.0ms |       4 | ``GetCustomAttributes(RuntimeType, RuntimeType, ListBuilder`1<Attribute>&)`` | `System.Reflection.PseudoCustomAttribute` |

##### ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`)

|     % |  Time | Samples | Callee                                                                                                                                                                             | Location                                       |
| ----: | ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| 99.4% | 2.02s |     787 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute`            |
|  0.3% | 5.5ms |       3 | `CheckCanCreateInstance(Type, bool)`                                                                                                                                               | `System.Reflection.RuntimeConstructorInfo`     |
|  0.2% | 4.4ms |       2 | `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)`                                                                                                          | `System.Reflection.MethodBaseInvoker`          |
|  0.1% | 2.4ms |       1 | `GetCustomAttributeRecords(RuntimeModule, int32)`                                                                                                                                  | `System.Reflection.RuntimeCustomAttributeData` |

##### ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`)

|     % |   Time | Samples | Callee                                                                 | Location                          |
| ----: | -----: | ------: | ---------------------------------------------------------------------- | --------------------------------- |
| 91.4% |  1.85s |     714 | `ResolveType(int32, Type[], Type[])`                                   | `System.Reflection.RuntimeModule` |
|  3.7% | 73.8ms |      34 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])`   | `System.ModuleHandle`             |
|  3.5% | 69.7ms |      28 | `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle`             |
|  1.5% | 29.7ms |      11 | `UNMANAGED_CODE_TIME`                                                  | `<unknown>`                       |

##### `0x109e044ec` (`<unknown>`)

|     % |  Time | Samples | Callee                | Location    |
| ----: | ----: | ------: | --------------------- | ----------- |
| 83.7% | 1.60s |     632 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`)

|      % |  Time | Samples | Callee        | Location    |
| -----: | ----: | ------: | ------------- | ----------- |
| 100.0% | 1.92s |     746 | `0x109e044ec` | `<unknown>` |

##### `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`)

|     % |  Time | Samples | Callee                                                               | Location              |
| ----: | ----: | ------: | -------------------------------------------------------------------- | --------------------- |
| 99.8% | 1.84s |     713 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle` |

##### `getTypeOfReprType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|     % |    Time | Samples | Callee                                | Location                           |
| ----: | ------: | ------: | ------------------------------------- | ---------------------------------- |
| 81.0% |   1.24s |     495 | `isExceptionRepr(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl` |
| 16.4% | 251.6ms |     100 | `get@472-1(BindingFlags, Type)`       | `Microsoft.FSharp.Reflection.Impl` |
|  2.2% |  34.4ms |       9 | `.cctor()`                            | `Microsoft.FSharp.Reflection.Impl` |
|  0.4% |   5.4ms |       1 | `UNMANAGED_CODE_TIME`                 | `<unknown>`                        |

##### `MakeGenericType(Type[])` (`System.RuntimeType`)

|     % |    Time | Samples | Callee                          | Location                   |
| ----: | ------: | ------: | ------------------------------- | -------------------------- |
| 55.9% | 795.1ms |     322 | `UNMANAGED_CODE_TIME`           | `<unknown>`                |
| 13.6% | 194.3ms |      78 | `GetGenericArgumentsInternal()` | `System.RuntimeType`       |
| 11.3% | 160.3ms |      49 | `0x109e02040`                   | `<unknown>`                |
|  4.0% |  56.3ms |      21 | `Instantiate(Type[])`           | `System.RuntimeTypeHandle` |
|  0.1% |   1.7ms |       1 | `Instantiate(RuntimeType)`      | `System.RuntimeTypeHandle` |

##### `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|     % |    Time | Samples | Callee                                                | Location                            |
| ----: | ------: | ------: | ----------------------------------------------------- | ----------------------------------- |
| 74.4% | 925.1ms |     385 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |
| 25.6% | 318.8ms |     110 | `tryFindSourceConstructFlagsOfType(Type)`             | `Microsoft.FSharp.Reflection.Impl`  |

##### `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`)

|     % |   Time | Samples | Callee                                        | Location                                                   |
| ----: | -----: | ------: | --------------------------------------------- | ---------------------------------------------------------- |
| 98.4% |  1.15s |     407 | `Invoke(BindingEnv)`                          | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5` |
|  1.6% | 19.2ms |       8 | `unpickleExpr(Type, Type[], unsigned int8[])` | `Microsoft.FSharp.Quotations.PatternsModule`               |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`)

|     % |    Time | Samples | Callee                                             | Location                                                   |
| ----: | ------: | ------: | -------------------------------------------------- | ---------------------------------------------------------- |
| 63.8% | 731.5ms |     254 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2` |
| 25.1% | 287.8ms |     108 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` | `Microsoft.FSharp.Primitives.Basics.List`                  |
| 10.9% | 125.4ms |      44 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`   |
|  0.2% |   1.8ms |       1 | `UNMANAGED_CODE_TIME`                              | `<unknown>`                                                |

##### ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`)

|      % |  Time | Samples | Callee               | Location                                                 |
| -----: | ----: | ------: | -------------------- | -------------------------------------------------------- |
| 100.0% | 1.06s |     406 | `Invoke(BindingEnv)` | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |

##### `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)

|      % |    Time | Samples | Callee                                                             | Location                                     |
| -----: | ------: | ------: | ------------------------------------------------------------------ | -------------------------------------------- |
| 100.0% | 795.5ms |     286 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` | `Microsoft.FSharp.Quotations.PatternsModule` |

##### `ExecutionAndPublication(LazyHelper, bool)` (``System.Lazy`1[System.__Canon]``)

|     % |    Time | Samples | Callee                             | Location                          |
| ----: | ------: | ------: | ---------------------------------- | --------------------------------- |
| 94.5% | 740.8ms |     151 | `ViaFactory(LazyThreadSafetyMode)` | ``System.Lazy`1[System.__Canon]`` |
|  0.7% |   5.2ms |       2 | `UNMANAGED_CODE_TIME`              | `<unknown>`                       |

##### `CreateValue()` (``System.Lazy`1[System.__Canon]``)

|      % |    Time | Samples | Callee                                      | Location                          |
| -----: | ------: | ------: | ------------------------------------------- | --------------------------------- |
| 100.0% | 784.3ms |     164 | `ExecutionAndPublication(LazyHelper, bool)` | ``System.Lazy`1[System.__Canon]`` |

##### `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``)

|     % |    Time | Samples | Callee                                                                      | Location                                                         |
| ----: | ------: | ------: | --------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 79.1% | 586.1ms |     120 | `Invoke(Unit)`                                                              | `<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]` |
| 39.1% | 289.6ms |      46 | `Invoke(Unit)`                                                              | `<StartupCode$Argu>.$ArgumentParser+-cctor@86[System.__Canon]`   |
| 15.5% | 115.0ms |      13 | `<.cctor>b__114_0()`                                                        | `System.ConsolePal+<>c`                                          |
| 12.6% |  93.6ms |      15 | `UNMANAGED_CODE_TIME`                                                       | `<unknown>`                                                      |
|  6.2% |  46.3ms |      14 | ``PreComputeUnionConstructor(UnionCaseInfo, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpValue`                        |

##### `0x109e02040` (`<unknown>`)

|     % |    Time | Samples | Callee                | Location    |
| ----: | ------: | ------: | --------------------- | ----------- |
| 95.1% | 152.4ms |      45 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `0x109e049e4` (`<unknown>`)

|     % |   Time | Samples | Callee                | Location    |
| ----: | -----: | ------: | --------------------- | ----------- |
| 77.2% | 53.8ms |      20 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `0x1076d83c4` (`<unknown>`)

|      % |  Time | Samples | Callee    | Location                                  |
| -----: | ----: | ------: | --------- | ----------------------------------------- |
| 100.0% | 1.8ms |       1 | `.ctor()` | `System.Configuration.AppSettingsSection` |

## Hottest call stacks

Call stacks with the most wall time spent in their leaf frame.

Common call stack: `main(String[])` (`Profile`)

|     % |    Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 12.1% | 597.9ms |     262 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 10.2% | 507.7ms |     214 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  4.0% | 197.1ms |      70 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `tryFindCompilationMappingAttributeFromType(Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `tryFindSourceConstructFlagsOfType(Type)` ← `isExceptionRepr(Type, BindingFlags)` ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`) |
|  3.2% | 160.9ms |      62 | `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  3.2% | 156.7ms |      56 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isUnionType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `checkUnionType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  2.6% | 127.9ms |      44 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`)                                                                                                                                                                                                                                                                                                                         |
|  2.6% | 127.7ms |      51 | `UNMANAGED_CODE_TIME` ← `GetInstantiationInternal()` (`System.RuntimeTypeHandle`) ← `GetGenericArgumentsInternal()` (`System.RuntimeType`) ← `MakeGenericType(Type[])` ← ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← ``appL(FSharpList`1<FSharpFunc`2<!!0, !!1>>, !!0)`` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpFunc`2<int32, Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+b@1962-1`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  2.4% | 120.6ms |      43 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `get@481-2(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`) ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  2.4% | 118.6ms |      47 | `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  2.1% | 105.8ms |      47 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `get@472-1(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  1.9% |  92.3ms |      39 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← ``Invoke(FSharpFunc`2<int32, Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  1.7% |  83.0ms |      11 | `UNMANAGED_CODE_TIME` ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← `postProcess@648(UnionArgInfo)` (`Argu.PreCompute`) ← `checkUnionArgInfo(UnionArgInfo)` ← `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]`) ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)`` (``Argu.ArgumentParser`1[System.__Canon]``)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  1.6% |  78.4ms |      26 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  1.3% |  63.7ms |      20 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `tryFindSourceConstructFlagsOfType(Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `isExceptionRepr(Type, BindingFlags)` ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)                                                      |
|  1.1% |  52.3ms |      10 | `UNMANAGED_CODE_TIME` ← `0x109e02040` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.0% |  50.1ms |      21 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.9% |  43.4ms |      10 | `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isUnionType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `checkUnionType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.8% |  42.1ms |       5 | `UNMANAGED_CODE_TIME` ← ``preComputeUnionArgInfoInner(FSharpList`1<Type>, FSharpOption`1<HelpParam>, FSharpFunc`2<Unit, FSharpOption`1<UnionCaseArgInfo>>, Type)`` (`Argu.PreCompute`) ← `preComputeUnionArgInfo()` ← `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@86[System.__Canon]`) ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]`) ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)`` (``Argu.ArgumentParser`1[System.__Canon]``)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.8% |  41.5ms |      17 | `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `get@472-1(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.7% |  34.8ms |       5 | `UNMANAGED_CODE_TIME` ← ``Create(ReadOnlySpan`1<wchar>)`` (`System.Buffers.SearchValues`) ← ``LoadSearchValues(ReadOnlySpan`1<wchar>)`` (`System.Text.RegularExpressions.RegexCompiler`) ← `<EmitTryFindNextPossibleStartingPosition>g__EmitFixedSet_LeftToRight\|156_3(<>c__DisplayClass156_0&)` ← `EmitTryFindNextPossibleStartingPosition()` ← `FactoryInstanceFromCode(String, RegexTree, RegexOptions, bool)` (`System.Text.RegularExpressions.RegexLWCGCompiler`) ← `Compile(String, RegexTree, RegexOptions, bool)` (`System.Text.RegularExpressions.Regex`) ← `.ctor(String, RegexOptions, TimeSpan, CultureInfo)` ← `.cctor()` (`<StartupCode$Argu>.$Argu.PreCompute`) ← `.cctor()` (`Argu.PreCompute`) ← `preComputeUnionArgInfo()` ← `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@86[System.__Canon]`) ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]`) ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)`` (``Argu.ArgumentParser`1[System.__Canon]``)                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
