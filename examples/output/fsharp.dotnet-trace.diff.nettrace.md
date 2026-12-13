# Wall time profile diff

Spent 4.98s → 4.96s (-21.34ms, -0.4%) over 2,634 → 1,747 samples (1.9ms → 2.8ms per sample).

| Category         |  Change |     Delta |             % |              Time |       Samples |
| ---------------- | ------: | --------: | ------------: | ----------------: | ------------: |
| Native           |  -17.5% | -844.11ms | 96.9% → 80.3% |     4.83s → 3.98s | 2,587 → 1,405 |
| Standard library | +479.7% | +496.61ms |  2.1% → 12.1% | 103.5ms → 600.1ms |      26 → 195 |
| Unknown          | +656.3% | +290.98ms |   0.9% → 6.8% |  44.3ms → 335.3ms |      17 → 126 |
| Third-party      | +429.5% |  +33.54ms |   0.2% → 0.8% |    7.8ms → 41.3ms |        4 → 20 |
| Ours             |     new |   +1.64ms |  0.0% → <0.1% |       0ms → 1.6ms |         0 → 1 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 4.96s → 4.85s (99.5% → 97.7%) main(String[]) at Profile
│   ├── 4.03s → 2.36s (80.8% → 47.5%) Invoke(BindingEnv) at Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965
│   │   ├── 2.38s → 1.43s (47.8% → 28.9%) Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>) at Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10
│   │   │   └── 2.38s → 1.43s (47.8% → 28.9%) getUnionCaseInfo(Type, String) at Microsoft.FSharp.Quotations.PatternsModule
│   │   │       ├── 2.37s → 1.39s (47.5% → 28.1%) GetUnionCases(Type, FSharpOption`1<BindingFlags>) at Microsoft.FSharp.Reflection.FSharpType
│   │   │       │   ├── 1.86s → 955.1ms (37.4% → 19.3%) getTypeOfReprType(Type, BindingFlags) at Microsoft.FSharp.Reflection.Impl
│   │   │       │   │   ├── … 1.56s → 769.8ms (31.3% → 15.5%) FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&) at System.Reflection.CustomAttribute
│   │   │       │   │   │   ├── 1.49s → 716.5ms (30.0% → 14.4%) ResolveType(int32, Type[], Type[]) at System.Reflection.RuntimeModule
│   │   │       │   │   │   │   └── 1.49s → 716.5ms (30.0% → 14.4%) ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[]) at System.ModuleHandle
│   │   │       │   │   │   │       ├── 1.49s → 0ms (30.0% → 0.0%) 0x10a4a44ec
│   │   │       │   │   │   │       │   └── 1.47s → 0ms (29.5% → 0.0%) UNMANAGED_CODE_TIME
│   │   │       │   │   │   │       └── 0ms → 716.5ms (0.0% → 14.4%, self 0.0% → 2.4%, self 0.0% → 6.3% globally) 0x109e044ec
│   │   │       │   │   │   │           └── 0ms → 597.9ms (0.0% → 12.1%) UNMANAGED_CODE_TIME
│   │   │       │   │   │   └── 65.8ms → 53.3ms (1.3% → 1.1%) 3 more callees, led by (0.6% → 0.3%) ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[]) at System.ModuleHandle
│   │   │       │   │   └── 300.6ms → 183.7ms (6.0% → 3.7%) get@472-1(BindingFlags, Type) …
│   │   │       │   ├── 0ms → 36.1ms (0.0% → 0.7%) getUnionTypeTagNameMap(Type, BindingFlags) at Microsoft.FSharp.Reflection.Impl
│   │   │       │   │   └── 0ms → 10.3ms (0.0% → 0.2%) Add(!0) at System.RuntimeType+ListBuilder`1[System.__Canon]
│   │   │       │   │       └── 0ms → 10.3ms (0.0% → 0.2%) StelemRef_Helper(Object&, void*, Object) at System.Runtime.CompilerServices.CastHelpers
│   │   │       │   └── 504.3ms → 400.6ms (10.1% → 8.1%) 2 more callees, led by (5.2% → 4.5%) checkUnionType(Type, BindingFlags) at Microsoft.FSharp.Reflection.Impl
│   │   │       ├── 10.7ms → 32.0ms (0.2% → 0.6%) get_Name() at Microsoft.FSharp.Reflection.UnionCaseInfo …
│   │   │       └── 0ms → 8.1ms (0.0% → 0.2%) find(IComparer`1<!!0>, !!0, MapTree`2<!!0, !!1>) at Microsoft.FSharp.Collections.MapTreeModule
│   │   │           └── 0ms → 8.1ms (0.0% → 0.2%) tryGetValue(IComparer`1<!!0>, !!0, !!1&, MapTree`2<!!0, !!1>)
│   │   ├── … 1.43s → 762.8ms (28.7% → 15.4%, self 0.4% → 3.5%, self 0.5% → 4.3% globally) MakeGenericType(Type[]) at System.RuntimeType
│   │   │   ├── 1.30s → 516.9ms (26.1% → 10.4%, self 96.9% → 80.3% globally) UNMANAGED_CODE_TIME
│   │   │   └── 105.0ms → 73.7ms (2.1% → 1.5%) 2 more callees, led by (2.1% → 0.0%) 0x10a4a2040
│   │   └── 212.7ms → 157.1ms (4.3% → 3.2%) 5 more callees, led by (4.1% → 2.9%) Invoke(FSharpFunc`2<int32, Type>) at Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3
│   ├── … 527.9ms → 776.3ms (10.6% → 15.6%) Invoke(BindingEnv) at Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5
│   │   ├── 212.4ms → 287.8ms (4.3% → 5.8%) map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>) at Microsoft.FSharp.Primitives.Basics.List
│   │   │   ├── … 167.8ms → 178.3ms (3.4% → 3.6%, self 0.3% → 0.6%) GetInstantiationInternal() at System.RuntimeTypeHandle
│   │   │   │   └── 152.7ms → 147.0ms (3.1% → 3.0%) UNMANAGED_CODE_TIME
│   │   │   └── 37.9ms → 102.8ms (0.8% → 2.1%) 3 more callees, led by (0.6% → 1.4%) Invoke(BindingEnv) at Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965
│   │   └── 315.5ms → 488.5ms (6.3% → 9.8%) 2 more callees, led by (6.3% → 9.8%) Invoke(BindingEnv) at Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2
│   ├── 90.1ms → 768.0ms (1.8% → 15.5%) .ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>) at Argu.ArgumentParser`1[System.__Canon]
│   │   ├── 82.2ms → 586.1ms (1.7% → 11.8%) CreateValue() at System.Lazy`1[System.__Canon]
│   │   │   └── … 82.2ms → 586.1ms (1.7% → 11.8%, self 0.1% → 0.8% globally) ExecutionAndPublication(LazyHelper, bool) at System.Lazy`1[System.__Canon]
│   │   │       └── 82.2ms → 586.1ms (1.7% → 11.8%) ViaFactory(LazyThreadSafetyMode) …
│   │   └── 7.9ms → 181.8ms (0.2% → 3.7%) 2 more callees, led by (0.2% → 3.2%) getDefaultCharacterWidth() at Argu.Utils
│   └── 309.4ms → 926.8ms (6.2% → 18.7%) 12 more callees, led by (1.3% → 7.5%) deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[]) at Microsoft.FSharp.Quotations.PatternsModule
├── 0ms → 47.0ms (0.0% → 0.9%) OnStart(String, String, int32, Guid&, Guid&, EventActivityOptions, bool) at System.Diagnostics.Tracing.ActivityTracker
└── 23.6ms → 64.9ms (0.5% → 1.3%) 2 more root frames, led by (0.5% → 1.1%) StartAssemblyLoad(Guid&, Guid&) at System.Runtime.Loader.AssemblyLoadContext
```

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in wall time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |           % |             Time | Samples | Function                                                                                  | Location                                                         |
| ------: | --------: | ----------: | ---------------: | ------: | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
|     new | +311.54ms | 0.0% → 6.3% |    0ms → 311.5ms | 0 → 114 | `0x109e044ec`                                                                             | `<unknown>`                                                      |
| +752.8% | +190.50ms | 0.5% → 4.3% | 25.3ms → 215.8ms |  8 → 88 | `MakeGenericType(Type[])`                                                                 | `System.RuntimeType`                                             |
|     new |  +46.99ms | 0.0% → 0.9% |     0ms → 47.0ms |   0 → 1 | `OnStart(String, String, int32, Guid&, Guid&, EventActivityOptions, bool)`                | `System.Diagnostics.Tracing.ActivityTracker`                     |
| +507.2% |  +31.95ms | 0.1% → 0.8% |   6.3ms → 38.3ms |  3 → 11 | `ExecutionAndPublication(LazyHelper, bool)`                                               | ``System.Lazy`1[System.__Canon]``                                |
|     new |  +22.51ms | 0.0% → 0.5% |     0ms → 22.5ms |   0 → 6 | `StelemRef_Helper(Object&, void*, Object)`                                                | `System.Runtime.CompilerServices.CastHelpers`                    |
| +118.9% |  +17.97ms | 0.3% → 0.7% |  15.1ms → 33.1ms |  3 → 10 | `GetInstantiationInternal()`                                                              | `System.RuntimeTypeHandle`                                       |
|     new |  +15.86ms | 0.0% → 0.3% |     0ms → 15.9ms |   0 → 8 | `0x109e049e4`                                                                             | `<unknown>`                                                      |
|     new |  +15.83ms | 0.0% → 0.3% |     0ms → 15.8ms |   0 → 2 | ``tryGetValue(IComparer`1<!!0>, !!0, !!1&, MapTree`2<!!0, !!1>)``                         | `Microsoft.FSharp.Collections.MapTreeModule`                     |
| +215.5% |  +14.97ms | 0.1% → 0.4% |   6.9ms → 21.9ms |   1 → 4 | `getUnionTypeTagNameMap(Type, BindingFlags)`                                              | `Microsoft.FSharp.Reflection.Impl`                               |
|     new |  +12.75ms | 0.0% → 0.3% |     0ms → 12.7ms |   0 → 5 | ``u_list_aux(FSharpFunc`2<InputState, !!0>, FSharpList`1<!!0>, InputState)``              | `Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle`      |
|     new |  +11.85ms | 0.0% → 0.2% |     0ms → 11.9ms |   0 → 2 | ``Sort(Span`1<!0>, IComparer`1<!0>)``                                                     | ``System.Collections.Generic.ArraySortHelper`1[System.__Canon]`` |
|     new |  +11.28ms | 0.0% → 0.2% |     0ms → 11.3ms |   0 → 3 | `ToArray()`                                                                               | ``System.Collections.Generic.List`1[System.__Canon]``            |
|     new |  +11.16ms | 0.0% → 0.2% |     0ms → 11.2ms |   0 → 2 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                           | `System.Reflection.CustomAttribute`                              |
|     new |  +11.13ms | 0.0% → 0.2% |     0ms → 11.1ms |   0 → 6 | `u_dtype(InputState)`                                                                     | `Microsoft.FSharp.Quotations.PatternsModule`                     |
|     new |  +10.20ms | 0.0% → 0.2% |     0ms → 10.2ms |   0 → 2 | ``TryParseBinaryIntegerStyle(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                                                  |
| +157.4% |   +9.48ms | 0.1% → 0.3% |   6.0ms → 15.5ms |   3 → 8 | `ToUnionParseResults()`                                                                   | `Argu.CliParser+CliParseResultAggregator`                        |
|     new |   +8.88ms | 0.0% → 0.2% |      0ms → 8.9ms |   0 → 4 | `GetNextToken(bool, UnionArgInfo)`                                                        | `Argu.CliParser+CliTokenReader`                                  |
|     new |   +8.24ms | 0.0% → 0.2% |      0ms → 8.2ms |   0 → 3 | `IsInstanceOfClass(void*, Object)`                                                        | `System.Runtime.CompilerServices.CastHelpers`                    |
|     new |   +7.92ms | 0.0% → 0.2% |      0ms → 7.9ms |   0 → 4 | `0x109e02040`                                                                             | `<unknown>`                                                      |
|     new |   +7.00ms | 0.0% → 0.1% |      0ms → 7.0ms |   0 → 2 | ``IntroSort(Span`1<!0>, int32, Comparison`1<!0>)``                                        | ``System.Collections.Generic.ArraySortHelper`1[System.__Canon]`` |

##### Standard library

|  Change |     Delta |           % |             Time | Samples | Function                                                                                  | Location                                                         |
| ------: | --------: | ----------: | ---------------: | ------: | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| +752.8% | +190.50ms | 0.5% → 4.3% | 25.3ms → 215.8ms |  8 → 88 | `MakeGenericType(Type[])`                                                                 | `System.RuntimeType`                                             |
|     new |  +46.99ms | 0.0% → 0.9% |     0ms → 47.0ms |   0 → 1 | `OnStart(String, String, int32, Guid&, Guid&, EventActivityOptions, bool)`                | `System.Diagnostics.Tracing.ActivityTracker`                     |
| +507.2% |  +31.95ms | 0.1% → 0.8% |   6.3ms → 38.3ms |  3 → 11 | `ExecutionAndPublication(LazyHelper, bool)`                                               | ``System.Lazy`1[System.__Canon]``                                |
|     new |  +22.51ms | 0.0% → 0.5% |     0ms → 22.5ms |   0 → 6 | `StelemRef_Helper(Object&, void*, Object)`                                                | `System.Runtime.CompilerServices.CastHelpers`                    |
| +118.9% |  +17.97ms | 0.3% → 0.7% |  15.1ms → 33.1ms |  3 → 10 | `GetInstantiationInternal()`                                                              | `System.RuntimeTypeHandle`                                       |
|     new |  +15.83ms | 0.0% → 0.3% |     0ms → 15.8ms |   0 → 2 | ``tryGetValue(IComparer`1<!!0>, !!0, !!1&, MapTree`2<!!0, !!1>)``                         | `Microsoft.FSharp.Collections.MapTreeModule`                     |
| +215.5% |  +14.97ms | 0.1% → 0.4% |   6.9ms → 21.9ms |   1 → 4 | `getUnionTypeTagNameMap(Type, BindingFlags)`                                              | `Microsoft.FSharp.Reflection.Impl`                               |
|     new |  +12.75ms | 0.0% → 0.3% |     0ms → 12.7ms |   0 → 5 | ``u_list_aux(FSharpFunc`2<InputState, !!0>, FSharpList`1<!!0>, InputState)``              | `Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle`      |
|     new |  +11.85ms | 0.0% → 0.2% |     0ms → 11.9ms |   0 → 2 | ``Sort(Span`1<!0>, IComparer`1<!0>)``                                                     | ``System.Collections.Generic.ArraySortHelper`1[System.__Canon]`` |
|     new |  +11.28ms | 0.0% → 0.2% |     0ms → 11.3ms |   0 → 3 | `ToArray()`                                                                               | ``System.Collections.Generic.List`1[System.__Canon]``            |
|     new |  +11.16ms | 0.0% → 0.2% |     0ms → 11.2ms |   0 → 2 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                           | `System.Reflection.CustomAttribute`                              |
|     new |  +11.13ms | 0.0% → 0.2% |     0ms → 11.1ms |   0 → 6 | `u_dtype(InputState)`                                                                     | `Microsoft.FSharp.Quotations.PatternsModule`                     |
|     new |  +10.20ms | 0.0% → 0.2% |     0ms → 10.2ms |   0 → 2 | ``TryParseBinaryIntegerStyle(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number`                                                  |
|     new |   +8.24ms | 0.0% → 0.2% |      0ms → 8.2ms |   0 → 3 | `IsInstanceOfClass(void*, Object)`                                                        | `System.Runtime.CompilerServices.CastHelpers`                    |
|     new |   +7.00ms | 0.0% → 0.1% |      0ms → 7.0ms |   0 → 2 | ``IntroSort(Span`1<!0>, int32, Comparison`1<!0>)``                                        | ``System.Collections.Generic.ArraySortHelper`1[System.__Canon]`` |
|     new |   +5.53ms | 0.0% → 0.1% |      0ms → 5.5ms |   0 → 1 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)``                                | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2146-16` |
|     new |   +5.44ms | 0.0% → 0.1% |      0ms → 5.4ms |   0 → 2 | `GetSectionRecursive(String, bool, bool, bool, bool, Object&, Object&)`                   | `System.Configuration.BaseConfigurationRecord`                   |
|     new |   +5.27ms | 0.0% → 0.1% |      0ms → 5.3ms |   0 → 2 | `Instantiate(Type[])`                                                                     | `System.RuntimeTypeHandle`                                       |
|     new |   +4.96ms | 0.0% → 0.1% |      0ms → 5.0ms |   0 → 1 | `u_uniq(!!0[], InputState)`                                                               | `Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle`      |
|     new |   +4.80ms | 0.0% → 0.1% |      0ms → 4.8ms |   0 → 1 | `ComputeHash32OrdinalIgnoreCase(wchar&, int32, unsigned int32, unsigned int32)`           | `System.Marvin`                                                  |

##### Unknown

| Change |     Delta |           % |          Time | Samples | Function      | Location    |
| -----: | --------: | ----------: | ------------: | ------: | ------------- | ----------- |
|    new | +311.54ms | 0.0% → 6.3% | 0ms → 311.5ms | 0 → 114 | `0x109e044ec` | `<unknown>` |
|    new |  +15.86ms | 0.0% → 0.3% |  0ms → 15.9ms |   0 → 8 | `0x109e049e4` | `<unknown>` |
|    new |   +7.92ms | 0.0% → 0.2% |   0ms → 7.9ms |   0 → 4 | `0x109e02040` | `<unknown>` |

#### Improvements

Functions with the largest decrease in wall time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |           Time |       Samples | Function                                | Location                                                 |
| ------: | --------: | ------------: | -------------: | ------------: | --------------------------------------- | -------------------------------------------------------- |
|  -17.5% | -844.11ms | 96.9% → 80.3% |  4.83s → 3.98s | 2,587 → 1,405 | `UNMANAGED_CODE_TIME`                   | `<unknown>`                                              |
| removed |  -44.34ms |   0.9% → 0.0% |   44.3ms → 0ms |        17 → 0 | `0x10a4a44ec`                           | `<unknown>`                                              |
|  -83.4% |  -12.86ms |   0.3% → 0.1% | 15.4ms → 2.6ms |             1 | `StelemRef(Array, int, Object)`         | `System.Runtime.CompilerServices.CastHelpers`            |
|  -86.4% |  -11.31ms |  0.3% → <0.1% | 13.1ms → 1.8ms |             1 | `FindItemIndex(!0)`                     | ``System.Collections.Generic.HashSet`1[System.__Canon]`` |
| removed |   -3.22ms |   0.1% → 0.0% |    3.2ms → 0ms |         1 → 0 | `getTypeOfReprType(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl`                       |
| removed |   -2.02ms |  <0.1% → 0.0% |    2.0ms → 0ms |         1 → 0 | `ViaFactory(LazyThreadSafetyMode)`      | ``System.Lazy`1[System.__Canon]``                        |
| removed |   -1.71ms |  <0.1% → 0.0% |    1.7ms → 0ms |         1 → 0 | ``ToList(IEnumerable`1<!!0>)``          | `Microsoft.FSharp.Collections.SeqModule`                 |
|   -8.3% |   -0.49ms |          0.1% |  5.9ms → 5.4ms |         1 → 3 | `Invoke(BindingEnv)`                    | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |

##### Native

| Change |     Delta |             % |          Time |       Samples | Function              | Location    |
| -----: | --------: | ------------: | ------------: | ------------: | --------------------- | ----------- |
| -17.5% | -844.11ms | 96.9% → 80.3% | 4.83s → 3.98s | 2,587 → 1,405 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### Standard library

|  Change |    Delta |            % |           Time | Samples | Function                                | Location                                                 |
| ------: | -------: | -----------: | -------------: | ------: | --------------------------------------- | -------------------------------------------------------- |
|  -83.4% | -12.86ms |  0.3% → 0.1% | 15.4ms → 2.6ms |       1 | `StelemRef(Array, int, Object)`         | `System.Runtime.CompilerServices.CastHelpers`            |
|  -86.4% | -11.31ms | 0.3% → <0.1% | 13.1ms → 1.8ms |       1 | `FindItemIndex(!0)`                     | ``System.Collections.Generic.HashSet`1[System.__Canon]`` |
| removed |  -3.22ms |  0.1% → 0.0% |    3.2ms → 0ms |   1 → 0 | `getTypeOfReprType(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl`                       |
| removed |  -2.02ms | <0.1% → 0.0% |    2.0ms → 0ms |   1 → 0 | `ViaFactory(LazyThreadSafetyMode)`      | ``System.Lazy`1[System.__Canon]``                        |
| removed |  -1.71ms | <0.1% → 0.0% |    1.7ms → 0ms |   1 → 0 | ``ToList(IEnumerable`1<!!0>)``          | `Microsoft.FSharp.Collections.SeqModule`                 |
|   -8.3% |  -0.49ms |         0.1% |  5.9ms → 5.4ms |   1 → 3 | `Invoke(BindingEnv)`                    | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |

##### Unknown

|  Change |    Delta |           % |         Time | Samples | Function      | Location    |
| ------: | -------: | ----------: | -----------: | ------: | ------------- | ----------- |
| removed | -44.34ms | 0.9% → 0.0% | 44.3ms → 0ms |  17 → 0 | `0x10a4a44ec` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `0x109e044ec` (`<unknown>`)

| Change |     Delta |             % |          Time | Samples | Caller                                                               | Location              |
| -----: | --------: | ------------: | ------------: | ------: | -------------------------------------------------------------------- | --------------------- |
|    new | +311.54ms | 0.0% → 100.0% | 0ms → 311.5ms | 0 → 114 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle` |

##### `MakeGenericType(Type[])` (`System.RuntimeType`)

|  Change |     Delta |             % |             Time | Samples | Caller                                | Location                                                    |
| ------: | --------: | ------------: | ---------------: | ------: | ------------------------------------- | ----------------------------------------------------------- |
| +789.9% | +169.38ms | 84.7% → 88.4% | 21.4ms → 190.8ms |  6 → 75 | `Invoke(BindingEnv)`                  | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`    |
| +792.9% |  +12.62ms |   6.3% → 6.6% |   1.6ms → 14.2ms |   1 → 7 | `main(String[])`                      | `Profile`                                                   |
| +374.0% |   +8.50ms |   9.0% → 5.0% |   2.3ms → 10.8ms |   1 → 6 | ``Invoke(FSharpFunc`2<int32, Type>)`` | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3` |

##### `ExecutionAndPublication(LazyHelper, bool)` (``System.Lazy`1[System.__Canon]``)

|  Change |    Delta |      % |           Time | Samples | Caller          | Location                          |
| ------: | -------: | -----: | -------------: | ------: | --------------- | --------------------------------- |
| +507.2% | +31.95ms | 100.0% | 6.3ms → 38.3ms |  3 → 11 | `CreateValue()` | ``System.Lazy`1[System.__Canon]`` |

##### `StelemRef_Helper(Object&, void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

| Change |    Delta |            % |         Time | Samples | Caller                                                          | Location                                             |
| -----: | -------: | -----------: | -----------: | ------: | --------------------------------------------------------------- | ---------------------------------------------------- |
|    new | +14.59ms | 0.0% → 64.8% | 0ms → 14.6ms |   0 → 3 | `Add(!0)`                                                       | ``System.RuntimeType+ListBuilder`1[System.__Canon]`` |
|    new |  +6.26ms | 0.0% → 27.8% |  0ms → 6.3ms |   0 → 2 | ``mkNamedType(Type, FSharpList`1<Type>)``                       | `Microsoft.FSharp.Quotations.PatternsModule`         |
|    new |  +1.67ms |  0.0% → 7.4% |  0ms → 1.7ms |   0 → 1 | `filterViaMask(unsigned int32[], unsigned int32, int32, !!0[])` | `Microsoft.FSharp.Collections.ArrayModule+Filter`    |

##### `GetInstantiationInternal()` (`System.RuntimeTypeHandle`)

|  Change |    Delta |      % |            Time | Samples | Caller                          | Location             |
| ------: | -------: | -----: | --------------: | ------: | ------------------------------- | -------------------- |
| +118.9% | +17.97ms | 100.0% | 15.1ms → 33.1ms |  3 → 10 | `GetGenericArgumentsInternal()` | `System.RuntimeType` |

##### `0x109e049e4` (`<unknown>`)

| Change |    Delta |             % |         Time | Samples | Caller                                                                                          | Location              |
| -----: | -------: | ------------: | -----------: | ------: | ----------------------------------------------------------------------------------------------- | --------------------- |
|    new | +15.86ms | 0.0% → 100.0% | 0ms → 15.9ms |   0 → 8 | ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` | `System.ModuleHandle` |

##### ``tryGetValue(IComparer`1<!!0>, !!0, !!1&, MapTree`2<!!0, !!1>)`` (`Microsoft.FSharp.Collections.MapTreeModule`)

| Change |    Delta |             % |         Time | Samples | Caller                                               | Location                                     |
| -----: | -------: | ------------: | -----------: | ------: | ---------------------------------------------------- | -------------------------------------------- |
|    new | +15.83ms | 0.0% → 100.0% | 0ms → 15.8ms |   0 → 2 | ``find(IComparer`1<!!0>, !!0, MapTree`2<!!0, !!1>)`` | `Microsoft.FSharp.Collections.MapTreeModule` |

##### `getUnionTypeTagNameMap(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

| Change |    Delta |              % |           Time | Samples | Caller                                                | Location                                 |
| -----: | -------: | -------------: | -------------: | ------: | ----------------------------------------------------- | ---------------------------------------- |
|    new | +11.00ms |   0.0% → 50.2% |   0ms → 11.0ms |   0 → 2 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpType` |
| +57.2% |  +3.97ms | 100.0% → 49.8% | 6.9ms → 10.9ms |   1 → 2 | `getUnionTagConverter(Type, BindingFlags)`            | `Microsoft.FSharp.Reflection.Impl`       |

##### ``u_list_aux(FSharpFunc`2<InputState, !!0>, FSharpList`1<!!0>, InputState)`` (`Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle`)

| Change |   Delta |            % |        Time | Samples | Caller                                                                            | Location                                                    |
| -----: | ------: | -----------: | ----------: | ------: | --------------------------------------------------------------------------------- | ----------------------------------------------------------- |
|    new | +8.62ms | 0.0% → 67.6% | 0ms → 8.6ms |   0 → 3 | `u_Expr(InputState)`                                                              | `Microsoft.FSharp.Quotations.PatternsModule`                |
|    new | +2.15ms | 0.0% → 16.8% | 0ms → 2.1ms |   0 → 1 | ``unpickleObj(Assembly, Type[], FSharpFunc`2<InputState, !!0>, unsigned int8[])`` | `Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle` |
|    new | +1.98ms | 0.0% → 15.5% | 0ms → 2.0ms |   0 → 1 | `Invoke(InputState)`                                                              | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-2` |

##### ``Sort(Span`1<!0>, IComparer`1<!0>)`` (``System.Collections.Generic.ArraySortHelper`1[System.__Canon]``)

| Change |    Delta |             % |         Time | Samples | Caller                                          | Location       |
| -----: | -------: | ------------: | -----------: | ------: | ----------------------------------------------- | -------------- |
|    new | +11.85ms | 0.0% → 100.0% | 0ms → 11.9ms |   0 → 2 | ``Sort(!!0[], int32, int32, IComparer`1<!!0>)`` | `System.Array` |

##### `ToArray()` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change |    Delta |             % |         Time | Samples | Caller                  | Location                                  |
| -----: | -------: | ------------: | -----------: | ------: | ----------------------- | ----------------------------------------- |
|    new | +11.28ms | 0.0% → 100.0% | 0ms → 11.3ms |   0 → 3 | `ToUnionParseResults()` | `Argu.CliParser+CliParseResultAggregator` |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

| Change |    Delta |             % |         Time | Samples | Caller                                                | Location                            |
| -----: | -------: | ------------: | -----------: | ------: | ----------------------------------------------------- | ----------------------------------- |
|    new | +11.16ms | 0.0% → 100.0% | 0ms → 11.2ms |   0 → 2 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |

##### `u_dtype(InputState)` (`Microsoft.FSharp.Quotations.PatternsModule`)

| Change |    Delta |             % |         Time | Samples | Caller                                                                       | Location                                                    |
| -----: | -------: | ------------: | -----------: | ------: | ---------------------------------------------------------------------------- | ----------------------------------------------------------- |
|    new | +11.13ms | 0.0% → 100.0% | 0ms → 11.1ms |   0 → 6 | ``u_list_aux(FSharpFunc`2<InputState, !!0>, FSharpList`1<!!0>, InputState)`` | `Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle` |

##### ``TryParseBinaryIntegerStyle(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

| Change |    Delta |             % |         Time | Samples | Caller                      | Location                                     |
| -----: | -------: | ------------: | -----------: | ------: | --------------------------- | -------------------------------------------- |
|    new | +10.20ms | 0.0% → 100.0% | 0ms → 10.2ms |   0 → 2 | `u_tyconstSpec(InputState)` | `Microsoft.FSharp.Quotations.PatternsModule` |

##### `ToUnionParseResults()` (`Argu.CliParser+CliParseResultAggregator`)

|  Change |   Delta |      % |           Time | Samples | Caller                                                                                                                                      | Location                                  |
| ------: | ------: | -----: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| +157.4% | +9.48ms | 100.0% | 6.0ms → 15.5ms |   3 → 8 | ``Parse(FSharpOption`1<String[]>, FSharpOption`1<IConfigurationReader>, FSharpOption`1<bool>, FSharpOption`1<bool>, FSharpOption`1<bool>)`` | ``Argu.ArgumentParser`1[System.__Canon]`` |

##### `GetNextToken(bool, UnionArgInfo)` (`Argu.CliParser+CliTokenReader`)

| Change |   Delta |            % |        Time | Samples | Caller                                                                           | Location         |
| -----: | ------: | -----------: | ----------: | ------: | -------------------------------------------------------------------------------- | ---------------- |
|    new | +4.85ms | 0.0% → 54.6% | 0ms → 4.8ms |   0 → 2 | `parseNextField@321(CliParseState, UnionArgInfo, FieldParserInfo)`               | `Argu.CliParser` |
|    new | +4.03ms | 0.0% → 45.4% | 0ms → 4.0ms |   0 → 2 | `parseCommandLinePartial(CliParseState, UnionArgInfo, CliParseResultAggregator)` | `Argu.CliParser` |

##### `IsInstanceOfClass(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

| Change |   Delta |            % |        Time | Samples | Caller                                                          | Location                                                                                                       |
| -----: | ------: | -----------: | ----------: | ------: | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
|    new | +5.15ms | 0.0% → 62.6% | 0ms → 5.2ms |   0 → 2 | `Invoke(BindingEnv)`                                            | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`                                                       |
|    new | +3.08ms | 0.0% → 37.4% | 0ms → 3.1ms |   0 → 1 | ``InvokeFast(FSharpFunc`2<!0, FSharpFunc`2<!1, !!0>>, !0, !1)`` | ``Microsoft.FSharp.Core.FSharpFunc`2[System.__Canon,Microsoft.FSharp.Core.FSharpValueOption`1[System.Int32]]`` |

##### `0x109e02040` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller                    | Location             |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------- |
|    new | +7.92ms | 0.0% → 100.0% | 0ms → 7.9ms |   0 → 4 | `MakeGenericType(Type[])` | `System.RuntimeType` |

##### ``IntroSort(Span`1<!0>, int32, Comparison`1<!0>)`` (``System.Collections.Generic.ArraySortHelper`1[System.__Canon]``)

| Change |   Delta |             % |        Time | Samples | Caller                                | Location                                                         |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------------------- | ---------------------------------------------------------------- |
|    new | +7.00ms | 0.0% → 100.0% | 0ms → 7.0ms |   0 → 2 | ``Sort(Span`1<!0>, IComparer`1<!0>)`` | ``System.Collections.Generic.ArraySortHelper`1[System.__Canon]`` |

##### ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2146-16`)

| Change |   Delta |             % |        Time | Samples | Caller               | Location                                                 |
| -----: | ------: | ------------: | ----------: | ------: | -------------------- | -------------------------------------------------------- |
|    new | +5.53ms | 0.0% → 100.0% | 0ms → 5.5ms |   0 → 1 | `Invoke(BindingEnv)` | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |

##### `GetSectionRecursive(String, bool, bool, bool, bool, Object&, Object&)` (`System.Configuration.BaseConfigurationRecord`)

| Change |   Delta |            % |        Time | Samples | Caller                           | Location                                       |
| -----: | ------: | -----------: | ----------: | ------: | -------------------------------- | ---------------------------------------------- |
|    new | +3.54ms | 0.0% → 65.0% | 0ms → 3.5ms |   0 → 1 | `GetSection(String)`             | `System.Configuration.ConfigurationManager`    |
|    new | +1.90ms | 0.0% → 35.0% | 0ms → 1.9ms |   0 → 1 | `GetSection(String, bool, bool)` | `System.Configuration.BaseConfigurationRecord` |

##### `Instantiate(Type[])` (`System.RuntimeTypeHandle`)

| Change |   Delta |             % |        Time | Samples | Caller                    | Location             |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------- |
|    new | +5.27ms | 0.0% → 100.0% | 0ms → 5.3ms |   0 → 2 | `MakeGenericType(Type[])` | `System.RuntimeType` |

##### `u_uniq(!!0[], InputState)` (`Microsoft.FSharp.Quotations.PatternsModule+SimpleUnpickle`)

| Change |   Delta |             % |        Time | Samples | Caller                    | Location                                     |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------------------------------- |
|    new | +4.96ms | 0.0% → 100.0% | 0ms → 5.0ms |   0 → 1 | `u_NamedType(InputState)` | `Microsoft.FSharp.Quotations.PatternsModule` |

##### `ComputeHash32OrdinalIgnoreCase(wchar&, int32, unsigned int32, unsigned int32)` (`System.Marvin`)

| Change |   Delta |             % |        Time | Samples | Caller            | Location                       |
| -----: | ------: | ------------: | ----------: | ------: | ----------------- | ------------------------------ |
|    new | +4.80ms | 0.0% → 100.0% | 0ms → 4.8ms |   0 → 1 | `GetHash(Object)` | `System.Collections.Hashtable` |

##### `UNMANAGED_CODE_TIME` (`<unknown>`)

|  Change |     Delta |             % |            Time |   Samples | Caller                    | Location             |
| ------: | --------: | ------------: | --------------: | --------: | ------------------------- | -------------------- |
| removed |   -2.481s |  51.4% → 0.0% |     2.48s → 0ms | 1,324 → 0 | `0x10a4a44ec`             | `<unknown>`          |
|     new |   +1.604s |  0.0% → 40.3% |     0ms → 1.60s |   0 → 632 | `0x109e044ec`             | `<unknown>`          |
|  -48.8% | -757.36ms | 32.2% → 20.0% | 1.55s → 795.1ms | 840 → 322 | `MakeGenericType(Type[])` | `System.RuntimeType` |
| removed | -230.93ms |   4.8% → 0.0% |   230.9ms → 0ms |   120 → 0 | `0x10a4a2040`             | `<unknown>`          |
|     new | +152.41ms |   0.0% → 3.8% |   0ms → 152.4ms |    0 → 45 | `0x109e02040`             | `<unknown>`          |

##### `0x10a4a44ec` (`<unknown>`)

|  Change |    Delta |             % |         Time | Samples | Caller                                                               | Location              |
| ------: | -------: | ------------: | -----------: | ------: | -------------------------------------------------------------------- | --------------------- |
| removed | -44.34ms | 100.0% → 0.0% | 44.3ms → 0ms |  17 → 0 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle` |

##### `StelemRef(Array, int, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|  Change |    Delta |             % |         Time | Samples | Caller                                                                                                                           | Location                                          |
| ------: | -------: | ------------: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| removed | -15.43ms | 100.0% → 0.0% | 15.4ms → 0ms |   1 → 0 | `parseSingleParameter@336-2(CliParseState, UnionArgInfo, CliParseResultAggregator, String, UnionCaseArgInfo, FieldParserInfo[])` | `Argu.CliParser`                                  |
|     new |  +2.56ms | 0.0% → 100.0% |  0ms → 2.6ms |   0 → 1 | `filterViaMask(unsigned int32[], unsigned int32, int32, !!0[])`                                                                  | `Microsoft.FSharp.Collections.ArrayModule+Filter` |

##### `FindItemIndex(!0)` (``System.Collections.Generic.HashSet`1[System.__Canon]``)

| Change |    Delta |      % |           Time | Samples | Caller                                                                       | Location                                  |
| -----: | -------: | -----: | -------------: | ------: | ---------------------------------------------------------------------------- | ----------------------------------------- |
| -86.4% | -11.31ms | 100.0% | 13.1ms → 1.8ms |       1 | ``GetCustomAttributes(RuntimeType, RuntimeType, ListBuilder`1<Attribute>&)`` | `System.Reflection.PseudoCustomAttribute` |

##### `getTypeOfReprType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|  Change |   Delta |             % |        Time | Samples | Caller                                                | Location                                 |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------------------------------------- | ---------------------------------------- |
| removed | -3.22ms | 100.0% → 0.0% | 3.2ms → 0ms |   1 → 0 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpType` |

##### `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``)

|  Change |   Delta |             % |        Time | Samples | Caller                                      | Location                          |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------------- | --------------------------------- |
| removed | -2.02ms | 100.0% → 0.0% | 2.0ms → 0ms |   1 → 0 | `ExecutionAndPublication(LazyHelper, bool)` | ``System.Lazy`1[System.__Canon]`` |

##### ``ToList(IEnumerable`1<!!0>)`` (`Microsoft.FSharp.Collections.SeqModule`)

|  Change |   Delta |             % |        Time | Samples | Caller                  | Location                                  |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------- | ----------------------------------------- |
| removed | -1.71ms | 100.0% → 0.0% | 1.7ms → 0ms |   1 → 0 | `ToUnionParseResults()` | `Argu.CliParser+CliParseResultAggregator` |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)

| Change |   Delta |              % |          Time | Samples | Caller                                                                               | Location                                  |
| -----: | ------: | -------------: | ------------: | ------: | ------------------------------------------------------------------------------------ | ----------------------------------------- |
| -44.9% | -2.66ms | 100.0% → 60.1% | 5.9ms → 3.3ms |   1 → 2 | `main(String[])`                                                                     | `Profile`                                 |
|    new | +2.17ms |   0.0% → 39.9% |   0ms → 2.2ms |   0 → 1 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` | `Microsoft.FSharp.Primitives.Basics.List` |

### Total time

Every value includes callees.

#### Regressions

Functions with the largest increase in wall time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|   Change |     Delta |             % |              Time |   Samples | Function                                                                                                                                    | Location                                                          |
| -------: | --------: | ------------: | ----------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
|      new |   +1.916s |  0.0% → 38.6% |       0ms → 1.92s |   0 → 746 | `0x109e044ec`                                                                                                                               | `<unknown>`                                                       |
|  +679.5% | +683.70ms |  2.0% → 15.8% | 100.6ms → 784.3ms |  59 → 164 | `CreateValue()`                                                                                                                             | ``System.Lazy`1[System.__Canon]``                                 |
|  +679.5% | +683.70ms |  2.0% → 15.8% | 100.6ms → 784.3ms |  59 → 164 | `ExecutionAndPublication(LazyHelper, bool)`                                                                                                 | ``System.Lazy`1[System.__Canon]``                                 |
|  +752.1% | +677.84ms |  1.8% → 15.5% |  90.1ms → 768.0ms |  54 → 142 | ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)``             | ``Argu.ArgumentParser`1[System.__Canon]``                         |
|  +685.5% | +646.53ms |  1.9% → 14.9% |  94.3ms → 740.8ms |  56 → 151 | `ViaFactory(LazyThreadSafetyMode)`                                                                                                          | ``System.Lazy`1[System.__Canon]``                                 |
|   +95.7% | +570.15ms | 12.0% → 23.5% |   595.6ms → 1.17s | 308 → 415 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                          | `Microsoft.FSharp.Quotations.PatternsModule`                      |
|   +94.1% | +555.84ms | 11.9% → 23.1% |   590.7ms → 1.15s | 305 → 407 | `Invoke(BindingEnv)`                                                                                                                        | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`        |
|  +612.9% | +503.92ms |  1.7% → 11.8% |  82.2ms → 586.1ms |  49 → 120 | `Invoke(Unit)`                                                                                                                              | `<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]`  |
|  +109.6% | +382.48ms |  7.0% → 14.7% | 349.0ms → 731.5ms | 178 → 254 | `Invoke(BindingEnv)`                                                                                                                        | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`        |
| +1332.9% | +269.40ms |   0.4% → 5.8% |  20.2ms → 289.6ms |   12 → 46 | `Invoke(Unit)`                                                                                                                              | `<StartupCode$Argu>.$ArgumentParser+-cctor@86[System.__Canon]`    |
|   +49.3% | +262.72ms | 10.7% → 16.0% | 532.8ms → 795.5ms | 272 → 286 | `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                        | `Microsoft.FSharp.Quotations.FSharpExpr`                          |
| +1376.0% | +255.25ms |   0.4% → 5.5% |  18.6ms → 273.8ms |   11 → 45 | `preComputeUnionArgInfo()`                                                                                                                  | `Argu.PreCompute`                                                 |
|  +378.2% | +234.52ms |   1.2% → 6.0% |  62.0ms → 296.5ms |   37 → 74 | `checkUnionArgInfo(UnionArgInfo)`                                                                                                           | `Argu.PreCompute`                                                 |
|  +219.8% | +213.01ms |   1.9% → 6.2% |  96.9ms → 309.9ms |  47 → 128 | ``Parse(FSharpOption`1<String[]>, FSharpOption`1<IConfigurationReader>, FSharpOption`1<bool>, FSharpOption`1<bool>, FSharpOption`1<bool>)`` | ``Argu.ArgumentParser`1[System.__Canon]``                         |
|  +342.3% | +212.22ms |   1.2% → 5.5% |  62.0ms → 274.2ms |   37 → 72 | `postProcess@648(UnionArgInfo)`                                                                                                             | `Argu.PreCompute`                                                 |
|   +52.0% | +164.08ms |   6.3% → 9.7% | 315.6ms → 479.6ms | 159 → 165 | ``Invoke(FSharpList`1<Type>)``                                                                                                              | `Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017` |
|      new | +160.33ms |   0.0% → 3.2% |     0ms → 160.3ms |    0 → 49 | `0x109e02040`                                                                                                                               | `<unknown>`                                                       |
| +1893.9% | +149.91ms |   0.2% → 3.2% |   7.9ms → 157.8ms |    5 → 21 | `GetWindowSize(int32&, int32&)`                                                                                                             | `System.ConsolePal`                                               |
| +1893.9% | +149.91ms |   0.2% → 3.2% |   7.9ms → 157.8ms |    5 → 21 | `getDefaultCharacterWidth()`                                                                                                                | `Argu.Utils`                                                      |
| +1893.9% | +149.91ms |   0.2% → 3.2% |   7.9ms → 157.8ms |    5 → 21 | `get_WindowWidth()`                                                                                                                         | `System.Console`                                                  |

##### Standard library

|   Change |     Delta |             % |              Time |   Samples | Function                                                                                               | Location                                                          |
| -------: | --------: | ------------: | ----------------: | --------: | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
|  +679.5% | +683.70ms |  2.0% → 15.8% | 100.6ms → 784.3ms |  59 → 164 | `CreateValue()`                                                                                        | ``System.Lazy`1[System.__Canon]``                                 |
|  +679.5% | +683.70ms |  2.0% → 15.8% | 100.6ms → 784.3ms |  59 → 164 | `ExecutionAndPublication(LazyHelper, bool)`                                                            | ``System.Lazy`1[System.__Canon]``                                 |
|  +685.5% | +646.53ms |  1.9% → 14.9% |  94.3ms → 740.8ms |  56 → 151 | `ViaFactory(LazyThreadSafetyMode)`                                                                     | ``System.Lazy`1[System.__Canon]``                                 |
|   +95.7% | +570.15ms | 12.0% → 23.5% |   595.6ms → 1.17s | 308 → 415 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                     | `Microsoft.FSharp.Quotations.PatternsModule`                      |
|   +94.1% | +555.84ms | 11.9% → 23.1% |   590.7ms → 1.15s | 305 → 407 | `Invoke(BindingEnv)`                                                                                   | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`        |
|  +109.6% | +382.48ms |  7.0% → 14.7% | 349.0ms → 731.5ms | 178 → 254 | `Invoke(BindingEnv)`                                                                                   | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`        |
|   +49.3% | +262.72ms | 10.7% → 16.0% | 532.8ms → 795.5ms | 272 → 286 | `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                   | `Microsoft.FSharp.Quotations.FSharpExpr`                          |
|   +52.0% | +164.08ms |   6.3% → 9.7% | 315.6ms → 479.6ms | 159 → 165 | ``Invoke(FSharpList`1<Type>)``                                                                         | `Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017` |
| +1893.9% | +149.91ms |   0.2% → 3.2% |   7.9ms → 157.8ms |    5 → 21 | `GetWindowSize(int32&, int32&)`                                                                        | `System.ConsolePal`                                               |
| +1893.9% | +149.91ms |   0.2% → 3.2% |   7.9ms → 157.8ms |    5 → 21 | `get_WindowWidth()`                                                                                    | `System.Console`                                                  |
|   +41.6% | +129.05ms |   6.2% → 8.9% | 310.3ms → 439.3ms | 156 → 154 | `tryFindSourceConstructFlagsOfType(Type)`                                                              | `Microsoft.FSharp.Reflection.Impl`                                |
| +2180.3% | +109.93ms |   0.1% → 2.3% |   5.0ms → 115.0ms |    3 → 13 | `<.cctor>b__114_0()`                                                                                   | `System.ConsolePal+<>c`                                           |
|  +676.8% |  +96.51ms |   0.3% → 2.2% |  14.3ms → 110.8ms |    5 → 27 | `getUnionTypeTagNameMap(Type, BindingFlags)`                                                           | `Microsoft.FSharp.Reflection.Impl`                                |
|  +875.2% |  +87.85ms |   0.2% → 2.0% |   10.0ms → 97.9ms |    6 → 17 | `.ctor(String, RegexOptions, TimeSpan, CultureInfo)`                                                   | `System.Text.RegularExpressions.Regex`                            |
|   +35.5% |  +75.41ms |   4.3% → 5.8% | 212.4ms → 287.8ms | 110 → 108 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)``                                                     | `Microsoft.FSharp.Primitives.Basics.List`                         |
|  +894.3% |  +75.08ms |   0.2% → 1.7% |    8.4ms → 83.5ms |    5 → 16 | `Compile(String, RegexTree, RegexOptions, bool)`                                                       | `System.Text.RegularExpressions.Regex`                            |
|  +813.0% |  +68.25ms |   0.2% → 1.5% |    8.4ms → 76.6ms |    5 → 14 | `FactoryInstanceFromCode(String, RegexTree, RegexOptions, bool)`                                       | `System.Text.RegularExpressions.RegexLWCGCompiler`                |
|  +968.0% |  +65.71ms |   0.1% → 1.5% |    6.8ms → 72.5ms |    4 → 12 | `EmitTryFindNextPossibleStartingPosition()`                                                            | `System.Text.RegularExpressions.RegexCompiler`                    |
| +1898.9% |  +64.98ms |   0.1% → 1.4% |    3.4ms → 68.4ms |    2 → 10 | `<EmitTryFindNextPossibleStartingPosition>g__EmitFixedSet_LeftToRight\|156_3(<>c__DisplayClass156_0&)` | `System.Text.RegularExpressions.RegexCompiler`                    |
|  +429.4% |  +64.87ms |   0.3% → 1.6% |   15.1ms → 80.0ms |    9 → 32 | ``ToArray(IEnumerable`1<!!0>)``                                                                        | `Microsoft.FSharp.Collections.SeqModule`                          |

##### Unknown

| Change |     Delta |            % |          Time | Samples | Function      | Location    |
| -----: | --------: | -----------: | ------------: | ------: | ------------- | ----------- |
|    new |   +1.916s | 0.0% → 38.6% |   0ms → 1.92s | 0 → 746 | `0x109e044ec` | `<unknown>` |
|    new | +160.33ms |  0.0% → 3.2% | 0ms → 160.3ms |  0 → 49 | `0x109e02040` | `<unknown>` |
|    new |  +69.66ms |  0.0% → 1.4% |  0ms → 69.7ms |  0 → 28 | `0x109e049e4` | `<unknown>` |
|    new |   +1.77ms | 0.0% → <0.1% |   0ms → 1.8ms |   0 → 1 | `0x1076d83c4` | `<unknown>` |

#### Improvements

Functions with the largest decrease in wall time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |     Delta |             % |              Time |       Samples | Function                                                                                                                                                                           | Location                                                         |
| ------: | --------: | ------------: | ----------------: | ------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| removed |   -2.525s |  50.7% → 0.0% |       2.53s → 0ms |     1,341 → 0 | `0x10a4a44ec`                                                                                                                                                                      | `<unknown>`                                                      |
|  -24.2% |   -1.119s | 92.6% → 70.5% |     4.62s → 3.50s | 2,441 → 1,343 | `Invoke(BindingEnv)`                                                                                                                                                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`         |
|  -17.5% | -844.11ms | 96.9% → 80.3% |     4.83s → 3.98s | 2,587 → 1,405 | `UNMANAGED_CODE_TIME`                                                                                                                                                              | `<unknown>`                                                      |
|  -25.0% | -671.77ms | 54.0% → 40.7% |     2.69s → 2.02s |   1,428 → 787 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute`                              |
|  -24.8% | -671.01ms | 54.4% → 41.1% |     2.71s → 2.04s |   1,430 → 792 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)`                                                                                                                              | `System.Reflection.CustomAttribute`                              |
|  -24.8% | -670.60ms | 54.2% → 40.9% |     2.70s → 2.03s |   1,432 → 793 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)``                                                                    | `System.Reflection.CustomAttribute`                              |
|  -24.4% | -659.44ms | 54.2% → 41.2% |     2.70s → 2.04s |   1,432 → 795 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                                                                                                                    | `System.Reflection.CustomAttribute`                              |
|  -25.4% | -628.76ms | 49.7% → 37.2% |     2.47s → 1.85s |   1,313 → 714 | `ResolveType(int32, Type[], Type[])`                                                                                                                                               | `System.Reflection.RuntimeModule`                                |
|  -28.7% | -618.77ms | 43.2% → 30.9% |     2.15s → 1.54s |   1,128 → 605 | `getTypeOfReprType(Type, BindingFlags)`                                                                                                                                            | `Microsoft.FSharp.Reflection.Impl`                               |
|  -24.1% | -609.89ms | 50.7% → 38.6% |     2.53s → 1.92s |   1,341 → 747 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])`                                                                                                               | `System.ModuleHandle`                                            |
|  -21.7% | -590.19ms | 54.5% → 42.8% |     2.71s → 2.12s |   1,432 → 810 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)``                                                                                                                              | `Microsoft.FSharp.Reflection.FSharpType`                         |
|  -29.1% | -583.15ms | 40.3% → 28.7% |     2.01s → 1.42s |   1,070 → 559 | `MakeGenericType(Type[])`                                                                                                                                                          | `System.RuntimeType`                                             |
|  -31.9% | -583.03ms | 36.7% → 25.1% |     1.83s → 1.24s |     950 → 495 | `isExceptionRepr(Type, BindingFlags)`                                                                                                                                              | `Microsoft.FSharp.Reflection.Impl`                               |
|  -20.9% | -570.64ms | 54.7% → 43.5% |     2.73s → 2.16s |   1,436 → 821 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)``                                                                                                                         | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10` |
|  -20.9% | -570.64ms | 54.7% → 43.5% |     2.73s → 2.16s |   1,436 → 821 | `getUnionCaseInfo(Type, String)`                                                                                                                                                   | `Microsoft.FSharp.Quotations.PatternsModule`                     |
|  -32.2% | -504.04ms | 31.4% → 21.4% |     1.57s → 1.06s |     831 → 406 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)``                                                                                               | `Microsoft.FSharp.Primitives.Basics.List`                        |
| removed | -230.93ms |   4.6% → 0.0% |     230.9ms → 0ms |       120 → 0 | `0x10a4a2040`                                                                                                                                                                      | `<unknown>`                                                      |
| removed | -122.46ms |   2.5% → 0.0% |     122.5ms → 0ms |        63 → 0 | `0x10a4a49e4`                                                                                                                                                                      | `<unknown>`                                                      |
|   -2.2% | -109.68ms | 99.5% → 97.7% |     4.96s → 4.85s | 2,626 → 1,722 | `main(String[])`                                                                                                                                                                   | `Profile`                                                        |
|  -21.9% |  -70.55ms |   6.5% → 5.1% | 322.2ms → 251.6ms |     176 → 100 | `get@472-1(BindingFlags, Type)`                                                                                                                                                    | `Microsoft.FSharp.Reflection.Impl`                               |

##### Native

| Change |     Delta |             % |          Time |       Samples | Function              | Location    |
| -----: | --------: | ------------: | ------------: | ------------: | --------------------- | ----------- |
| -17.5% | -844.11ms | 96.9% → 80.3% | 4.83s → 3.98s | 2,587 → 1,405 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### Standard library

| Change |     Delta |             % |              Time |       Samples | Function                                                                                                                                                                           | Location                                                         |
| -----: | --------: | ------------: | ----------------: | ------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| -24.2% |   -1.119s | 92.6% → 70.5% |     4.62s → 3.50s | 2,441 → 1,343 | `Invoke(BindingEnv)`                                                                                                                                                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`         |
| -25.0% | -671.77ms | 54.0% → 40.7% |     2.69s → 2.02s |   1,428 → 787 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute`                              |
| -24.8% | -671.01ms | 54.4% → 41.1% |     2.71s → 2.04s |   1,430 → 792 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)`                                                                                                                              | `System.Reflection.CustomAttribute`                              |
| -24.8% | -670.60ms | 54.2% → 40.9% |     2.70s → 2.03s |   1,432 → 793 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)``                                                                    | `System.Reflection.CustomAttribute`                              |
| -24.4% | -659.44ms | 54.2% → 41.2% |     2.70s → 2.04s |   1,432 → 795 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                                                                                                                    | `System.Reflection.CustomAttribute`                              |
| -25.4% | -628.76ms | 49.7% → 37.2% |     2.47s → 1.85s |   1,313 → 714 | `ResolveType(int32, Type[], Type[])`                                                                                                                                               | `System.Reflection.RuntimeModule`                                |
| -28.7% | -618.77ms | 43.2% → 30.9% |     2.15s → 1.54s |   1,128 → 605 | `getTypeOfReprType(Type, BindingFlags)`                                                                                                                                            | `Microsoft.FSharp.Reflection.Impl`                               |
| -24.1% | -609.89ms | 50.7% → 38.6% |     2.53s → 1.92s |   1,341 → 747 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])`                                                                                                               | `System.ModuleHandle`                                            |
| -21.7% | -590.19ms | 54.5% → 42.8% |     2.71s → 2.12s |   1,432 → 810 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)``                                                                                                                              | `Microsoft.FSharp.Reflection.FSharpType`                         |
| -29.1% | -583.15ms | 40.3% → 28.7% |     2.01s → 1.42s |   1,070 → 559 | `MakeGenericType(Type[])`                                                                                                                                                          | `System.RuntimeType`                                             |
| -31.9% | -583.03ms | 36.7% → 25.1% |     1.83s → 1.24s |     950 → 495 | `isExceptionRepr(Type, BindingFlags)`                                                                                                                                              | `Microsoft.FSharp.Reflection.Impl`                               |
| -20.9% | -570.64ms | 54.7% → 43.5% |     2.73s → 2.16s |   1,436 → 821 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)``                                                                                                                         | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10` |
| -20.9% | -570.64ms | 54.7% → 43.5% |     2.73s → 2.16s |   1,436 → 821 | `getUnionCaseInfo(Type, String)`                                                                                                                                                   | `Microsoft.FSharp.Quotations.PatternsModule`                     |
| -32.2% | -504.04ms | 31.4% → 21.4% |     1.57s → 1.06s |     831 → 406 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)``                                                                                               | `Microsoft.FSharp.Primitives.Basics.List`                        |
| -21.9% |  -70.55ms |   6.5% → 5.1% | 322.2ms → 251.6ms |     176 → 100 | `get@472-1(BindingFlags, Type)`                                                                                                                                                    | `Microsoft.FSharp.Reflection.Impl`                               |
| -43.1% |  -52.79ms |   2.5% → 1.4% |  122.5ms → 69.7ms |       63 → 28 | `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])`                                                                                                             | `System.ModuleHandle`                                            |
| -43.1% |  -52.79ms |   2.5% → 1.4% |  122.5ms → 69.7ms |       63 → 28 | ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)``                                                                                    | `System.ModuleHandle`                                            |
| -14.3% |  -39.63ms |   5.6% → 4.8% | 276.7ms → 237.1ms |      160 → 89 | `get@481-2(BindingFlags, Type)`                                                                                                                                                    | `Microsoft.FSharp.Reflection.Impl`                               |
|  -6.4% |  -13.96ms |   4.3% → 4.1% | 216.6ms → 202.6ms |      115 → 81 | ``Invoke(FSharpFunc`2<int32, Type>)``                                                                                                                                              | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3`      |
| -83.4% |  -12.86ms |   0.3% → 0.1% |    15.4ms → 2.6ms |             1 | `StelemRef(Array, int, Object)`                                                                                                                                                    | `System.Runtime.CompilerServices.CastHelpers`                    |

##### Unknown

|  Change |     Delta |            % |          Time |   Samples | Function      | Location    |
| ------: | --------: | -----------: | ------------: | --------: | ------------- | ----------- |
| removed |   -2.525s | 50.7% → 0.0% |   2.53s → 0ms | 1,341 → 0 | `0x10a4a44ec` | `<unknown>` |
| removed | -230.93ms |  4.6% → 0.0% | 230.9ms → 0ms |   120 → 0 | `0x10a4a2040` | `<unknown>` |
| removed | -122.46ms |  2.5% → 0.0% | 122.5ms → 0ms |    63 → 0 | `0x10a4a49e4` | `<unknown>` |
| removed |   -3.31ms |  0.1% → 0.0% |   3.3ms → 0ms |     2 → 0 | `0x10960c3c4` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x109e044ec` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller                                                               | Location              |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------------------------------------------- | --------------------- |
|    new | +1.916s | 0.0% → 100.0% | 0ms → 1.92s | 0 → 746 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle` |

##### `CreateValue()` (``System.Lazy`1[System.__Canon]``)

|   Change |     Delta |             % |             Time |  Samples | Caller                                                                                                                          | Location                                                         |
| -------: | --------: | ------------: | ---------------: | -------: | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
|  +612.9% | +503.92ms | 81.7% → 74.7% | 82.2ms → 586.1ms | 49 → 120 | ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)`` | ``Argu.ArgumentParser`1[System.__Canon]``                        |
| +1332.9% | +269.40ms | 20.1% → 36.9% | 20.2ms → 289.6ms |  12 → 46 | `Invoke(Unit)`                                                                                                                  | `<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]` |
|  +497.3% | +190.27ms | 38.0% → 29.1% | 38.3ms → 228.5ms |  23 → 52 | `postProcess@648(UnionArgInfo)`                                                                                                 | `Argu.PreCompute`                                                |
| +2180.3% | +109.93ms |  5.0% → 14.7% |  5.0ms → 115.0ms |   3 → 13 | `GetWindowSize(int32&, int32&)`                                                                                                 | `System.ConsolePal`                                              |
|  +422.5% |  +35.15ms |   8.3% → 5.5% |   8.3ms → 43.5ms |   4 → 13 | `AppendResultInner(UnionCaseParseResult)`                                                                                       | `Argu.CliParser+CliParseResultAggregator`                        |

##### `ExecutionAndPublication(LazyHelper, bool)` (``System.Lazy`1[System.__Canon]``)

|  Change |     Delta |      % |              Time |  Samples | Caller          | Location                          |
| ------: | --------: | -----: | ----------------: | -------: | --------------- | --------------------------------- |
| +679.5% | +683.70ms | 100.0% | 100.6ms → 784.3ms | 59 → 164 | `CreateValue()` | ``System.Lazy`1[System.__Canon]`` |

##### ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)`` (``Argu.ArgumentParser`1[System.__Canon]``)

|  Change |     Delta |      % |             Time |  Samples | Caller           | Location  |
| ------: | --------: | -----: | ---------------: | -------: | ---------------- | --------- |
| +752.1% | +677.84ms | 100.0% | 90.1ms → 768.0ms | 54 → 142 | `main(String[])` | `Profile` |

##### `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``)

|  Change |     Delta |      % |             Time |  Samples | Caller                                      | Location                          |
| ------: | --------: | -----: | ---------------: | -------: | ------------------------------------------- | --------------------------------- |
| +685.5% | +646.53ms | 100.0% | 94.3ms → 740.8ms | 56 → 151 | `ExecutionAndPublication(LazyHelper, bool)` | ``System.Lazy`1[System.__Canon]`` |

##### `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`)

|  Change |     Delta |             % |              Time |   Samples | Caller                                                               | Location                                 |
| ------: | --------: | ------------: | ----------------: | --------: | -------------------------------------------------------------------- | ---------------------------------------- |
| +489.5% | +307.43ms | 10.5% → 31.8% |  62.8ms → 370.2ms |  36 → 129 | `main(String[])`                                                     | `Profile`                                |
|  +49.3% | +262.72ms | 89.5% → 68.2% | 532.8ms → 795.5ms | 272 → 286 | `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` | `Microsoft.FSharp.Quotations.FSharpExpr` |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`)

| Change |     Delta |      % |            Time |   Samples | Caller                                                             | Location                                     |
| -----: | --------: | -----: | --------------: | --------: | ------------------------------------------------------------------ | -------------------------------------------- |
| +94.1% | +555.84ms | 100.0% | 590.7ms → 1.15s | 305 → 407 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` | `Microsoft.FSharp.Quotations.PatternsModule` |

##### `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]`)

|  Change |     Delta |      % |             Time |  Samples | Caller                             | Location                          |
| ------: | --------: | -----: | ---------------: | -------: | ---------------------------------- | --------------------------------- |
| +612.9% | +503.92ms | 100.0% | 82.2ms → 586.1ms | 49 → 120 | `ViaFactory(LazyThreadSafetyMode)` | ``System.Lazy`1[System.__Canon]`` |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`)

|  Change |     Delta |      % |              Time |   Samples | Caller               | Location                                                   |
| ------: | --------: | -----: | ----------------: | --------: | -------------------- | ---------------------------------------------------------- |
| +109.6% | +382.48ms | 100.0% | 349.0ms → 731.5ms | 178 → 254 | `Invoke(BindingEnv)` | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5` |

##### `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@86[System.__Canon]`)

|   Change |     Delta |      % |             Time | Samples | Caller                             | Location                          |
| -------: | --------: | -----: | ---------------: | ------: | ---------------------------------- | --------------------------------- |
| +1332.9% | +269.40ms | 100.0% | 20.2ms → 289.6ms | 12 → 46 | `ViaFactory(LazyThreadSafetyMode)` | ``System.Lazy`1[System.__Canon]`` |

##### `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)

| Change |     Delta |      % |              Time |   Samples | Caller           | Location  |
| -----: | --------: | -----: | ----------------: | --------: | ---------------- | --------- |
| +49.3% | +262.72ms | 100.0% | 532.8ms → 795.5ms | 272 → 286 | `main(String[])` | `Profile` |

##### `preComputeUnionArgInfo()` (`Argu.PreCompute`)

|   Change |     Delta |      % |             Time | Samples | Caller         | Location                                                       |
| -------: | --------: | -----: | ---------------: | ------: | -------------- | -------------------------------------------------------------- |
| +1376.0% | +255.25ms | 100.0% | 18.6ms → 273.8ms | 11 → 45 | `Invoke(Unit)` | `<StartupCode$Argu>.$ArgumentParser+-cctor@86[System.__Canon]` |

##### `checkUnionArgInfo(UnionArgInfo)` (`Argu.PreCompute`)

|  Change |     Delta |      % |             Time | Samples | Caller         | Location                                                         |
| ------: | --------: | -----: | ---------------: | ------: | -------------- | ---------------------------------------------------------------- |
| +378.2% | +234.52ms | 100.0% | 62.0ms → 296.5ms | 37 → 74 | `Invoke(Unit)` | `<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]` |

##### ``Parse(FSharpOption`1<String[]>, FSharpOption`1<IConfigurationReader>, FSharpOption`1<bool>, FSharpOption`1<bool>, FSharpOption`1<bool>)`` (``Argu.ArgumentParser`1[System.__Canon]``)

|  Change |     Delta |      % |             Time |  Samples | Caller           | Location  |
| ------: | --------: | -----: | ---------------: | -------: | ---------------- | --------- |
| +219.8% | +213.01ms | 100.0% | 96.9ms → 309.9ms | 47 → 128 | `main(String[])` | `Profile` |

##### `postProcess@648(UnionArgInfo)` (`Argu.PreCompute`)

|  Change |     Delta |      % |             Time | Samples | Caller                            | Location          |
| ------: | --------: | -----: | ---------------: | ------: | --------------------------------- | ----------------- |
| +342.3% | +212.22ms | 100.0% | 62.0ms → 274.2ms | 37 → 72 | `checkUnionArgInfo(UnionArgInfo)` | `Argu.PreCompute` |

##### ``Invoke(FSharpList`1<Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017`)

| Change |     Delta |      % |              Time |   Samples | Caller                                                     | Location                                                         |
| -----: | --------: | -----: | ----------------: | --------: | ---------------------------------------------------------- | ---------------------------------------------------------------- |
| +52.0% | +164.08ms | 100.0% | 315.6ms → 479.6ms | 159 → 165 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10` |

##### `0x109e02040` (`<unknown>`)

| Change |     Delta |             % |          Time | Samples | Caller                    | Location             |
| -----: | --------: | ------------: | ------------: | ------: | ------------------------- | -------------------- |
|    new | +160.33ms | 0.0% → 100.0% | 0ms → 160.3ms |  0 → 49 | `MakeGenericType(Type[])` | `System.RuntimeType` |

##### `GetWindowSize(int32&, int32&)` (`System.ConsolePal`)

|   Change |     Delta |      % |            Time | Samples | Caller              | Location         |
| -------: | --------: | -----: | --------------: | ------: | ------------------- | ---------------- |
| +1893.9% | +149.91ms | 100.0% | 7.9ms → 157.8ms |  5 → 21 | `get_WindowWidth()` | `System.Console` |

##### `getDefaultCharacterWidth()` (`Argu.Utils`)

|   Change |     Delta |      % |            Time | Samples | Caller                                                                                                                          | Location                                  |
| -------: | --------: | -----: | --------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| +1893.9% | +149.91ms | 100.0% | 7.9ms → 157.8ms |  5 → 21 | ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)`` | ``Argu.ArgumentParser`1[System.__Canon]`` |

##### `get_WindowWidth()` (`System.Console`)

|   Change |     Delta |      % |            Time | Samples | Caller                       | Location     |
| -------: | --------: | -----: | --------------: | ------: | ---------------------------- | ------------ |
| +1893.9% | +149.91ms | 100.0% | 7.9ms → 157.8ms |  5 → 21 | `getDefaultCharacterWidth()` | `Argu.Utils` |

##### `tryFindSourceConstructFlagsOfType(Type)` (`Microsoft.FSharp.Reflection.Impl`)

| Change |    Delta |             % |              Time |   Samples | Caller                                | Location                           |
| -----: | -------: | ------------: | ----------------: | --------: | ------------------------------------- | ---------------------------------- |
| +29.2% | +71.99ms | 79.5% → 72.6% | 246.8ms → 318.8ms | 121 → 110 | `isExceptionRepr(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl` |
| +89.8% | +57.05ms | 20.5% → 27.4% |  63.5ms → 120.6ms |   35 → 44 | `isUnionType(Type, BindingFlags)`     | `Microsoft.FSharp.Reflection.Impl` |

##### `<.cctor>b__114_0()` (`System.ConsolePal+<>c`)

|   Change |     Delta |      % |            Time | Samples | Caller                             | Location                          |
| -------: | --------: | -----: | --------------: | ------: | ---------------------------------- | --------------------------------- |
| +2180.3% | +109.93ms | 100.0% | 5.0ms → 115.0ms |  3 → 13 | `ViaFactory(LazyThreadSafetyMode)` | ``System.Lazy`1[System.__Canon]`` |

##### `getUnionTypeTagNameMap(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|   Change |    Delta |             % |            Time | Samples | Caller                                                | Location                                 |
| -------: | -------: | ------------: | --------------: | ------: | ----------------------------------------------------- | ---------------------------------------- |
| +3591.9% | +59.20ms | 11.6% → 54.9% |  1.6ms → 60.8ms |  1 → 12 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpType` |
|  +295.8% | +37.31ms | 88.4% → 45.1% | 12.6ms → 49.9ms |  4 → 15 | `getUnionTagConverter(Type, BindingFlags)`            | `Microsoft.FSharp.Reflection.Impl`       |

##### `.ctor(String, RegexOptions, TimeSpan, CultureInfo)` (`System.Text.RegularExpressions.Regex`)

|  Change |    Delta |      % |            Time | Samples | Caller     | Location                              |
| ------: | -------: | -----: | --------------: | ------: | ---------- | ------------------------------------- |
| +875.2% | +87.85ms | 100.0% | 10.0ms → 97.9ms |  6 → 17 | `.cctor()` | `<StartupCode$Argu>.$Argu.PreCompute` |

##### ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` (`Microsoft.FSharp.Primitives.Basics.List`)

| Change |    Delta |             % |              Time |   Samples | Caller                                              | Location                                                   |
| -----: | -------: | ------------: | ----------------: | --------: | --------------------------------------------------- | ---------------------------------------------------------- |
| +35.5% | +75.41ms |        100.0% | 212.4ms → 287.8ms | 110 → 108 | `Invoke(BindingEnv)`                                | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5` |
| +17.6% | +31.86ms | 85.3% → 74.0% | 181.2ms → 213.1ms |   92 → 87 | ``appL(FSharpList`1<FSharpFunc`2<!!0, !!1>>, !!0)`` | `Microsoft.FSharp.Quotations.PatternsModule`               |
|  -1.6% |  -2.68ms | 81.4% → 59.1% | 172.8ms → 170.2ms |   87 → 63 | `Invoke(BindingEnv)`                                | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`   |

##### `Compile(String, RegexTree, RegexOptions, bool)` (`System.Text.RegularExpressions.Regex`)

|  Change |    Delta |      % |           Time | Samples | Caller                                               | Location                               |
| ------: | -------: | -----: | -------------: | ------: | ---------------------------------------------------- | -------------------------------------- |
| +894.3% | +75.08ms | 100.0% | 8.4ms → 83.5ms |  5 → 16 | `.ctor(String, RegexOptions, TimeSpan, CultureInfo)` | `System.Text.RegularExpressions.Regex` |

##### `FactoryInstanceFromCode(String, RegexTree, RegexOptions, bool)` (`System.Text.RegularExpressions.RegexLWCGCompiler`)

|  Change |    Delta |      % |           Time | Samples | Caller                                           | Location                               |
| ------: | -------: | -----: | -------------: | ------: | ------------------------------------------------ | -------------------------------------- |
| +813.0% | +68.25ms | 100.0% | 8.4ms → 76.6ms |  5 → 14 | `Compile(String, RegexTree, RegexOptions, bool)` | `System.Text.RegularExpressions.Regex` |

##### `EmitTryFindNextPossibleStartingPosition()` (`System.Text.RegularExpressions.RegexCompiler`)

|  Change |    Delta |      % |           Time | Samples | Caller                                                           | Location                                           |
| ------: | -------: | -----: | -------------: | ------: | ---------------------------------------------------------------- | -------------------------------------------------- |
| +968.0% | +65.71ms | 100.0% | 6.8ms → 72.5ms |  4 → 12 | `FactoryInstanceFromCode(String, RegexTree, RegexOptions, bool)` | `System.Text.RegularExpressions.RegexLWCGCompiler` |

##### `<EmitTryFindNextPossibleStartingPosition>g__EmitFixedSet_LeftToRight|156_3(<>c__DisplayClass156_0&)` (`System.Text.RegularExpressions.RegexCompiler`)

|   Change |    Delta |      % |           Time | Samples | Caller                                      | Location                                       |
| -------: | -------: | -----: | -------------: | ------: | ------------------------------------------- | ---------------------------------------------- |
| +1898.9% | +64.98ms | 100.0% | 3.4ms → 68.4ms |  2 → 10 | `EmitTryFindNextPossibleStartingPosition()` | `System.Text.RegularExpressions.RegexCompiler` |

##### ``ToArray(IEnumerable`1<!!0>)`` (`Microsoft.FSharp.Collections.SeqModule`)

|  Change |    Delta |             % |            Time | Samples | Caller                                        | Location                                                                          |
| ------: | -------: | ------------: | --------------: | ------: | --------------------------------------------- | --------------------------------------------------------------------------------- |
| +273.9% | +32.11ms | 77.6% → 54.8% | 11.7ms → 43.8ms |  7 → 15 | `ViaFactory(LazyThreadSafetyMode)`            | ``System.Lazy`1[System.__Canon]``                                                 |
| +852.7% | +28.86ms | 22.4% → 40.3% |  3.4ms → 32.2ms |  2 → 16 | `Invoke(Unit)`                                | `Argu.PreCompute+Helpers+groupedSwitchRegex@229`                                  |
| +271.2% | +27.08ms | 66.1% → 46.4% | 10.0ms → 37.1ms |  6 → 12 | `Invoke(Unit)`                                | `Microsoft.FSharp.Collections.SeqModule+SortBy@1385[System.__Canon,System.Int32]` |
|     new |  +3.91ms |   0.0% → 4.9% |     0ms → 3.9ms |   0 → 1 | ``.ctor(IEnumerable`1<Tuple`2<String, !0>>)`` | ``Argu.Utils+PrefixDictionary`1[System.__Canon]``                                 |

##### `0x109e049e4` (`<unknown>`)

| Change |    Delta |             % |         Time | Samples | Caller                                                                                          | Location              |
| -----: | -------: | ------------: | -----------: | ------: | ----------------------------------------------------------------------------------------------- | --------------------- |
|    new | +69.66ms | 0.0% → 100.0% | 0ms → 69.7ms |  0 → 28 | ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` | `System.ModuleHandle` |

##### `0x1076d83c4` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller                                   | Location                              |
| -----: | ------: | ------------: | ----------: | ------: | ---------------------------------------- | ------------------------------------- |
|    new | +1.77ms | 0.0% → 100.0% | 0ms → 1.8ms |   0 → 1 | `InvokeWithNoArgs(Object, BindingFlags)` | `System.Reflection.MethodBaseInvoker` |

##### `0x10a4a44ec` (`<unknown>`)

|  Change |   Delta |             % |        Time |   Samples | Caller                                                               | Location              |
| ------: | ------: | ------------: | ----------: | --------: | -------------------------------------------------------------------- | --------------------- |
| removed | -2.525s | 100.0% → 0.0% | 2.53s → 0ms | 1,341 → 0 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle` |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)

|  Change |     Delta |             % |              Time |     Samples | Caller                                                                               | Location                                                   |
| ------: | --------: | ------------: | ----------------: | ----------: | ------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
|  -41.5% |   -1.669s | 87.2% → 67.4% |     4.03s → 2.36s | 2,137 → 940 | `main(String[])`                                                                     | `Profile`                                                  |
|  -32.2% | -504.04ms | 33.9% → 30.4% |     1.57s → 1.06s |   831 → 406 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` | `Microsoft.FSharp.Primitives.Basics.List`                  |
| +109.0% | +378.79ms |  7.5% → 20.8% | 347.4ms → 726.2ms |   177 → 251 | `Invoke(BindingEnv)`                                                                 | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2` |
| +328.5% |  +96.15ms |   0.6% → 3.6% |  29.3ms → 125.4ms |     17 → 44 | `Invoke(BindingEnv)`                                                                 | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5` |
|  +35.5% |  +75.41ms |   4.6% → 8.2% | 212.4ms → 287.8ms |   110 → 108 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)``                                   | `Microsoft.FSharp.Primitives.Basics.List`                  |

##### `UNMANAGED_CODE_TIME` (`<unknown>`)

|  Change |     Delta |             % |            Time |   Samples | Caller                    | Location             |
| ------: | --------: | ------------: | --------------: | --------: | ------------------------- | -------------------- |
| removed |   -2.481s |  51.4% → 0.0% |     2.48s → 0ms | 1,324 → 0 | `0x10a4a44ec`             | `<unknown>`          |
|     new |   +1.604s |  0.0% → 40.3% |     0ms → 1.60s |   0 → 632 | `0x109e044ec`             | `<unknown>`          |
|  -48.8% | -757.36ms | 32.2% → 20.0% | 1.55s → 795.1ms | 840 → 322 | `MakeGenericType(Type[])` | `System.RuntimeType` |
| removed | -230.93ms |   4.8% → 0.0% |   230.9ms → 0ms |   120 → 0 | `0x10a4a2040`             | `<unknown>`          |
|     new | +152.41ms |   0.0% → 3.8% |   0ms → 152.4ms |    0 → 45 | `0x109e02040`             | `<unknown>`          |

##### ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`)

| Change |     Delta |      % |          Time |     Samples | Caller                                                                                                          | Location                            |
| -----: | --------: | -----: | ------------: | ----------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| -25.0% | -671.77ms | 100.0% | 2.69s → 2.02s | 1,428 → 787 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(RuntimeType, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|  Change |     Delta |             % |              Time |   Samples | Caller                                             | Location                           |
| ------: | --------: | ------------: | ----------------: | --------: | -------------------------------------------------- | ---------------------------------- |
|  -41.4% | -653.35ms | 58.3% → 45.4% |   1.58s → 925.1ms | 828 → 385 | `isExceptionRepr(Type, BindingFlags)`              | `Microsoft.FSharp.Reflection.Impl` |
|  -31.4% |  -95.55ms | 11.2% → 10.2% | 303.8ms → 208.3ms |  165 → 87 | `get@472-1(BindingFlags, Type)`                    | `Microsoft.FSharp.Reflection.Impl` |
| +498.5% |  +75.13ms |   0.6% → 4.4% |   15.1ms → 90.2ms |    9 → 24 | `tryFindSourceConstructFlagsOfType(Type)`          | `Microsoft.FSharp.Reflection.Impl` |
|  +15.8% |  +46.70ms | 10.9% → 16.8% | 295.2ms → 341.9ms | 147 → 128 | `tryFindCompilationMappingAttributeFromType(Type)` | `Microsoft.FSharp.Reflection.Impl` |
|  -17.9% |  -44.25ms |  9.1% → 10.0% | 247.8ms → 203.5ms |  144 → 75 | `get@481-2(BindingFlags, Type)`                    | `Microsoft.FSharp.Reflection.Impl` |

##### ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`)

| Change |     Delta |      % |          Time |     Samples | Caller                                                          | Location                            |
| -----: | --------: | -----: | ------------: | ----------: | --------------------------------------------------------------- | ----------------------------------- |
| -24.8% | -670.60ms | 100.0% | 2.70s → 2.03s | 1,432 → 793 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

|  Change |     Delta |             % |           Time |     Samples | Caller                                                         | Location                            |
| ------: | --------: | ------------: | -------------: | ----------: | -------------------------------------------------------------- | ----------------------------------- |
|  -24.8% | -668.92ms | 99.8% → 99.3% |  2.70s → 2.03s | 1,429 → 788 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)`          | `System.Reflection.CustomAttribute` |
| +265.2% |   +9.24ms |   0.1% → 0.6% | 3.5ms → 12.7ms |       2 → 6 | `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)`    | `System.Reflection.CustomAttribute` |
|  +14.6% |   +0.25ms |          0.1% |  1.7ms → 1.9ms |           1 | `tryFindCompilationMappingAttributeFromMemberInfo(MemberInfo)` | `Microsoft.FSharp.Reflection.Impl`  |

##### `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`)

| Change |     Delta |      % |          Time |     Samples | Caller                                                                                                                                                                             | Location                            |
| -----: | --------: | -----: | ------------: | ----------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| -25.4% | -628.76ms | 100.0% | 2.47s → 1.85s | 1,313 → 714 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute` |

##### `getTypeOfReprType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|   Change |     Delta |             % |           Time |     Samples | Caller                                                | Location                                 |
| -------: | --------: | ------------: | -------------: | ----------: | ----------------------------------------------------- | ---------------------------------------- |
|   -31.1% | -669.47ms | 99.9% → 96.6% |  2.15s → 1.48s | 1,127 → 593 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpType` |
| +2836.1% |  +50.70ms |   0.1% → 3.4% | 1.8ms → 52.5ms |      1 → 12 | ``IsUnion(Type, FSharpOption`1<BindingFlags>)``       | `Microsoft.FSharp.Reflection.FSharpType` |

##### `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`)

| Change |     Delta |             % |            Time |     Samples | Caller                                                                                                                                                                             | Location                            |
| -----: | --------: | ------------: | --------------: | ----------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| -25.5% | -630.98ms | 97.9% → 96.1% |   2.47s → 1.84s | 1,312 → 713 | `ResolveType(int32, Type[], Type[])`                                                                                                                                               | `System.Reflection.RuntimeModule`   |
| +40.0% |  +21.09ms |   2.1% → 3.9% | 52.7ms → 73.8ms |     29 → 34 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute` |

##### ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`)

|   Change |     Delta |             % |           Time |     Samples | Caller                           | Location                                     |
| -------: | --------: | ------------: | -------------: | ----------: | -------------------------------- | -------------------------------------------- |
|   -23.1% | -627.50ms | 99.9% → 98.2% |  2.71s → 2.09s | 1,431 → 802 | `getUnionCaseInfo(Type, String)` | `Microsoft.FSharp.Quotations.PatternsModule` |
| +2264.0% |  +37.31ms |   0.1% → 1.8% | 1.6ms → 39.0ms |       1 → 8 | `Invoke(Unit)`                   | `Argu.PreCompute+caseInfo@574`               |

##### `MakeGenericType(Type[])` (`System.RuntimeType`)

|  Change |     Delta |             % |              Time |   Samples | Caller                                             | Location                                                    |
| ------: | --------: | ------------: | ----------------: | --------: | -------------------------------------------------- | ----------------------------------------------------------- |
|  -37.9% | -562.59ms | 74.0% → 64.8% |   1.49s → 922.9ms | 799 → 358 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`    |
|  -32.7% |  -40.33ms |   6.1% → 5.8% |  123.3ms → 82.9ms |   64 → 35 | `main(String[])`                                   | `Profile`                                                   |
| +493.7% |  +33.09ms |   0.3% → 2.8% |    6.7ms → 39.8ms |    4 → 13 | `cast(FSharpExpr)`                                 | `Microsoft.FSharp.Quotations.PatternsModule`                |
|  -13.7% |  -29.76ms | 10.8% → 13.1% | 216.6ms → 186.8ms |  115 → 78 | ``Invoke(FSharpFunc`2<int32, Type>)``              | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3` |
|   +6.0% |  +10.46ms |  8.7% → 13.0% | 174.5ms → 185.0ms |   88 → 73 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` | `Microsoft.FSharp.Primitives.Basics.List`                   |

##### `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

| Change |     Delta |      % |          Time |   Samples | Caller                                  | Location                           |
| -----: | --------: | -----: | ------------: | --------: | --------------------------------------- | ---------------------------------- |
| -31.9% | -583.03ms | 100.0% | 1.83s → 1.24s | 950 → 495 | `getTypeOfReprType(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl` |

##### ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`)

| Change |     Delta |      % |          Time |     Samples | Caller               | Location                                                 |
| -----: | --------: | -----: | ------------: | ----------: | -------------------- | -------------------------------------------------------- |
| -20.9% | -570.64ms | 100.0% | 2.73s → 2.16s | 1,436 → 821 | `Invoke(BindingEnv)` | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |

##### `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`)

| Change |     Delta |             % |              Time |     Samples | Caller                                                     | Location                                                          |
| -----: | --------: | ------------: | ----------------: | ----------: | ---------------------------------------------------------- | ----------------------------------------------------------------- |
| -30.5% | -734.72ms | 88.4% → 77.8% |     2.41s → 1.68s | 1,277 → 656 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`  |
| +52.0% | +164.08ms | 11.6% → 22.2% | 315.6ms → 479.6ms |   159 → 165 | ``Invoke(FSharpList`1<Type>)``                             | `Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017` |

##### ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`)

| Change |     Delta |             % |              Time |   Samples | Caller                                             | Location                                                 |
| -----: | --------: | ------------: | ----------------: | --------: | -------------------------------------------------- | -------------------------------------------------------- |
| -36.0% | -501.36ms | 89.0% → 84.0% |   1.39s → 891.7ms | 744 → 343 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |
|  -1.6% |   -2.68ms | 11.0% → 16.0% | 172.8ms → 170.2ms |   87 → 63 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` | `Microsoft.FSharp.Primitives.Basics.List`                |

##### `0x10a4a2040` (`<unknown>`)

|  Change |     Delta |             % |          Time | Samples | Caller                    | Location             |
| ------: | --------: | ------------: | ------------: | ------: | ------------------------- | -------------------- |
| removed | -230.93ms | 100.0% → 0.0% | 230.9ms → 0ms | 120 → 0 | `MakeGenericType(Type[])` | `System.RuntimeType` |

##### `0x10a4a49e4` (`<unknown>`)

|  Change |     Delta |             % |          Time | Samples | Caller                                                                                          | Location              |
| ------: | --------: | ------------: | ------------: | ------: | ----------------------------------------------------------------------------------------------- | --------------------- |
| removed | -122.46ms | 100.0% → 0.0% | 122.5ms → 0ms |  63 → 0 | ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` | `System.ModuleHandle` |

##### `get@472-1(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`)

| Change |    Delta |      % |              Time |   Samples | Caller                                  | Location                           |
| -----: | -------: | -----: | ----------------: | --------: | --------------------------------------- | ---------------------------------- |
| -21.9% | -70.55ms | 100.0% | 322.2ms → 251.6ms | 176 → 100 | `getTypeOfReprType(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl` |

##### `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`)

| Change |    Delta |      % |             Time | Samples | Caller                                                                                                                                                                             | Location                            |
| -----: | -------: | -----: | ---------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| -43.1% | -52.79ms | 100.0% | 122.5ms → 69.7ms | 63 → 28 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute` |

##### ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` (`System.ModuleHandle`)

| Change |    Delta |      % |             Time | Samples | Caller                                                                 | Location              |
| -----: | -------: | -----: | ---------------: | ------: | ---------------------------------------------------------------------- | --------------------- |
| -43.1% | -52.79ms | 100.0% | 122.5ms → 69.7ms | 63 → 28 | `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle` |

##### `get@481-2(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`)

| Change |    Delta |      % |              Time |  Samples | Caller                                                | Location                                 |
| -----: | -------: | -----: | ----------------: | -------: | ----------------------------------------------------- | ---------------------------------------- |
| -14.3% | -39.63ms | 100.0% | 276.7ms → 237.1ms | 160 → 89 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpType` |

##### ``Invoke(FSharpFunc`2<int32, Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3`)

|  Change |    Delta |             % |              Time |  Samples | Caller                                             | Location                                                    |
| ------: | -------: | ------------: | ----------------: | -------: | -------------------------------------------------- | ----------------------------------------------------------- |
|  -16.8% | -35.36ms | 96.9% → 86.1% | 209.9ms → 174.5ms | 111 → 67 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`    |
| +320.2% | +21.40ms |  3.1% → 13.9% |    6.7ms → 28.1ms |   4 → 14 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` | `Microsoft.FSharp.Primitives.Basics.List`                   |
|     new | +12.84ms |   0.0% → 6.3% |      0ms → 12.8ms |    0 → 2 | ``Invoke(FSharpFunc`2<int32, Type>)``              | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3` |

##### `StelemRef(Array, int, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|  Change |    Delta |             % |         Time | Samples | Caller                                                                                                                           | Location                                          |
| ------: | -------: | ------------: | -----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| removed | -15.43ms | 100.0% → 0.0% | 15.4ms → 0ms |   1 → 0 | `parseSingleParameter@336-2(CliParseState, UnionArgInfo, CliParseResultAggregator, String, UnionCaseArgInfo, FieldParserInfo[])` | `Argu.CliParser`                                  |
|     new |  +2.56ms | 0.0% → 100.0% |  0ms → 2.6ms |   0 → 1 | `filterViaMask(unsigned int32[], unsigned int32, int32, !!0[])`                                                                  | `Microsoft.FSharp.Collections.ArrayModule+Filter` |

##### `0x10960c3c4` (`<unknown>`)

|  Change |   Delta |            % |        Time | Samples | Caller                                                                                                          | Location                              |
| ------: | ------: | -----------: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| removed | -1.69ms | 51.1% → 0.0% | 1.7ms → 0ms |   1 → 0 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute`   |
| removed | -1.62ms | 48.9% → 0.0% | 1.6ms → 0ms |   1 → 0 | `InvokeWithNoArgs(Object, BindingFlags)`                                                                        | `System.Reflection.MethodBaseInvoker` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `0x109e044ec` (`<unknown>`)

| Change |   Delta |            % |        Time | Samples | Callee                | Location    |
| -----: | ------: | -----------: | ----------: | ------: | --------------------- | ----------- |
|    new | +1.604s | 0.0% → 83.7% | 0ms → 1.60s | 0 → 632 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `CreateValue()` (``System.Lazy`1[System.__Canon]``)

|  Change |     Delta |      % |              Time |  Samples | Callee                                      | Location                          |
| ------: | --------: | -----: | ----------------: | -------: | ------------------------------------------- | --------------------------------- |
| +679.5% | +683.70ms | 100.0% | 100.6ms → 784.3ms | 59 → 164 | `ExecutionAndPublication(LazyHelper, bool)` | ``System.Lazy`1[System.__Canon]`` |

##### `ExecutionAndPublication(LazyHelper, bool)` (``System.Lazy`1[System.__Canon]``)

|  Change |     Delta |             % |             Time |  Samples | Callee                             | Location                          |
| ------: | --------: | ------------: | ---------------: | -------: | ---------------------------------- | --------------------------------- |
| +685.5% | +646.53ms | 93.7% → 94.5% | 94.3ms → 740.8ms | 56 → 151 | `ViaFactory(LazyThreadSafetyMode)` | ``System.Lazy`1[System.__Canon]`` |
|     new |   +5.22ms |   0.0% → 0.7% |      0ms → 5.2ms |    0 → 2 | `UNMANAGED_CODE_TIME`              | `<unknown>`                       |

##### ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)`` (``Argu.ArgumentParser`1[System.__Canon]``)

|   Change |     Delta |             % |             Time |  Samples | Callee                       | Location                          |
| -------: | --------: | ------------: | ---------------: | -------: | ---------------------------- | --------------------------------- |
|  +612.9% | +503.92ms | 91.2% → 76.3% | 82.2ms → 586.1ms | 49 → 120 | `CreateValue()`              | ``System.Lazy`1[System.__Canon]`` |
| +1893.9% | +149.91ms |  8.8% → 20.6% |  7.9ms → 157.8ms |   5 → 21 | `getDefaultCharacterWidth()` | `Argu.Utils`                      |
|      new |  +24.01ms |   0.0% → 3.1% |     0ms → 24.0ms |    0 → 1 | `UNMANAGED_CODE_TIME`        | `<unknown>`                       |

##### `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``)

|   Change |     Delta |             % |             Time |  Samples | Callee                | Location                                                         |
| -------: | --------: | ------------: | ---------------: | -------: | --------------------- | ---------------------------------------------------------------- |
|  +612.9% | +503.92ms | 87.2% → 79.1% | 82.2ms → 586.1ms | 49 → 120 | `Invoke(Unit)`        | `<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]` |
| +1332.9% | +269.40ms | 21.4% → 39.1% | 20.2ms → 289.6ms |  12 → 46 | `Invoke(Unit)`        | `<StartupCode$Argu>.$ArgumentParser+-cctor@86[System.__Canon]`   |
| +2180.3% | +109.93ms |  5.3% → 15.5% |  5.0ms → 115.0ms |   3 → 13 | `<.cctor>b__114_0()`  | `System.ConsolePal+<>c`                                          |
|  +831.2% |  +83.57ms | 10.7% → 12.6% |  10.1ms → 93.6ms |   6 → 15 | `UNMANAGED_CODE_TIME` | `<unknown>`                                                      |
| +2448.9% |  +40.36ms |   1.7% → 5.7% |   1.6ms → 42.0ms |    1 → 9 | `Invoke(Unit)`        | `Argu.PreCompute+caseInfo@574`                                   |

##### `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`)

|  Change |     Delta |             % |            Time |   Samples | Callee                                        | Location                                                   |
| ------: | --------: | ------------: | --------------: | --------: | --------------------------------------------- | ---------------------------------------------------------- |
|  +94.1% | +555.84ms | 99.2% → 98.4% | 590.7ms → 1.15s | 305 → 407 | `Invoke(BindingEnv)`                          | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5` |
| +487.7% |  +15.94ms |   0.5% → 1.6% |  3.3ms → 19.2ms |     2 → 8 | `unpickleExpr(Type, Type[], unsigned int8[])` | `Microsoft.FSharp.Quotations.PatternsModule`               |
| removed |   -1.63ms |   0.3% → 0.0% |     1.6ms → 0ms |     1 → 0 | `UNMANAGED_CODE_TIME`                         | `<unknown>`                                                |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`)

|  Change |     Delta |             % |              Time |   Samples | Callee                                             | Location                                                   |
| ------: | --------: | ------------: | ----------------: | --------: | -------------------------------------------------- | ---------------------------------------------------------- |
| +109.6% | +382.48ms | 59.1% → 63.8% | 349.0ms → 731.5ms | 178 → 254 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2` |
| +328.5% |  +96.15ms |  5.0% → 10.9% |  29.3ms → 125.4ms |   17 → 44 | `Invoke(BindingEnv)`                               | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`   |
|  +35.5% |  +75.41ms | 36.0% → 25.1% | 212.4ms → 287.8ms | 110 → 108 | ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` | `Microsoft.FSharp.Primitives.Basics.List`                  |
|     new |   +1.80ms |   0.0% → 0.2% |       0ms → 1.8ms |     0 → 1 | `UNMANAGED_CODE_TIME`                              | `<unknown>`                                                |

##### `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]`)

|   Change |     Delta |             % |             Time | Samples | Callee                            | Location                          |
| -------: | --------: | ------------: | ---------------: | ------: | --------------------------------- | --------------------------------- |
| +1332.9% | +269.40ms | 24.6% → 49.4% | 20.2ms → 289.6ms | 12 → 46 | `CreateValue()`                   | ``System.Lazy`1[System.__Canon]`` |
|  +378.2% | +234.52ms | 75.4% → 50.6% | 62.0ms → 296.5ms | 37 → 74 | `checkUnionArgInfo(UnionArgInfo)` | `Argu.PreCompute`                 |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`)

|  Change |     Delta |             % |              Time |   Samples | Callee                | Location                                                    |
| ------: | --------: | ------------: | ----------------: | --------: | --------------------- | ----------------------------------------------------------- |
| +109.0% | +378.79ms | 99.5% → 99.3% | 347.4ms → 726.2ms | 177 → 251 | `Invoke(BindingEnv)`  | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`    |
| +130.5% |   +2.13ms |          0.5% |     1.6ms → 3.8ms |     1 → 2 | `Invoke(BindingEnv)`  | `Microsoft.FSharp.Quotations.PatternsModule+u_VarDecl@2005` |
|     new |   +1.56ms |   0.0% → 0.2% |       0ms → 1.6ms |     0 → 1 | `UNMANAGED_CODE_TIME` | `<unknown>`                                                 |

##### `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@86[System.__Canon]`)

|   Change |     Delta |             % |             Time | Samples | Callee                     | Location          |
| -------: | --------: | ------------: | ---------------: | ------: | -------------------------- | ----------------- |
| +1376.0% | +255.25ms | 91.8% → 94.5% | 18.6ms → 273.8ms | 11 → 45 | `preComputeUnionArgInfo()` | `Argu.PreCompute` |
|  +852.2% |  +14.15ms |   8.2% → 5.5% |   1.7ms → 15.8ms |       1 | `UNMANAGED_CODE_TIME`      | `<unknown>`       |

##### `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)

| Change |     Delta |      % |              Time |   Samples | Callee                                                             | Location                                     |
| -----: | --------: | -----: | ----------------: | --------: | ------------------------------------------------------------------ | -------------------------------------------- |
| +49.3% | +262.72ms | 100.0% | 532.8ms → 795.5ms | 272 → 286 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` | `Microsoft.FSharp.Quotations.PatternsModule` |

##### `preComputeUnionArgInfo()` (`Argu.PreCompute`)

|   Change |     Delta |             % |             Time | Samples | Callee                                                                                                                                     | Location          |
| -------: | --------: | ------------: | ---------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------- |
| +1905.0% | +131.00ms | 37.1% → 50.4% |  6.9ms → 137.9ms |  4 → 21 | ``preComputeUnionArgInfoInner(FSharpList`1<Type>, FSharpOption`1<HelpParam>, FSharpFunc`2<Unit, FSharpOption`1<UnionCaseArgInfo>>, Type)`` | `Argu.PreCompute` |
| +1127.9% | +113.21ms | 54.1% → 45.0% | 10.0ms → 123.2ms |  6 → 20 | `.cctor()`                                                                                                                                 | `Argu.PreCompute` |
|  +674.6% |  +11.04ms |   8.8% → 4.6% |   1.6ms → 12.7ms |   1 → 4 | `UNMANAGED_CODE_TIME`                                                                                                                      | `<unknown>`       |

##### `checkUnionArgInfo(UnionArgInfo)` (`Argu.PreCompute`)

|  Change |     Delta |              % |             Time | Samples | Callee                          | Location          |
| ------: | --------: | -------------: | ---------------: | ------: | ------------------------------- | ----------------- |
| +342.3% | +212.22ms | 100.0% → 92.5% | 62.0ms → 274.2ms | 37 → 72 | `postProcess@648(UnionArgInfo)` | `Argu.PreCompute` |
|     new |  +22.30ms |    0.0% → 7.5% |     0ms → 22.3ms |   0 → 2 | `UNMANAGED_CODE_TIME`           | `<unknown>`       |

##### ``Parse(FSharpOption`1<String[]>, FSharpOption`1<IConfigurationReader>, FSharpOption`1<bool>, FSharpOption`1<bool>, FSharpOption`1<bool>)`` (``Argu.ArgumentParser`1[System.__Canon]``)

|  Change |    Delta |             % |             Time | Samples | Callee                                                                                                                                             | Location                                  |
| ------: | -------: | ------------: | ---------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| +366.4% | +81.15ms | 22.9% → 33.3% | 22.1ms → 103.3ms | 12 → 43 | ``parseCommandLine(UnionArgInfo, String, FSharpOption`1<String>, int32, IExiter, bool, bool, String[])``                                           | `Argu.CliParser`                          |
| +131.7% | +50.06ms | 39.2% → 28.4% |  38.0ms → 88.1ms | 23 → 36 | `parseKeyValueConfig(IConfigurationReader, UnionArgInfo)`                                                                                          | `Argu.KeyValueParser`                     |
| +197.6% | +46.93ms | 24.5% → 22.8% |  23.7ms → 70.7ms |  5 → 24 | `parseCommandLinePartial(CliParseState, UnionArgInfo, CliParseResultAggregator)`                                                                   | `Argu.CliParser`                          |
| +330.9% | +25.60ms |  8.0% → 10.8% |   7.7ms → 33.3ms |  4 → 17 | `ToUnionParseResults()`                                                                                                                            | `Argu.CliParser+CliParseResultAggregator` |
| +332.0% |  +5.51ms |   1.7% → 2.3% |    1.7ms → 7.2ms |   1 → 4 | ``postProcessResults(UnionArgInfo, bool, FSharpOption`1<FSharpChoice`2<UnionCaseParseResult[], Exception>[]>, FSharpOption`1<UnionParseResults>)`` | `Argu.CommonParsers`                      |

##### `postProcess@648(UnionArgInfo)` (`Argu.PreCompute`)

|  Change |     Delta |             % |             Time | Samples | Callee                                                   | Location                                 |
| ------: | --------: | ------------: | ---------------: | ------: | -------------------------------------------------------- | ---------------------------------------- |
| +497.3% | +190.27ms | 61.7% → 83.3% | 38.3ms → 228.5ms | 23 → 52 | `CreateValue()`                                          | ``System.Lazy`1[System.__Canon]``        |
| +101.2% |  +18.85ms | 30.0% → 13.7% |  18.6ms → 37.5ms | 11 → 16 | ``TryFind(FSharpFunc`2<!!0, bool>, IEnumerable`1<!!0>)`` | `Microsoft.FSharp.Collections.SeqModule` |
|     new |   +4.38ms |   0.0% → 1.6% |      0ms → 4.4ms |   0 → 2 | `get_Value()`                                            | ``System.Lazy`1[System.Boolean]``        |
| removed |   -3.41ms |   5.5% → 0.0% |      3.4ms → 0ms |   2 → 0 | `UNMANAGED_CODE_TIME`                                    | `<unknown>`                              |
|     new |   +2.18ms |   0.0% → 0.8% |      0ms → 2.2ms |   0 → 1 | ``GroupBy(FSharpFunc`2<!!0, !!1>, IEnumerable`1<!!0>)``  | `Microsoft.FSharp.Collections.SeqModule` |

##### ``Invoke(FSharpList`1<Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017`)

| Change |     Delta |      % |              Time |   Samples | Callee                           | Location                                     |
| -----: | --------: | -----: | ----------------: | --------: | -------------------------------- | -------------------------------------------- |
| +52.0% | +164.08ms | 100.0% | 315.6ms → 479.6ms | 159 → 165 | `getUnionCaseInfo(Type, String)` | `Microsoft.FSharp.Quotations.PatternsModule` |

##### `0x109e02040` (`<unknown>`)

| Change |     Delta |            % |          Time | Samples | Callee                | Location    |
| -----: | --------: | -----------: | ------------: | ------: | --------------------- | ----------- |
|    new | +152.41ms | 0.0% → 95.1% | 0ms → 152.4ms |  0 → 45 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `GetWindowSize(int32&, int32&)` (`System.ConsolePal`)

|   Change |     Delta |             % |            Time | Samples | Callee                                  | Location                          |
| -------: | --------: | ------------: | --------------: | ------: | --------------------------------------- | --------------------------------- |
| +2180.3% | +109.93ms | 63.7% → 72.8% | 5.0ms → 115.0ms |  3 → 13 | `CreateValue()`                         | ``System.Lazy`1[System.__Canon]`` |
| +1607.6% |  +20.31ms | 16.0% → 13.7% |  1.3ms → 21.6ms |   1 → 3 | `CheckTerminalSettingsInvalidated()`    | `System.ConsolePal`               |
| +1221.7% |  +19.67ms | 20.3% → 13.5% |  1.6ms → 21.3ms |   1 → 5 | `<get_Out>g__EnsureInitialized\|26_0()` | `System.Console`                  |

##### `getDefaultCharacterWidth()` (`Argu.Utils`)

|   Change |     Delta |      % |            Time | Samples | Callee              | Location         |
| -------: | --------: | -----: | --------------: | ------: | ------------------- | ---------------- |
| +1893.9% | +149.91ms | 100.0% | 7.9ms → 157.8ms |  5 → 21 | `get_WindowWidth()` | `System.Console` |

##### `get_WindowWidth()` (`System.Console`)

|   Change |     Delta |      % |            Time | Samples | Callee                          | Location            |
| -------: | --------: | -----: | --------------: | ------: | ------------------------------- | ------------------- |
| +1893.9% | +149.91ms | 100.0% | 7.9ms → 157.8ms |  5 → 21 | `GetWindowSize(int32&, int32&)` | `System.ConsolePal` |

##### `tryFindSourceConstructFlagsOfType(Type)` (`Microsoft.FSharp.Reflection.Impl`)

|  Change |    Delta |             % |              Time |   Samples | Callee                                                | Location                            |
| ------: | -------: | ------------: | ----------------: | --------: | ----------------------------------------------------- | ----------------------------------- |
| +498.5% | +75.13ms |  4.9% → 20.5% |   15.1ms → 90.2ms |    9 → 24 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |
|  +18.3% | +53.92ms | 95.1% → 79.5% | 295.2ms → 349.1ms | 147 → 130 | `tryFindCompilationMappingAttributeFromType(Type)`    | `Microsoft.FSharp.Reflection.Impl`  |

##### `<.cctor>b__114_0()` (`System.ConsolePal+<>c`)

|   Change |    Delta |             % |           Time | Samples | Callee                 | Location                          |
| -------: | -------: | ------------: | -------------: | ------: | ---------------------- | --------------------------------- |
| +1699.7% | +57.42ms | 67.0% → 52.9% | 3.4ms → 60.8ms |   2 → 9 | `ReadDatabase(String)` | `System.TermInfo+DatabaseFactory` |
| +3156.6% | +52.51ms | 33.0% → 47.1% | 1.7ms → 54.2ms |   1 → 4 | `.ctor(Database)`      | `System.TerminalFormatStrings`    |

##### `getUnionTypeTagNameMap(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|   Change |    Delta |             % |           Time | Samples | Callee                                                                  | Location                                             |
| -------: | -------: | ------------: | -------------: | ------: | ----------------------------------------------------------------------- | ---------------------------------------------------- |
| +1238.7% | +25.82ms | 14.6% → 25.2% | 2.1ms → 27.9ms |   1 → 8 | ``Sort(!!0[], int32, int32, IComparer`1<!!0>)``                         | `System.Array`                                       |
|      new | +15.77ms |  0.0% → 14.2% |   0ms → 15.8ms |   0 → 3 | ``SortInPlaceWith(FSharpFunc`2<!!0, FSharpFunc`2<!!0, int32>>, !!0[])`` | `Microsoft.FSharp.Collections.ArrayModule`           |
|      new | +14.59ms |  0.0% → 13.2% |   0ms → 14.6ms |   0 → 3 | `Add(!0)`                                                               | ``System.RuntimeType+ListBuilder`1[System.__Canon]`` |
|  +391.3% | +14.01ms | 25.1% → 15.9% | 3.6ms → 17.6ms |   2 → 4 | ``Filter(FSharpFunc`2<!!0, bool>, !!0[])``                              | `Microsoft.FSharp.Collections.ArrayModule`           |
|      new |  +7.13ms |   0.0% → 6.4% |    0ms → 7.1ms |   0 → 2 | `GetNestedType(String, BindingFlags)`                                   | `System.RuntimeType`                                 |

##### `.ctor(String, RegexOptions, TimeSpan, CultureInfo)` (`System.Text.RegularExpressions.Regex`)

|  Change |    Delta |             % |           Time | Samples | Callee                                           | Location                                     |
| ------: | -------: | ------------: | -------------: | ------: | ------------------------------------------------ | -------------------------------------------- |
| +894.3% | +75.08ms | 83.6% → 85.3% | 8.4ms → 83.5ms |  5 → 16 | `Compile(String, RegexTree, RegexOptions, bool)` | `System.Text.RegularExpressions.Regex`       |
| +777.8% | +12.77ms | 16.4% → 14.7% | 1.6ms → 14.4ms |       1 | `Parse(String, RegexOptions, CultureInfo)`       | `System.Text.RegularExpressions.RegexParser` |

##### ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` (`Microsoft.FSharp.Primitives.Basics.List`)

|  Change |    Delta |             % |              Time |   Samples | Callee                                                                               | Location                                                    |
| ------: | -------: | ------------: | ----------------: | --------: | ------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
|  +35.5% | +75.41ms |        100.0% | 212.4ms → 287.8ms | 110 → 108 | `Invoke(BindingEnv)`                                                                 | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`    |
| +320.2% | +21.40ms |   3.1% → 9.8% |    6.7ms → 28.1ms |    4 → 14 | ``Invoke(FSharpFunc`2<int32, Type>)``                                                | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3` |
|   +6.0% | +10.46ms | 82.2% → 64.3% | 174.5ms → 185.0ms |   88 → 73 | `MakeGenericType(Type[])`                                                            | `System.RuntimeType`                                        |
|   -1.6% |  -2.68ms | 81.4% → 59.1% | 172.8ms → 170.2ms |   87 → 63 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` | `Microsoft.FSharp.Primitives.Basics.List`                   |

##### `Compile(String, RegexTree, RegexOptions, bool)` (`System.Text.RegularExpressions.Regex`)

|  Change |    Delta |              % |           Time | Samples | Callee                                                           | Location                                           |
| ------: | -------: | -------------: | -------------: | ------: | ---------------------------------------------------------------- | -------------------------------------------------- |
| +813.0% | +68.25ms | 100.0% → 91.8% | 8.4ms → 76.6ms |  5 → 14 | `FactoryInstanceFromCode(String, RegexTree, RegexOptions, bool)` | `System.Text.RegularExpressions.RegexLWCGCompiler` |
|     new |  +4.54ms |    0.0% → 5.4% |    0ms → 4.5ms |   0 → 1 | `UNMANAGED_CODE_TIME`                                            | `<unknown>`                                        |

##### `FactoryInstanceFromCode(String, RegexTree, RegexOptions, bool)` (`System.Text.RegularExpressions.RegexLWCGCompiler`)

|  Change |    Delta |             % |           Time | Samples | Callee                                      | Location                                                           |
| ------: | -------: | ------------: | -------------: | ------: | ------------------------------------------- | ------------------------------------------------------------------ |
| +968.0% | +65.71ms | 80.9% → 94.6% | 6.8ms → 72.5ms |  4 → 12 | `EmitTryFindNextPossibleStartingPosition()` | `System.Text.RegularExpressions.RegexCompiler`                     |
|     new |  +2.09ms |   0.0% → 2.7% |    0ms → 2.1ms |   0 → 1 | `UNMANAGED_CODE_TIME`                       | `<unknown>`                                                        |
|  +28.4% |  +0.46ms |  19.1% → 2.7% |  1.6ms → 2.1ms |       1 | `.ctor(int32, int32)`                       | `System.Runtime.CompilerServices.DefaultInterpolatedStringHandler` |

##### `EmitTryFindNextPossibleStartingPosition()` (`System.Text.RegularExpressions.RegexCompiler`)

|   Change |    Delta |             % |           Time | Samples | Callee                                                                                                 | Location                                       |
| -------: | -------: | ------------: | -------------: | ------: | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------- |
| +1898.9% | +64.98ms | 50.4% → 94.3% | 3.4ms → 68.4ms |  2 → 10 | `<EmitTryFindNextPossibleStartingPosition>g__EmitFixedSet_LeftToRight\|156_3(<>c__DisplayClass156_0&)` | `System.Text.RegularExpressions.RegexCompiler` |
|  +150.1% |  +2.46ms |  24.1% → 5.7% |  1.6ms → 4.1ms |   1 → 2 | `.cctor()`                                                                                             | `System.Text.RegularExpressions.RegexCompiler` |
|  removed |  -1.73ms |  25.4% → 0.0% |    1.7ms → 0ms |   1 → 0 | `UNMANAGED_CODE_TIME`                                                                                  | `<unknown>`                                    |

##### `<EmitTryFindNextPossibleStartingPosition>g__EmitFixedSet_LeftToRight|156_3(<>c__DisplayClass156_0&)` (`System.Text.RegularExpressions.RegexCompiler`)

|   Change |    Delta |              % |           Time | Samples | Callee                                      | Location                                       |
| -------: | -------: | -------------: | -------------: | ------: | ------------------------------------------- | ---------------------------------------------- |
| +1493.6% | +51.11ms | 100.0% → 79.7% | 3.4ms → 54.5ms |   2 → 7 | ``LoadSearchValues(ReadOnlySpan`1<wchar>)`` | `System.Text.RegularExpressions.RegexCompiler` |
|      new |  +4.93ms |    0.0% → 7.2% |    0ms → 4.9ms |   0 → 1 | `RentInt32Local()`                          | `System.Text.RegularExpressions.RegexCompiler` |
|      new |  +4.80ms |    0.0% → 7.0% |    0ms → 4.8ms |   0 → 1 | `BltUnFar(Label)`                           | `System.Text.RegularExpressions.RegexCompiler` |
|      new |  +4.13ms |    0.0% → 6.0% |    0ms → 4.1ms |   0 → 1 | `UNMANAGED_CODE_TIME`                       | `<unknown>`                                    |

##### ``ToArray(IEnumerable`1<!!0>)`` (`Microsoft.FSharp.Collections.SeqModule`)

|  Change |    Delta |             % |            Time | Samples | Callee                                                | Location                                                                              |
| ------: | -------: | ------------: | --------------: | ------: | ----------------------------------------------------- | ------------------------------------------------------------------------------------- |
| +253.3% | +29.70ms | 77.6% → 51.8% | 11.7ms → 41.4ms |  7 → 14 | `Invoke(Unit)`                                        | `Microsoft.FSharp.Collections.SeqModule+mkDelayedSeq@597[System.__Canon]`             |
| +320.0% | +26.77ms | 55.4% → 43.9% |  8.4ms → 35.1ms |  5 → 11 | `System.Collections.IEnumerator.MoveNext()`           | ``Microsoft.FSharp.Collections.Internal+IEnumerator+MapEnumerator`1[System.__Canon]`` |
| +646.4% | +21.88ms | 22.4% → 31.6% |  3.4ms → 25.3ms |  2 → 12 | `System.Collections.IEnumerator.MoveNext()`           | ``Microsoft.FSharp.Core.CompilerServices.GeneratedSequenceBase`1[System.Char]``       |
| +374.9% |  +6.08ms |  10.7% → 9.6% |   1.6ms → 7.7ms |   1 → 4 | `UNMANAGED_CODE_TIME`                                 | `<unknown>`                                                                           |
|     new |  +3.91ms |   0.0% → 4.9% |     0ms → 3.9ms |   0 → 1 | ``takeOuter@319(ConcatEnumerator`2<!!0, !!1>, Unit)`` | `Microsoft.FSharp.Core.CompilerServices.RuntimeHelpers`                               |

##### `0x109e049e4` (`<unknown>`)

| Change |    Delta |            % |         Time | Samples | Callee                | Location    |
| -----: | -------: | -----------: | -----------: | ------: | --------------------- | ----------- |
|    new | +53.81ms | 0.0% → 77.2% | 0ms → 53.8ms |  0 → 20 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `0x1076d83c4` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Callee    | Location                                  |
| -----: | ------: | ------------: | ----------: | ------: | --------- | ----------------------------------------- |
|    new | +1.77ms | 0.0% → 100.0% | 0ms → 1.8ms |   0 → 1 | `.ctor()` | `System.Configuration.AppSettingsSection` |

##### `0x10a4a44ec` (`<unknown>`)

|  Change |   Delta |            % |        Time |   Samples | Callee                | Location    |
| ------: | ------: | -----------: | ----------: | --------: | --------------------- | ----------- |
| removed | -2.481s | 98.2% → 0.0% | 2.48s → 0ms | 1,324 → 0 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)

| Change |     Delta |             % |              Time |     Samples | Callee                                                                               | Location                                                         |
| -----: | --------: | ------------: | ----------------: | ----------: | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| -20.9% | -570.64ms | 59.1% → 61.7% |     2.73s → 2.16s | 1,436 → 821 | ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)``                           | `Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10` |
| -37.9% | -562.59ms | 32.2% → 26.4% |   1.49s → 922.9ms |   799 → 358 | `MakeGenericType(Type[])`                                                            | `System.RuntimeType`                                             |
| -36.0% | -501.36ms | 30.2% → 25.5% |   1.39s → 891.7ms |   744 → 343 | ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` | `Microsoft.FSharp.Primitives.Basics.List`                        |
| -16.8% |  -35.36ms |   4.5% → 5.0% | 209.9ms → 174.5ms |    111 → 67 | ``Invoke(FSharpFunc`2<int32, Type>)``                                                | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3`      |
| +17.6% |  +31.86ms |   3.9% → 6.1% | 181.2ms → 213.1ms |     92 → 87 | ``Invoke(FSharpFunc`2<int32, Type>)``                                                | `Microsoft.FSharp.Quotations.PatternsModule+b@1962-1`            |

##### ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`)

| Change |     Delta |             % |             Time |     Samples | Callee                                                                 | Location                          |
| -----: | --------: | ------------: | ---------------: | ----------: | ---------------------------------------------------------------------- | --------------------------------- |
| -25.4% | -628.76ms | 92.0% → 91.4% |    2.47s → 1.85s | 1,313 → 714 | `ResolveType(int32, Type[], Type[])`                                   | `System.Reflection.RuntimeModule` |
| -43.1% |  -52.79ms |   4.6% → 3.5% | 122.5ms → 69.7ms |     63 → 28 | `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle`             |
| +40.0% |  +21.09ms |   2.0% → 3.7% |  52.7ms → 73.8ms |     29 → 34 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])`   | `System.ModuleHandle`             |
| -27.5% |  -11.30ms |          1.5% |  41.0ms → 29.7ms |     23 → 11 | `UNMANAGED_CODE_TIME`                                                  | `<unknown>`                       |

##### `GetCustomAttributes(RuntimeType, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

| Change |     Delta |     % |            Time |     Samples | Callee                                                                       | Location                                  |
| -----: | --------: | ----: | --------------: | ----------: | ---------------------------------------------------------------------------- | ----------------------------------------- |
| -24.8% | -668.92ms | 99.5% |   2.70s → 2.03s | 1,429 → 788 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`              | `System.Reflection.CustomAttribute`       |
| -16.0% |   -2.09ms |  0.5% | 13.1ms → 11.0ms |       1 → 4 | ``GetCustomAttributes(RuntimeType, RuntimeType, ListBuilder`1<Attribute>&)`` | `System.Reflection.PseudoCustomAttribute` |

##### ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`)

|  Change |     Delta |             % |          Time |     Samples | Callee                                                                                                                                                                             | Location                                       |
| ------: | --------: | ------------: | ------------: | ----------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
|  -25.0% | -671.77ms | 99.6% → 99.4% | 2.69s → 2.02s | 1,428 → 787 | ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` | `System.Reflection.CustomAttribute`            |
| removed |   -7.62ms |   0.3% → 0.0% |   7.6ms → 0ms |       2 → 0 | `UNMANAGED_CODE_TIME`                                                                                                                                                              | `<unknown>`                                    |
|     new |   +5.45ms |   0.0% → 0.3% |   0ms → 5.5ms |       0 → 3 | `CheckCanCreateInstance(Type, bool)`                                                                                                                                               | `System.Reflection.RuntimeConstructorInfo`     |
| +145.7% |   +2.61ms |   0.1% → 0.2% | 1.8ms → 4.4ms |       1 → 2 | `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)`                                                                                                          | `System.Reflection.MethodBaseInvoker`          |
|     new |   +2.42ms |   0.0% → 0.1% |   0ms → 2.4ms |       0 → 1 | `GetCustomAttributeRecords(RuntimeModule, int32)`                                                                                                                                  | `System.Reflection.RuntimeCustomAttributeData` |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

| Change |     Delta |              % |          Time |     Samples | Callee                                                                                                          | Location                            |
| -----: | --------: | -------------: | ------------: | ----------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| -24.8% | -670.60ms | 100.0% → 99.5% | 2.70s → 2.03s | 1,432 → 793 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`)

| Change |     Delta |             % |          Time |     Samples | Callee                                                               | Location              |
| -----: | --------: | ------------: | ------------: | ----------: | -------------------------------------------------------------------- | --------------------- |
| -25.5% | -630.98ms | 99.9% → 99.8% | 2.47s → 1.84s | 1,312 → 713 | `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` | `System.ModuleHandle` |

##### `getTypeOfReprType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|   Change |     Delta |             % |              Time |   Samples | Callee                                | Location                           |
| -------: | --------: | ------------: | ----------------: | --------: | ------------------------------------- | ---------------------------------- |
|   -31.9% | -583.03ms | 84.8% → 81.0% |     1.83s → 1.24s | 950 → 495 | `isExceptionRepr(Type, BindingFlags)` | `Microsoft.FSharp.Reflection.Impl` |
|   -21.9% |  -70.55ms | 15.0% → 16.4% | 322.2ms → 251.6ms | 176 → 100 | `get@472-1(BindingFlags, Type)`       | `Microsoft.FSharp.Reflection.Impl` |
| +1825.0% |  +32.62ms |   0.1% → 2.2% |    1.8ms → 34.4ms |     1 → 9 | `.cctor()`                            | `Microsoft.FSharp.Reflection.Impl` |
|      new |   +5.40ms |   0.0% → 0.4% |       0ms → 5.4ms |     0 → 1 | `UNMANAGED_CODE_TIME`                 | `<unknown>`                        |

##### `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`)

|  Change |   Delta |             % |        Time |   Samples | Callee        | Location    |
| ------: | ------: | ------------: | ----------: | --------: | ------------- | ----------- |
| removed | -2.525s | 100.0% → 0.0% | 2.53s → 0ms | 1,341 → 0 | `0x10a4a44ec` | `<unknown>` |
|     new | +1.916s | 0.0% → 100.0% | 0ms → 1.92s |   0 → 746 | `0x109e044ec` | `<unknown>` |

##### ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`)

|   Change |     Delta |             % |              Time |     Samples | Callee                                                             | Location                                   |
| -------: | --------: | ------------: | ----------------: | ----------: | ------------------------------------------------------------------ | ------------------------------------------ |
|   -31.1% | -669.47ms | 79.3% → 69.8% |     2.15s → 1.48s | 1,127 → 593 | `getTypeOfReprType(Type, BindingFlags)`                            | `Microsoft.FSharp.Reflection.Impl`         |
| +3591.9% |  +59.20ms |   0.1% → 2.9% |    1.6ms → 60.8ms |      1 → 12 | `getUnionTypeTagNameMap(Type, BindingFlags)`                       | `Microsoft.FSharp.Reflection.Impl`         |
|   -14.3% |  -39.63ms | 10.2% → 11.2% | 276.7ms → 237.1ms |    160 → 89 | `get@481-2(BindingFlags, Type)`                                    | `Microsoft.FSharp.Reflection.Impl`         |
|   +12.1% |  +34.41ms | 10.5% → 15.0% | 283.8ms → 318.2ms |   144 → 110 | `checkUnionType(Type, BindingFlags)`                               | `Microsoft.FSharp.Reflection.Impl`         |
|      new |  +14.96ms |   0.0% → 0.7% |      0ms → 15.0ms |       0 → 4 | ``MapIndexed(FSharpFunc`2<int32, FSharpFunc`2<!!0, !!1>>, !!0[])`` | `Microsoft.FSharp.Collections.ArrayModule` |

##### `MakeGenericType(Type[])` (`System.RuntimeType`)

|  Change |     Delta |             % |              Time |   Samples | Callee                          | Location                   |
| ------: | --------: | ------------: | ----------------: | --------: | ------------------------------- | -------------------------- |
|  -48.8% | -757.36ms | 77.4% → 55.9% |   1.55s → 795.1ms | 840 → 322 | `UNMANAGED_CODE_TIME`           | `<unknown>`                |
| removed | -230.93ms |  11.5% → 0.0% |     230.9ms → 0ms |   120 → 0 | `0x10a4a2040`                   | `<unknown>`                |
|     new | +160.33ms |  0.0% → 11.3% |     0ms → 160.3ms |    0 → 49 | `0x109e02040`                   | `<unknown>`                |
| +457.2% |  +46.17ms |   0.5% → 4.0% |   10.1ms → 56.3ms |    6 → 21 | `Instantiate(Type[])`           | `System.RuntimeTypeHandle` |
|   +3.5% |   +6.49ms |  9.4% → 13.6% | 187.8ms → 194.3ms |   96 → 78 | `GetGenericArgumentsInternal()` | `System.RuntimeType`       |

##### `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`)

|  Change |     Delta |             % |              Time |   Samples | Callee                                                | Location                            |
| ------: | --------: | ------------: | ----------------: | --------: | ----------------------------------------------------- | ----------------------------------- |
|  -41.4% | -653.35ms | 86.4% → 74.4% |   1.58s → 925.1ms | 828 → 385 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |
|  +29.2% |  +71.99ms | 13.5% → 25.6% | 246.8ms → 318.8ms | 121 → 110 | `tryFindSourceConstructFlagsOfType(Type)`             | `Microsoft.FSharp.Reflection.Impl`  |
| removed |   -1.67ms |   0.1% → 0.0% |       1.7ms → 0ms |     1 → 0 | `tryFindCompilationMappingAttribute(Object[])`        | `Microsoft.FSharp.Reflection.Impl`  |

##### ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`)

| Change |     Delta |             % |              Time |     Samples | Callee                           | Location                                                          |
| -----: | --------: | ------------: | ----------------: | ----------: | -------------------------------- | ----------------------------------------------------------------- |
| -30.5% | -734.72ms | 88.4% → 77.8% |     2.41s → 1.68s | 1,277 → 656 | `getUnionCaseInfo(Type, String)` | `Microsoft.FSharp.Quotations.PatternsModule`                      |
| +52.0% | +164.08ms | 11.6% → 22.2% | 315.6ms → 479.6ms |   159 → 165 | ``Invoke(FSharpList`1<Type>)``   | `Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017` |

##### `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`)

|  Change |     Delta |             % |            Time |     Samples | Callee                                                | Location                                     |
| ------: | --------: | ------------: | --------------: | ----------: | ----------------------------------------------------- | -------------------------------------------- |
|  -23.1% | -627.50ms | 99.5% → 96.7% |   2.71s → 2.09s | 1,431 → 802 | ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` | `Microsoft.FSharp.Reflection.FSharpType`     |
| +706.2% |  +25.29ms |   0.1% → 1.3% |  3.6ms → 28.9ms |       2 → 7 | ``TryFind(FSharpFunc`2<!!0, bool>, !!0[])``           | `Microsoft.FSharp.Collections.ArrayModule`   |
| +219.3% |  +23.45ms |   0.4% → 1.6% | 10.7ms → 34.2ms |      3 → 11 | `get_Name()`                                          | `Microsoft.FSharp.Reflection.UnionCaseInfo`  |
|     new |   +8.12ms |   0.0% → 0.4% |     0ms → 8.1ms |       0 → 1 | ``find(IComparer`1<!!0>, !!0, MapTree`2<!!0, !!1>)``  | `Microsoft.FSharp.Collections.MapTreeModule` |

##### ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`)

| Change |     Delta |      % |          Time |   Samples | Callee               | Location                                                 |
| -----: | --------: | -----: | ------------: | --------: | -------------------- | -------------------------------------------------------- |
| -32.2% | -504.04ms | 100.0% | 1.57s → 1.06s | 831 → 406 | `Invoke(BindingEnv)` | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |

##### `0x10a4a2040` (`<unknown>`)

|  Change |     Delta |             % |          Time | Samples | Callee                | Location    |
| ------: | --------: | ------------: | ------------: | ------: | --------------------- | ----------- |
| removed | -230.93ms | 100.0% → 0.0% | 230.9ms → 0ms | 120 → 0 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `0x10a4a49e4` (`<unknown>`)

|  Change |     Delta |             % |          Time | Samples | Callee                | Location    |
| ------: | --------: | ------------: | ------------: | ------: | --------------------- | ----------- |
| removed | -122.46ms | 100.0% → 0.0% | 122.5ms → 0ms |  63 → 0 | `UNMANAGED_CODE_TIME` | `<unknown>` |

##### `main(String[])` (`Profile`)

|  Change |     Delta |             % |              Time |     Samples | Callee                                                                                                                                      | Location                                                 |
| ------: | --------: | ------------: | ----------------: | ----------: | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
|  -41.5% |   -1.669s | 81.2% → 48.6% |     4.03s → 2.36s | 2,137 → 940 | `Invoke(BindingEnv)`                                                                                                                        | `Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965` |
| +752.1% | +677.84ms |  1.8% → 15.8% |  90.1ms → 768.0ms |    54 → 142 | ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)``             | ``Argu.ArgumentParser`1[System.__Canon]``                |
| +489.5% | +307.43ms |   1.3% → 7.6% |  62.8ms → 370.2ms |    36 → 129 | `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                          | `Microsoft.FSharp.Quotations.PatternsModule`             |
|  +49.3% | +262.72ms | 10.7% → 16.4% | 532.8ms → 795.5ms |   272 → 286 | `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])`                                                                        | `Microsoft.FSharp.Quotations.FSharpExpr`                 |
| +219.8% | +213.01ms |   2.0% → 6.4% |  96.9ms → 309.9ms |    47 → 128 | ``Parse(FSharpOption`1<String[]>, FSharpOption`1<IConfigurationReader>, FSharpOption`1<bool>, FSharpOption`1<bool>, FSharpOption`1<bool>)`` | ``Argu.ArgumentParser`1[System.__Canon]``                |

##### `get@472-1(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`)

| Change |    Delta |             % |              Time |  Samples | Callee                                                | Location                            |
| -----: | -------: | ------------: | ----------------: | -------: | ----------------------------------------------------- | ----------------------------------- |
| -31.4% | -95.55ms | 94.3% → 82.8% | 303.8ms → 208.3ms | 165 → 87 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |
| +85.8% | +15.72ms |  5.7% → 13.5% |   18.3ms → 34.0ms |  11 → 12 | `isUnionType(Type, BindingFlags)`                     | `Microsoft.FSharp.Reflection.Impl`  |
|    new |  +9.28ms |   0.0% → 3.7% |       0ms → 9.3ms |    0 → 1 | `UNMANAGED_CODE_TIME`                                 | `<unknown>`                         |

##### `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`)

| Change |    Delta |      % |             Time | Samples | Callee                                                                                          | Location              |
| -----: | -------: | -----: | ---------------: | ------: | ----------------------------------------------------------------------------------------------- | --------------------- |
| -43.1% | -52.79ms | 100.0% | 122.5ms → 69.7ms | 63 → 28 | ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` | `System.ModuleHandle` |

##### ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` (`System.ModuleHandle`)

|  Change |     Delta |             % |          Time | Samples | Callee        | Location    |
| ------: | --------: | ------------: | ------------: | ------: | ------------- | ----------- |
| removed | -122.46ms | 100.0% → 0.0% | 122.5ms → 0ms |  63 → 0 | `0x10a4a49e4` | `<unknown>` |
|     new |  +69.66ms | 0.0% → 100.0% |  0ms → 69.7ms |  0 → 28 | `0x109e049e4` | `<unknown>` |

##### `get@481-2(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`)

| Change |    Delta |             % |              Time |  Samples | Callee                                                | Location                            |
| -----: | -------: | ------------: | ----------------: | -------: | ----------------------------------------------------- | ----------------------------------- |
| -17.9% | -44.25ms | 89.5% → 85.8% | 247.8ms → 203.5ms | 144 → 75 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |
| +16.0% |  +4.63ms | 10.5% → 14.2% |   28.9ms → 33.6ms |  16 → 14 | `isUnionType(Type, BindingFlags)`                     | `Microsoft.FSharp.Reflection.Impl`  |

##### ``Invoke(FSharpFunc`2<int32, Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3`)

| Change |    Delta |              % |              Time |  Samples | Callee                                    | Location                                                    |
| -----: | -------: | -------------: | ----------------: | -------: | ----------------------------------------- | ----------------------------------------------------------- |
| -13.7% | -29.76ms | 100.0% → 92.2% | 216.6ms → 186.8ms | 115 → 78 | `MakeGenericType(Type[])`                 | `System.RuntimeType`                                        |
|    new | +12.84ms |    0.0% → 6.3% |      0ms → 12.8ms |    0 → 2 | ``Invoke(FSharpFunc`2<int32, Type>)``     | `Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3` |
|    new | +10.39ms |    0.0% → 5.1% |      0ms → 10.4ms |    0 → 1 | `UNMANAGED_CODE_TIME`                     | `<unknown>`                                                 |
|    new |  +2.96ms |    0.0% → 1.5% |       0ms → 3.0ms |    0 → 1 | ``mkNamedType(Type, FSharpList`1<Type>)`` | `Microsoft.FSharp.Quotations.PatternsModule`                |

##### `0x10960c3c4` (`<unknown>`)

|  Change |   Delta |            % |        Time | Samples | Callee                                               | Location                                  |
| ------: | ------: | -----------: | ----------: | ------: | ---------------------------------------------------- | ----------------------------------------- |
| removed | -1.69ms | 51.1% → 0.0% | 1.7ms → 0ms |   1 → 0 | `GetTypeHelper(wchar*, RuntimeAssembly, bool, bool)` | `System.Reflection.TypeNameParser`        |
| removed | -1.62ms | 48.9% → 0.0% | 1.6ms → 0ms |   1 → 0 | `.ctor()`                                            | `System.Configuration.AppSettingsSection` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in wall time spent in their leaf frame.

Common call stack: `main(String[])` (`Profile`)

|   Change |     Delta |            % |             Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| -------: | --------: | -----------: | ---------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|      new | +597.92ms | 0.0% → 12.1% |    0ms → 597.9ms | 0 → 262 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|      new | +197.13ms |  0.0% → 4.0% |    0ms → 197.1ms |  0 → 70 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `tryFindCompilationMappingAttributeFromType(Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `tryFindSourceConstructFlagsOfType(Type)` ← `isExceptionRepr(Type, BindingFlags)` ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`) |
|      new | +156.70ms |  0.0% → 3.2% |    0ms → 156.7ms |  0 → 56 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isUnionType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `checkUnionType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  +650.3% | +139.45ms |  0.4% → 3.2% | 21.4ms → 160.9ms |  6 → 62 | `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|      new | +127.86ms |  0.0% → 2.6% |    0ms → 127.9ms |  0 → 44 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`)                                                                                                                                                                                                                                                                                                                         |
|      new | +120.59ms |  0.0% → 2.4% |    0ms → 120.6ms |  0 → 43 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `get@481-2(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`) ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|      new | +118.58ms |  0.0% → 2.4% |    0ms → 118.6ms |  0 → 47 | `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|      new | +105.85ms |  0.0% → 2.1% |    0ms → 105.8ms |  0 → 47 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `get@472-1(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| +2350.5% |  +79.65ms |  0.1% → 1.7% |   3.4ms → 83.0ms |  2 → 11 | `UNMANAGED_CODE_TIME` ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← `postProcess@648(UnionArgInfo)` (`Argu.PreCompute`) ← `checkUnionArgInfo(UnionArgInfo)` ← `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]`) ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)`` (``Argu.ArgumentParser`1[System.__Canon]``)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|      new |  +63.67ms |  0.0% → 1.3% |     0ms → 63.7ms |  0 → 20 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `tryFindSourceConstructFlagsOfType(Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `isExceptionRepr(Type, BindingFlags)` ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)                                                      |
|  +201.6% |  +52.39ms |  0.5% → 1.6% |  26.0ms → 78.4ms | 15 → 26 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|      new |  +52.26ms |  0.0% → 1.1% |     0ms → 52.3ms |  0 → 10 | `UNMANAGED_CODE_TIME` ← `0x109e02040` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|      new |  +43.41ms |  0.0% → 0.9% |     0ms → 43.4ms |  0 → 10 | `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isUnionType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `checkUnionType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|      new |  +41.46ms |  0.0% → 0.8% |     0ms → 41.5ms |  0 → 17 | `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `get@472-1(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| +1131.1% |  +38.70ms |  0.1% → 0.8% |   3.4ms → 42.1ms |   2 → 5 | `UNMANAGED_CODE_TIME` ← ``preComputeUnionArgInfoInner(FSharpList`1<Type>, FSharpOption`1<HelpParam>, FSharpFunc`2<Unit, FSharpOption`1<UnionCaseArgInfo>>, Type)`` (`Argu.PreCompute`) ← `preComputeUnionArgInfo()` ← `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@86[System.__Canon]`) ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]`) ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)`` (``Argu.ArgumentParser`1[System.__Canon]``)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|      new |  +32.54ms |  0.0% → 0.7% |     0ms → 32.5ms |  0 → 10 | `UNMANAGED_CODE_TIME` ← `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `tryFindCompilationMappingAttributeFromType(Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `tryFindSourceConstructFlagsOfType(Type)` ← `isUnionType(Type, BindingFlags)` ← `checkUnionType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)        |
|  +917.4% |  +31.39ms |  0.1% → 0.7% |   3.4ms → 34.8ms |   2 → 5 | `UNMANAGED_CODE_TIME` ← ``Create(ReadOnlySpan`1<wchar>)`` (`System.Buffers.SearchValues`) ← ``LoadSearchValues(ReadOnlySpan`1<wchar>)`` (`System.Text.RegularExpressions.RegexCompiler`) ← `<EmitTryFindNextPossibleStartingPosition>g__EmitFixedSet_LeftToRight\|156_3(<>c__DisplayClass156_0&)` ← `EmitTryFindNextPossibleStartingPosition()` ← `FactoryInstanceFromCode(String, RegexTree, RegexOptions, bool)` (`System.Text.RegularExpressions.RegexLWCGCompiler`) ← `Compile(String, RegexTree, RegexOptions, bool)` (`System.Text.RegularExpressions.Regex`) ← `.ctor(String, RegexOptions, TimeSpan, CultureInfo)` ← `.cctor()` (`<StartupCode$Argu>.$Argu.PreCompute`) ← `.cctor()` (`Argu.PreCompute`) ← `preComputeUnionArgInfo()` ← `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@86[System.__Canon]`) ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]`) ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)`` (``Argu.ArgumentParser`1[System.__Canon]``)                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|      new |  +31.11ms |  0.0% → 0.6% |     0ms → 31.1ms |   0 → 8 | `UNMANAGED_CODE_TIME` ← `.cctor()` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``IsUnion(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← ``preComputeUnionArgInfoInner(FSharpList`1<Type>, FSharpOption`1<HelpParam>, FSharpFunc`2<Unit, FSharpOption`1<UnionCaseArgInfo>>, Type)`` (`Argu.PreCompute`) ← `preComputeUnionArgInfo()` ← `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@86[System.__Canon]`) ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← `Invoke(Unit)` (`<StartupCode$Argu>.$ArgumentParser+-cctor@87-1[System.__Canon]`) ← `ViaFactory(LazyThreadSafetyMode)` (``System.Lazy`1[System.__Canon]``) ← `ExecutionAndPublication(LazyHelper, bool)` ← `CreateValue()` ← ``.ctor(FSharpOption`1<String>, FSharpOption`1<String>, FSharpOption`1<int32>, FSharpOption`1<IExiter>, FSharpOption`1<bool>)`` (``Argu.ArgumentParser`1[System.__Canon]``)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|      new |  +29.21ms |  0.0% → 0.6% |     0ms → 29.2ms |  0 → 11 | `UNMANAGED_CODE_TIME` ← `0x109e02040` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← ``Invoke(FSharpFunc`2<int32, Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|      new |  +28.45ms |  0.0% → 0.6% |     0ms → 28.5ms |  0 → 13 | `0x109e044ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `tryFindCompilationMappingAttributeFromType(Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `tryFindSourceConstructFlagsOfType(Type)` ← `isExceptionRepr(Type, BindingFlags)` ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)                         |

### Improvements

Call stacks with the largest decrease in wall time spent in their leaf frame.

Common call stack: `main(String[])` (`Profile`)

|  Change |     Delta |             % |              Time |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------: | --------: | ------------: | ----------------: | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed |   -1.470s |  29.5% → 0.0% |       1.47s → 0ms |   777 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -59.5% | -746.42ms | 25.2% → 10.2% |   1.25s → 507.7ms | 672 → 214 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed | -246.18ms |   4.9% → 0.0% |     246.2ms → 0ms |   138 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `get@472-1(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed | -219.02ms |   4.4% → 0.0% |     219.0ms → 0ms |   106 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `tryFindCompilationMappingAttributeFromType(Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `tryFindSourceConstructFlagsOfType(Type)` ← `isExceptionRepr(Type, BindingFlags)` ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`) |
| removed | -201.56ms |   4.0% → 0.0% |     201.6ms → 0ms |   105 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isUnionType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `checkUnionType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed | -193.68ms |   3.9% → 0.0% |     193.7ms → 0ms |   113 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `get@481-2(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`) ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |  -75.74ms |   1.5% → 0.0% |      75.7ms → 0ms |    37 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a2040` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← ``Invoke(FSharpFunc`2<int32, Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |  -54.25ms |   1.1% → 0.0% |      54.2ms → 0ms |    31 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a2040` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |  -50.71ms |   1.0% → 0.0% |      50.7ms → 0ms |    29 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a2040` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |  -45.32ms |   0.9% → 0.0% |      45.3ms → 0ms |    20 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a2040` ← `MakeGenericType(Type[])` (`System.RuntimeType`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -80.8% |  -38.67ms |   1.0% → 0.2% |    47.8ms → 9.2ms |    28 → 4 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  -28.2% |  -36.30ms |   2.6% → 1.9% |  128.6ms → 92.3ms |   71 → 39 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`) ← ``Invoke(FSharpFunc`2<int32, Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_dtype@1905-3`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |  -31.32ms |   0.6% → 0.0% |      31.3ms → 0ms |    12 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a49e4` ← ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` (`System.ModuleHandle`) ← `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |  -28.83ms |   0.6% → 0.0% |      28.8ms → 0ms |    17 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a49e4` ← ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` (`System.ModuleHandle`) ← `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isUnionType(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `checkUnionType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |  -28.36ms |   0.6% → 0.0% |      28.4ms → 0ms |    16 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a49e4` ← ``ResolveMethodHandleInternal(RuntimeModule, int32, ReadOnlySpan`1<int>, ReadOnlySpan`1<int>)`` (`System.ModuleHandle`) ← `ResolveMethodHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `get@481-2(BindingFlags, Type)` (`Microsoft.FSharp.Reflection.Impl`) ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |  -27.24ms |   0.5% → 0.0% |      27.2ms → 0ms |    15 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `tryFindCompilationMappingAttributeFromType(Type)` (`Microsoft.FSharp.Reflection.Impl`) ← `tryFindSourceConstructFlagsOfType(Type)` ← `isUnionType(Type, BindingFlags)` ← `get@481-2(BindingFlags, Type)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_UnionCaseInfo@2017`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)             |
|  -34.4% |  -26.25ms |   1.5% → 1.0% |   76.3ms → 50.1ms |   43 → 21 | `UNMANAGED_CODE_TIME` ← `MakeGenericType(Type[])` (`System.RuntimeType`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -16.4% |  -25.05ms |   3.1% → 2.6% | 152.7ms → 127.7ms |   81 → 51 | `UNMANAGED_CODE_TIME` ← `GetInstantiationInternal()` (`System.RuntimeTypeHandle`) ← `GetGenericArgumentsInternal()` (`System.RuntimeType`) ← `MakeGenericType(Type[])` ← ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← ``appL(FSharpList`1<FSharpFunc`2<!!0, !!1>>, !!0)`` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpFunc`2<int32, Type>)`` (`Microsoft.FSharp.Quotations.PatternsModule+b@1962-1`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``mapToFreshConsTail(FSharpList`1<!!0>, FSharpFunc`2<!!1, !!0>, FSharpList`1<!!1>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← ``map(FSharpFunc`2<!!0, !!1>, FSharpList`1<!!0>)`` (`Microsoft.FSharp.Primitives.Basics.List`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`) ← `Deserialize40(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.FSharpExpr`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |  -23.26ms |   0.5% → 0.0% |      23.3ms → 0ms |     9 → 0 | `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |  -19.28ms |   0.4% → 0.0% |      19.3ms → 0ms |    11 → 0 | `UNMANAGED_CODE_TIME` ← `0x10a4a44ec` ← `ResolveTypeHandle(int32, RuntimeTypeHandle[], RuntimeTypeHandle[])` (`System.ModuleHandle`) ← `ResolveType(int32, Type[], Type[])` (`System.Reflection.RuntimeModule`) ← ``FilterCustomAttributeRecord(MetadataToken, MetadataImport&, RuntimeModule, MetadataToken, RuntimeType, bool, ListBuilder`1<Object>&, RuntimeType&, IRuntimeMethodInfo&, bool&)`` (`System.Reflection.CustomAttribute`) ← ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` ← `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` ← `GetCustomAttributes(RuntimeType, RuntimeType, bool)` ← `isExceptionRepr(Type, BindingFlags)` (`Microsoft.FSharp.Reflection.Impl`) ← `getTypeOfReprType(Type, BindingFlags)` ← ``GetUnionCases(Type, FSharpOption`1<BindingFlags>)`` (`Microsoft.FSharp.Reflection.FSharpType`) ← `getUnionCaseInfo(Type, String)` (`Microsoft.FSharp.Quotations.PatternsModule`) ← ``Invoke(FSharpList`1<Type>, FSharpValueOption`1<int32>)`` (`Microsoft.FSharp.Quotations.PatternsModule+u_constSpec@2137-10`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1965`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1983-2`) ← `Invoke(BindingEnv)` (`Microsoft.FSharp.Quotations.PatternsModule+u_Expr@1994-5`) ← `deserialize(Type, Type[], Type[], FSharpExpr[], unsigned int8[])` (`Microsoft.FSharp.Quotations.PatternsModule`)                                                                                                                                                                                                                                                                                                                         |
