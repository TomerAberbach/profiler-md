# Wall time profile

Spent 4.98s over 2,634 samples (1.9ms per sample).

| Category         |     % |    Time | Samples |
| ---------------- | ----: | ------: | ------: |
| Native           | 96.9% |   4.83s |   2,587 |
| Standard library |  2.1% | 103.5ms |      26 |
| Unknown          |  0.9% |  44.3ms |      17 |
| Third-party      |  0.2% |   7.8ms |       4 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 4.96s (99.5%) main(String[]) at Profile
    ├── 4.03s (80.8%) Invoke(BindingEnv) at Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965
    │   ├── 2.38s (47.8%) Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>) at Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10
    │   │   └── 2.38s (47.8%) getUnionCaseInfo(Type, String) at Microsoft.FSharp.Quotations.PatternsModule
    │   │       ├── 2.37s (47.5%) GetUnionCases(Type, FSharpOption`1<BindingFlags>) at Microsoft.FSharp.Reflection.FSharpType
    │   │       │   ├── 1.86s (37.4%) getTypeOfReprType(Type, BindingFlags) at Microsoft.FSharp.Reflection.Impl
    │   │       │   │   ├── … 1.56s (31.3%) FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&) at System.Reflection.CustomAttribute
    │   │       │   │   │   ├── … 1.49s (30.0%) 0x10a4a44ec
    │   │       │   │   │   │   └── 1.47s (29.5%, self 96.9% globally) UNMANAGED_CODE_TIME
    │   │       │   │   │   └── 65.8ms (1.3%) 3 more callees, led by (0.6%) ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[]) at System.ModuleHandle
    │   │       │   │   └── … 294.7ms (5.9%) FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&) at System.Reflection.CustomAttribute
    │   │       │   │       └── 294.7ms (5.9%) 4 more callees, led by (5.2%) ResolveType(int32, Type[], Type[]) at System.Reflection.RuntimeModule
    │   │       │   ├── … 259.8ms (5.2%) GetCustomAttributes(RuntimeType, RuntimeType, bool) at System.Reflection.CustomAttribute
    │   │       │   │   ├── 246.8ms (5.0%) GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType) …
    │   │       │   │   └── 13.1ms (0.3%) GetCustomAttributes(RuntimeType, RuntimeType, ListBuilder`1<Attribute>&) at System.Reflection.PseudoCustomAttribute
    │   │       │   │       └── 13.1ms (0.3%) FindItemIndex(!0) at System.Collections.Generic.HashSet`1[System.__Canon]
    │   │       │   └── 244.5ms (4.9%) get@481-2(BindingFlags, Type) at Microsoft.FSharp.Reflection.Impl …
    │   │       └── … 9.0ms (0.2%) getUnionTypeTagNameMap(Type, BindingFlags) at Microsoft.FSharp.Reflection.Impl
    │   ├── … 1.43s (28.7%) MakeGenericType(Type[]) at System.RuntimeType
    │   │   ├── 1.30s (26.1%) UNMANAGED_CODE_TIME
    │   │   └── 105.0ms (2.1%) 0x10a4a2040 …
    │   └── 212.7ms (4.3%) 2 more callees, led by (4.1%) Invoke(FSharpFunc`2<int32, Type>) at Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3
    ├── … 527.9ms (10.6%) Invoke(BindingEnv) at Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5
    │   ├── … 313.9ms (6.3%) getUnionCaseInfo(Type, String) at Microsoft.FSharp.Quotations.PatternsModule
    │   │   ├── 310.3ms (6.2%) GetUnionCases(Type, FSharpOption`1<BindingFlags>) at Microsoft.FSharp.Reflection.FSharpType
    │   │   │   └── 310.3ms (6.2%) 3 more callees, led by (5.3%) getTypeOfReprType(Type, BindingFlags) at Microsoft.FSharp.Reflection.Impl
    │   │   └── … 3.6ms (0.1%) TryGet(int32[], unsigned int, unsigned int) at System.Runtime.CompilerServices.CastCache
    │   └── 212.4ms (4.3%) map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>) at Microsoft.FSharp.Primitives.Basics.List
    │       ├── … 167.8ms (3.4%) GetInstantiationInternal() at System.RuntimeTypeHandle
    │       │   └── 152.7ms (3.1%) UNMANAGED_CODE_TIME
    │       └── 37.9ms (0.8%) 2 more callees, led by (0.6%) Invoke(BindingEnv) at Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965
    ├── 96.9ms (1.9%) Parse(FSharpOption`1<String[]>, FSharpOption`1<IConfigurationReader>, FSharpOption`1<bool>, FSharpOption`1<bool>, FSharpOption`1<bool>) at Argu.ArgumentParser`1[System.__Canon]
    │   ├── … 15.4ms (0.3%) StelemRef(Array, int, Object) at System.Runtime.CompilerServices.CastHelpers
    │   ├── 7.7ms (0.2%) ToUnionParseResults() at Argu.CliParser+CliParseResultAggregator
    │   └── 63.6ms (1.3%) 4 more callees, led by (0.8%) parseKeyValueConfig(IConfigurationReader, UnionArgInfo) at Argu.KeyValueParser
    ├── … 82.2ms (1.7%) ExecutionAndPublication(LazyHelper, bool) at System.Lazy`1[System.__Canon]
    │   └── 82.2ms (1.7%) ViaFactory(LazyThreadSafetyMode)
    │       └── 82.2ms (1.7%) 12 more callees, led by (0.4%) Invoke(Unit) at <StartupCode$Argu>.$ArgumentParser+-cctor@86[System.__Canon]
    ├── 7.9ms (0.2%) u_Expr(InputState) at Microsoft.FSharp.Quotations.PatternsModule
    └── 204.6ms (4.1%) 6 more callees, led by (2.5%) MakeGenericType(Type[]) at System.RuntimeType
```

## Hottest functions

### Self time

Functions with the most wall time spent within the function body, excluding callees.

|     % |   Time | Samples | Function                                                                                                                                    | Location                                                 |
| ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 96.9% |  4.83s |   2,587 | `UNMANAGED_CODE_TIME`                                                                                                                       | `<unknown>`                                              |
|  0.9% | 44.3ms |      17 | `0x10a4a44ec`                                                                                                                               | `<unknown>`                                              |
|  0.5% | 25.3ms |       8 | `MakeGenericType(Type[])`                                                                                                                   | `System.RuntimeType`                                     |
|  0.3% | 15.4ms |       1 | `StelemRef(Array, int, Object)`                                                                                                             | `System.Runtime.CompilerServices.CastHelpers`            |
|  0.3% | 15.1ms |       3 | `GetInstantiationInternal()`                                                                                                                | `System.RuntimeTypeHandle`                               |
|  0.3% | 13.1ms |       1 | `FindItemIndex(!0)`                                                                                                                         | ``System.Collections.Generic.HashSet`1[System.__Canon]`` |
|  0.1% |  6.9ms |       1 | `getUnionTypeTagNameMap(Type, BindingFlags)`                                                                                                | `Microsoft.FSharp.Reflection.Impl`                       |
|  0.1% |  6.3ms |       3 | `ExecutionAndPublication(LazyHelper, bool)`                                                                                                 | ``System.Lazy`1[System.__Canon]``                        |
|  0.1% |  6.0ms |       3 | `ToUnionParseResults()`                                                                                                                     | `Argu.CliParser+CliParseResultAggregator`                |
|  0.1% |  5.9ms |       1 | `Invoke(BindingEnv)`                                                                                                                        | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |
|  0.1% |  3.4ms |       2 | `u_Expr(InputState)`                                                                                                                        | `Microsoft.FSharp.Quotations.PatternsModule`             |
|  0.1% |  3.2ms |       1 | `getTypeOfReprType(Type, BindingFlags)`                                                                                                     | `Microsoft.FSharp.Reflection.Impl`                       |
| <0.1% |  2.0ms |       1 | `ViaFactory(LazyThreadSafetyMode)`                                                                                                          | ``System.Lazy`1[System.__Canon]``                        |
| <0.1% |  1.8ms |       1 | ``Parse(FSharpOption`1<String[]>, FSharpOption`1<IConfigurationReader>, FSharpOption`1<bool>, FSharpOption`1<bool>, FSharpOption`1<bool>)`` | ``Argu.ArgumentParser`1[System.__Canon]``                |
| <0.1% |  1.8ms |       1 | `TryGet(int32[], unsigned int, unsigned int)`                                                                                               | `System.Runtime.CompilerServices.CastCache`              |
| <0.1% |  1.7ms |       1 | ``ToList(IEnumerable`1<!!0>)``                                                                                                              | `Microsoft.FSharp.Collections.SeqModule`                 |
| <0.1% |  1.7ms |       1 | `GetIndexOfFirstNonAsciiByte_Intrinsified(unsigned int8*, unsigned int)`                                                                    | `System.Text.Ascii`                                      |
| <0.1% |  1.6ms |       1 | `ResolveType(int32, Type[], Type[])`                                                                                                        | `System.Reflection.RuntimeModule`                        |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Native

|     % |  Time | Samples | Function              | Location    |
| ----: | ----: | ------: | --------------------- | ----------- |
| 96.9% | 4.83s |   2,587 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### Standard library

|     % |   Time | Samples | Function                                                                 | Location                                                 |
| ----: | -----: | ------: | ------------------------------------------------------------------------ | -------------------------------------------------------- |
|  0.5% | 25.3ms |       8 | `MakeGenericType(Type[])`                                                | `System.RuntimeType`                                     |
|  0.3% | 15.4ms |       1 | `StelemRef(Array, int, Object)`                                          | `System.Runtime.CompilerServices.CastHelpers`            |
|  0.3% | 15.1ms |       3 | `GetInstantiationInternal()`                                             | `System.RuntimeTypeHandle`                               |
|  0.3% | 13.1ms |       1 | `FindItemIndex(!0)`                                                      | ``System.Collections.Generic.HashSet`1[System.__Canon]`` |
|  0.1% |  6.9ms |       1 | `getUnionTypeTagNameMap(Type, BindingFlags)`                             | `Microsoft.FSharp.Reflection.Impl`                       |
|  0.1% |  6.3ms |       3 | `ExecutionAndPublication(LazyHelper, bool)`                              | ``System.Lazy`1[System.__Canon]``                        |
|  0.1% |  5.9ms |       1 | `Invoke(BindingEnv)`                                                     | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |
|  0.1% |  3.4ms |       2 | `u_Expr(InputState)`                                                     | `Microsoft.FSharp.Quotations.PatternsModule`             |
|  0.1% |  3.2ms |       1 | `getTypeOfReprType(Type, BindingFlags)`                                  | `Microsoft.FSharp.Reflection.Impl`                       |
| <0.1% |  2.0ms |       1 | `ViaFactory(LazyThreadSafetyMode)`                                       | ``System.Lazy`1[System.__Canon]``                        |
| <0.1% |  1.8ms |       1 | `TryGet(int32[], unsigned int, unsigned int)`                            | `System.Runtime.CompilerServices.CastCache`              |
| <0.1% |  1.7ms |       1 | ``ToList(IEnumerable`1<!!0>)``                                           | `Microsoft.FSharp.Collections.SeqModule`                 |
| <0.1% |  1.7ms |       1 | `GetIndexOfFirstNonAsciiByte_Intrinsified(unsigned int8*, unsigned int)` | `System.Text.Ascii`                                      |
| <0.1% |  1.6ms |       1 | `ResolveType(int32, Type[], Type[])`                                     | `System.Reflection.RuntimeModule`                        |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `UNMANAGED_CODE_TIME` (`<unknown>`)

|     % |    Time | Samples | Caller                       | Location                   |
| ----: | ------: | ------: | ---------------------------- | -------------------------- |
| 51.4% |   2.48s |   1,324 | `0x10a4a44ec`                | `<unknown>`                |
| 32.2% |   1.55s |     840 | `MakeGenericType(Type[])`    | `System.RuntimeType`       |
|  4.8% | 230.9ms |     120 | `0x10a4a2040`                | `<unknown>`                |
|  3.6% | 172.7ms |      93 | `GetInstantiationInternal()` | `System.RuntimeTypeHandle` |
|  2.5% | 122.5ms |      63 | `0x10a4a49e4`                | `<unknown>`                |

##### `0x10a4a44ec` (`<unknown>`)

|      % |   Time | Samples | Caller                                                               | Location              |
| -----: | -----: | ------: | -------------------------------------------------------------------- | --------------------- |
| 100.0% | 44.3ms |      17 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle` |

##### `MakeGenericType(Type[])` (`System.RuntimeType`)

|     % |   Time | Samples | Caller                                | Location                                                    |
| ----: | -----: | ------: | ------------------------------------- | ----------------------------------------------------------- |
| 84.7% | 21.4ms |       6 | `Invoke(BindingEnv)`                  | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`    |
|  9.0% |  2.3ms |       1 | ``Invoke(FSharpFunc`2<int32, Type>)`` | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3` |
|  6.3% |  1.6ms |       1 | `main(String[])`                      | `Profile`                                                   |

##### `StelemRef(Array, int, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|      % |   Time | Samples | Caller                                                                                                                           | Location         |
| -----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% | 15.4ms |       1 | `parseSingleParameter@336-2(CliParseState, UnionArgInfo, CliParseResultAggregator, String, UnionCaseArgInfo, FieldParserInfo[])` | `Argu.CliParser` |

##### `GetInstantiationInternal()` (`System.RuntimeTypeHandle`)

|      % |   Time | Samples | Caller                          | Location             |
| -----: | -----: | ------: | ------------------------------- | -------------------- |
| 100.0% | 15.1ms |       3 | `GetGenericArgumentsInternal()` | `System.RuntimeType` |

##### `FindItemIndex(!0)` (``System.Collections.Generic.HashSet`1[System.__Canon]``)

|      % |   Time | Samples | Caller                                                                       | Location                                  |
| -----: | -----: | ------: | ---------------------------------------------------------------------------- | ----------------------------------------- |
| 100.0% | 13.1ms |       1 | ``GetCustomAttributes(RuntimeType, RuntimeType, ListBuilder`1<Attribute>&)`` | `System.Reflection.PseudoCustomAttribute` |

##### `getUnionTypeTagNameMap(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|      % |  Time | Samples | Caller                                     | Location                           |
| -----: | ----: | ------: | ------------------------------------------ | ---------------------------------- |
| 100.0% | 6.9ms |       1 | `getUnionTagConverter(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl` |

##### `ExecutionAndPublication(LazyHelper, bool)` (``System.Lazy`1[System.__Canon]``)

|      % |  Time | Samples | Caller          | Location                          |
| -----: | ----: | ------: | --------------- | --------------------------------- |
| 100.0% | 6.3ms |       3 | `CreateValue()` | ``System.Lazy`1[System.__Canon]`` |

##### `ToUnionParseResults()` (`Argu.CliParser+CliParseResultAggregator`)

|      % |  Time | Samples | Caller                                                                                                                                      | Location                                  |
| -----: | ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| 100.0% | 6.0ms |       3 | ``Parse(FSharpOption`1<String[]>, FSharpOption`1<IConfigurationReader>, FSharpOption`1<bool>, FSharpOption`1<bool>, FSharpOption`1<bool>)`` | ``Argu.ArgumentParser`1[System.__Canon]`` |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)

|      % |  Time | Samples | Caller           | Location  |
| -----: | ----: | ------: | ---------------- | --------- |
| 100.0% | 5.9ms |       1 | `main(String[])` | `Profile` |

##### `u_Expr(InputState)` (`Microsoft.FSharp.Quotations.PatternsModule`)

|      % |  Time | Samples | Caller                                                                       | Location                                                    |
| -----: | ----: | ------: | ---------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 100.0% | 3.4ms |       2 | ``u_list_aux(FSharpFunc`2<InputState, !!0>, FSharpList`1<!!0>, InputState)`` | `Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle` |

##### `getTypeOfReprType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|      % |  Time | Samples | Caller                                                | Location                                 |
| -----: | ----: | ------: | ----------------------------------------------------- | ---------------------------------------- |
| 100.0% | 3.2ms |       1 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpType` |

##### `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``)

|      % |  Time | Samples | Caller                                      | Location                          |
| -----: | ----: | ------: | ------------------------------------------- | --------------------------------- |
| 100.0% | 2.0ms |       1 | `ExecutionAndPublication(LazyHelper, bool)` | ``System.Lazy`1[System.__Canon]`` |

##### ``Parse(FSharpOption`1<String[]>, FSharpOption`1<IConfigurationReader>, FSharpOption`1<bool>, FSharpOption`1<bool>, FSharpOption`1<bool>)`` (``Argu.ArgumentParser`1[System.__Canon]``)

|      % |  Time | Samples | Caller           | Location  |
| -----: | ----: | ------: | ---------------- | --------- |
| 100.0% | 1.8ms |       1 | `main(String[])` | `Profile` |

##### `TryGet(int32[], unsigned int, unsigned int)` (`System.Runtime.CompilerServices.CastCache`)

|      % |  Time | Samples | Caller                                     | Location                                      |
| -----: | ----: | ------: | ------------------------------------------ | --------------------------------------------- |
| 100.0% | 1.8ms |       1 | `StelemRef_Helper(Object&, void*, Object)` | `System.Runtime.CompilerServices.CastHelpers` |

##### ``ToList(IEnumerable`1<!!0>)`` (`Microsoft.FSharp.Collections.SeqModule`)

|      % |  Time | Samples | Caller                  | Location                                  |
| -----: | ----: | ------: | ----------------------- | ----------------------------------------- |
| 100.0% | 1.7ms |       1 | `ToUnionParseResults()` | `Argu.CliParser+CliParseResultAggregator` |

##### `GetIndexOfFirstNonAsciiByte_Intrinsified(unsigned int8*, unsigned int)` (`System.Text.Ascii`)

|      % |  Time | Samples | Caller                                                                | Location                          |
| -----: | ----: | ------: | --------------------------------------------------------------------- | --------------------------------- |
| 100.0% | 1.7ms |       1 | `GetPointerToFirstInvalidByte(unsigned int8*, int32, int32&, int32&)` | `System.Text.Unicode.Utf8Utility` |

##### `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`)

|      % |  Time | Samples | Caller                                                                                                                                                                             | Location                            |
| -----: | ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 1.6ms |       1 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute` |

### Total time

Functions with the most wall time spent within the function and its callees. Every value includes callees.

|     % |    Time | Samples | Function                                                                                                                                                                           | Location                                                         |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 99.5% |   4.96s |   2,626 | `main(String[])`                                                                                                                                                                   | `Profile`                                                        |
| 96.9% |   4.83s |   2,587 | `UNMANAGED_CODE_TIME`                                                                                                                                                              | `<unknown>`                                                      |
| 92.6% |   4.62s |   2,441 | `Invoke(BindingEnv)`                                                                                                                                                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`         |
| 54.7% |   2.73s |   1,436 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)``                                                                                                                         | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10` |
| 54.7% |   2.73s |   1,436 | `getUnionCaseInfo(Type, String)`                                                                                                                                                   | `Microsoft.FSharp.Quotations.PatternsModule`                     |
| 54.5% |   2.71s |   1,432 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)``                                                                                                                              | `Microsoft.FSharp.Reflection.FSharpType`                         |
| 54.4% |   2.71s |   1,430 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)`                                                                                                                              | `System.Reflection.CustomAttribute`                              |
| 54.2% |   2.70s |   1,432 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)``                                                                    | `System.Reflection.CustomAttribute`                              |
| 54.2% |   2.70s |   1,432 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                                                                                                                    | `System.Reflection.CustomAttribute`                              |
| 54.0% |   2.69s |   1,428 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute`                              |
| 50.7% |   2.53s |   1,341 | `0x10a4a44ec`                                                                                                                                                                      | `<unknown>`                                                      |
| 50.7% |   2.53s |   1,341 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])`                                                                                                               | `System.ModuleHandle`                                            |
| 49.7% |   2.47s |   1,313 | `ResolveType(int32, Type[], Type[])`                                                                                                                                               | `System.Reflection.RuntimeModule`                                |
| 43.2% |   2.15s |   1,128 | `getTypeOfReprType(Type, BindingFlags)`                                                                                                                                            | `Microsoft.FSharp.Reflection.Impl`                               |
| 40.3% |   2.01s |   1,070 | `MakeGenericType(Type[])`                                                                                                                                                          | `System.RuntimeType`                                             |
| 36.7% |   1.83s |     950 | `isExceptionRepr(Type, BindingFlags)`                                                                                                                                              | `Microsoft.FSharp.Reflection.Impl`                               |
| 31.4% |   1.57s |     831 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)``                                                                                               | `Microsoft.FSharp.Primitives.Basics.List`                        |
| 12.0% | 595.6ms |     308 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                                                                 | `Microsoft.FSharp.Quotations.PatternsModule`                     |
| 11.9% | 590.7ms |     305 | `Invoke(BindingEnv)`                                                                                                                                                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`       |
| 10.7% | 532.8ms |     272 | `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                                                               | `Microsoft.FSharp.Quotations.FSharpExpr`                         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Native

|     % |  Time | Samples | Function              | Location    |
| ----: | ----: | ------: | --------------------- | ----------- |
| 96.9% | 4.83s |   2,587 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### Standard library

|     % |    Time | Samples | Function                                                                                                                                                                           | Location                                                         |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 92.6% |   4.62s |   2,441 | `Invoke(BindingEnv)`                                                                                                                                                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`         |
| 54.7% |   2.73s |   1,436 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)``                                                                                                                         | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10` |
| 54.7% |   2.73s |   1,436 | `getUnionCaseInfo(Type, String)`                                                                                                                                                   | `Microsoft.FSharp.Quotations.PatternsModule`                     |
| 54.5% |   2.71s |   1,432 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)``                                                                                                                              | `Microsoft.FSharp.Reflection.FSharpType`                         |
| 54.4% |   2.71s |   1,430 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)`                                                                                                                              | `System.Reflection.CustomAttribute`                              |
| 54.2% |   2.70s |   1,432 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)``                                                                    | `System.Reflection.CustomAttribute`                              |
| 54.2% |   2.70s |   1,432 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                                                                                                                    | `System.Reflection.CustomAttribute`                              |
| 54.0% |   2.69s |   1,428 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute`                              |
| 50.7% |   2.53s |   1,341 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])`                                                                                                               | `System.ModuleHandle`                                            |
| 49.7% |   2.47s |   1,313 | `ResolveType(int32, Type[], Type[])`                                                                                                                                               | `System.Reflection.RuntimeModule`                                |
| 43.2% |   2.15s |   1,128 | `getTypeOfReprType(Type, BindingFlags)`                                                                                                                                            | `Microsoft.FSharp.Reflection.Impl`                               |
| 40.3% |   2.01s |   1,070 | `MakeGenericType(Type[])`                                                                                                                                                          | `System.RuntimeType`                                             |
| 36.7% |   1.83s |     950 | `isExceptionRepr(Type, BindingFlags)`                                                                                                                                              | `Microsoft.FSharp.Reflection.Impl`                               |
| 31.4% |   1.57s |     831 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)``                                                                                               | `Microsoft.FSharp.Primitives.Basics.List`                        |
| 12.0% | 595.6ms |     308 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                                                                 | `Microsoft.FSharp.Quotations.PatternsModule`                     |
| 11.9% | 590.7ms |     305 | `Invoke(BindingEnv)`                                                                                                                                                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`       |
| 10.7% | 532.8ms |     272 | `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                                                               | `Microsoft.FSharp.Quotations.FSharpExpr`                         |
|  7.0% | 349.0ms |     178 | `Invoke(BindingEnv)`                                                                                                                                                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`       |
|  6.6% | 331.1ms |     171 | `isUnionType(Type, BindingFlags)`                                                                                                                                                  | `Microsoft.FSharp.Reflection.Impl`                               |
|  6.5% | 322.2ms |     176 | `get@472-1(BindingFlags, Type)`                                                                                                                                                    | `Microsoft.FSharp.Reflection.Impl`                               |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `UNMANAGED_CODE_TIME` (`<unknown>`)

|     % |    Time | Samples | Caller                       | Location                   |
| ----: | ------: | ------: | ---------------------------- | -------------------------- |
| 51.4% |   2.48s |   1,324 | `0x10a4a44ec`                | `<unknown>`                |
| 32.2% |   1.55s |     840 | `MakeGenericType(Type[])`    | `System.RuntimeType`       |
|  4.8% | 230.9ms |     120 | `0x10a4a2040`                | `<unknown>`                |
|  3.6% | 172.7ms |      93 | `GetInstantiationInternal()` | `System.RuntimeTypeHandle` |
|  2.5% | 122.5ms |      63 | `0x10a4a49e4`                | `<unknown>`                |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)

|     % |    Time | Samples | Caller                                                                               | Location                                                   |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| 87.2% |   4.03s |   2,137 | `main(String[])`                                                                     | `Profile`                                                  |
| 33.9% |   1.57s |     831 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` | `Microsoft.FSharp.Primitives.Basics.List`                  |
|  7.5% | 347.4ms |     177 | `Invoke(BindingEnv)`                                                                 | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2` |
|  4.6% | 212.4ms |     110 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)``                                   | `Microsoft.FSharp.Primitives.Basics.List`                  |
|  0.6% |  29.3ms |      17 | `Invoke(BindingEnv)`                                                                 | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5` |

##### ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`)

|      % |  Time | Samples | Caller               | Location                                                 |
| -----: | ----: | ------: | -------------------- | -------------------------------------------------------- |
| 100.0% | 2.73s |   1,436 | `Invoke(BindingEnv)` | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |

##### `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`)

|     % |    Time | Samples | Caller                                                     | Location                                                          |
| ----: | ------: | ------: | ---------------------------------------------------------- | ----------------------------------------------------------------- |
| 88.4% |   2.41s |   1,277 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`  |
| 11.6% | 315.6ms |     159 | ``Invoke(FSharpList`1<Type>)``                             | `Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017` |

##### ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`)

|     % |  Time | Samples | Caller                           | Location                                     |
| ----: | ----: | ------: | -------------------------------- | -------------------------------------------- |
| 99.9% | 2.71s |   1,431 | `getUnionCaseInfo(Type, String)` | `Microsoft.FSharp.Quotations.PatternsModule` |
|  0.1% | 1.6ms |       1 | `Invoke(Unit)`                   | `Argu.PreCompute+caseInfo@574`               |

##### `GetCustomAttributes(RuntimeType, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|     % |    Time | Samples | Caller                                             | Location                           |
| ----: | ------: | ------: | -------------------------------------------------- | ---------------------------------- |
| 58.3% |   1.58s |     828 | `isExceptionRepr(Type, BindingFlags)`              | `Microsoft.FSharp.Reflection.Impl` |
| 11.2% | 303.8ms |     165 | `get@472-1(BindingFlags, Type)`                    | `Microsoft.FSharp.Reflection.Impl` |
| 10.9% | 295.2ms |     147 | `tryFindCompilationMappingAttributeFromType(Type)` | `Microsoft.FSharp.Reflection.Impl` |
|  9.9% | 267.5ms |     136 | `isUnionType(Type, BindingFlags)`                  | `Microsoft.FSharp.Reflection.Impl` |
|  9.1% | 247.8ms |     144 | `get@481-2(BindingFlags, Type)`                    | `Microsoft.FSharp.Reflection.Impl` |

##### ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`)

|      % |  Time | Samples | Caller                                                          | Location                            |
| -----: | ----: | ------: | --------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 2.70s |   1,432 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

|     % |  Time | Samples | Caller                                                         | Location                            |
| ----: | ----: | ------: | -------------------------------------------------------------- | ----------------------------------- |
| 99.8% | 2.70s |   1,429 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)`          | `System.Reflection.CustomAttribute` |
|  0.1% | 3.5ms |       2 | `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)`    | `System.Reflection.CustomAttribute` |
|  0.1% | 1.7ms |       1 | `tryFindCompilationMappingAttributeFromMemberInfo(MemberInfo)` | `Microsoft.FSharp.Reflection.Impl`  |

##### ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`)

|      % |  Time | Samples | Caller                                                                                                          | Location                            |
| -----: | ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 2.69s |   1,428 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### `0x10a4a44ec` (`<unknown>`)

|      % |  Time | Samples | Caller                                                               | Location              |
| -----: | ----: | ------: | -------------------------------------------------------------------- | --------------------- |
| 100.0% | 2.53s |   1,341 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle` |

##### `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`)

|     % |   Time | Samples | Caller                                                                                                                                                                             | Location                            |
| ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 97.9% |  2.47s |   1,312 | `ResolveType(int32, Type[], Type[])`                                                                                                                                               | `System.Reflection.RuntimeModule`   |
|  2.1% | 52.7ms |      29 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute` |

##### `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`)

|      % |  Time | Samples | Caller                                                                                                                                                                             | Location                            |
| -----: | ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 2.47s |   1,313 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute` |

##### `getTypeOfReprType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|     % |  Time | Samples | Caller                                                | Location                                 |
| ----: | ----: | ------: | ----------------------------------------------------- | ---------------------------------------- |
| 99.9% | 2.15s |   1,127 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpType` |
|  0.1% | 1.8ms |       1 | ``IsUnion(Type, FSharpOption`1<BindingFlags>)``       | `Microsoft.FSharp.Reflection.FSharpType` |

##### `MakeGenericType(Type[])` (`System.RuntimeType`)

|     % |    Time | Samples | Caller                                             | Location                                                    |
| ----: | ------: | ------: | -------------------------------------------------- | ----------------------------------------------------------- |
| 74.0% |   1.49s |     799 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`    |
| 10.8% | 216.6ms |     115 | ``Invoke(FSharpFunc`2<int32, Type>)``              | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3` |
|  8.7% | 174.5ms |      88 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` | `Microsoft.FSharp.Primitives.Basics.List`                   |
|  6.1% | 123.3ms |      64 | `main(String[])`                                   | `Profile`                                                   |
|  0.3% |   6.7ms |       4 | `cast(FSharpExpr)`                                 | `Microsoft.FSharp.Quotations.PatternsModule`                |

##### `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|      % |  Time | Samples | Caller                                  | Location                           |
| -----: | ----: | ------: | --------------------------------------- | ---------------------------------- |
| 100.0% | 1.83s |     950 | `getTypeOfReprType(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl` |

##### ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`)

|     % |    Time | Samples | Caller                                             | Location                                                 |
| ----: | ------: | ------: | -------------------------------------------------- | -------------------------------------------------------- |
| 89.0% |   1.39s |     744 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |
| 11.0% | 172.8ms |      87 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` | `Microsoft.FSharp.Primitives.Basics.List`                |

##### `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`)

|     % |    Time | Samples | Caller                                                               | Location                                 |
| ----: | ------: | ------: | -------------------------------------------------------------------- | ---------------------------------------- |
| 89.5% | 532.8ms |     272 | `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` | `Microsoft.FSharp.Quotations.FSharpExpr` |
| 10.5% |  62.8ms |      36 | `main(String[])`                                                     | `Profile`                                |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`)

|      % |    Time | Samples | Caller                                                             | Location                                     |
| -----: | ------: | ------: | ------------------------------------------------------------------ | -------------------------------------------- |
| 100.0% | 590.7ms |     305 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` | `Microsoft.FSharp.Quotations.PatternsModule` |

##### `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)

|      % |    Time | Samples | Caller           | Location  |
| -----: | ------: | ------: | ---------------- | --------- |
| 100.0% | 532.8ms |     272 | `main(String[])` | `Profile` |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`)

|      % |    Time | Samples | Caller               | Location                                                   |
| -----: | ------: | ------: | -------------------- | ---------------------------------------------------------- |
| 100.0% | 349.0ms |     178 | `Invoke(BindingEnv)` | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5` |

##### `isUnionType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|     % |    Time | Samples | Caller                               | Location                           |
| ----: | ------: | ------: | ------------------------------------ | ---------------------------------- |
| 85.7% | 283.8ms |     144 | `checkUnionType(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl` |
|  8.7% |  28.9ms |      16 | `get@481-2(BindingFlags, Type)`      | `Microsoft.FSharp.Reflection.Impl` |
|  5.5% |  18.3ms |      11 | `get@472-1(BindingFlags, Type)`      | `Microsoft.FSharp.Reflection.Impl` |

##### `get@472-1(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`)

|      % |    Time | Samples | Caller                                  | Location                           |
| -----: | ------: | ------: | --------------------------------------- | ---------------------------------- |
| 100.0% | 322.2ms |     176 | `getTypeOfReprType(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main(String[])` (`Profile`)

|     % |    Time | Samples | Callee                                                                                                                                      | Location                                                 |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 81.2% |   4.03s |   2,137 | `Invoke(BindingEnv)`                                                                                                                        | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |
| 10.7% | 532.8ms |     272 | `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                        | `Microsoft.FSharp.Quotations.FSharpExpr`                 |
|  2.5% | 123.3ms |      64 | `MakeGenericType(Type[])`                                                                                                                   | `System.RuntimeType`                                     |
|  2.0% |  96.9ms |      47 | ``Parse(FSharpOption`1<String[]>, FSharpOption`1<IConfigurationReader>, FSharpOption`1<bool>, FSharpOption`1<bool>, FSharpOption`1<bool>)`` | ``Argu.ArgumentParser`1[System.__Canon]``                |
|  1.8% |  90.1ms |      54 | ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)``             | ``Argu.ArgumentParser`1[System.__Canon]``                |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)

|     % |    Time | Samples | Callee                                                                               | Location                                                         |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| 59.1% |   2.73s |   1,436 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)``                           | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10` |
| 32.2% |   1.49s |     799 | `MakeGenericType(Type[])`                                                            | `System.RuntimeType`                                             |
| 30.2% |   1.39s |     744 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` | `Microsoft.FSharp.Primitives.Basics.List`                        |
|  4.5% | 209.9ms |     111 | ``Invoke(FSharpFunc`2<int32, Type>)``                                                | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3`      |
|  3.9% | 181.2ms |      92 | ``Invoke(FSharpFunc`2<int32, Type>)``                                                | `Microsoft.FSharp.Quotations.PatternsModule+b@1962-1`            |

##### ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`)

|     % |    Time | Samples | Callee                           | Location                                                          |
| ----: | ------: | ------: | -------------------------------- | ----------------------------------------------------------------- |
| 88.4% |   2.41s |   1,277 | `getUnionCaseInfo(Type, String)` | `Microsoft.FSharp.Quotations.PatternsModule`                      |
| 11.6% | 315.6ms |     159 | ``Invoke(FSharpList`1<Type>)``   | `Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017` |

##### `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`)

|     % |   Time | Samples | Callee                                                | Location                                    |
| ----: | -----: | ------: | ----------------------------------------------------- | ------------------------------------------- |
| 99.5% |  2.71s |   1,431 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpType`    |
|  0.4% | 10.7ms |       3 | `get_Name()`                                          | `Microsoft.FSharp.Reflection.UnionCaseInfo` |
|  0.1% |  3.6ms |       2 | ``TryFind(FSharpFunc`2<!!0, bool>, !!0[])``           | `Microsoft.FSharp.Collections.ArrayModule`  |

##### ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`)

|     % |    Time | Samples | Callee                                       | Location                           |
| ----: | ------: | ------: | -------------------------------------------- | ---------------------------------- |
| 79.3% |   2.15s |   1,127 | `getTypeOfReprType(Type, BindingFlags)`      | `Microsoft.FSharp.Reflection.Impl` |
| 10.5% | 283.8ms |     144 | `checkUnionType(Type, BindingFlags)`         | `Microsoft.FSharp.Reflection.Impl` |
| 10.2% | 276.7ms |     160 | `get@481-2(BindingFlags, Type)`              | `Microsoft.FSharp.Reflection.Impl` |
|  0.1% |   1.6ms |       1 | `getUnionTypeTagNameMap(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl` |

##### `GetCustomAttributes(RuntimeType, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|     % |   Time | Samples | Callee                                                                       | Location                                  |
| ----: | -----: | ------: | ---------------------------------------------------------------------------- | ----------------------------------------- |
| 99.5% |  2.70s |   1,429 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`              | `System.Reflection.CustomAttribute`       |
|  0.5% | 13.1ms |       1 | ``GetCustomAttributes(RuntimeType, RuntimeType, ListBuilder`1<Attribute>&)`` | `System.Reflection.PseudoCustomAttribute` |

##### ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`)

|     % |  Time | Samples | Callee                                                                                                                                                                             | Location                              |
| ----: | ----: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| 99.6% | 2.69s |   1,428 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute`   |
|  0.3% | 7.6ms |       2 | `UNMANAGED_CODE_TIME`                                                                                                                                                              | `<unknown>`                           |
|  0.1% | 1.8ms |       1 | `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)`                                                                                                          | `System.Reflection.MethodBaseInvoker` |
|  0.1% | 1.7ms |       1 | `0x10960c3c4`                                                                                                                                                                      | `<unknown>`                           |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

|      % |  Time | Samples | Callee                                                                                                          | Location                            |
| -----: | ----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 2.70s |   1,432 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`)

|     % |    Time | Samples | Callee                                                                 | Location                          |
| ----: | ------: | ------: | ---------------------------------------------------------------------- | --------------------------------- |
| 92.0% |   2.47s |   1,313 | `ResolveType(int32, Type[], Type[])`                                   | `System.Reflection.RuntimeModule` |
|  4.6% | 122.5ms |      63 | `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle`             |
|  2.0% |  52.7ms |      29 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])`   | `System.ModuleHandle`             |
|  1.5% |  41.0ms |      23 | `UNMANAGED_CODE_TIME`                                                  | `<unknown>`                       |

##### `0x10a4a44ec` (`<unknown>`)

|     % |  Time | Samples | Callee                | Location    |
| ----: | ----: | ------: | --------------------- | ----------- |
| 98.2% | 2.48s |   1,324 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`)

|      % |  Time | Samples | Callee        | Location    |
| -----: | ----: | ------: | ------------- | ----------- |
| 100.0% | 2.53s |   1,341 | `0x10a4a44ec` | `<unknown>` |

##### `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`)

|     % |  Time | Samples | Callee                                                               | Location              |
| ----: | ----: | ------: | -------------------------------------------------------------------- | --------------------- |
| 99.9% | 2.47s |   1,312 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle` |

##### `getTypeOfReprType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|     % |    Time | Samples | Callee                                | Location                           |
| ----: | ------: | ------: | ------------------------------------- | ---------------------------------- |
| 84.8% |   1.83s |     950 | `isExceptionRepr(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl` |
| 15.0% | 322.2ms |     176 | `get@472-1(BindingFlags, Type)`       | `Microsoft.FSharp.Reflection.Impl` |
|  0.1% |   1.8ms |       1 | `.cctor()`                            | `Microsoft.FSharp.Reflection.Impl` |

##### `MakeGenericType(Type[])` (`System.RuntimeType`)

|     % |    Time | Samples | Callee                          | Location                   |
| ----: | ------: | ------: | ------------------------------- | -------------------------- |
| 77.4% |   1.55s |     840 | `UNMANAGED_CODE_TIME`           | `<unknown>`                |
| 11.5% | 230.9ms |     120 | `0x10a4a2040`                   | `<unknown>`                |
|  9.4% | 187.8ms |      96 | `GetGenericArgumentsInternal()` | `System.RuntimeType`       |
|  0.5% |  10.1ms |       6 | `Instantiate(Type[])`           | `System.RuntimeTypeHandle` |

##### `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|     % |    Time | Samples | Callee                                                | Location                            |
| ----: | ------: | ------: | ----------------------------------------------------- | ----------------------------------- |
| 86.4% |   1.58s |     828 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |
| 13.5% | 246.8ms |     121 | `tryFindSourceConstructFlagsOfType(Type)`             | `Microsoft.FSharp.Reflection.Impl`  |
|  0.1% |   1.7ms |       1 | `tryFindCompilationMappingAttribute(Object[])`        | `Microsoft.FSharp.Reflection.Impl`  |

##### ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`)

|      % |  Time | Samples | Callee               | Location                                                 |
| -----: | ----: | ------: | -------------------- | -------------------------------------------------------- |
| 100.0% | 1.57s |     831 | `Invoke(BindingEnv)` | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |

##### `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`)

|     % |    Time | Samples | Callee                                        | Location                                                   |
| ----: | ------: | ------: | --------------------------------------------- | ---------------------------------------------------------- |
| 99.2% | 590.7ms |     305 | `Invoke(BindingEnv)`                          | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5` |
|  0.5% |   3.3ms |       2 | `unpickleExpr(Type, Type[], unsigned int8[])` | `Microsoft.FSharp.Quotations.PatternsModule`               |
|  0.3% |   1.6ms |       1 | `UNMANAGED_CODE_TIME`                         | `<unknown>`                                                |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`)

|     % |    Time | Samples | Callee                                             | Location                                                   |
| ----: | ------: | ------: | -------------------------------------------------- | ---------------------------------------------------------- |
| 59.1% | 349.0ms |     178 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2` |
| 36.0% | 212.4ms |     110 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` | `Microsoft.FSharp.Primitives.Basics.List`                  |
|  5.0% |  29.3ms |      17 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`   |

##### `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)

|      % |    Time | Samples | Callee                                                             | Location                                     |
| -----: | ------: | ------: | ------------------------------------------------------------------ | -------------------------------------------- |
| 100.0% | 532.8ms |     272 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` | `Microsoft.FSharp.Quotations.PatternsModule` |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`)

|     % |    Time | Samples | Callee               | Location                                                    |
| ----: | ------: | ------: | -------------------- | ----------------------------------------------------------- |
| 99.5% | 347.4ms |     177 | `Invoke(BindingEnv)` | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`    |
|  0.5% |   1.6ms |       1 | `Invoke(BindingEnv)` | `Microsoft.FSharp.Quotations.PatternsModule+u_VarDecl@2005` |

##### `isUnionType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|     % |    Time | Samples | Callee                                                | Location                            |
| ----: | ------: | ------: | ----------------------------------------------------- | ----------------------------------- |
| 80.8% | 267.5ms |     136 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |
| 19.2% |  63.5ms |      35 | `tryFindSourceConstructFlagsOfType(Type)`             | `Microsoft.FSharp.Reflection.Impl`  |

##### `get@472-1(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`)

|     % |    Time | Samples | Callee                                                | Location                            |
| ----: | ------: | ------: | ----------------------------------------------------- | ----------------------------------- |
| 94.3% | 303.8ms |     165 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |
|  5.7% |  18.3ms |      11 | `isUnionType(Type, BindingFlags)`                     | `Microsoft.FSharp.Reflection.Impl`  |

## Hottest call stacks

Call stacks with the most wall time spent in their leaf frame.

Common call stack: `main(String[])` (`Profile`)

|     % |    Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 29.5% |   1.47s |     777 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 25.2% |   1.25s |     672 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  4.9% | 246.2ms |     138 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `get@472-1(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  4.4% | 219.0ms |     106 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `tryFindCompilationMappingAttributeFromType(Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `tryFindSourceConstructFlagsOfType(Type)` ← `isExceptionRepr(Type, BindingFlags)` ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`) |
|  4.0% | 201.6ms |     105 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isUnionType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `checkUnionType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  3.9% | 193.7ms |     113 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `get@481-2(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`) ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  3.1% | 152.7ms |      81 | `UNMANAGED_CODE_TIME` ← `GetInstantiationInternal()` (`System.RuntimeTypeHandle`) ← `GetGenericArgumentsInternal()` (`System.RuntimeType`) ← `MakeGenericType(Type[])` ← ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← ``appL(FSharpList`1<FSharpFunc`2<!!0, !!1>>, !!0)`` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpFunc`2<int32, Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+b@1962-1`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  2.6% | 128.6ms |      71 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← ``Invoke(FSharpFunc`2<int32, Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  1.5% |  76.3ms |      43 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  1.5% |  75.7ms |      37 | `UNMANAGED_CODE_TIME` ← `0x10a4a2040` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← ``Invoke(FSharpFunc`2<int32, Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  1.1% |  54.2ms |      31 | `UNMANAGED_CODE_TIME` ← `0x10a4a2040` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.0% |  50.7ms |      29 | `UNMANAGED_CODE_TIME` ← `0x10a4a2040` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  1.0% |  47.8ms |      28 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.9% |  45.3ms |      20 | `UNMANAGED_CODE_TIME` ← `0x10a4a2040` ← `MakeGenericType(Type[])` (`System.RuntimeType`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.6% |  31.3ms |      12 | `UNMANAGED_CODE_TIME` ← `0x10a4a49e4` ← ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` (`System.ModuleHandle`) ← `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.6% |  28.8ms |      17 | `UNMANAGED_CODE_TIME` ← `0x10a4a49e4` ← ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` (`System.ModuleHandle`) ← `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isUnionType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `checkUnionType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.6% |  28.4ms |      16 | `UNMANAGED_CODE_TIME` ← `0x10a4a49e4` ← ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` (`System.ModuleHandle`) ← `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `get@481-2(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`) ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.5% |  27.2ms |      15 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `tryFindCompilationMappingAttributeFromType(Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `tryFindSourceConstructFlagsOfType(Type)` ← `isUnionType(Type, BindingFlags)` ← `get@481-2(BindingFlags, Type)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)             |
|  0.5% |  26.0ms |      15 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.5% |  23.3ms |       9 | `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
