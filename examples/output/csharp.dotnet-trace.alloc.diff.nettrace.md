# Allocated heap profile diff

Allocated 2.05 GiB → 2.08 GiB (+22.258 MiB, +1.1%) over 20,691 → 20,910 samples (104 KiB per sample).

| Category         | Change |        Delta |             % |                Size |         Samples |
| ---------------- | -----: | -----------: | ------------: | ------------------: | --------------: |
| Third-party      |  +1.2% |  +14.319 MiB | 56.6% → 56.7% | 1.16 GiB → 1.18 GiB | 11,718 → 11,859 |
| Standard library |  +1.0% |   +6.922 MiB | 34.3% → 34.2% |   721 MiB → 728 MiB |   7,088 → 7,156 |
| JIT              |  +1.0% |    +1.22 MiB |          6.1% |   128 MiB → 129 MiB |   1,260 → 1,272 |
| Ours             |  -0.3% | -208.796 KiB |          3.0% | 63.5 MiB → 63.3 MiB |       625 → 623 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── 2.05 GiB → 2.08 GiB (100.0%, self 3.0%) Main() at Profile.Program
    ├── 1.13 GiB → 1.14 GiB (55.1%, self 6.2%) DeserializeObject(String, Type, JsonSerializerSettings) at Newtonsoft.Json.JsonConvert
    │   ├── 995 MiB → 1,006 MiB (47.3%, self 0.7%) DeserializeInternal(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
    │   │   └── 980 MiB → 990 MiB (46.6%) Deserialize(JsonReader, Type, bool) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │       ├── … 588 MiB → 593 MiB (27.9%, self 29.8% globally) RentBuffer(IArrayPool`1<wchar>, int32) at Newtonsoft.Json.Utilities.BufferUtils
    │   │       └── 393 MiB → 397 MiB (18.7%) CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)
    │   │           ├── … 226 MiB → 229 MiB (10.8%, self 2.4%) CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │           │   └── 176 MiB → 177 MiB (8.3%) 2 more callees, led by (6.7%) PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)
    │   │           └── … 166 MiB → 168 MiB (7.9%) CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │               └── 166 MiB → 168 MiB (7.9%) 2 more callees, led by (5.7%) PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)
    │   ├── … 30.2 MiB → 31.3 MiB (1.4% → 1.5%) Deserialize(JsonReader, Type, bool) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │   ├── 18.1 MiB → 18.6 MiB (0.9%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader …
    │   │   └── … 3.56 MiB → 4.06 MiB (0.2%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
    │   │       └── … 416 KiB → 1.12 MiB (<0.1% → 0.1%, self 3.4% globally) set_Capacity(int32) at System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]
    │   └── 1.93 MiB → 2.13 MiB (0.1%) CreateDefault(JsonSerializerSettings) at Newtonsoft.Json.JsonSerializer
    │       └── … 1.02 MiB → 2.13 MiB (<0.1% → 0.1%) Create() at Newtonsoft.Json.JsonSerializer
    ├── 656 MiB → 665 MiB (31.2% → 31.3%, self 10.9%) SerializeObjectInternal(Object, Type, JsonSerializer) at Newtonsoft.Json.JsonConvert
    │   ├── 407 MiB (19.4% → 19.1%, self 1.5%) SerializeInternal(JsonWriter, Object, Type) at Newtonsoft.Json.JsonSerializer
    │   │   └── 375 MiB (17.8% → 17.6%) Serialize(JsonWriter, Object, Type) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   │       └── 375 MiB (17.8% → 17.6%) SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)
    │   │           ├── … 168 MiB → 167 MiB (8.0% → 7.9%, self 8.4% globally) ExpandByABlock(int32) at System.Text.StringBuilder
    │   │           ├── … 56 MiB → 56.6 MiB (2.7%) SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   │           │   ├── 0 B → 40.1 MiB (0.0% → 1.9%) GetValue(Object) at Newtonsoft.Json.Serialization.DynamicValueProvider
    │   │           │   │   ├── 0 B → 21.7 MiB (0.0% → 1.0%) GetRatio(Object) at dynamicClass
    │   │           │   │   └── 0 B → 18.4 MiB (0.0% → 0.9%) GetCount(Object) at dynamicClass
    │   │           │   ├── 39 MiB → 0 B (1.9% → 0.0%) GetValue(Object) at Newtonsoft.Json.Serialization.ExpressionValueProvider
    │   │           │   │   ├── 21 MiB → 0 B (1.0% → 0.0%) lambda_method3(pMT: 0x10de2a660, Object) at dynamicClass
    │   │           │   │   └── 18 MiB → 0 B (0.9% → 0.0%) lambda_method2(pMT: 0x10de2a660, Object) at dynamicClass
    │   │           │   └── 17 MiB → 16.6 MiB (0.8%) AddWithResize(!0) at System.Collections.Generic.List`1[System.__Canon] …
    │   │           └── 151 MiB (7.2% → 7.1%) 2 more callees, led by (3.8%) SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   ├── 10.2 MiB → 14.3 MiB (0.5% → 0.7%) Serialize(JsonWriter, Object, Type) at Newtonsoft.Json.JsonSerializer
    │   │   └── 10.2 MiB → 14.3 MiB (0.5% → 0.7%) SerializeInternal(JsonWriter, Object, Type)
    │   │       └── … 1.93 MiB → 2.64 MiB (0.1%, self 1.7% globally) SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   ├── 4.07 MiB → 5.49 MiB (0.2% → 0.3%) ToString() at System.Text.StringBuilder
    │   └── 4.07 MiB → 5.39 MiB (0.2% → 0.3%) .ctor(int32, int32) at System.Text.StringBuilder
    ├── 158 MiB (7.5%, self 8.0% globally) ToString() at System.Text.StringBuilder
    ├── 37.5 MiB → 37.7 MiB (1.8%) DeserializeObject(String) at Newtonsoft.Json.JsonConvert …
    └── … 27 MiB → 26.8 MiB (1.3%) SerializeObjectInternal(Object, Type, JsonSerializer) at Newtonsoft.Json.JsonConvert
        ├── 5.59 MiB → 5.69 MiB (0.3%) ToString() at System.Text.StringBuilder
        └── … 3.56 MiB → 5.08 MiB (0.2%) ExpandByABlock(int32) at System.Text.StringBuilder
```

## Hottest functions

### Self size

#### Regressions

Functions with the largest increase in bytes allocated within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

| Change |        Delta |             % |                Size |       Samples | Function                                                                                                       | Location                                                            |
| -----: | -----------: | ------------: | ------------------: | ------------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
|    new |  +22.771 MiB |   0.0% → 1.1% |      0 B → 22.8 MiB |       0 → 224 | `GetRatio(Object)`                                                                                             | `dynamicClass`                                                      |
|    new |  +20.029 MiB |   0.0% → 0.9% |        0 B → 20 MiB |       0 → 197 | `GetCount(Object)`                                                                                             | `dynamicClass`                                                      |
|  +1.1% |   +7.111 MiB |         29.8% |   626 MiB → 633 MiB | 6,156 → 6,226 | ``RentBuffer(IArrayPool`1<wchar>, int32)``                                                                     | `Newtonsoft.Json.Utilities.BufferUtils`                             |
|  +1.3% |   +2.129 MiB |          8.0% |   167 MiB → 170 MiB | 1,647 → 1,668 | `ToString()`                                                                                                   | `System.Text.StringBuilder`                                         |
|  +0.9% |   +2.026 MiB | 11.1% → 11.0% |   233 MiB → 235 MiB | 2,289 → 2,309 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                        | `Newtonsoft.Json.JsonConvert`                                       |
|  +0.7% |   +1.221 MiB |          8.4% |   178 MiB → 179 MiB | 1,747 → 1,759 | `ExpandByABlock(int32)`                                                                                        | `System.Text.StringBuilder`                                         |
|  +3.1% |   +1.116 MiB |          1.7% |   36 MiB → 37.1 MiB |     354 → 365 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`        |
| +10.8% |   +1.014 MiB |   0.4% → 0.5% | 9.36 MiB → 10.4 MiB |      92 → 102 | `.ctor(int32, int32)`                                                                                          | `System.Text.StringBuilder`                                         |
| +19.2% |   +1.013 MiB |          0.3% |  5.29 MiB → 6.3 MiB |       52 → 62 | `Create()`                                                                                                     | `Newtonsoft.Json.JsonSerializer`                                    |
|  +1.4% |   +1.011 MiB |          3.4% | 70.6 MiB → 71.6 MiB |     694 → 704 | `set_Capacity(int32)`                                                                                          | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  +0.6% | +939.015 KiB |   7.2% → 7.1% |             151 MiB | 1,481 → 1,490 | `Ctor(wchar[], int32, int32)`                                                                                  | `System.String`                                                     |
|  +2.8% | +938.718 KiB |          1.6% |   33.1 MiB → 34 MiB |     325 → 334 | `SerializeInternal(JsonWriter, Object, Type)`                                                                  | `Newtonsoft.Json.JsonSerializer`                                    |
|  +1.0% | +839.585 KiB |          4.1% |   86.1 MiB → 87 MiB |     847 → 855 | `set_Capacity(int32)`                                                                                          | ``System.Collections.Generic.List`1[System.__Canon]``               |
|  +5.1% | +832.812 KiB |          0.8% |   16 MiB → 16.8 MiB |     157 → 165 | `DeserializeInternal(JsonReader, Type)`                                                                        | `Newtonsoft.Json.JsonSerializer`                                    |
|  +0.5% | +731.226 KiB |   6.4% → 6.3% |   134 MiB → 135 MiB | 1,316 → 1,323 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                      | `Newtonsoft.Json.JsonConvert`                                       |
|  +1.5% | +729.859 KiB |          2.3% | 48.6 MiB → 49.3 MiB |     478 → 485 | `CreateProfile.Node()`                                                                                         | `dynamicClass`                                                      |
|  +8.3% | +520.507 KiB |          0.3% |  6.1 MiB → 6.61 MiB |       60 → 65 | `Get(float64)`                                                                                                 | `Newtonsoft.Json.Utilities.BoxedPrimitives`                         |
|  +4.8% |  +517.32 KiB |          0.5% | 10.6 MiB → 11.1 MiB |     104 → 109 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonReader`                                        |
| +20.9% | +414.218 KiB |          0.1% | 1.93 MiB → 2.34 MiB |       19 → 23 | `CreateInstance(Type, int32)`                                                                                  | `System.Array`                                                      |
|  +1.7% | +314.375 KiB |          0.9% | 18.6 MiB → 18.9 MiB |     183 → 186 | `Concat(String, String)`                                                                                       | `System.String`                                                     |

##### Third-party

| Change |        Delta |             % |                Size |       Samples | Function                                                                                                       | Location                                                     |
| -----: | -----------: | ------------: | ------------------: | ------------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.1% |   +7.111 MiB |         29.8% |   626 MiB → 633 MiB | 6,156 → 6,226 | ``RentBuffer(IArrayPool`1<wchar>, int32)``                                                                     | `Newtonsoft.Json.Utilities.BufferUtils`                      |
|  +0.9% |   +2.026 MiB | 11.1% → 11.0% |   233 MiB → 235 MiB | 2,289 → 2,309 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
|  +3.1% |   +1.116 MiB |          1.7% |   36 MiB → 37.1 MiB |     354 → 365 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| +19.2% |   +1.013 MiB |          0.3% |  5.29 MiB → 6.3 MiB |       52 → 62 | `Create()`                                                                                                     | `Newtonsoft.Json.JsonSerializer`                             |
|  +2.8% | +938.718 KiB |          1.6% |   33.1 MiB → 34 MiB |     325 → 334 | `SerializeInternal(JsonWriter, Object, Type)`                                                                  | `Newtonsoft.Json.JsonSerializer`                             |
|  +5.1% | +832.812 KiB |          0.8% |   16 MiB → 16.8 MiB |     157 → 165 | `DeserializeInternal(JsonReader, Type)`                                                                        | `Newtonsoft.Json.JsonSerializer`                             |
|  +0.5% | +731.226 KiB |   6.4% → 6.3% |   134 MiB → 135 MiB | 1,316 → 1,323 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                      | `Newtonsoft.Json.JsonConvert`                                |
|  +8.3% | +520.507 KiB |          0.3% |  6.1 MiB → 6.61 MiB |       60 → 65 | `Get(float64)`                                                                                                 | `Newtonsoft.Json.Utilities.BoxedPrimitives`                  |
|  +4.8% |  +517.32 KiB |          0.5% | 10.6 MiB → 11.1 MiB |     104 → 109 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonReader`                                 |
|  +4.0% | +312.593 KiB |          0.4% | 7.62 MiB → 7.93 MiB |       75 → 78 | `Get(int32)`                                                                                                   | `Newtonsoft.Json.Utilities.BoxedPrimitives`                  |
|  +0.6% | +312.304 KiB |          2.5% | 52.3 MiB → 52.6 MiB |     514 → 517 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +0.7% | +207.984 KiB |          1.4% | 30.3 MiB → 30.5 MiB |     298 → 300 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                            | `Newtonsoft.Json.JsonWriter`                                 |
| +50.0% | +104.101 KiB |         <0.1% |   208 KiB → 312 KiB |         2 → 3 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonWriter`                                 |

##### Standard library

|  Change |        Delta |            % |                Size |       Samples | Function                                                                              | Location                                                                  |
| ------: | -----------: | -----------: | ------------------: | ------------: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
|   +1.3% |   +2.129 MiB |         8.0% |   167 MiB → 170 MiB | 1,647 → 1,668 | `ToString()`                                                                          | `System.Text.StringBuilder`                                               |
|   +0.7% |   +1.221 MiB |         8.4% |   178 MiB → 179 MiB | 1,747 → 1,759 | `ExpandByABlock(int32)`                                                               | `System.Text.StringBuilder`                                               |
|  +10.8% |   +1.014 MiB |  0.4% → 0.5% | 9.36 MiB → 10.4 MiB |      92 → 102 | `.ctor(int32, int32)`                                                                 | `System.Text.StringBuilder`                                               |
|   +1.4% |   +1.011 MiB |         3.4% | 70.6 MiB → 71.6 MiB |     694 → 704 | `set_Capacity(int32)`                                                                 | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``       |
|   +0.6% | +939.015 KiB |  7.2% → 7.1% |             151 MiB | 1,481 → 1,490 | `Ctor(wchar[], int32, int32)`                                                         | `System.String`                                                           |
|   +1.0% | +839.585 KiB |         4.1% |   86.1 MiB → 87 MiB |     847 → 855 | `set_Capacity(int32)`                                                                 | ``System.Collections.Generic.List`1[System.__Canon]``                     |
|  +20.9% | +414.218 KiB |         0.1% | 1.93 MiB → 2.34 MiB |       19 → 23 | `CreateInstance(Type, int32)`                                                         | `System.Array`                                                            |
|   +1.7% | +314.375 KiB |         0.9% | 18.6 MiB → 18.9 MiB |     183 → 186 | `Concat(String, String)`                                                              | `System.String`                                                           |
|     new | +207.351 KiB | 0.0% → <0.1% |       0 B → 207 KiB |         0 → 2 | `<get_Signature>g__LazyCreateSignature\|25_0()`                                       | `System.Reflection.RuntimeMethodInfo`                                     |
| +114.9% | +131.687 KiB |        <0.1% |   115 KiB → 246 KiB |         1 → 2 | `AddEventDescriptor(EventMetadata[]&, String, EventAttribute, ParameterInfo[], bool)` | `System.Diagnostics.Tracing.EventSource`                                  |
|     new | +106.218 KiB | 0.0% → <0.1% |       0 B → 106 KiB |         0 → 1 | `Resize(int32, bool)`                                                                 | ``System.Collections.Generic.HashSet`1[System.Char]``                     |
|     new | +105.843 KiB | 0.0% → <0.1% |       0 B → 106 KiB |         0 → 1 | ``PopulateLiteralFields(Filter, RuntimeType, ListBuilder`1<RuntimeFieldInfo>&)``      | ``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]`` |
|     new | +105.281 KiB | 0.0% → <0.1% |       0 B → 105 KiB |         0 → 1 | `Finalize()`                                                                          | `System.Reflection.Emit.DynamicResolver`                                  |
|     new | +105.132 KiB | 0.0% → <0.1% |       0 B → 105 KiB |         0 → 1 | `Resize(int32, bool)`                                                                 | ``System.Collections.Generic.Dictionary`2[System.Int32,System.__Canon]``  |
|  +97.3% | +100.742 KiB |        <0.1% |   103 KiB → 204 KiB |         1 → 2 | `Resize(!!0[]&, int32)`                                                               | `System.Array`                                                            |

##### JIT

| Change |        Delta |           % |                Size |   Samples | Function               | Location       |
| -----: | -----------: | ----------: | ------------------: | --------: | ---------------------- | -------------- |
|    new |  +22.771 MiB | 0.0% → 1.1% |      0 B → 22.8 MiB |   0 → 224 | `GetRatio(Object)`     | `dynamicClass` |
|    new |  +20.029 MiB | 0.0% → 0.9% |        0 B → 20 MiB |   0 → 197 | `GetCount(Object)`     | `dynamicClass` |
|  +1.5% | +729.859 KiB |        2.3% | 48.6 MiB → 49.3 MiB | 478 → 485 | `CreateProfile.Node()` | `dynamicClass` |

#### Improvements

Functions with the largest decrease in bytes allocated within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |        Delta |            % |                Size |   Samples | Function                                                                                                                                                  | Location                                                                  |
| ------: | -----------: | -----------: | ------------------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| removed |  -22.669 MiB |  1.1% → 0.0% |      22.7 MiB → 0 B |   223 → 0 | `lambda_method3(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass`                                                            |
| removed |  -19.013 MiB |  0.9% → 0.0% |        19 MiB → 0 B |   187 → 0 | `lambda_method2(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass`                                                            |
| removed | -936.914 KiB | <0.1% → 0.0% |       937 KiB → 0 B |     9 → 0 | `CreateDefault(JsonSerializerSettings)`                                                                                                                   | `Newtonsoft.Json.JsonSerializer`                                          |
|   -2.4% | -626.695 KiB |         1.2% |   25.6 MiB → 25 MiB | 252 → 246 | ``Ctor(ReadOnlySpan`1<wchar>)``                                                                                                                           | `System.String`                                                           |
|   -4.2% | -517.507 KiB |  0.6% → 0.5% | 11.9 MiB → 11.4 MiB | 117 → 112 | `GetEnumerator()`                                                                                                                                         | `System.Array`                                                            |
|  -57.1% | -416.406 KiB |        <0.1% |   729 KiB → 312 KiB |     7 → 3 | `.ctor(JsonSerializer)`                                                                                                                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`              |
|   -4.2% | -416.406 KiB |  0.5% → 0.4% | 9.76 MiB → 9.35 MiB |   96 → 92 | ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()``                             | `dynamicClass`                                                            |
|   -0.3% | -208.796 KiB |         3.0% | 63.5 MiB → 63.3 MiB | 625 → 623 | `Main()`                                                                                                                                                  | `Profile.Program`                                                         |
|   -0.7% | -208.203 KiB |         1.3% | 28.1 MiB → 27.9 MiB | 276 → 274 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass`                                                            |
| removed | -117.882 KiB | <0.1% → 0.0% |       118 KiB → 0 B |     1 → 0 | `TrimEventDescriptors(EventMetadata[]&)`                                                                                                                  | `System.Diagnostics.Tracing.EventSource`                                  |
| removed |  -107.07 KiB | <0.1% → 0.0% |       107 KiB → 0 B |     1 → 0 | `PopulateMethods(Filter)`                                                                                                                                 | ``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]`` |
| removed | -104.882 KiB | <0.1% → 0.0% |       105 KiB → 0 B |     1 → 0 | `GetParameters(IRuntimeMethodInfo, MemberInfo, Signature, ParameterInfo&, bool)`                                                                          | `System.Reflection.RuntimeParameterInfo`                                  |
| removed | -104.664 KiB | <0.1% → 0.0% |       105 KiB → 0 B |     1 → 0 | `GetCustomAttributeRecords(RuntimeModule, int32)`                                                                                                         | `System.Reflection.RuntimeCustomAttributeData`                            |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `Add(!0)`                                                                                                                                                 | ``System.RuntimeType+ListBuilder`1[System.__Canon]``                      |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `InitializeCache()`                                                                                                                                       | `System.RuntimeType`                                                      |

##### Third-party

|  Change |        Delta |            % |              Size | Samples | Function                                | Location                                                     |
| ------: | -----------: | -----------: | ----------------: | ------: | --------------------------------------- | ------------------------------------------------------------ |
| removed | -936.914 KiB | <0.1% → 0.0% |     937 KiB → 0 B |   9 → 0 | `CreateDefault(JsonSerializerSettings)` | `Newtonsoft.Json.JsonSerializer`                             |
|  -57.1% | -416.406 KiB |        <0.1% | 729 KiB → 312 KiB |   7 → 3 | `.ctor(JsonSerializer)`                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### Standard library

|  Change |        Delta |            % |                Size |   Samples | Function                                                                         | Location                                                                  |
| ------: | -----------: | -----------: | ------------------: | --------: | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
|   -2.4% | -626.695 KiB |         1.2% |   25.6 MiB → 25 MiB | 252 → 246 | ``Ctor(ReadOnlySpan`1<wchar>)``                                                  | `System.String`                                                           |
|   -4.2% | -517.507 KiB |  0.6% → 0.5% | 11.9 MiB → 11.4 MiB | 117 → 112 | `GetEnumerator()`                                                                | `System.Array`                                                            |
| removed | -117.882 KiB | <0.1% → 0.0% |       118 KiB → 0 B |     1 → 0 | `TrimEventDescriptors(EventMetadata[]&)`                                         | `System.Diagnostics.Tracing.EventSource`                                  |
| removed |  -107.07 KiB | <0.1% → 0.0% |       107 KiB → 0 B |     1 → 0 | `PopulateMethods(Filter)`                                                        | ``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]`` |
| removed | -104.882 KiB | <0.1% → 0.0% |       105 KiB → 0 B |     1 → 0 | `GetParameters(IRuntimeMethodInfo, MemberInfo, Signature, ParameterInfo&, bool)` | `System.Reflection.RuntimeParameterInfo`                                  |
| removed | -104.664 KiB | <0.1% → 0.0% |       105 KiB → 0 B |     1 → 0 | `GetCustomAttributeRecords(RuntimeModule, int32)`                                | `System.Reflection.RuntimeCustomAttributeData`                            |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `Add(!0)`                                                                        | ``System.RuntimeType+ListBuilder`1[System.__Canon]``                      |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `InitializeCache()`                                                              | `System.RuntimeType`                                                      |

##### JIT

|  Change |        Delta |           % |                Size |   Samples | Function                                                                                                                                                  | Location       |
| ------: | -----------: | ----------: | ------------------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| removed |  -22.669 MiB | 1.1% → 0.0% |      22.7 MiB → 0 B |   223 → 0 | `lambda_method3(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass` |
| removed |  -19.013 MiB | 0.9% → 0.0% |        19 MiB → 0 B |   187 → 0 | `lambda_method2(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass` |
|   -4.2% | -416.406 KiB | 0.5% → 0.4% | 9.76 MiB → 9.35 MiB |   96 → 92 | ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()``                             | `dynamicClass` |
|   -0.7% | -208.203 KiB |        1.3% | 28.1 MiB → 27.9 MiB | 276 → 274 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass` |

##### Ours

| Change |        Delta |    % |                Size |   Samples | Function | Location          |
| -----: | -----------: | ---: | ------------------: | --------: | -------- | ----------------- |
|  -0.3% | -208.796 KiB | 3.0% | 63.5 MiB → 63.3 MiB | 625 → 623 | `Main()` | `Profile.Program` |

#### Callers

Callers with the largest change in contribution to each function's self size. Inlining can make caller attribution imprecise.

##### `GetRatio(Object)` (`dynamicClass`)

| Change |       Delta |             % |           Size | Samples | Caller             | Location                                             |
| -----: | ----------: | ------------: | -------------: | ------: | ------------------ | ---------------------------------------------------- |
|    new | +22.771 MiB | 0.0% → 100.0% | 0 B → 22.8 MiB | 0 → 224 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `GetCount(Object)` (`dynamicClass`)

| Change |       Delta |             % |         Size | Samples | Caller             | Location                                             |
| -----: | ----------: | ------------: | -----------: | ------: | ------------------ | ---------------------------------------------------- |
|    new | +20.029 MiB | 0.0% → 100.0% | 0 B → 20 MiB | 0 → 197 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`)

| Change |        Delta |             % |                Size |       Samples | Caller                | Location                         |
| -----: | -----------: | ------------: | ------------------: | ------------: | --------------------- | -------------------------------- |
| +27.7% |   +4.468 MiB |   2.6% → 3.3% | 16.2 MiB → 20.6 MiB |     159 → 203 | `EnsureBuffer()`      | `Newtonsoft.Json.JsonTextReader` |
|  +0.4% |   +2.236 MiB | 97.3% → 96.6% |   609 MiB → 611 MiB | 5,990 → 6,012 | `Read()`              | `Newtonsoft.Json.JsonTextReader` |
| +57.1% | +416.406 KiB |   0.1% → 0.2% |  729 KiB → 1.12 MiB |        7 → 11 | `EnsureWriteBuffer()` | `Newtonsoft.Json.JsonTextWriter` |

##### `ToString()` (`System.Text.StringBuilder`)

|  Change |        Delta |             % |                Size |       Samples | Caller                                                  | Location                                     |
| ------: | -----------: | ------------: | ------------------: | ------------: | ------------------------------------------------------- | -------------------------------------------- |
|  +15.8% |   +1.521 MiB |   5.8% → 6.6% | 9.66 MiB → 11.2 MiB |      95 → 110 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`                |
|   +0.4% | +726.046 KiB | 94.2% → 93.4% |             158 MiB | 1,551 → 1,558 | `Main()`                                                | `Profile.Program`                            |
| removed | -104.101 KiB |   0.1% → 0.0% |       104 KiB → 0 B |         1 → 0 | `TranslateToManifestConvention(String, String)`         | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

| Change |        Delta |     % |                Size |       Samples | Caller                                                  | Location                      |
| -----: | -----------: | ----: | ------------------: | ------------: | ------------------------------------------------------- | ----------------------------- |
|  +0.9% |   +2.132 MiB | 99.0% |   230 MiB → 232 MiB | 2,265 → 2,286 | `Main()`                                                | `Profile.Program`             |
|  -4.3% | -107.664 KiB |  1.0% | 2.44 MiB → 2.34 MiB |       24 → 23 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `ExpandByABlock(int32)` (`System.Text.StringBuilder`)

| Change |      Delta |      % |              Size |       Samples | Caller                               | Location                    |
| -----: | ---------: | -----: | ----------------: | ------------: | ------------------------------------ | --------------------------- |
|  +0.7% | +1.221 MiB | 100.0% | 178 MiB → 179 MiB | 1,747 → 1,759 | `AppendWithExpansion(wchar&, int32)` | `System.Text.StringBuilder` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |      Delta |      % |              Size |   Samples | Caller                                                                                                | Location                                                     |
| -----: | ---------: | -----: | ----------------: | --------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +3.1% | +1.116 MiB | 100.0% | 36 MiB → 37.1 MiB | 354 → 365 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `.ctor(int32, int32)` (`System.Text.StringBuilder`)

| Change |      Delta |      % |                Size |  Samples | Caller                                                  | Location                      |
| -----: | ---------: | -----: | ------------------: | -------: | ------------------------------------------------------- | ----------------------------- |
| +10.8% | +1.014 MiB | 100.0% | 9.36 MiB → 10.4 MiB | 92 → 102 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert` |

##### `Create()` (`Newtonsoft.Json.JsonSerializer`)

| Change |      Delta |      % |               Size | Samples | Caller                           | Location                         |
| -----: | ---------: | -----: | -----------------: | ------: | -------------------------------- | -------------------------------- |
| +19.2% | +1.013 MiB | 100.0% | 5.29 MiB → 6.3 MiB | 52 → 62 | `Create(JsonSerializerSettings)` | `Newtonsoft.Json.JsonSerializer` |

##### `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

| Change |       Delta |             % |                Size |   Samples | Caller              | Location                                                            |
| -----: | ----------: | ------------: | ------------------: | --------: | ------------------- | ------------------------------------------------------------------- |
| +48.3% |  +1.522 MiB |   4.5% → 6.5% | 3.15 MiB → 4.67 MiB |   31 → 46 | `Grow(int32)`       | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  -0.8% | -523.32 KiB | 95.5% → 93.5% | 67.4 MiB → 66.9 MiB | 663 → 658 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `Ctor(wchar[], int32, int32)` (`System.String`)

| Change |        Delta |             % |                Size |       Samples | Caller                                    | Location                                    |
| -----: | -----------: | ------------: | ------------------: | ------------: | ----------------------------------------- | ------------------------------------------- |
|  +0.7% | +835.359 KiB | 76.9% → 77.0% |   116 MiB → 117 MiB | 1,139 → 1,147 | `ParseReadString(wchar, ReadType)`        | `Newtonsoft.Json.JsonTextReader`            |
| +17.4% | +833.945 KiB |   3.1% → 3.6% | 4.68 MiB → 5.49 MiB |       46 → 54 | `ToString()`                              | `Newtonsoft.Json.Utilities.StringReference` |
|  -2.4% | -730.289 KiB | 20.0% → 19.4% | 30.1 MiB → 29.4 MiB |     296 → 289 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader`            |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change |        Delta |             % |                Size |   Samples | Caller                                                  | Location                         |
| -----: | -----------: | ------------: | ------------------: | --------: | ------------------------------------------------------- | -------------------------------- |
| +66.7% | +624.609 KiB |   2.8% → 4.5% |  937 KiB → 1.52 MiB |    9 → 15 | `Serialize(JsonWriter, Object, Type)`                   | `Newtonsoft.Json.JsonSerializer` |
|  +1.0% | +314.109 KiB | 97.2% → 95.5% | 32.1 MiB → 32.4 MiB | 316 → 319 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`    |

##### `set_Capacity(int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change |        Delta |      % |              Size |   Samples | Caller              | Location                                              |
| -----: | -----------: | -----: | ----------------: | --------: | ------------------- | ----------------------------------------------------- |
|  +1.0% | +839.585 KiB | 100.0% | 86.1 MiB → 87 MiB | 847 → 855 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change |        Delta |             % |                Size |   Samples | Caller                                                    | Location                         |
| -----: | -----------: | ------------: | ------------------: | --------: | --------------------------------------------------------- | -------------------------------- |
|  +3.4% | +520.507 KiB | 93.6% → 92.1% | 14.9 MiB → 15.5 MiB | 147 → 152 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert`    |
| +30.0% | +312.304 KiB |   6.4% → 7.9% | 1.02 MiB → 1.32 MiB |   10 → 13 | `Deserialize(JsonReader, Type)`                           | `Newtonsoft.Json.JsonSerializer` |

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

| Change |        Delta |             % |                Size |       Samples | Caller                                              | Location                      |
| -----: | -----------: | ------------: | ------------------: | ------------: | --------------------------------------------------- | ----------------------------- |
|  +0.7% | +936.367 KiB | 98.1% → 98.3% |   131 MiB → 132 MiB | 1,291 → 1,300 | `Main()`                                            | `Profile.Program`             |
|  -7.9% |  -205.14 KiB |   1.9% → 1.7% | 2.54 MiB → 2.34 MiB |       25 → 23 | `DeserializeObject(String, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `CreateProfile.Node()` (`dynamicClass`)

| Change |        Delta |             % |              Size |   Samples | Caller                                                                                                    | Location                                                     |
| -----: | -----------: | ------------: | ----------------: | --------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.5% | +728.859 KiB | 95.2% → 95.3% | 46.3 MiB → 47 MiB | 455 → 462 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    ~0% |       +1 KiB |   4.8% → 4.7% |          2.34 MiB |        23 | `CreateNewObject(JsonReader, JsonObjectContract, JsonProperty, JsonProperty, String, bool&)`              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Get(float64)` (`Newtonsoft.Json.Utilities.BoxedPrimitives`)

| Change |        Delta |      % |               Size | Samples | Caller                                    | Location                         |
| -----: | -----------: | -----: | -----------------: | ------: | ----------------------------------------- | -------------------------------- |
|  +8.3% | +520.507 KiB | 100.0% | 6.1 MiB → 6.61 MiB | 60 → 65 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`)

| Change |        Delta |             % |                Size |   Samples | Caller                              | Location                         |
| -----: | -----------: | ------------: | ------------------: | --------: | ----------------------------------- | -------------------------------- |
|  +3.0% | +312.304 KiB | 96.2% → 94.5% | 10.2 MiB → 10.5 MiB | 100 → 103 | `ParseValue()`                      | `Newtonsoft.Json.JsonTextReader` |
|    new | +206.015 KiB |   0.0% → 1.8% |       0 B → 206 KiB |     0 → 2 | `SetToken(JsonToken)`               | `Newtonsoft.Json.JsonReader`     |
|  -0.2% |       -1 KiB |   3.8% → 3.7% |   416 KiB → 415 KiB |         4 | `SetToken(JsonToken, Object, bool)` | `Newtonsoft.Json.JsonReader`     |

##### `CreateInstance(Type, int32)` (`System.Array`)

| Change |        Delta |      % |                Size | Samples | Caller                                                                     | Location                                                     |
| -----: | -----------: | -----: | ------------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +20.9% | +414.218 KiB | 100.0% | 1.93 MiB → 2.34 MiB | 19 → 23 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Concat(String, String)` (`System.String`)

| Change |        Delta |           % |               Size | Samples | Caller                                | Location                                     |
| -----: | -----------: | ----------: | -----------------: | ------: | ------------------------------------- | -------------------------------------------- |
| +25.2% | +210.273 KiB | 4.4% → 5.4% | 833 KiB → 1.02 MiB |  8 → 10 | `EnsureDecimalPlace(float64, String)` | `Newtonsoft.Json.JsonConvert`                |
|    new | +104.101 KiB | 0.0% → 0.5% |      0 B → 104 KiB |   0 → 1 | `EndEvent()`                          | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `Get(int32)` (`Newtonsoft.Json.Utilities.BoxedPrimitives`)

| Change |        Delta |      % |                Size | Samples | Caller                                    | Location                         |
| -----: | -----------: | -----: | ------------------: | ------: | ----------------------------------------- | -------------------------------- |
|  +4.0% | +312.593 KiB | 100.0% | 7.62 MiB → 7.93 MiB | 75 → 78 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |        Delta |      % |                Size |   Samples | Caller                                                                                                           | Location                                                     |
| -----: | -----------: | -----: | ------------------: | --------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +0.6% | +312.304 KiB | 100.0% | 52.3 MiB → 52.6 MiB | 514 → 517 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`)

| Change |        Delta |      % |                Size |   Samples | Caller                                                                                                | Location                                                     |
| -----: | -----------: | -----: | ------------------: | --------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +0.7% | +207.984 KiB | 100.0% | 30.3 MiB → 30.5 MiB | 298 → 300 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Push(JsonContainerType)` (`Newtonsoft.Json.JsonWriter`)

| Change |        Delta |      % |              Size | Samples | Caller                                             | Location                     |
| -----: | -----------: | -----: | ----------------: | ------: | -------------------------------------------------- | ---------------------------- |
| +50.0% | +104.101 KiB | 100.0% | 208 KiB → 312 KiB |   2 → 3 | `InternalWriteStart(JsonToken, JsonContainerType)` | `Newtonsoft.Json.JsonWriter` |

##### `<get_Signature>g__LazyCreateSignature|25_0()` (`System.Reflection.RuntimeMethodInfo`)

| Change |        Delta |             % |          Size | Samples | Caller                       | Location                              |
| -----: | -----------: | ------------: | ------------: | ------: | ---------------------------- | ------------------------------------- |
|    new | +207.351 KiB | 0.0% → 100.0% | 0 B → 207 KiB |   0 → 2 | `FetchNonReturnParameters()` | `System.Reflection.RuntimeMethodInfo` |

##### `AddEventDescriptor(EventMetadata[]&, String, EventAttribute, ParameterInfo[], bool)` (`System.Diagnostics.Tracing.EventSource`)

|  Change |        Delta |      % |              Size | Samples | Caller                                                                          | Location                                 |
| ------: | -----------: | -----: | ----------------: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| +114.9% | +131.687 KiB | 100.0% | 115 KiB → 246 KiB |   1 → 2 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `Resize(int32, bool)` (``System.Collections.Generic.HashSet`1[System.Char]``)

| Change |        Delta |             % |          Size | Samples | Caller     | Location                                              |
| -----: | -----------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------- |
|    new | +106.218 KiB | 0.0% → 100.0% | 0 B → 106 KiB |   0 → 1 | `Resize()` | ``System.Collections.Generic.HashSet`1[System.Char]`` |

##### ``PopulateLiteralFields(Filter, RuntimeType, ListBuilder`1<RuntimeFieldInfo>&)`` (``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]``)

| Change |        Delta |             % |          Size | Samples | Caller                   | Location                                                                  |
| -----: | -----------: | ------------: | ------------: | ------: | ------------------------ | ------------------------------------------------------------------------- |
|    new | +105.843 KiB | 0.0% → 100.0% | 0 B → 106 KiB |   0 → 1 | `PopulateFields(Filter)` | ``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]`` |

##### `Resize(int32, bool)` (``System.Collections.Generic.Dictionary`2[System.Int32,System.__Canon]``)

| Change |        Delta |             % |          Size | Samples | Caller                                 | Location                                                                 |
| -----: | -----------: | ------------: | ------------: | ------: | -------------------------------------- | ------------------------------------------------------------------------ |
|    new | +105.132 KiB | 0.0% → 100.0% | 0 B → 105 KiB |   0 → 1 | `TryInsert(!0, !1, InsertionBehavior)` | ``System.Collections.Generic.Dictionary`2[System.Int32,System.__Canon]`` |

##### `Resize(!!0[]&, int32)` (`System.Array`)

| Change |        Delta |      % |              Size | Samples | Caller    | Location                                             |
| -----: | -----------: | -----: | ----------------: | ------: | --------- | ---------------------------------------------------- |
| +97.3% | +100.742 KiB | 100.0% | 103 KiB → 204 KiB |   1 → 2 | `Add(!0)` | ``System.RuntimeType+ListBuilder`1[System.__Canon]`` |

##### `lambda_method3(pMT: 0x10de2a660, Object)` (`dynamicClass`)

|  Change |       Delta |             % |           Size | Samples | Caller             | Location                                                |
| ------: | ----------: | ------------: | -------------: | ------: | ------------------ | ------------------------------------------------------- |
| removed | -22.669 MiB | 100.0% → 0.0% | 22.7 MiB → 0 B | 223 → 0 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `lambda_method2(pMT: 0x10de2a660, Object)` (`dynamicClass`)

|  Change |       Delta |             % |         Size | Samples | Caller             | Location                                                |
| ------: | ----------: | ------------: | -----------: | ------: | ------------------ | ------------------------------------------------------- |
| removed | -19.013 MiB | 100.0% → 0.0% | 19 MiB → 0 B | 187 → 0 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `CreateDefault(JsonSerializerSettings)` (`Newtonsoft.Json.JsonSerializer`)

|  Change |        Delta |             % |          Size | Samples | Caller                                                    | Location                      |
| ------: | -----------: | ------------: | ------------: | ------: | --------------------------------------------------------- | ----------------------------- |
| removed | -936.914 KiB | 100.0% → 0.0% | 937 KiB → 0 B |   9 → 0 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### ``Ctor(ReadOnlySpan`1<wchar>)`` (`System.String`)

| Change |        Delta |      % |              Size |   Samples | Caller       | Location                               |
| -----: | -----------: | -----: | ----------------: | --------: | ------------ | -------------------------------------- |
|  -2.4% | -626.695 KiB | 100.0% | 25.6 MiB → 25 MiB | 252 → 246 | `ToString()` | ``System.ReadOnlySpan`1[System.Char]`` |

##### `GetEnumerator()` (`System.Array`)

| Change |        Delta |      % |                Size |   Samples | Caller                                                                                                         | Location                                                     |
| -----: | -----------: | -----: | ------------------: | --------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -4.2% | -517.507 KiB | 100.0% | 11.9 MiB → 11.4 MiB | 117 → 112 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `.ctor(JsonSerializer)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |        Delta |      % |              Size | Samples | Caller                                        | Location                         |
| -----: | -----------: | -----: | ----------------: | ------: | --------------------------------------------- | -------------------------------- |
| -57.1% | -416.406 KiB | 100.0% | 729 KiB → 312 KiB |   7 → 3 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()`` (`dynamicClass`)

| Change |        Delta |      % |                Size | Samples | Caller                        | Location                                          |
| -----: | -----------: | -----: | ------------------: | ------: | ----------------------------- | ------------------------------------------------- |
|  -4.2% | -416.406 KiB | 100.0% | 9.76 MiB → 9.35 MiB | 96 → 92 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` (`dynamicClass`)

| Change |        Delta |      % |                Size |   Samples | Caller                        | Location                                          |
| -----: | -----------: | -----: | ------------------: | --------: | ----------------------------- | ------------------------------------------------- |
|  -0.7% | -208.203 KiB | 100.0% | 28.1 MiB → 27.9 MiB | 276 → 274 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### `TrimEventDescriptors(EventMetadata[]&)` (`System.Diagnostics.Tracing.EventSource`)

|  Change |        Delta |             % |          Size | Samples | Caller                                                                          | Location                                 |
| ------: | -----------: | ------------: | ------------: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| removed | -117.882 KiB | 100.0% → 0.0% | 118 KiB → 0 B |   1 → 0 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `PopulateMethods(Filter)` (``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]``)

|  Change |       Delta |             % |          Size | Samples | Caller                                                                           | Location                                                                  |
| ------: | ----------: | ------------: | ------------: | ------: | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| removed | -107.07 KiB | 100.0% → 0.0% | 107 KiB → 0 B |   1 → 0 | `GetListByName(wchar*, int32, unsigned int8*, int32, MemberListType, CacheType)` | ``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]`` |

##### `GetParameters(IRuntimeMethodInfo, MemberInfo, Signature, ParameterInfo&, bool)` (`System.Reflection.RuntimeParameterInfo`)

|  Change |        Delta |             % |          Size | Samples | Caller                       | Location                              |
| ------: | -----------: | ------------: | ------------: | ------: | ---------------------------- | ------------------------------------- |
| removed | -104.882 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `FetchNonReturnParameters()` | `System.Reflection.RuntimeMethodInfo` |

##### `GetCustomAttributeRecords(RuntimeModule, int32)` (`System.Reflection.RuntimeCustomAttributeData`)

|  Change |        Delta |             % |          Size | Samples | Caller                                                                                                          | Location                            |
| ------: | -----------: | ------------: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### `Add(!0)` (``System.RuntimeType+ListBuilder`1[System.__Canon]``)

|  Change |        Delta |             % |          Size | Samples | Caller                                                                               | Location             |
| ------: | -----------: | ------------: | ------------: | ------: | ------------------------------------------------------------------------------------ | -------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetMethodCandidates(String, int32, BindingFlags, CallingConventions, Type[], bool)` | `System.RuntimeType` |

##### `InitializeCache()` (`System.RuntimeType`)

|  Change |        Delta |             % |          Size | Samples | Caller                       | Location             |
| ------: | -----------: | ------------: | ------------: | ------: | ---------------------------- | -------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetGenericTypeDefinition()` | `System.RuntimeType` |

### Total size

Every value includes callees.

#### Regressions

Functions with the largest increase in bytes allocated within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

| Change |       Delta |             % |                Size |         Samples | Function                                                                                                         | Location                                                     |
| -----: | ----------: | ------------: | ------------------: | --------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new | +42.801 MiB |   0.0% → 2.0% |      0 B → 42.8 MiB |         0 → 421 | `GetValue(Object)`                                                                                               | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
|    new | +22.771 MiB |   0.0% → 1.1% |      0 B → 22.8 MiB |         0 → 224 | `GetRatio(Object)`                                                                                               | `dynamicClass`                                               |
|  +1.1% | +22.141 MiB |        100.0% | 2.05 GiB → 2.08 GiB | 20,685 → 20,903 | `Main()`                                                                                                         | `Profile.Program`                                            |
|    new | +20.029 MiB |   0.0% → 0.9% |        0 B → 20 MiB |         0 → 197 | `GetCount(Object)`                                                                                               | `dynamicClass`                                               |
|  +1.1% | +13.112 MiB |         56.9% | 1.17 GiB → 1.18 GiB | 11,769 → 11,898 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
|  +1.2% | +12.197 MiB | 50.3% → 50.4% | 1.03 GiB → 1.05 GiB | 10,416 → 10,536 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
|  +1.1% | +11.383 MiB |         49.6% | 1.02 GiB → 1.03 GiB | 10,259 → 10,371 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +1.2% |   +9.65 MiB |         39.7% |   834 MiB → 844 MiB |   8,205 → 8,300 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  +1.3% |  +8.626 MiB |         32.5% |   683 MiB → 692 MiB |   6,716 → 6,801 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
|  +1.2% |  +7.312 MiB |         29.8% |   626 MiB → 634 MiB |   6,159 → 6,231 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
|  +1.1% |  +7.111 MiB |         29.8% |   626 MiB → 633 MiB |   6,156 → 6,226 | ``RentBuffer(IArrayPool`1<wchar>, int32)``                                                                       | `Newtonsoft.Json.Utilities.BufferUtils`                      |
|  +1.3% |  +5.082 MiB |         19.1% |   401 MiB → 406 MiB |   3,942 → 3,992 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +29.0% |  +4.975 MiB |   0.8% → 1.0% | 17.2 MiB → 22.2 MiB |       169 → 218 | `ReadAndMoveToContent()`                                                                                         | `Newtonsoft.Json.JsonReader`                                 |
|  +1.1% |  +4.679 MiB |         19.9% |   418 MiB → 423 MiB |   4,110 → 4,156 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +1.1% |  +4.679 MiB |         19.9% |   418 MiB → 423 MiB |   4,110 → 4,156 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +27.7% |  +4.468 MiB |   0.8% → 1.0% | 16.2 MiB → 20.6 MiB |       159 → 203 | `EnsureBuffer()`                                                                                                 | `Newtonsoft.Json.JsonTextReader`                             |
|  +1.6% |  +4.374 MiB | 12.6% → 12.7% |   266 MiB → 270 MiB |   2,616 → 2,659 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +17.4% |  +4.162 MiB |   1.1% → 1.3% | 23.9 MiB → 28.1 MiB |       235 → 276 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.JsonSerializer`                             |
|  +0.9% |  +3.959 MiB |         20.5% |   431 MiB → 435 MiB |   4,240 → 4,279 | `SerializeInternal(JsonWriter, Object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
|  +1.1% |   +3.56 MiB |         14.9% |   314 MiB → 318 MiB |   3,091 → 3,126 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### Third-party

| Change |       Delta |             % |                Size |         Samples | Function                                                                                                         | Location                                                     |
| -----: | ----------: | ------------: | ------------------: | --------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|    new | +42.801 MiB |   0.0% → 2.0% |      0 B → 42.8 MiB |         0 → 421 | `GetValue(Object)`                                                                                               | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
|  +1.1% | +13.112 MiB |         56.9% | 1.17 GiB → 1.18 GiB | 11,769 → 11,898 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
|  +1.2% | +12.197 MiB | 50.3% → 50.4% | 1.03 GiB → 1.05 GiB | 10,416 → 10,536 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
|  +1.1% | +11.383 MiB |         49.6% | 1.02 GiB → 1.03 GiB | 10,259 → 10,371 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +1.2% |   +9.65 MiB |         39.7% |   834 MiB → 844 MiB |   8,205 → 8,300 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  +1.3% |  +8.626 MiB |         32.5% |   683 MiB → 692 MiB |   6,716 → 6,801 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
|  +1.2% |  +7.312 MiB |         29.8% |   626 MiB → 634 MiB |   6,159 → 6,231 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
|  +1.1% |  +7.111 MiB |         29.8% |   626 MiB → 633 MiB |   6,156 → 6,226 | ``RentBuffer(IArrayPool`1<wchar>, int32)``                                                                       | `Newtonsoft.Json.Utilities.BufferUtils`                      |
|  +1.3% |  +5.082 MiB |         19.1% |   401 MiB → 406 MiB |   3,942 → 3,992 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +29.0% |  +4.975 MiB |   0.8% → 1.0% | 17.2 MiB → 22.2 MiB |       169 → 218 | `ReadAndMoveToContent()`                                                                                         | `Newtonsoft.Json.JsonReader`                                 |
|  +1.1% |  +4.679 MiB |         19.9% |   418 MiB → 423 MiB |   4,110 → 4,156 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +1.1% |  +4.679 MiB |         19.9% |   418 MiB → 423 MiB |   4,110 → 4,156 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +27.7% |  +4.468 MiB |   0.8% → 1.0% | 16.2 MiB → 20.6 MiB |       159 → 203 | `EnsureBuffer()`                                                                                                 | `Newtonsoft.Json.JsonTextReader`                             |
|  +1.6% |  +4.374 MiB | 12.6% → 12.7% |   266 MiB → 270 MiB |   2,616 → 2,659 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +17.4% |  +4.162 MiB |   1.1% → 1.3% | 23.9 MiB → 28.1 MiB |       235 → 276 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.JsonSerializer`                             |
|  +0.9% |  +3.959 MiB |         20.5% |   431 MiB → 435 MiB |   4,240 → 4,279 | `SerializeInternal(JsonWriter, Object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
|  +1.1% |   +3.56 MiB |         14.9% |   314 MiB → 318 MiB |   3,091 → 3,126 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +0.9% |  +3.449 MiB |         18.9% |   397 MiB → 401 MiB |   3,908 → 3,942 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +0.9% |  +3.449 MiB |         18.9% |   397 MiB → 401 MiB |   3,908 → 3,942 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +0.9% |  +3.449 MiB |         18.9% |   397 MiB → 401 MiB |   3,908 → 3,942 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### Standard library

|  Change |        Delta |            % |                Size |       Samples | Function                                                                              | Location                                                            |
| ------: | -----------: | -----------: | ------------------: | ------------: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
|   +1.3% |   +2.129 MiB |         8.0% |   167 MiB → 170 MiB | 1,647 → 1,668 | `ToString()`                                                                          | `System.Text.StringBuilder`                                         |
|  +19.8% |   +1.728 MiB |  0.4% → 0.5% | 8.74 MiB → 10.5 MiB |      86 → 103 | `Write(String)`                                                                       | `System.IO.StringWriter`                                            |
|  +42.9% |   +1.525 MiB |         0.2% | 3.56 MiB → 5.08 MiB |       35 → 50 | `Append(String)`                                                                      | `System.Text.StringBuilder`                                         |
|  +48.3% |   +1.522 MiB |  0.1% → 0.2% | 3.15 MiB → 4.67 MiB |       31 → 46 | `Grow(int32)`                                                                         | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|   +0.7% |   +1.221 MiB |         8.4% |   178 MiB → 179 MiB | 1,747 → 1,759 | `AppendWithExpansion(wchar&, int32)`                                                  | `System.Text.StringBuilder`                                         |
|   +0.7% |   +1.221 MiB |         8.4% |   178 MiB → 179 MiB | 1,747 → 1,759 | `ExpandByABlock(int32)`                                                               | `System.Text.StringBuilder`                                         |
|  +74.8% |   +1.217 MiB |         0.1% | 1.63 MiB → 2.84 MiB |       16 → 28 | `Add(!0)`                                                                             | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  +10.8% |   +1.014 MiB |  0.4% → 0.5% | 9.36 MiB → 10.4 MiB |      92 → 102 | `.ctor(int32, int32)`                                                                 | `System.Text.StringBuilder`                                         |
|   +1.4% |   +1.011 MiB |         3.4% | 70.6 MiB → 71.6 MiB |     694 → 704 | `AddWithResize(!0)`                                                                   | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|   +1.4% |   +1.011 MiB |         3.4% | 70.6 MiB → 71.6 MiB |     694 → 704 | `set_Capacity(int32)`                                                                 | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|   +1.4% | +943.531 KiB |  3.2% → 3.3% | 68.2 MiB → 69.2 MiB |     671 → 680 | `System.Collections.IList.Add(Object)`                                                | ``System.Collections.Generic.List`1[System.__Canon]``               |
|   +0.6% | +939.015 KiB |  7.2% → 7.1% |             151 MiB | 1,481 → 1,490 | `Ctor(wchar[], int32, int32)`                                                         | `System.String`                                                     |
|   +1.0% | +839.585 KiB |         4.1% |   86.1 MiB → 87 MiB |     847 → 855 | `AddWithResize(!0)`                                                                   | ``System.Collections.Generic.List`1[System.__Canon]``               |
|   +1.0% | +839.585 KiB |         4.1% |   86.1 MiB → 87 MiB |     847 → 855 | `set_Capacity(int32)`                                                                 | ``System.Collections.Generic.List`1[System.__Canon]``               |
|  +20.9% | +414.218 KiB |         0.1% | 1.93 MiB → 2.34 MiB |       19 → 23 | `CreateInstance(Type, int32)`                                                         | `System.Array`                                                      |
|   +1.7% | +314.375 KiB |         0.9% | 18.6 MiB → 18.9 MiB |     183 → 186 | `Concat(String, String)`                                                              | `System.String`                                                     |
|     new | +207.351 KiB | 0.0% → <0.1% |       0 B → 207 KiB |         0 → 2 | `<get_Signature>g__LazyCreateSignature\|25_0()`                                       | `System.Reflection.RuntimeMethodInfo`                               |
| +114.9% | +131.687 KiB |        <0.1% |   115 KiB → 246 KiB |         1 → 2 | `AddEventDescriptor(EventMetadata[]&, String, EventAttribute, ParameterInfo[], bool)` | `System.Diagnostics.Tracing.EventSource`                            |
|     new | +106.218 KiB | 0.0% → <0.1% |       0 B → 106 KiB |         0 → 1 | `Add(!0)`                                                                             | ``System.Collections.Generic.HashSet`1[System.Char]``               |
|     new | +106.218 KiB | 0.0% → <0.1% |       0 B → 106 KiB |         0 → 1 | `AddIfNotPresent(!0, int32&)`                                                         | ``System.Collections.Generic.HashSet`1[System.Char]``               |

##### JIT

| Change |        Delta |           % |                Size |   Samples | Function               | Location       |
| -----: | -----------: | ----------: | ------------------: | --------: | ---------------------- | -------------- |
|    new |  +22.771 MiB | 0.0% → 1.1% |      0 B → 22.8 MiB |   0 → 224 | `GetRatio(Object)`     | `dynamicClass` |
|    new |  +20.029 MiB | 0.0% → 0.9% |        0 B → 20 MiB |   0 → 197 | `GetCount(Object)`     | `dynamicClass` |
|  +1.5% | +729.859 KiB |        2.3% | 48.6 MiB → 49.3 MiB | 478 → 485 | `CreateProfile.Node()` | `dynamicClass` |

##### Ours

| Change |       Delta |      % |                Size |         Samples | Function | Location          |
| -----: | ----------: | -----: | ------------------: | --------------: | -------- | ----------------- |
|  +1.1% | +22.141 MiB | 100.0% | 2.05 GiB → 2.08 GiB | 20,685 → 20,903 | `Main()` | `Profile.Program` |

#### Improvements

Functions with the largest decrease in bytes allocated within the function and its callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |        Delta |            % |                Size |   Samples | Function                                                                                                                                                  | Location                                                     |
| ------: | -----------: | -----------: | ------------------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |  -41.683 MiB |  2.0% → 0.0% |      41.7 MiB → 0 B |   410 → 0 | `GetValue(Object)`                                                                                                                                        | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
| removed |  -22.669 MiB |  1.1% → 0.0% |      22.7 MiB → 0 B |   223 → 0 | `lambda_method3(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass`                                               |
| removed |  -19.013 MiB |  0.9% → 0.0% |        19 MiB → 0 B |   187 → 0 | `lambda_method2(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass`                                               |
|   -2.4% | -626.695 KiB |         1.2% |   25.6 MiB → 25 MiB | 252 → 246 | ``Ctor(ReadOnlySpan`1<wchar>)``                                                                                                                           | `System.String`                                              |
|   -2.4% | -626.695 KiB |         1.2% |   25.6 MiB → 25 MiB | 252 → 246 | `FormatDouble(float64, String, NumberFormatInfo)`                                                                                                         | `System.Number`                                              |
|   -2.4% | -626.695 KiB |         1.2% |   25.6 MiB → 25 MiB | 252 → 246 | `ToString()`                                                                                                                                              | ``System.ReadOnlySpan`1[System.Char]``                       |
|   -1.6% | -624.609 KiB |         1.8% | 37.8 MiB → 37.2 MiB | 372 → 366 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                                                                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   -1.6% | -624.609 KiB |         1.8% | 37.8 MiB → 37.2 MiB | 372 → 366 | `CreateTemporaryCollection()`                                                                                                                             | `Newtonsoft.Json.Serialization.JsonArrayContract`            |
|   -4.2% | -517.507 KiB |  0.6% → 0.5% | 11.9 MiB → 11.4 MiB | 117 → 112 | `GetEnumerator()`                                                                                                                                         | `System.Array`                                               |
|   -0.9% | -416.421 KiB |         2.1% | 44.2 MiB → 43.8 MiB | 435 → 431 | `WriteValue(float64)`                                                                                                                                     | `Newtonsoft.Json.JsonTextWriter`                             |
|  -57.1% | -416.406 KiB |        <0.1% |   729 KiB → 312 KiB |     7 → 3 | `.ctor(JsonSerializer)`                                                                                                                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|   -4.2% | -416.406 KiB |  0.5% → 0.4% | 9.76 MiB → 9.35 MiB |   96 → 92 | ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()``                             | `dynamicClass`                                               |
|   -1.1% | -325.476 KiB |         1.4% | 29.5 MiB → 29.2 MiB | 290 → 287 | `SerializeObject(Object)`                                                                                                                                 | `Newtonsoft.Json.JsonConvert`                                |
|   -1.1% | -325.476 KiB |         1.4% | 29.5 MiB → 29.2 MiB | 290 → 287 | `SerializeObject(Object, Type, JsonSerializerSettings)`                                                                                                   | `Newtonsoft.Json.JsonConvert`                                |
|  -18.7% | -310.304 KiB |         0.1% | 1.62 MiB → 1.32 MiB |   16 → 13 | `ParseNumber(ReadType)`                                                                                                                                   | `Newtonsoft.Json.JsonTextReader`                             |
|  -21.3% | -310.304 KiB |         0.1% | 1.42 MiB → 1.12 MiB |   14 → 11 | `ReadAsDouble()`                                                                                                                                          | `Newtonsoft.Json.JsonTextReader`                             |
|   -0.7% | -208.203 KiB |         1.3% | 28.1 MiB → 27.9 MiB | 276 → 274 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass`                                               |
| removed | -208.203 KiB | <0.1% → 0.0% |       208 KiB → 0 B |     2 → 0 | `ReadAsInt32()`                                                                                                                                           | `Newtonsoft.Json.JsonTextReader`                             |
|   -0.4% | -207.492 KiB |         2.1% | 45.1 MiB → 44.9 MiB | 444 → 442 | `ParseReadNumber(ReadType, wchar, int32)`                                                                                                                 | `Newtonsoft.Json.JsonTextReader`                             |
|   -0.4% | -207.492 KiB |         2.1% | 45.1 MiB → 44.9 MiB | 444 → 442 | `ReadNumberValue(ReadType)`                                                                                                                               | `Newtonsoft.Json.JsonTextReader`                             |

##### Third-party

|  Change |        Delta |            % |                Size |   Samples | Function                                                | Location                                                                  |
| ------: | -----------: | -----------: | ------------------: | --------: | ------------------------------------------------------- | ------------------------------------------------------------------------- |
| removed |  -41.683 MiB |  2.0% → 0.0% |      41.7 MiB → 0 B |   410 → 0 | `GetValue(Object)`                                      | `Newtonsoft.Json.Serialization.ExpressionValueProvider`                   |
|   -1.6% | -624.609 KiB |         1.8% | 37.8 MiB → 37.2 MiB | 372 → 366 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`              |
|   -1.6% | -624.609 KiB |         1.8% | 37.8 MiB → 37.2 MiB | 372 → 366 | `CreateTemporaryCollection()`                           | `Newtonsoft.Json.Serialization.JsonArrayContract`                         |
|   -0.9% | -416.421 KiB |         2.1% | 44.2 MiB → 43.8 MiB | 435 → 431 | `WriteValue(float64)`                                   | `Newtonsoft.Json.JsonTextWriter`                                          |
|  -57.1% | -416.406 KiB |        <0.1% |   729 KiB → 312 KiB |     7 → 3 | `.ctor(JsonSerializer)`                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`              |
|   -1.1% | -325.476 KiB |         1.4% | 29.5 MiB → 29.2 MiB | 290 → 287 | `SerializeObject(Object)`                               | `Newtonsoft.Json.JsonConvert`                                             |
|   -1.1% | -325.476 KiB |         1.4% | 29.5 MiB → 29.2 MiB | 290 → 287 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert`                                             |
|  -18.7% | -310.304 KiB |         0.1% | 1.62 MiB → 1.32 MiB |   16 → 13 | `ParseNumber(ReadType)`                                 | `Newtonsoft.Json.JsonTextReader`                                          |
|  -21.3% | -310.304 KiB |         0.1% | 1.42 MiB → 1.12 MiB |   14 → 11 | `ReadAsDouble()`                                        | `Newtonsoft.Json.JsonTextReader`                                          |
| removed | -208.203 KiB | <0.1% → 0.0% |       208 KiB → 0 B |     2 → 0 | `ReadAsInt32()`                                         | `Newtonsoft.Json.JsonTextReader`                                          |
|   -0.4% | -207.492 KiB |         2.1% | 45.1 MiB → 44.9 MiB | 444 → 442 | `ParseReadNumber(ReadType, wchar, int32)`               | `Newtonsoft.Json.JsonTextReader`                                          |
|   -0.4% | -207.492 KiB |         2.1% | 45.1 MiB → 44.9 MiB | 444 → 442 | `ReadNumberValue(ReadType)`                             | `Newtonsoft.Json.JsonTextReader`                                          |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `GetAttribute(Object)`                                  | ``Newtonsoft.Json.Serialization.CachedAttributeGetter`1[System.__Canon]`` |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `GetAttribute(Object)`                                  | `Newtonsoft.Json.Serialization.JsonTypeReflector`                         |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `GetAttribute(Object, bool)`                            | `Newtonsoft.Json.Utilities.ReflectionUtils`                               |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `GetAttribute(Type)`                                    | `Newtonsoft.Json.Serialization.JsonTypeReflector`                         |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `GetAttributes(Object, Type, bool)`                     | `Newtonsoft.Json.Utilities.ReflectionUtils`                               |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `GetAttributes(Object, bool)`                           | `Newtonsoft.Json.Utilities.ReflectionUtils`                               |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `GetCachedAttribute(Object)`                            | `Newtonsoft.Json.Serialization.JsonTypeReflector`                         |
|   -1.7% |   -7.179 KiB |        <0.1% |   419 KiB → 412 KiB |         4 | `CreateContract(Type)`                                  | `Newtonsoft.Json.Serialization.DefaultContractResolver`                   |

##### Standard library

|  Change |        Delta |            % |                Size |   Samples | Function                                                                                                        | Location                                                                                |
| ------: | -----------: | -----------: | ------------------: | --------: | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
|   -2.4% | -626.695 KiB |         1.2% |   25.6 MiB → 25 MiB | 252 → 246 | ``Ctor(ReadOnlySpan`1<wchar>)``                                                                                 | `System.String`                                                                         |
|   -2.4% | -626.695 KiB |         1.2% |   25.6 MiB → 25 MiB | 252 → 246 | `FormatDouble(float64, String, NumberFormatInfo)`                                                               | `System.Number`                                                                         |
|   -2.4% | -626.695 KiB |         1.2% |   25.6 MiB → 25 MiB | 252 → 246 | `ToString()`                                                                                                    | ``System.ReadOnlySpan`1[System.Char]``                                                  |
|   -4.2% | -517.507 KiB |  0.6% → 0.5% | 11.9 MiB → 11.4 MiB | 117 → 112 | `GetEnumerator()`                                                                                               | `System.Array`                                                                          |
| removed | -117.882 KiB | <0.1% → 0.0% |       118 KiB → 0 B |     1 → 0 | `TrimEventDescriptors(EventMetadata[]&)`                                                                        | `System.Diagnostics.Tracing.EventSource`                                                |
|  -35.1% | -110.429 KiB |        <0.1% |   315 KiB → 204 KiB |     3 → 2 | `GetMethodCandidates(String, int32, BindingFlags, CallingConventions, Type[], bool)`                            | `System.RuntimeType`                                                                    |
|  -35.1% | -110.429 KiB |        <0.1% |   315 KiB → 204 KiB |     3 → 2 | `GetMethods(BindingFlags)`                                                                                      | `System.RuntimeType`                                                                    |
| removed | -104.882 KiB | <0.1% → 0.0% |       105 KiB → 0 B |     1 → 0 | `GetParameters(IRuntimeMethodInfo, MemberInfo, Signature, ParameterInfo&, bool)`                                | `System.Reflection.RuntimeParameterInfo`                                                |
| removed | -104.664 KiB | <0.1% → 0.0% |       105 KiB → 0 B |     1 → 0 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute`                                                     |
| removed | -104.664 KiB | <0.1% → 0.0% |       105 KiB → 0 B |     1 → 0 | `GetCustomAttribute(MemberInfo, Type, bool)`                                                                    | `System.Attribute`                                                                      |
| removed | -104.664 KiB | <0.1% → 0.0% |       105 KiB → 0 B |     1 → 0 | `GetCustomAttributeHelper(MemberInfo, Type, EventManifestOptions)`                                              | `System.Diagnostics.Tracing.EventSource`                                                |
| removed | -104.664 KiB | <0.1% → 0.0% |       105 KiB → 0 B |     1 → 0 | `GetCustomAttributeRecords(RuntimeModule, int32)`                                                               | `System.Reflection.RuntimeCustomAttributeData`                                          |
| removed | -104.664 KiB | <0.1% → 0.0% |       105 KiB → 0 B |     1 → 0 | `GetCustomAttributes(MemberInfo, Type, bool)`                                                                   | `System.Attribute`                                                                      |
| removed | -104.664 KiB | <0.1% → 0.0% |       105 KiB → 0 B |     1 → 0 | `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)`                                                     | `System.Reflection.CustomAttribute`                                                     |
| removed | -104.664 KiB | <0.1% → 0.0% |       105 KiB → 0 B |     1 → 0 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                                                 | `System.Reflection.CustomAttribute`                                                     |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)`                                                           | `System.Reflection.CustomAttribute`                                                     |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `GetGenericTypeDefinition()`                                                                                    | `System.RuntimeType`                                                                    |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `InitializeCache()`                                                                                             | `System.RuntimeType`                                                                    |
| removed | -104.101 KiB | <0.1% → 0.0% |       104 KiB → 0 B |     1 → 0 | `TranslateToManifestConvention(String, String)`                                                                 | `System.Diagnostics.Tracing.ManifestBuilder`                                            |
|   -1.7% |   -7.179 KiB |        <0.1% |   419 KiB → 412 KiB |         4 | ``GetOrAdd(!0, Func`2<!0, !1>)``                                                                                | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |

##### JIT

|  Change |        Delta |           % |                Size |   Samples | Function                                                                                                                                                  | Location       |
| ------: | -----------: | ----------: | ------------------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| removed |  -22.669 MiB | 1.1% → 0.0% |      22.7 MiB → 0 B |   223 → 0 | `lambda_method3(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass` |
| removed |  -19.013 MiB | 0.9% → 0.0% |        19 MiB → 0 B |   187 → 0 | `lambda_method2(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass` |
|   -4.2% | -416.406 KiB | 0.5% → 0.4% | 9.76 MiB → 9.35 MiB |   96 → 92 | ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()``                             | `dynamicClass` |
|   -0.7% | -208.203 KiB |        1.3% | 28.1 MiB → 27.9 MiB | 276 → 274 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass` |

#### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `GetValue(Object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`)

| Change |       Delta |            % |           Size | Samples | Caller                                                                                                                   | Location                                                     |
| -----: | ----------: | -----------: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|    new | +40.565 MiB | 0.0% → 94.8% | 0 B → 40.6 MiB | 0 → 399 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`             | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|    new |  +2.235 MiB |  0.0% → 5.2% | 0 B → 2.24 MiB |  0 → 22 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `GetRatio(Object)` (`dynamicClass`)

| Change |       Delta |             % |           Size | Samples | Caller             | Location                                             |
| -----: | ----------: | ------------: | -------------: | ------: | ------------------ | ---------------------------------------------------- |
|    new | +22.771 MiB | 0.0% → 100.0% | 0 B → 22.8 MiB | 0 → 224 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `GetCount(Object)` (`dynamicClass`)

| Change |       Delta |             % |         Size | Samples | Caller             | Location                                             |
| -----: | ----------: | ------------: | -----------: | ------: | ------------------ | ---------------------------------------------------- |
|    new | +20.029 MiB | 0.0% → 100.0% | 0 B → 20 MiB | 0 → 197 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

| Change |        Delta |     % |                Size |         Samples | Caller                                              | Location                      |
| -----: | -----------: | ----: | ------------------: | --------------: | --------------------------------------------------- | ----------------------------- |
|  +1.1% |  +12.912 MiB | 96.9% | 1.13 GiB → 1.14 GiB | 11,400 → 11,527 | `Main()`                                            | `Profile.Program`             |
|  +0.5% | +204.742 KiB |  3.1% | 37.5 MiB → 37.7 MiB |       369 → 371 | `DeserializeObject(String, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change |       Delta |             % |                Size |       Samples | Caller                                                    | Location                         |
| -----: | ----------: | ------------: | ------------------: | ------------: | --------------------------------------------------------- | -------------------------------- |
|  +1.0% | +10.375 MiB | 94.0% → 93.9% | 995 MiB → 1,006 MiB | 9,789 → 9,891 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert`    |
|  +2.9% |  +1.822 MiB |   6.0% → 6.1% | 63.7 MiB → 65.6 MiB |     627 → 645 | `Deserialize(JsonReader, Type)`                           | `Newtonsoft.Json.JsonSerializer` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |       Delta |      % |                Size |         Samples | Caller                                  | Location                         |
| -----: | ----------: | -----: | ------------------: | --------------: | --------------------------------------- | -------------------------------- |
|  +1.1% | +11.383 MiB | 100.0% | 1.02 GiB → 1.03 GiB | 10,259 → 10,371 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

| Change |      Delta |     % |                Size |       Samples | Caller                                                                         | Location                                                     |
| -----: | ---------: | ----: | ------------------: | ------------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|  +1.1% | +6.704 MiB | 74.9% |   625 MiB → 632 MiB | 6,149 → 6,215 | `Deserialize(JsonReader, Type, bool)`                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +1.3% | +1.622 MiB | 15.4% |   128 MiB → 130 MiB | 1,262 → 1,278 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +1.6% | +1.323 MiB |  9.7% | 80.7 MiB → 82.1 MiB |     794 → 807 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

| Change |        Delta |             % |              Size |       Samples | Caller                                                  | Location                      |
| -----: | -----------: | ------------: | ----------------: | ------------: | ------------------------------------------------------- | ----------------------------- |
|  +1.3% |   +8.841 MiB | 96.0% → 96.1% | 656 MiB → 665 MiB | 6,450 → 6,537 | `Main()`                                                | `Profile.Program`             |
|  -0.8% | -220.375 KiB |   4.0% → 3.9% | 27 MiB → 26.8 MiB |     266 → 264 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

| Change |      Delta |             % |                Size |       Samples | Caller                            | Location                     |
| -----: | ---------: | ------------: | ------------------: | ------------: | --------------------------------- | ---------------------------- |
| +29.0% | +4.975 MiB |   2.7% → 3.5% | 17.2 MiB → 22.2 MiB |     169 → 218 | `ReadAndMoveToContent()`          | `Newtonsoft.Json.JsonReader` |
|  +0.4% | +2.337 MiB | 97.3% → 96.5% |   609 MiB → 611 MiB | 5,990 → 6,013 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`)

| Change |        Delta |             % |                Size |       Samples | Caller                | Location                         |
| -----: | -----------: | ------------: | ------------------: | ------------: | --------------------- | -------------------------------- |
| +27.7% |   +4.468 MiB |   2.6% → 3.3% | 16.2 MiB → 20.6 MiB |     159 → 203 | `EnsureBuffer()`      | `Newtonsoft.Json.JsonTextReader` |
|  +0.4% |   +2.236 MiB | 97.3% → 96.6% |   609 MiB → 611 MiB | 5,990 → 6,012 | `Read()`              | `Newtonsoft.Json.JsonTextReader` |
| +57.1% | +416.406 KiB |   0.1% → 0.2% |  729 KiB → 1.12 MiB |        7 → 11 | `EnsureWriteBuffer()` | `Newtonsoft.Json.JsonTextWriter` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |      Delta |      % |              Size |       Samples | Caller                                                                                                    | Location                                                     |
| -----: | ---------: | -----: | ----------------: | ------------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.3% | +5.082 MiB | 100.0% | 401 MiB → 406 MiB | 3,942 → 3,992 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadAndMoveToContent()` (`Newtonsoft.Json.JsonReader`)

| Change |      Delta |      % |                Size |   Samples | Caller                            | Location                     |
| -----: | ---------: | -----: | ------------------: | --------: | --------------------------------- | ---------------------------- |
| +29.0% | +4.975 MiB | 100.0% | 17.2 MiB → 22.2 MiB | 169 → 218 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |      Delta |      % |              Size |       Samples | Caller                                                                                                           | Location                                                     |
| -----: | ---------: | -----: | ----------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.1% | +4.679 MiB | 100.0% | 418 MiB → 423 MiB | 4,110 → 4,156 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |      Delta |             % |                Size |       Samples | Caller                                                                                                   | Location                                                     |
| -----: | ---------: | ------------: | ------------------: | ------------: | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.1% | +4.679 MiB |        100.0% |   418 MiB → 423 MiB | 4,110 → 4,156 | `Deserialize(JsonReader, Type, bool)`                                                                    | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +22.5% |  +2.54 MiB |   2.7% → 3.3% | 11.3 MiB → 13.8 MiB |     111 → 136 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +1.4% | +2.538 MiB | 43.5% → 43.6% |   182 MiB → 184 MiB | 1,788 → 1,813 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +0.3% |  +1.02 MiB | 72.5% → 71.9% |   303 MiB → 304 MiB | 2,980 → 2,990 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `EnsureBuffer()` (`Newtonsoft.Json.JsonTextReader`)

| Change |      Delta |      % |                Size |   Samples | Caller   | Location                         |
| -----: | ---------: | -----: | ------------------: | --------: | -------- | -------------------------------- |
| +27.7% | +4.468 MiB | 100.0% | 16.2 MiB → 20.6 MiB | 159 → 203 | `Read()` | `Newtonsoft.Json.JsonTextReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |      Delta |      % |              Size |       Samples | Caller                                                                     | Location                                                     |
| -----: | ---------: | -----: | ----------------: | ------------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.6% | +4.374 MiB | 100.0% | 266 MiB → 270 MiB | 2,616 → 2,659 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change |      Delta |      % |                Size |   Samples | Caller                                                  | Location                      |
| -----: | ---------: | -----: | ------------------: | --------: | ------------------------------------------------------- | ----------------------------- |
| +17.4% | +4.162 MiB | 100.0% | 23.9 MiB → 28.1 MiB | 235 → 276 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert` |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change |        Delta |             % |                Size |       Samples | Caller                                                  | Location                         |
| -----: | -----------: | ------------: | ------------------: | ------------: | ------------------------------------------------------- | -------------------------------- |
| +17.4% |   +4.162 MiB |   5.5% → 6.4% | 23.9 MiB → 28.1 MiB |     235 → 276 | `Serialize(JsonWriter, Object, Type)`                   | `Newtonsoft.Json.JsonSerializer` |
|    ~0% | -207.976 KiB | 94.5% → 93.6% |             407 MiB | 4,005 → 4,003 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`    |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |     Delta |      % |              Size |       Samples | Caller                                                                                                           | Location                                                     |
| -----: | --------: | -----: | ----------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.1% | +3.56 MiB | 100.0% | 314 MiB → 318 MiB | 3,091 → 3,126 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |      Delta |      % |              Size |       Samples | Caller                                        | Location                         |
| -----: | ---------: | -----: | ----------------: | ------------: | --------------------------------------------- | -------------------------------- |
|  +0.9% | +3.449 MiB | 100.0% | 397 MiB → 401 MiB | 3,908 → 3,942 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |      Delta |      % |              Size |       Samples | Caller                                                                                                | Location                                                     |
| -----: | ---------: | -----: | ----------------: | ------------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +0.9% | +3.449 MiB | 100.0% | 397 MiB → 401 MiB | 3,908 → 3,942 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |      Delta |             % |              Size |       Samples | Caller                                                                                                         | Location                                                     |
| -----: | ---------: | ------------: | ----------------: | ------------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.0% | +3.559 MiB | 92.0% → 92.1% | 366 MiB → 369 MiB | 3,595 → 3,630 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +0.9% | +3.449 MiB |        100.0% | 397 MiB → 401 MiB | 3,908 → 3,942 | `Serialize(JsonWriter, Object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +1.2% | +3.053 MiB | 64.7% → 64.9% | 257 MiB → 260 MiB | 2,528 → 2,558 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ToString()` (`System.Text.StringBuilder`)

|  Change |        Delta |             % |                Size |       Samples | Caller                                                  | Location                                     |
| ------: | -----------: | ------------: | ------------------: | ------------: | ------------------------------------------------------- | -------------------------------------------- |
|  +15.8% |   +1.521 MiB |   5.8% → 6.6% | 9.66 MiB → 11.2 MiB |      95 → 110 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`                |
|   +0.4% | +726.046 KiB | 94.2% → 93.4% |             158 MiB | 1,551 → 1,558 | `Main()`                                                | `Profile.Program`                            |
| removed | -104.101 KiB |   0.1% → 0.0% |       104 KiB → 0 B |         1 → 0 | `TranslateToManifestConvention(String, String)`         | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `Write(String)` (`System.IO.StringWriter`)

| Change |        Delta |             % |                Size | Samples | Caller                                  | Location                         |
| -----: | -----------: | ------------: | ------------------: | ------: | --------------------------------------- | -------------------------------- |
| +18.2% |   +1.015 MiB | 64.0% → 63.1% | 5.59 MiB → 6.61 MiB | 55 → 65 | `WriteValueInternal(String, JsonToken)` | `Newtonsoft.Json.JsonTextWriter` |
| +22.6% | +730.242 KiB | 36.0% → 36.9% | 3.15 MiB → 3.87 MiB | 31 → 38 | `WriteNull()`                           | `Newtonsoft.Json.JsonTextWriter` |

##### `Append(String)` (`System.Text.StringBuilder`)

| Change |      Delta |      % |                Size | Samples | Caller          | Location                 |
| -----: | ---------: | -----: | ------------------: | ------: | --------------- | ------------------------ |
| +42.9% | +1.525 MiB | 100.0% | 3.56 MiB → 5.08 MiB | 35 → 50 | `Write(String)` | `System.IO.StringWriter` |

##### `Grow(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

| Change |      Delta |      % |                Size | Samples | Caller              | Location                                                            |
| -----: | ---------: | -----: | ------------------: | ------: | ------------------- | ------------------------------------------------------------------- |
| +48.3% | +1.522 MiB | 100.0% | 3.15 MiB → 4.67 MiB | 31 → 46 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `AppendWithExpansion(wchar&, int32)` (`System.Text.StringBuilder`)

| Change |        Delta |             % |                Size |       Samples | Caller           | Location                         |
| -----: | -----------: | ------------: | ------------------: | ------------: | ---------------- | -------------------------------- |
| +42.9% |   +1.525 MiB |   2.0% → 2.8% | 3.56 MiB → 5.08 MiB |       35 → 50 | `Append(String)` | `System.Text.StringBuilder`      |
|  -0.3% | -518.554 KiB | 95.1% → 94.1% |   169 MiB → 168 MiB | 1,661 → 1,656 | `WriteNull()`    | `Newtonsoft.Json.JsonTextWriter` |
|  +3.9% | +207.617 KiB |   2.9% → 3.0% | 5.19 MiB → 5.39 MiB |       51 → 53 | `Write(String)`  | `System.IO.StringWriter`         |

##### `ExpandByABlock(int32)` (`System.Text.StringBuilder`)

| Change |      Delta |      % |              Size |       Samples | Caller                               | Location                    |
| -----: | ---------: | -----: | ----------------: | ------------: | ------------------------------------ | --------------------------- |
|  +0.7% | +1.221 MiB | 100.0% | 178 MiB → 179 MiB | 1,747 → 1,759 | `AppendWithExpansion(wchar&, int32)` | `System.Text.StringBuilder` |

##### `Add(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|  Change |        Delta |             % |                Size | Samples | Caller                    | Location                     |
| ------: | -----------: | ------------: | ------------------: | ------: | ------------------------- | ---------------------------- |
| +116.5% |  +727.71 KiB | 37.5% → 46.4% |  625 KiB → 1.32 MiB |  6 → 13 | `Push(JsonContainerType)` | `Newtonsoft.Json.JsonReader` |
|  +49.8% | +518.695 KiB | 62.5% → 53.6% | 1.02 MiB → 1.52 MiB | 10 → 15 | `Push(JsonContainerType)` | `Newtonsoft.Json.JsonWriter` |

##### `.ctor(int32, int32)` (`System.Text.StringBuilder`)

| Change |      Delta |      % |                Size |  Samples | Caller                                                  | Location                      |
| -----: | ---------: | -----: | ------------------: | -------: | ------------------------------------------------------- | ----------------------------- |
| +10.8% | +1.014 MiB | 100.0% | 9.36 MiB → 10.4 MiB | 92 → 102 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

| Change |        Delta |             % |                Size |   Samples | Caller                                                                                                         | Location                                                            |
| -----: | -----------: | ------------: | ------------------: | --------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| +74.8% |   +1.217 MiB |   2.3% → 4.0% | 1.63 MiB → 2.84 MiB |   16 → 28 | `Add(!0)`                                                                                                      | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  -0.6% | -209.937 KiB | 49.9% → 48.9% |   35.2 MiB → 35 MiB | 346 → 344 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`        |
|    ~0% |   -1.078 KiB | 47.5% → 46.9% |            33.6 MiB |       330 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonReader`                                        |

##### `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

| Change |       Delta |             % |                Size |   Samples | Caller              | Location                                                            |
| -----: | ----------: | ------------: | ------------------: | --------: | ------------------- | ------------------------------------------------------------------- |
| +48.3% |  +1.522 MiB |   4.5% → 6.5% | 3.15 MiB → 4.67 MiB |   31 → 46 | `Grow(int32)`       | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  -0.8% | -523.32 KiB | 95.5% → 93.5% | 67.4 MiB → 66.9 MiB | 663 → 658 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `System.Collections.IList.Add(Object)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change |        Delta |      % |                Size |   Samples | Caller                                                                     | Location                                                     |
| -----: | -----------: | -----: | ------------------: | --------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.4% | +943.531 KiB | 100.0% | 68.2 MiB → 69.2 MiB | 671 → 680 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Ctor(wchar[], int32, int32)` (`System.String`)

| Change |        Delta |             % |                Size |       Samples | Caller                                    | Location                                    |
| -----: | -----------: | ------------: | ------------------: | ------------: | ----------------------------------------- | ------------------------------------------- |
|  +0.7% | +835.359 KiB | 76.9% → 77.0% |   116 MiB → 117 MiB | 1,139 → 1,147 | `ParseReadString(wchar, ReadType)`        | `Newtonsoft.Json.JsonTextReader`            |
| +17.4% | +833.945 KiB |   3.1% → 3.6% | 4.68 MiB → 5.49 MiB |       46 → 54 | `ToString()`                              | `Newtonsoft.Json.Utilities.StringReference` |
|  -2.4% | -730.289 KiB | 20.0% → 19.4% | 30.1 MiB → 29.4 MiB |     296 → 289 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader`            |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change |        Delta |             % |                Size |   Samples | Caller                                                                                                       | Location                                                     |
| -----: | -----------: | ------------: | ------------------: | --------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|  +1.4% | +943.531 KiB | 79.2% → 79.5% | 68.2 MiB → 69.2 MiB | 671 → 680 | `System.Collections.IList.Add(Object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  -0.6% | -103.945 KiB | 20.8% → 20.5% | 17.9 MiB → 17.8 MiB | 176 → 175 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `set_Capacity(int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change |        Delta |      % |              Size |   Samples | Caller              | Location                                              |
| -----: | -----------: | -----: | ----------------: | --------: | ------------------- | ----------------------------------------------------- |
|  +1.0% | +839.585 KiB | 100.0% | 86.1 MiB → 87 MiB | 847 → 855 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `CreateInstance(Type, int32)` (`System.Array`)

| Change |        Delta |      % |                Size | Samples | Caller                                                                     | Location                                                     |
| -----: | -----------: | -----: | ------------------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +20.9% | +414.218 KiB | 100.0% | 1.93 MiB → 2.34 MiB | 19 → 23 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Concat(String, String)` (`System.String`)

| Change |        Delta |           % |               Size | Samples | Caller                                | Location                                     |
| -----: | -----------: | ----------: | -----------------: | ------: | ------------------------------------- | -------------------------------------------- |
| +25.2% | +210.273 KiB | 4.4% → 5.4% | 833 KiB → 1.02 MiB |  8 → 10 | `EnsureDecimalPlace(float64, String)` | `Newtonsoft.Json.JsonConvert`                |
|    new | +104.101 KiB | 0.0% → 0.5% |      0 B → 104 KiB |   0 → 1 | `EndEvent()`                          | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `<get_Signature>g__LazyCreateSignature|25_0()` (`System.Reflection.RuntimeMethodInfo`)

| Change |        Delta |             % |          Size | Samples | Caller                       | Location                              |
| -----: | -----------: | ------------: | ------------: | ------: | ---------------------------- | ------------------------------------- |
|    new | +207.351 KiB | 0.0% → 100.0% | 0 B → 207 KiB |   0 → 2 | `FetchNonReturnParameters()` | `System.Reflection.RuntimeMethodInfo` |

##### `AddEventDescriptor(EventMetadata[]&, String, EventAttribute, ParameterInfo[], bool)` (`System.Diagnostics.Tracing.EventSource`)

|  Change |        Delta |      % |              Size | Samples | Caller                                                                          | Location                                 |
| ------: | -----------: | -----: | ----------------: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| +114.9% | +131.687 KiB | 100.0% | 115 KiB → 246 KiB |   1 → 2 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `Add(!0)` (``System.Collections.Generic.HashSet`1[System.Char]``)

| Change |        Delta |             % |          Size | Samples | Caller      | Location                                                |
| -----: | -----------: | ------------: | ------------: | ------: | ----------- | ------------------------------------------------------- |
|    new | +106.218 KiB | 0.0% → 100.0% | 0 B → 106 KiB |   0 → 1 | `GetNext()` | ``System.Linq.Enumerable+UnionIterator`1[System.Char]`` |

##### `AddIfNotPresent(!0, int32&)` (``System.Collections.Generic.HashSet`1[System.Char]``)

| Change |        Delta |             % |          Size | Samples | Caller    | Location                                              |
| -----: | -----------: | ------------: | ------------: | ------: | --------- | ----------------------------------------------------- |
|    new | +106.218 KiB | 0.0% → 100.0% | 0 B → 106 KiB |   0 → 1 | `Add(!0)` | ``System.Collections.Generic.HashSet`1[System.Char]`` |

##### `CreateProfile.Node()` (`dynamicClass`)

| Change |        Delta |             % |              Size |   Samples | Caller                                                                                                    | Location                                                     |
| -----: | -----------: | ------------: | ----------------: | --------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.5% | +728.859 KiB | 95.2% → 95.3% | 46.3 MiB → 47 MiB | 455 → 462 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|    ~0% |       +1 KiB |   4.8% → 4.7% |          2.34 MiB |        23 | `CreateNewObject(JsonReader, JsonObjectContract, JsonProperty, JsonProperty, String, bool&)`              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `GetValue(Object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`)

|  Change |       Delta |            % |           Size | Samples | Caller                                                                                                                   | Location                                                     |
| ------: | ----------: | -----------: | -------------: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| removed | -39.549 MiB | 94.9% → 0.0% | 39.5 MiB → 0 B | 389 → 0 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`             | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| removed |  -2.134 MiB |  5.1% → 0.0% | 2.13 MiB → 0 B |  21 → 0 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `lambda_method3(pMT: 0x10de2a660, Object)` (`dynamicClass`)

|  Change |       Delta |             % |           Size | Samples | Caller             | Location                                                |
| ------: | ----------: | ------------: | -------------: | ------: | ------------------ | ------------------------------------------------------- |
| removed | -22.669 MiB | 100.0% → 0.0% | 22.7 MiB → 0 B | 223 → 0 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `lambda_method2(pMT: 0x10de2a660, Object)` (`dynamicClass`)

|  Change |       Delta |             % |         Size | Samples | Caller             | Location                                                |
| ------: | ----------: | ------------: | -----------: | ------: | ------------------ | ------------------------------------------------------- |
| removed | -19.013 MiB | 100.0% → 0.0% | 19 MiB → 0 B | 187 → 0 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### ``Ctor(ReadOnlySpan`1<wchar>)`` (`System.String`)

| Change |        Delta |      % |              Size |   Samples | Caller       | Location                               |
| -----: | -----------: | -----: | ----------------: | --------: | ------------ | -------------------------------------- |
|  -2.4% | -626.695 KiB | 100.0% | 25.6 MiB → 25 MiB | 252 → 246 | `ToString()` | ``System.ReadOnlySpan`1[System.Char]`` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

| Change |       Delta |             % |                Size |   Samples | Caller                                                | Location                         |
| -----: | ----------: | ------------: | ------------------: | --------: | ----------------------------------------------------- | -------------------------------- |
|  -4.1% |  -1.016 MiB | 96.4% → 94.7% | 24.7 MiB → 23.7 MiB | 243 → 233 | `WriteValue(float64)`                                 | `Newtonsoft.Json.JsonTextWriter` |
| +44.2% | +414.32 KiB |   3.6% → 5.3% |  938 KiB → 1.32 MiB |    9 → 13 | `ToString(float64, FloatFormatHandling, wchar, bool)` | `Newtonsoft.Json.JsonConvert`    |

##### `ToString()` (``System.ReadOnlySpan`1[System.Char]``)

| Change |        Delta |      % |              Size |   Samples | Caller                                            | Location        |
| -----: | -----------: | -----: | ----------------: | --------: | ------------------------------------------------- | --------------- |
|  -2.4% | -626.695 KiB | 100.0% | 25.6 MiB → 25 MiB | 252 → 246 | `FormatDouble(float64, String, NumberFormatInfo)` | `System.Number` |

##### `CreateNewList(JsonReader, JsonArrayContract, bool&)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |        Delta |      % |                Size |   Samples | Caller                                                                     | Location                                                     |
| -----: | -----------: | -----: | ------------------: | --------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -1.6% | -624.609 KiB | 100.0% | 37.8 MiB → 37.2 MiB | 372 → 366 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateTemporaryCollection()` (`Newtonsoft.Json.Serialization.JsonArrayContract`)

| Change |        Delta |      % |                Size |   Samples | Caller                                                | Location                                                     |
| -----: | -----------: | -----: | ------------------: | --------: | ----------------------------------------------------- | ------------------------------------------------------------ |
|  -1.6% | -624.609 KiB | 100.0% | 37.8 MiB → 37.2 MiB | 372 → 366 | `CreateNewList(JsonReader, JsonArrayContract, bool&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `GetEnumerator()` (`System.Array`)

| Change |        Delta |      % |                Size |   Samples | Caller                                                                                                         | Location                                                     |
| -----: | -----------: | -----: | ------------------: | --------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  -4.2% | -517.507 KiB | 100.0% | 11.9 MiB → 11.4 MiB | 117 → 112 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`)

| Change |        Delta |      % |                Size |   Samples | Caller                                              | Location                     |
| -----: | -----------: | -----: | ------------------: | --------: | --------------------------------------------------- | ---------------------------- |
|  -0.9% | -416.421 KiB | 100.0% | 44.2 MiB → 43.8 MiB | 435 → 431 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` | `Newtonsoft.Json.JsonWriter` |

##### `.ctor(JsonSerializer)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |        Delta |      % |              Size | Samples | Caller                                        | Location                         |
| -----: | -----------: | -----: | ----------------: | ------: | --------------------------------------------- | -------------------------------- |
| -57.1% | -416.406 KiB | 100.0% | 729 KiB → 312 KiB |   7 → 3 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()`` (`dynamicClass`)

| Change |        Delta |      % |                Size | Samples | Caller                        | Location                                          |
| -----: | -----------: | -----: | ------------------: | ------: | ----------------------------- | ------------------------------------------------- |
|  -4.2% | -416.406 KiB | 100.0% | 9.76 MiB → 9.35 MiB | 96 → 92 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### `SerializeObject(Object)` (`Newtonsoft.Json.JsonConvert`)

| Change |        Delta |      % |                Size |   Samples | Caller   | Location          |
| -----: | -----------: | -----: | ------------------: | --------: | -------- | ----------------- |
|  -1.1% | -325.476 KiB | 100.0% | 29.5 MiB → 29.2 MiB | 290 → 287 | `Main()` | `Profile.Program` |

##### `SerializeObject(Object, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

| Change |        Delta |      % |                Size |   Samples | Caller                    | Location                      |
| -----: | -----------: | -----: | ------------------: | --------: | ------------------------- | ----------------------------- |
|  -1.1% | -325.476 KiB | 100.0% | 29.5 MiB → 29.2 MiB | 290 → 287 | `SerializeObject(Object)` | `Newtonsoft.Json.JsonConvert` |

##### `ParseNumber(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

| Change |        Delta |      % |                Size | Samples | Caller                      | Location                         |
| -----: | -----------: | -----: | ------------------: | ------: | --------------------------- | -------------------------------- |
| -18.7% | -310.304 KiB | 100.0% | 1.62 MiB → 1.32 MiB | 16 → 13 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadAsDouble()` (`Newtonsoft.Json.JsonTextReader`)

| Change |        Delta |      % |                Size | Samples | Caller                            | Location                     |
| -----: | -----------: | -----: | ------------------: | ------: | --------------------------------- | ---------------------------- |
| -21.3% | -310.304 KiB | 100.0% | 1.42 MiB → 1.12 MiB | 14 → 11 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` (`dynamicClass`)

| Change |        Delta |      % |                Size |   Samples | Caller                        | Location                                          |
| -----: | -----------: | -----: | ------------------: | --------: | ----------------------------- | ------------------------------------------------- |
|  -0.7% | -208.203 KiB | 100.0% | 28.1 MiB → 27.9 MiB | 276 → 274 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`)

|  Change |        Delta |             % |          Size | Samples | Caller                            | Location                     |
| ------: | -----------: | ------------: | ------------: | ------: | --------------------------------- | ---------------------------- |
| removed | -208.203 KiB | 100.0% → 0.0% | 208 KiB → 0 B |   2 → 0 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`)

| Change |        Delta |             % |                Size |   Samples | Caller                      | Location                         |
| -----: | -----------: | ------------: | ------------------: | --------: | --------------------------- | -------------------------------- |
| -18.7% | -310.304 KiB |   3.6% → 2.9% | 1.62 MiB → 1.32 MiB |   16 → 13 | `ParseNumber(ReadType)`     | `Newtonsoft.Json.JsonTextReader` |
|  +0.2% | +102.812 KiB | 96.4% → 97.1% | 43.5 MiB → 43.6 MiB | 428 → 429 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|  Change |        Delta |             % |                Size |   Samples | Caller                            | Location                         |
| ------: | -----------: | ------------: | ------------------: | --------: | --------------------------------- | -------------------------------- |
|   +0.7% | +311.015 KiB | 96.4% → 97.5% | 43.5 MiB → 43.8 MiB | 428 → 431 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |
|  -21.3% | -310.304 KiB |   3.1% → 2.5% | 1.42 MiB → 1.12 MiB |   14 → 11 | `ReadAsDouble()`                  | `Newtonsoft.Json.JsonTextReader` |
| removed | -208.203 KiB |   0.5% → 0.0% |       208 KiB → 0 B |     2 → 0 | `ReadAsInt32()`                   | `Newtonsoft.Json.JsonTextReader` |

##### `GetAttribute(Object)` (``Newtonsoft.Json.Serialization.CachedAttributeGetter`1[System.__Canon]``)

|  Change |        Delta |             % |          Size | Samples | Caller                       | Location                                          |
| ------: | -----------: | ------------: | ------------: | ------: | ---------------------------- | ------------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetCachedAttribute(Object)` | `Newtonsoft.Json.Serialization.JsonTypeReflector` |

##### `GetAttribute(Object)` (`Newtonsoft.Json.Serialization.JsonTypeReflector`)

|  Change |        Delta |             % |          Size | Samples | Caller                           | Location                                                                                |
| ------: | -----------: | ------------: | ------------: | ------: | -------------------------------- | --------------------------------------------------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | ``GetOrAdd(!0, Func`2<!0, !1>)`` | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |

##### `GetAttribute(Object, bool)` (`Newtonsoft.Json.Utilities.ReflectionUtils`)

|  Change |        Delta |             % |          Size | Samples | Caller               | Location                                          |
| ------: | -----------: | ------------: | ------------: | ------: | -------------------- | ------------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetAttribute(Type)` | `Newtonsoft.Json.Serialization.JsonTypeReflector` |

##### `GetAttribute(Type)` (`Newtonsoft.Json.Serialization.JsonTypeReflector`)

|  Change |        Delta |             % |          Size | Samples | Caller                 | Location                                          |
| ------: | -----------: | ------------: | ------------: | ------: | ---------------------- | ------------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetAttribute(Object)` | `Newtonsoft.Json.Serialization.JsonTypeReflector` |

##### `GetAttributes(Object, Type, bool)` (`Newtonsoft.Json.Utilities.ReflectionUtils`)

|  Change |        Delta |             % |          Size | Samples | Caller                        | Location                                    |
| ------: | -----------: | ------------: | ------------: | ------: | ----------------------------- | ------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetAttributes(Object, bool)` | `Newtonsoft.Json.Utilities.ReflectionUtils` |

##### `GetAttributes(Object, bool)` (`Newtonsoft.Json.Utilities.ReflectionUtils`)

|  Change |        Delta |             % |          Size | Samples | Caller                       | Location                                    |
| ------: | -----------: | ------------: | ------------: | ------: | ---------------------------- | ------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetAttribute(Object, bool)` | `Newtonsoft.Json.Utilities.ReflectionUtils` |

##### `GetCachedAttribute(Object)` (`Newtonsoft.Json.Serialization.JsonTypeReflector`)

|  Change |        Delta |             % |          Size | Samples | Caller                             | Location                                                |
| ------: | -----------: | ------------: | ------------: | ------: | ---------------------------------- | ------------------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `InitializeContract(JsonContract)` | `Newtonsoft.Json.Serialization.DefaultContractResolver` |

##### `CreateContract(Type)` (`Newtonsoft.Json.Serialization.DefaultContractResolver`)

| Change |      Delta |      % |              Size | Samples | Caller                           | Location                                                                                |
| -----: | ---------: | -----: | ----------------: | ------: | -------------------------------- | --------------------------------------------------------------------------------------- |
|  -1.7% | -7.179 KiB | 100.0% | 419 KiB → 412 KiB |       4 | ``GetOrAdd(!0, Func`2<!0, !1>)`` | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |

##### `TrimEventDescriptors(EventMetadata[]&)` (`System.Diagnostics.Tracing.EventSource`)

|  Change |        Delta |             % |          Size | Samples | Caller                                                                          | Location                                 |
| ------: | -----------: | ------------: | ------------: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| removed | -117.882 KiB | 100.0% → 0.0% | 118 KiB → 0 B |   1 → 0 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `GetMethodCandidates(String, int32, BindingFlags, CallingConventions, Type[], bool)` (`System.RuntimeType`)

| Change |        Delta |      % |              Size | Samples | Caller                     | Location             |
| -----: | -----------: | -----: | ----------------: | ------: | -------------------------- | -------------------- |
| -35.1% | -110.429 KiB | 100.0% | 315 KiB → 204 KiB |   3 → 2 | `GetMethods(BindingFlags)` | `System.RuntimeType` |

##### `GetMethods(BindingFlags)` (`System.RuntimeType`)

| Change |        Delta |      % |              Size | Samples | Caller                                                                                                                                                                                                   | Location                                                |
| -----: | -----------: | -----: | ----------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| -35.1% | -110.429 KiB | 100.0% | 315 KiB → 204 KiB |   3 → 2 | ``GetCallbackMethodsForType(Type, List`1<SerializationCallback>&, List`1<SerializationCallback>&, List`1<SerializationCallback>&, List`1<SerializationCallback>&, List`1<SerializationErrorCallback>&)`` | `Newtonsoft.Json.Serialization.DefaultContractResolver` |

##### `GetParameters(IRuntimeMethodInfo, MemberInfo, Signature, ParameterInfo&, bool)` (`System.Reflection.RuntimeParameterInfo`)

|  Change |        Delta |             % |          Size | Samples | Caller                       | Location                              |
| ------: | -----------: | ------------: | ------------: | ------: | ---------------------------- | ------------------------------------- |
| removed | -104.882 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `FetchNonReturnParameters()` | `System.Reflection.RuntimeMethodInfo` |

##### ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`)

|  Change |        Delta |             % |          Size | Samples | Caller                                                          | Location                            |
| ------: | -----------: | ------------: | ------------: | ------: | --------------------------------------------------------------- | ----------------------------------- |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttribute(MemberInfo, Type, bool)` (`System.Attribute`)

|  Change |        Delta |             % |          Size | Samples | Caller                                                             | Location                                 |
| ------: | -----------: | ------------: | ------------: | ------: | ------------------------------------------------------------------ | ---------------------------------------- |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `GetCustomAttributeHelper(MemberInfo, Type, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `GetCustomAttributeHelper(MemberInfo, Type, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`)

|  Change |        Delta |             % |          Size | Samples | Caller                                                                          | Location                                 |
| ------: | -----------: | ------------: | ------------: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `GetCustomAttributeRecords(RuntimeModule, int32)` (`System.Reflection.RuntimeCustomAttributeData`)

|  Change |        Delta |             % |          Size | Samples | Caller                                                                                                          | Location                            |
| ------: | -----------: | ------------: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(MemberInfo, Type, bool)` (`System.Attribute`)

|  Change |        Delta |             % |          Size | Samples | Caller                                       | Location           |
| ------: | -----------: | ------------: | ------------: | ------: | -------------------------------------------- | ------------------ |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `GetCustomAttribute(MemberInfo, Type, bool)` | `System.Attribute` |

##### `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|  Change |        Delta |             % |          Size | Samples | Caller                                        | Location           |
| ------: | -----------: | ------------: | ------------: | ------: | --------------------------------------------- | ------------------ |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `GetCustomAttributes(MemberInfo, Type, bool)` | `System.Attribute` |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

|  Change |        Delta |             % |          Size | Samples | Caller                                                      | Location                            |
| ------: | -----------: | ------------: | ------------: | ------: | ----------------------------------------------------------- | ----------------------------------- |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(RuntimeType, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|  Change |        Delta |             % |          Size | Samples | Caller                              | Location                                    |
| ------: | -----------: | ------------: | ------------: | ------: | ----------------------------------- | ------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetAttributes(Object, Type, bool)` | `Newtonsoft.Json.Utilities.ReflectionUtils` |

##### `GetGenericTypeDefinition()` (`System.RuntimeType`)

|  Change |        Delta |             % |          Size | Samples | Caller                                                | Location                            |
| ------: | -----------: | ------------: | ------------: | ------: | ----------------------------------------------------- | ----------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |

##### `InitializeCache()` (`System.RuntimeType`)

|  Change |        Delta |             % |          Size | Samples | Caller                       | Location             |
| ------: | -----------: | ------------: | ------------: | ------: | ---------------------------- | -------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetGenericTypeDefinition()` | `System.RuntimeType` |

##### `TranslateToManifestConvention(String, String)` (`System.Diagnostics.Tracing.ManifestBuilder`)

|  Change |        Delta |             % |          Size | Samples | Caller       | Location                                     |
| ------: | -----------: | ------------: | ------------: | ------: | ------------ | -------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `EndEvent()` | `System.Diagnostics.Tracing.ManifestBuilder` |

##### ``GetOrAdd(!0, Func`2<!0, !1>)`` (``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]``)

| Change |      Delta |      % |              Size | Samples | Caller    | Location                                                                       |
| -----: | ---------: | -----: | ----------------: | ------: | --------- | ------------------------------------------------------------------------------ |
|  -1.7% | -7.179 KiB | 100.0% | 419 KiB → 412 KiB |       4 | `Get(!0)` | ``Newtonsoft.Json.Utilities.ThreadSafeStore`2[System.__Canon,System.__Canon]`` |

#### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `GetValue(Object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`)

| Change |       Delta |            % |           Size | Samples | Callee             | Location       |
| -----: | ----------: | -----------: | -------------: | ------: | ------------------ | -------------- |
|    new | +22.771 MiB | 0.0% → 53.2% | 0 B → 22.8 MiB | 0 → 224 | `GetRatio(Object)` | `dynamicClass` |
|    new | +20.029 MiB | 0.0% → 46.8% |   0 B → 20 MiB | 0 → 197 | `GetCount(Object)` | `dynamicClass` |

##### `Main()` (`Profile.Program`)

| Change |        Delta |             % |                Size |         Samples | Callee                                                    | Location                      |
| -----: | -----------: | ------------: | ------------------: | --------------: | --------------------------------------------------------- | ----------------------------- |
|  +1.1% |  +12.912 MiB |         55.1% | 1.13 GiB → 1.14 GiB | 11,400 → 11,527 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |
|  +1.3% |   +8.841 MiB | 31.2% → 31.3% |   656 MiB → 665 MiB |   6,450 → 6,537 | `SerializeObjectInternal(Object, Type, JsonSerializer)`   | `Newtonsoft.Json.JsonConvert` |
|  +0.4% | +726.046 KiB |          7.5% |             158 MiB |   1,551 → 1,558 | `ToString()`                                              | `System.Text.StringBuilder`   |
|  -1.1% | -325.476 KiB |          1.4% | 29.5 MiB → 29.2 MiB |       290 → 287 | `SerializeObject(Object)`                                 | `Newtonsoft.Json.JsonConvert` |
|  +0.5% | +204.742 KiB |          1.8% | 37.5 MiB → 37.7 MiB |       369 → 371 | `DeserializeObject(String)`                               | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

| Change |        Delta |             % |                Size |       Samples | Callee                                  | Location                         |
| -----: | -----------: | ------------: | ------------------: | ------------: | --------------------------------------- | -------------------------------- |
|  +1.0% |  +10.375 MiB | 83.2% → 83.1% | 995 MiB → 1,006 MiB | 9,789 → 9,891 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |
|  +2.9% |   +1.822 MiB |   5.3% → 5.4% | 63.7 MiB → 65.6 MiB |     627 → 645 | `Deserialize(JsonReader, Type)`         | `Newtonsoft.Json.JsonSerializer` |
|  +5.4% | +206.203 KiB |          0.3% | 3.76 MiB → 3.96 MiB |       37 → 39 | `CreateDefault(JsonSerializerSettings)` | `Newtonsoft.Json.JsonSerializer` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change |       Delta |             % |                Size |         Samples | Callee                                | Location                                                     |
| -----: | ----------: | ------------: | ------------------: | --------------: | ------------------------------------- | ------------------------------------------------------------ |
|  +1.1% | +11.383 MiB | 98.5% → 98.4% | 1.02 GiB → 1.03 GiB | 10,259 → 10,371 | `Deserialize(JsonReader, Type, bool)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |      Delta |     % |              Size |       Samples | Callee                                                                                                           | Location                                                     |
| -----: | ---------: | ----: | ----------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.1% | +6.704 MiB | 59.9% | 625 MiB → 632 MiB | 6,149 → 6,215 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  +1.1% | +4.679 MiB | 40.1% | 418 MiB → 423 MiB | 4,110 → 4,156 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

| Change |        Delta |             % |                Size |       Samples | Callee                      | Location                         |
| -----: | -----------: | ------------: | ------------------: | ------------: | --------------------------- | -------------------------------- |
| +29.0% |   +4.975 MiB |   2.1% → 2.6% | 17.2 MiB → 22.2 MiB |     169 → 218 | `ReadAndMoveToContent()`    | `Newtonsoft.Json.JsonReader`     |
|  +0.4% |   +2.337 MiB | 73.0% → 72.4% |   609 MiB → 611 MiB | 5,990 → 6,013 | `Read()`                    | `Newtonsoft.Json.JsonTextReader` |
| +48.2% |   +1.422 MiB |   0.4% → 0.5% | 2.95 MiB → 4.37 MiB |       29 → 43 | `ReadAsString()`            | `Newtonsoft.Json.JsonTextReader` |
|  +1.4% | +621.343 KiB |   5.2% → 5.3% | 43.7 MiB → 44.3 MiB |     430 → 436 | `ParseValue()`              | `Newtonsoft.Json.JsonTextReader` |
|  +0.4% | +523.054 KiB | 13.9% → 13.8% |   116 MiB → 117 MiB | 1,143 → 1,148 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

| Change |        Delta |             % |                Size |       Samples | Callee                                        | Location                         |
| -----: | -----------: | ------------: | ------------------: | ------------: | --------------------------------------------- | -------------------------------- |
| +17.4% |   +4.162 MiB |   3.5% → 4.1% | 23.9 MiB → 28.1 MiB |     235 → 276 | `Serialize(JsonWriter, Object, Type)`         | `Newtonsoft.Json.JsonSerializer` |
| +15.8% |   +1.521 MiB |   1.4% → 1.6% | 9.66 MiB → 11.2 MiB |      95 → 110 | `ToString()`                                  | `System.Text.StringBuilder`      |
| +10.8% |   +1.014 MiB |   1.4% → 1.5% | 9.36 MiB → 10.4 MiB |      92 → 102 | `.ctor(int32, int32)`                         | `System.Text.StringBuilder`      |
|    ~0% | -207.976 KiB | 59.6% → 58.9% |             407 MiB | 4,005 → 4,003 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |
|    new | +106.218 KiB |  0.0% → <0.1% |       0 B → 106 KiB |         0 → 1 | `.ctor(TextWriter)`                           | `Newtonsoft.Json.JsonTextWriter` |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

| Change |        Delta |             % |                Size |       Samples | Callee                                     | Location                                |
| -----: | -----------: | ------------: | ------------------: | ------------: | ------------------------------------------ | --------------------------------------- |
| +27.7% |   +4.468 MiB |   2.6% → 3.3% | 16.2 MiB → 20.6 MiB |     159 → 203 | `EnsureBuffer()`                           | `Newtonsoft.Json.JsonTextReader`        |
|  +0.4% |   +2.236 MiB | 97.3% → 96.5% |   609 MiB → 611 MiB | 5,990 → 6,012 | ``RentBuffer(IArrayPool`1<wchar>, int32)`` | `Newtonsoft.Json.Utilities.BufferUtils` |
| +59.8% | +622.609 KiB |   0.2% → 0.3% | 1.02 MiB → 1.62 MiB |       10 → 16 | `ParseValue()`                             | `Newtonsoft.Json.JsonTextReader`        |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |      Delta |             % |                Size |       Samples | Callee                                                                                                           | Location                                                     |
| -----: | ---------: | ------------: | ------------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| +22.5% |  +2.54 MiB |   2.8% → 3.4% | 11.3 MiB → 13.8 MiB |     111 → 136 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)`         | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +1.3% | +1.622 MiB |         32.0% |   128 MiB → 130 MiB | 1,262 → 1,278 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  +0.3% |  +1.02 MiB | 75.6% → 74.9% |   303 MiB → 304 MiB | 2,980 → 2,990 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadAndMoveToContent()` (`Newtonsoft.Json.JsonReader`)

| Change |      Delta |      % |                Size |   Samples | Callee   | Location                         |
| -----: | ---------: | -----: | ------------------: | --------: | -------- | -------------------------------- |
| +29.0% | +4.975 MiB | 100.0% | 17.2 MiB → 22.2 MiB | 169 → 218 | `Read()` | `Newtonsoft.Json.JsonTextReader` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |        Delta |             % |              Size |       Samples | Callee                                                                                       | Location                                                     |
| -----: | -----------: | ------------: | ----------------: | ------------: | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.3% |   +5.082 MiB | 95.9% → 96.1% | 401 MiB → 406 MiB | 3,942 → 3,992 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +1.5% | +728.859 KiB |         11.1% | 46.3 MiB → 47 MiB |     455 → 462 | `CreateProfile.Node()`                                                                       | `dynamicClass`                                               |
|    ~0% |       +1 KiB |          0.6% |          2.34 MiB |            23 | `CreateNewObject(JsonReader, JsonObjectContract, JsonProperty, JsonProperty, String, bool&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |      Delta |      % |              Size |       Samples | Callee                                                                                                    | Location                                                     |
| -----: | ---------: | -----: | ----------------: | ------------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.1% | +4.679 MiB | 100.0% | 418 MiB → 423 MiB | 4,110 → 4,156 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +1.1% |  +3.56 MiB |  75.2% | 314 MiB → 318 MiB | 3,091 → 3,126 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `EnsureBuffer()` (`Newtonsoft.Json.JsonTextReader`)

| Change |      Delta |      % |                Size |   Samples | Callee                                     | Location                                |
| -----: | ---------: | -----: | ------------------: | --------: | ------------------------------------------ | --------------------------------------- |
| +27.7% | +4.468 MiB | 100.0% | 16.2 MiB → 20.6 MiB | 159 → 203 | ``RentBuffer(IArrayPool`1<wchar>, int32)`` | `Newtonsoft.Json.Utilities.BufferUtils` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |        Delta |             % |                Size |       Samples | Callee                                                                                                           | Location                                                     |
| -----: | -----------: | ------------: | ------------------: | ------------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.4% |   +2.538 MiB | 68.3% → 68.2% |   182 MiB → 184 MiB | 1,788 → 1,813 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  +1.6% |   +1.323 MiB |         30.4% | 80.7 MiB → 82.1 MiB |     794 → 807 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  +1.4% | +943.531 KiB | 25.7% → 25.6% | 68.2 MiB → 69.2 MiB |     671 → 680 | `System.Collections.IList.Add(Object)`                                                                           | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change |      Delta |      % |                Size |   Samples | Callee                                        | Location                         |
| -----: | ---------: | -----: | ------------------: | --------: | --------------------------------------------- | -------------------------------- |
| +17.4% | +4.162 MiB | 100.0% | 23.9 MiB → 28.1 MiB | 235 → 276 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

| Change |        Delta |             % |              Size |       Samples | Callee                                | Location                                                     |
| -----: | -----------: | ------------: | ----------------: | ------------: | ------------------------------------- | ------------------------------------------------------------ |
|  +0.9% |   +3.449 MiB | 92.2% → 92.1% | 397 MiB → 401 MiB | 3,908 → 3,942 | `Serialize(JsonWriter, Object, Type)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| -57.1% | -416.406 KiB |   0.2% → 0.1% | 729 KiB → 312 KiB |         7 → 3 | `.ctor(JsonSerializer)`               | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |        Delta |             % |                Size |       Samples | Callee                                                                     | Location                                                     |
| -----: | -----------: | ------------: | ------------------: | ------------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +1.6% |   +4.374 MiB | 84.6% → 85.1% |   266 MiB → 270 MiB | 2,616 → 2,659 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  -1.6% | -624.609 KiB | 12.0% → 11.7% | 37.8 MiB → 37.2 MiB |     372 → 366 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| +20.9% | +414.218 KiB |   0.6% → 0.7% | 1.93 MiB → 2.34 MiB |       19 → 23 | `CreateInstance(Type, int32)`                                              | `System.Array`                                               |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |      Delta |      % |              Size |       Samples | Callee                                                                                                | Location                                                     |
| -----: | ---------: | -----: | ----------------: | ------------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
|  +0.9% | +3.449 MiB | 100.0% | 397 MiB → 401 MiB | 3,908 → 3,942 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|  Change |        Delta |             % |                Size |       Samples | Callee                                                                                                                   | Location                                                     |
| ------: | -----------: | ------------: | ------------------: | ------------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|     new |  +40.565 MiB |  0.0% → 10.1% |      0 B → 40.6 MiB |       0 → 399 | `GetValue(Object)`                                                                                                       | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
| removed |  -39.549 MiB |  10.0% → 0.0% |      39.5 MiB → 0 B |       389 → 0 | `GetValue(Object)`                                                                                                       | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|   +1.0% |   +3.559 MiB | 92.0% → 92.1% |   366 MiB → 369 MiB | 3,595 → 3,630 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                    | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|   -0.6% | -103.945 KiB |   4.5% → 4.4% | 17.9 MiB → 17.8 MiB |     176 → 175 | `AddWithResize(!0)`                                                                                                      | ``System.Collections.Generic.List`1[System.__Canon]``        |
|   +3.7% |  +96.671 KiB |   0.6% → 0.7% | 2.54 MiB → 2.64 MiB |       25 → 26 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

| Change |        Delta |             % |                Size |       Samples | Callee                                                                                                             | Location                                                     |
| -----: | -----------: | ------------: | ------------------: | ------------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
|  +0.9% |   +3.449 MiB |        100.0% |   397 MiB → 401 MiB | 3,908 → 3,942 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`       | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +1.0% |   +3.355 MiB | 81.2% → 81.3% |   323 MiB → 326 MiB | 3,173 → 3,206 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  +0.7% |   +1.221 MiB | 44.7% → 44.6% |   178 MiB → 179 MiB | 1,747 → 1,759 | `WriteNull()`                                                                                                      | `Newtonsoft.Json.JsonTextWriter`                             |
| +68.7% |   +1.118 MiB |   0.4% → 0.7% | 1.63 MiB → 2.75 MiB |       16 → 27 | `SerializePrimitive(JsonWriter, Object, JsonPrimitiveContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  -1.2% | -937.132 KiB | 18.5% → 18.1% | 73.6 MiB → 72.7 MiB |     724 → 715 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                                | `Newtonsoft.Json.JsonWriter`                                 |

##### `Write(String)` (`System.IO.StringWriter`)

| Change |        Delta |             % |                Size | Samples | Callee                               | Location                    |
| -----: | -----------: | ------------: | ------------------: | ------: | ------------------------------------ | --------------------------- |
| +42.9% |   +1.525 MiB | 40.7% → 48.5% | 3.56 MiB → 5.08 MiB | 35 → 50 | `Append(String)`                     | `System.Text.StringBuilder` |
|  +3.9% | +207.617 KiB | 59.3% → 51.5% | 5.19 MiB → 5.39 MiB | 51 → 53 | `AppendWithExpansion(wchar&, int32)` | `System.Text.StringBuilder` |

##### `Append(String)` (`System.Text.StringBuilder`)

| Change |      Delta |      % |                Size | Samples | Callee                               | Location                    |
| -----: | ---------: | -----: | ------------------: | ------: | ------------------------------------ | --------------------------- |
| +42.9% | +1.525 MiB | 100.0% | 3.56 MiB → 5.08 MiB | 35 → 50 | `AppendWithExpansion(wchar&, int32)` | `System.Text.StringBuilder` |

##### `Grow(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

| Change |      Delta |      % |                Size | Samples | Callee                | Location                                                            |
| -----: | ---------: | -----: | ------------------: | ------: | --------------------- | ------------------------------------------------------------------- |
| +48.3% | +1.522 MiB | 100.0% | 3.15 MiB → 4.67 MiB | 31 → 46 | `set_Capacity(int32)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `AppendWithExpansion(wchar&, int32)` (`System.Text.StringBuilder`)

| Change |      Delta |      % |              Size |       Samples | Callee                  | Location                    |
| -----: | ---------: | -----: | ----------------: | ------------: | ----------------------- | --------------------------- |
|  +0.7% | +1.221 MiB | 100.0% | 178 MiB → 179 MiB | 1,747 → 1,759 | `ExpandByABlock(int32)` | `System.Text.StringBuilder` |

##### `Add(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

| Change |      Delta |      % |                Size | Samples | Callee              | Location                                                            |
| -----: | ---------: | -----: | ------------------: | ------: | ------------------- | ------------------------------------------------------------------- |
| +74.8% | +1.217 MiB | 100.0% | 1.63 MiB → 2.84 MiB | 16 → 28 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

| Change |       Delta |             % |                Size |   Samples | Callee                | Location                                                            |
| -----: | ----------: | ------------: | ------------------: | --------: | --------------------- | ------------------------------------------------------------------- |
| +48.3% |  +1.522 MiB |   4.5% → 6.5% | 3.15 MiB → 4.67 MiB |   31 → 46 | `Grow(int32)`         | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  -0.8% | -523.32 KiB | 95.5% → 93.5% | 67.4 MiB → 66.9 MiB | 663 → 658 | `set_Capacity(int32)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `System.Collections.IList.Add(Object)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change |        Delta |      % |                Size |   Samples | Callee              | Location                                              |
| -----: | -----------: | -----: | ------------------: | --------: | ------------------- | ----------------------------------------------------- |
|  +1.4% | +943.531 KiB | 100.0% | 68.2 MiB → 69.2 MiB | 671 → 680 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

| Change |        Delta |      % |              Size |   Samples | Callee                | Location                                              |
| -----: | -----------: | -----: | ----------------: | --------: | --------------------- | ----------------------------------------------------- |
|  +1.0% | +839.585 KiB | 100.0% | 86.1 MiB → 87 MiB | 847 → 855 | `set_Capacity(int32)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `Add(!0)` (``System.Collections.Generic.HashSet`1[System.Char]``)

| Change |        Delta |             % |          Size | Samples | Callee                        | Location                                              |
| -----: | -----------: | ------------: | ------------: | ------: | ----------------------------- | ----------------------------------------------------- |
|    new | +106.218 KiB | 0.0% → 100.0% | 0 B → 106 KiB |   0 → 1 | `AddIfNotPresent(!0, int32&)` | ``System.Collections.Generic.HashSet`1[System.Char]`` |

##### `AddIfNotPresent(!0, int32&)` (``System.Collections.Generic.HashSet`1[System.Char]``)

| Change |        Delta |             % |          Size | Samples | Callee     | Location                                              |
| -----: | -----------: | ------------: | ------------: | ------: | ---------- | ----------------------------------------------------- |
|    new | +106.218 KiB | 0.0% → 100.0% | 0 B → 106 KiB |   0 → 1 | `Resize()` | ``System.Collections.Generic.HashSet`1[System.Char]`` |

##### `GetValue(Object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`)

|  Change |       Delta |            % |           Size | Samples | Callee                                     | Location       |
| ------: | ----------: | -----------: | -------------: | ------: | ------------------------------------------ | -------------- |
| removed | -22.669 MiB | 54.4% → 0.0% | 22.7 MiB → 0 B | 223 → 0 | `lambda_method3(pMT: 0x10de2a660, Object)` | `dynamicClass` |
| removed | -19.013 MiB | 45.6% → 0.0% |   19 MiB → 0 B | 187 → 0 | `lambda_method2(pMT: 0x10de2a660, Object)` | `dynamicClass` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

| Change |        Delta |      % |              Size |   Samples | Callee       | Location                               |
| -----: | -----------: | -----: | ----------------: | --------: | ------------ | -------------------------------------- |
|  -2.4% | -626.695 KiB | 100.0% | 25.6 MiB → 25 MiB | 252 → 246 | `ToString()` | ``System.ReadOnlySpan`1[System.Char]`` |

##### `ToString()` (``System.ReadOnlySpan`1[System.Char]``)

| Change |        Delta |      % |              Size |   Samples | Callee                          | Location        |
| -----: | -----------: | -----: | ----------------: | --------: | ------------------------------- | --------------- |
|  -2.4% | -626.695 KiB | 100.0% | 25.6 MiB → 25 MiB | 252 → 246 | ``Ctor(ReadOnlySpan`1<wchar>)`` | `System.String` |

##### `CreateNewList(JsonReader, JsonArrayContract, bool&)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

| Change |        Delta |      % |                Size |   Samples | Callee                        | Location                                          |
| -----: | -----------: | -----: | ------------------: | --------: | ----------------------------- | ------------------------------------------------- |
|  -1.6% | -624.609 KiB | 100.0% | 37.8 MiB → 37.2 MiB | 372 → 366 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### `CreateTemporaryCollection()` (`Newtonsoft.Json.Serialization.JsonArrayContract`)

| Change |        Delta |             % |                Size |   Samples | Callee                                                                                                                                                    | Location       |
| -----: | -----------: | ------------: | ------------------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
|  -4.2% | -416.406 KiB | 25.8% → 25.1% | 9.76 MiB → 9.35 MiB |   96 → 92 | ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()``                             | `dynamicClass` |
|  -0.7% | -208.203 KiB | 74.2% → 74.9% | 28.1 MiB → 27.9 MiB | 276 → 274 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass` |

##### `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`)

| Change |        Delta |             % |                Size |   Samples | Callee                                                | Location                      |
| -----: | -----------: | ------------: | ------------------: | --------: | ----------------------------------------------------- | ----------------------------- |
|  -4.1% |   -1.016 MiB | 55.9% → 54.1% | 24.7 MiB → 23.7 MiB | 243 → 233 | `FormatDouble(float64, String, NumberFormatInfo)`     | `System.Number`               |
| +29.4% | +520.492 KiB |   3.9% → 5.1% | 1.73 MiB → 2.24 MiB |   17 → 22 | `ToString(float64, FloatFormatHandling, wchar, bool)` | `Newtonsoft.Json.JsonConvert` |
|    new | +104.101 KiB |   0.0% → 0.2% |       0 B → 104 KiB |     0 → 1 | `EnsureDecimalPlace(float64, String)`                 | `Newtonsoft.Json.JsonConvert` |

##### `SerializeObject(Object)` (`Newtonsoft.Json.JsonConvert`)

| Change |        Delta |      % |                Size |   Samples | Callee                                                  | Location                      |
| -----: | -----------: | -----: | ------------------: | --------: | ------------------------------------------------------- | ----------------------------- |
|  -1.1% | -325.476 KiB | 100.0% | 29.5 MiB → 29.2 MiB | 290 → 287 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `SerializeObject(Object, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

| Change |        Delta |             % |                Size |   Samples | Callee                                                  | Location                         |
| -----: | -----------: | ------------: | ------------------: | --------: | ------------------------------------------------------- | -------------------------------- |
|  -0.8% | -220.375 KiB | 91.7% → 92.0% |   27 MiB → 26.8 MiB | 266 → 264 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`    |
|  -4.2% | -105.101 KiB |   8.3% → 8.0% | 2.44 MiB → 2.34 MiB |   24 → 23 | `CreateDefault(JsonSerializerSettings)`                 | `Newtonsoft.Json.JsonSerializer` |

##### `ParseNumber(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

| Change |        Delta |      % |                Size | Samples | Callee                                    | Location                         |
| -----: | -----------: | -----: | ------------------: | ------: | ----------------------------------------- | -------------------------------- |
| -18.7% | -310.304 KiB | 100.0% | 1.62 MiB → 1.32 MiB | 16 → 13 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadAsDouble()` (`Newtonsoft.Json.JsonTextReader`)

| Change |        Delta |      % |                Size | Samples | Callee                      | Location                         |
| -----: | -----------: | -----: | ------------------: | ------: | --------------------------- | -------------------------------- |
| -21.3% | -310.304 KiB | 100.0% | 1.42 MiB → 1.12 MiB | 14 → 11 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`)

|  Change |        Delta |             % |          Size | Samples | Callee                      | Location                         |
| ------: | -----------: | ------------: | ------------: | ------: | --------------------------- | -------------------------------- |
| removed | -208.203 KiB | 100.0% → 0.0% | 208 KiB → 0 B |   2 → 0 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`)

| Change |        Delta |             % |                Size |   Samples | Callee                        | Location                                    |
| -----: | -----------: | ------------: | ------------------: | --------: | ----------------------------- | ------------------------------------------- |
|  -2.4% | -730.289 KiB | 66.7% → 65.4% | 30.1 MiB → 29.4 MiB | 296 → 289 | `Ctor(wchar[], int32, int32)` | `System.String`                             |
|  +8.3% | +520.507 KiB | 13.5% → 14.7% |  6.1 MiB → 6.61 MiB |   60 → 65 | `Get(float64)`                | `Newtonsoft.Json.Utilities.BoxedPrimitives` |
|  +4.0% | +312.593 KiB | 16.9% → 17.6% | 7.62 MiB → 7.93 MiB |   75 → 78 | `Get(int32)`                  | `Newtonsoft.Json.Utilities.BoxedPrimitives` |
| -23.0% | -310.304 KiB |   2.9% → 2.3% | 1.32 MiB → 1.02 MiB |   13 → 10 | `ToString()`                  | `Newtonsoft.Json.Utilities.StringReference` |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

| Change |        Delta |             % |                Size |   Samples | Callee                                    | Location                         |
| -----: | -----------: | ------------: | ------------------: | --------: | ----------------------------------------- | -------------------------------- |
| -18.7% | -310.304 KiB |   3.6% → 2.9% | 1.62 MiB → 1.32 MiB |   16 → 13 | `ParseNumber(ReadType)`                   | `Newtonsoft.Json.JsonTextReader` |
|  +0.2% | +102.812 KiB | 96.4% → 97.1% | 43.5 MiB → 43.6 MiB | 428 → 429 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `GetAttribute(Object)` (``Newtonsoft.Json.Serialization.CachedAttributeGetter`1[System.__Canon]``)

|  Change |        Delta |             % |          Size | Samples | Callee    | Location                                                                       |
| ------: | -----------: | ------------: | ------------: | ------: | --------- | ------------------------------------------------------------------------------ |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `Get(!0)` | ``Newtonsoft.Json.Utilities.ThreadSafeStore`2[System.__Canon,System.__Canon]`` |

##### `GetAttribute(Object)` (`Newtonsoft.Json.Serialization.JsonTypeReflector`)

|  Change |        Delta |             % |          Size | Samples | Callee               | Location                                          |
| ------: | -----------: | ------------: | ------------: | ------: | -------------------- | ------------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetAttribute(Type)` | `Newtonsoft.Json.Serialization.JsonTypeReflector` |

##### `GetAttribute(Object, bool)` (`Newtonsoft.Json.Utilities.ReflectionUtils`)

|  Change |        Delta |             % |          Size | Samples | Callee                        | Location                                    |
| ------: | -----------: | ------------: | ------------: | ------: | ----------------------------- | ------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetAttributes(Object, bool)` | `Newtonsoft.Json.Utilities.ReflectionUtils` |

##### `GetAttribute(Type)` (`Newtonsoft.Json.Serialization.JsonTypeReflector`)

|  Change |        Delta |             % |          Size | Samples | Callee                       | Location                                    |
| ------: | -----------: | ------------: | ------------: | ------: | ---------------------------- | ------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetAttribute(Object, bool)` | `Newtonsoft.Json.Utilities.ReflectionUtils` |

##### `GetAttributes(Object, Type, bool)` (`Newtonsoft.Json.Utilities.ReflectionUtils`)

|  Change |        Delta |             % |          Size | Samples | Callee                                                | Location                            |
| ------: | -----------: | ------------: | ------------: | ------: | ----------------------------------------------------- | ----------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetCustomAttributes(RuntimeType, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |

##### `GetAttributes(Object, bool)` (`Newtonsoft.Json.Utilities.ReflectionUtils`)

|  Change |        Delta |             % |          Size | Samples | Callee                              | Location                                    |
| ------: | -----------: | ------------: | ------------: | ------: | ----------------------------------- | ------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetAttributes(Object, Type, bool)` | `Newtonsoft.Json.Utilities.ReflectionUtils` |

##### `GetCachedAttribute(Object)` (`Newtonsoft.Json.Serialization.JsonTypeReflector`)

|  Change |        Delta |             % |          Size | Samples | Callee                 | Location                                                                  |
| ------: | -----------: | ------------: | ------------: | ------: | ---------------------- | ------------------------------------------------------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetAttribute(Object)` | ``Newtonsoft.Json.Serialization.CachedAttributeGetter`1[System.__Canon]`` |

##### `CreateContract(Type)` (`Newtonsoft.Json.Serialization.DefaultContractResolver`)

| Change |      Delta |             % |              Size | Samples | Callee                          | Location                                                |
| -----: | ---------: | ------------: | ----------------: | ------: | ------------------------------- | ------------------------------------------------------- |
|  -2.3% | -7.179 KiB | 75.1% → 74.7% | 315 KiB → 307 KiB |       3 | `CreatePrimitiveContract(Type)` | `Newtonsoft.Json.Serialization.DefaultContractResolver` |

##### `GetMethodCandidates(String, int32, BindingFlags, CallingConventions, Type[], bool)` (`System.RuntimeType`)

|  Change |        Delta |              % |              Size | Samples | Callee                                        | Location                                                                  |
| ------: | -----------: | -------------: | ----------------: | ------: | --------------------------------------------- | ------------------------------------------------------------------------- |
| removed | -104.101 KiB |   33.1% → 0.0% |     104 KiB → 0 B |   1 → 0 | `Add(!0)`                                     | ``System.RuntimeType+ListBuilder`1[System.__Canon]``                      |
|   -3.0% |   -6.328 KiB | 66.9% → 100.0% | 211 KiB → 204 KiB |       2 | `Populate(String, MemberListType, CacheType)` | ``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]`` |

##### `GetMethods(BindingFlags)` (`System.RuntimeType`)

| Change |        Delta |      % |              Size | Samples | Callee                                                                               | Location             |
| -----: | -----------: | -----: | ----------------: | ------: | ------------------------------------------------------------------------------------ | -------------------- |
| -35.1% | -110.429 KiB | 100.0% | 315 KiB → 204 KiB |   3 → 2 | `GetMethodCandidates(String, int32, BindingFlags, CallingConventions, Type[], bool)` | `System.RuntimeType` |

##### ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`)

|  Change |        Delta |             % |          Size | Samples | Callee                                            | Location                                       |
| ------: | -----------: | ------------: | ------------: | ------: | ------------------------------------------------- | ---------------------------------------------- |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `GetCustomAttributeRecords(RuntimeModule, int32)` | `System.Reflection.RuntimeCustomAttributeData` |

##### `GetCustomAttribute(MemberInfo, Type, bool)` (`System.Attribute`)

|  Change |        Delta |             % |          Size | Samples | Callee                                        | Location           |
| ------: | -----------: | ------------: | ------------: | ------: | --------------------------------------------- | ------------------ |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `GetCustomAttributes(MemberInfo, Type, bool)` | `System.Attribute` |

##### `GetCustomAttributeHelper(MemberInfo, Type, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`)

|  Change |        Delta |             % |          Size | Samples | Callee                                       | Location           |
| ------: | -----------: | ------------: | ------------: | ------: | -------------------------------------------- | ------------------ |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `GetCustomAttribute(MemberInfo, Type, bool)` | `System.Attribute` |

##### `GetCustomAttributes(MemberInfo, Type, bool)` (`System.Attribute`)

|  Change |        Delta |             % |          Size | Samples | Callee                                                      | Location                            |
| ------: | -----------: | ------------: | ------------: | ------: | ----------------------------------------------------------- | ----------------------------------- |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|  Change |        Delta |             % |          Size | Samples | Callee                                                          | Location                            |
| ------: | -----------: | ------------: | ------------: | ------: | --------------------------------------------------------------- | ----------------------------------- |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

|  Change |        Delta |             % |          Size | Samples | Callee                                                                                                          | Location                            |
| ------: | -----------: | ------------: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| removed | -104.664 KiB | 100.0% → 0.0% | 105 KiB → 0 B |   1 → 0 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(RuntimeType, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|  Change |        Delta |             % |          Size | Samples | Callee                       | Location             |
| ------: | -----------: | ------------: | ------------: | ------: | ---------------------------- | -------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `GetGenericTypeDefinition()` | `System.RuntimeType` |

##### `GetGenericTypeDefinition()` (`System.RuntimeType`)

|  Change |        Delta |             % |          Size | Samples | Callee              | Location             |
| ------: | -----------: | ------------: | ------------: | ------: | ------------------- | -------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `InitializeCache()` | `System.RuntimeType` |

##### `TranslateToManifestConvention(String, String)` (`System.Diagnostics.Tracing.ManifestBuilder`)

|  Change |        Delta |             % |          Size | Samples | Callee       | Location                    |
| ------: | -----------: | ------------: | ------------: | ------: | ------------ | --------------------------- |
| removed | -104.101 KiB | 100.0% → 0.0% | 104 KiB → 0 B |   1 → 0 | `ToString()` | `System.Text.StringBuilder` |

##### ``GetOrAdd(!0, Func`2<!0, !1>)`` (``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]``)

|  Change |        Delta |            % |              Size | Samples | Callee                 | Location                                                |
| ------: | -----------: | -----------: | ----------------: | ------: | ---------------------- | ------------------------------------------------------- |
| removed | -104.101 KiB | 24.9% → 0.0% |     104 KiB → 0 B |   1 → 0 | `GetAttribute(Object)` | `Newtonsoft.Json.Serialization.JsonTypeReflector`       |
|   -1.7% |   -7.179 KiB |       100.0% | 419 KiB → 412 KiB |       4 | `CreateContract(Type)` | `Newtonsoft.Json.Serialization.DefaultContractResolver` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in bytes allocated in their leaf frame.

Common call stack: `Main()` (`Profile.Program`)

|  Change |        Delta |            % |                Size |       Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------: | -----------: | -----------: | ------------------: | ------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     new |  +14.435 MiB |  0.0% → 0.7% |      0 B → 14.4 MiB |       0 → 142 | `GetRatio(Object)` (`dynamicClass`) ← `GetValue(Object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |  +13.116 MiB |  0.0% → 0.6% |      0 B → 13.1 MiB |       0 → 129 | `GetCount(Object)` (`dynamicClass`) ← `GetValue(Object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |   +7.218 MiB |  0.0% → 0.3% |      0 B → 7.22 MiB |        0 → 71 | `GetRatio(Object)` (`dynamicClass`) ← `GetValue(Object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|   +1.0% |   +5.895 MiB |        27.9% |   588 MiB → 593 MiB | 5,779 → 5,837 | ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`) ← `Read()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|     new |   +5.286 MiB |  0.0% → 0.2% |      0 B → 5.29 MiB |        0 → 52 | `GetCount(Object)` (`dynamicClass`) ← `GetValue(Object)` (`Newtonsoft.Json.Serialization.DynamicValueProvider`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  +22.6% |   +3.655 MiB |  0.8% → 0.9% | 16.2 MiB → 19.8 MiB |     159 → 195 | ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`) ← `EnsureBuffer()` (`Newtonsoft.Json.JsonTextReader`) ← `Read()` ← `ReadAndMoveToContent()` (`Newtonsoft.Json.JsonReader`) ← `ReadForType(JsonContract, bool)` ← `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|   +0.9% |   +2.132 MiB |        10.9% |   230 MiB → 232 MiB | 2,265 → 2,286 | `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  +42.9% |   +1.525 MiB |         0.2% | 3.56 MiB → 5.08 MiB |       35 → 50 | `ExpandByABlock(int32)` (`System.Text.StringBuilder`) ← `AppendWithExpansion(wchar&, int32)` ← `Append(String)` ← `Write(String)` (`System.IO.StringWriter`) ← `WriteValueInternal(String, JsonToken)` (`Newtonsoft.Json.JsonTextWriter`) ← `WriteNull()` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Serialize(JsonWriter, Object, Type)` ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `SerializeObject(Object, Type, JsonSerializerSettings)` ← `SerializeObject(Object)` |
|  +34.9% |    +1.42 MiB |  0.2% → 0.3% | 4.07 MiB → 5.49 MiB |       40 → 54 | `ToString()` (`System.Text.StringBuilder`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  +32.5% |   +1.321 MiB |  0.2% → 0.3% | 4.07 MiB → 5.39 MiB |       40 → 53 | `.ctor(int32, int32)` (`System.Text.StringBuilder`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| +110.0% |   +1.118 MiB | <0.1% → 0.1% | 1.02 MiB → 2.13 MiB |       10 → 21 | `Create()` (`Newtonsoft.Json.JsonSerializer`) ← `Create(JsonSerializerSettings)` ← `CreateDefault()` ← `CreateDefault(JsonSerializerSettings)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|   +0.7% | +936.367 KiB |         6.2% |   131 MiB → 132 MiB | 1,291 → 1,300 | `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|   +3.1% | +935.039 KiB |         1.4% | 29.6 MiB → 30.5 MiB |     291 → 300 | `CreateProfile.Node()` (`dynamicClass`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                        |
|   +1.7% | +833.335 KiB |         2.3% | 47.5 MiB → 48.3 MiB |     467 → 475 | `Ctor(wchar[], int32, int32)` (`System.String`) ← `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadStringValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                      |
| +400.0% | +832.812 KiB |        <0.1% |  208 KiB → 1.02 MiB |        2 → 10 | `ExpandByABlock(int32)` (`System.Text.StringBuilder`) ← `AppendWithExpansion(wchar&, int32)` ← `Write(String)` (`System.IO.StringWriter`) ← `WriteValueInternal(String, JsonToken)` (`Newtonsoft.Json.JsonTextWriter`) ← `WriteNull()` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Serialize(JsonWriter, Object, Type)` ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                          |
|  +22.6% | +730.242 KiB |  0.1% → 0.2% | 3.15 MiB → 3.87 MiB |       31 → 38 | `ExpandByABlock(int32)` (`System.Text.StringBuilder`) ← `AppendWithExpansion(wchar&, int32)` ← `Write(String)` (`System.IO.StringWriter`) ← `WriteNull()` (`Newtonsoft.Json.JsonTextWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Serialize(JsonWriter, Object, Type)` ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                    |
|     new |  +728.71 KiB | 0.0% → <0.1% |       0 B → 729 KiB |         0 → 7 | ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`) ← `EnsureBuffer()` (`Newtonsoft.Json.JsonTextReader`) ← `Read()` ← `ReadAndMoveToContent()` (`Newtonsoft.Json.JsonReader`) ← `ReadForType(JsonContract, bool)` ← `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +175.0% |  +728.71 KiB | <0.1% → 0.1% |  416 KiB → 1.12 MiB |        4 → 11 | `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``) ← `Grow(int32)` ← `AddWithResize(!0)` ← `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`) ← `ParseValue()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| +139.8% |  +727.71 KiB | <0.1% → 0.1% |  521 KiB → 1.22 MiB |        5 → 12 | `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``) ← `Grow(int32)` ← `AddWithResize(!0)` ← `Add(!0)` ← `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`) ← `SetToken(JsonToken, Object, bool)` ← `SetToken(JsonToken)` ← `ParseValue()` (`Newtonsoft.Json.JsonTextReader`) ← `Read()` ← `ReadAndMoveToContent()` (`Newtonsoft.Json.JsonReader`) ← `ReadForType(JsonContract, bool)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)`                                                                                                                                                                                                                                                                                                  |
|   +0.4% | +726.046 KiB |         7.5% |             158 MiB | 1,551 → 1,558 | `ToString()` (`System.Text.StringBuilder`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

### Improvements

Call stacks with the largest decrease in bytes allocated in their leaf frame.

Common call stack: `Main()` (`Profile.Program`)

|  Change |        Delta |            % |                Size |       Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------: | -----------: | -----------: | ------------------: | ------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| removed |  -13.825 MiB |  0.7% → 0.0% |      13.8 MiB → 0 B |       136 → 0 | `lambda_method3(pMT: 0x10de2a660, Object)` (`dynamicClass`) ← `GetValue(Object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |  -12.709 MiB |  0.6% → 0.0% |      12.7 MiB → 0 B |       125 → 0 | `lambda_method2(pMT: 0x10de2a660, Object)` (`dynamicClass`) ← `GetValue(Object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |   -7.218 MiB |  0.3% → 0.0% |      7.22 MiB → 0 B |        71 → 0 | `lambda_method3(pMT: 0x10de2a660, Object)` (`dynamicClass`) ← `GetValue(Object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |   -5.287 MiB |  0.3% → 0.0% |      5.29 MiB → 0 B |        52 → 0 | `lambda_method2(pMT: 0x10de2a660, Object)` (`dynamicClass`) ← `GetValue(Object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |   -3.354 MiB |  0.2% → 0.0% |      3.35 MiB → 0 B |        33 → 0 | ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`) ← `Read()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -72.3% |   -1.323 MiB | 0.1% → <0.1% |  1.83 MiB → 521 KiB |        18 → 5 | `ExpandByABlock(int32)` (`System.Text.StringBuilder`) ← `AppendWithExpansion(wchar&, int32)` ← `Write(String)` (`System.IO.StringWriter`) ← `WriteValueInternal(String, JsonToken)` (`Newtonsoft.Json.JsonTextWriter`) ← `WriteNull()` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Serialize(JsonWriter, Object, Type)` ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `SerializeObject(Object, Type, JsonSerializerSettings)` ← `SerializeObject(Object)`                                                                                                                                                                                                                                                                                              |
| removed | -936.914 KiB | <0.1% → 0.0% |       937 KiB → 0 B |         9 → 0 | `CreateDefault(JsonSerializerSettings)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|   -5.9% |  -728.71 KiB |  0.6% → 0.5% | 12.1 MiB → 11.4 MiB |     119 → 112 | `Ctor(wchar[], int32, int32)` (`System.String`) ← `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed | -624.609 KiB | <0.1% → 0.0% |       625 KiB → 0 B |         6 → 0 | `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``) ← `AddWithResize(!0)` ← `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`) ← `ParseValue()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|   -0.4% | -622.671 KiB |  8.0% → 7.9% |   168 MiB → 167 MiB | 1,652 → 1,646 | `ExpandByABlock(int32)` (`System.Text.StringBuilder`) ← `AppendWithExpansion(wchar&, int32)` ← `WriteNull()` (`Newtonsoft.Json.JsonTextWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -83.3% | -520.507 KiB |        <0.1% |   625 KiB → 104 KiB |         6 → 1 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|   -5.5% | -520.507 KiB |         0.4% | 9.25 MiB → 8.74 MiB |       91 → 86 | ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()`` (`dynamicClass`) ← `CreateTemporaryCollection()` (`Newtonsoft.Json.Serialization.JsonArrayContract`) ← `CreateNewList(JsonReader, JsonArrayContract, bool&)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|   -4.5% | -520.507 KiB |         0.5% | 11.3 MiB → 10.8 MiB |     111 → 106 | ``Ctor(ReadOnlySpan`1<wchar>)`` (`System.String`) ← `ToString()` (``System.ReadOnlySpan`1[System.Char]``) ← `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`) ← `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`) ← `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -55.6% | -520.507 KiB |        <0.1% |   937 KiB → 416 KiB |         9 → 4 | `Ctor(wchar[], int32, int32)` (`System.String`) ← `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadStringValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) |
| removed | -520.507 KiB | <0.1% → 0.0% |       521 KiB → 0 B |         5 → 0 | `lambda_method3(pMT: 0x10de2a660, Object)` (`dynamicClass`) ← `GetValue(Object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`) ← `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Serialize(JsonWriter, Object, Type)` ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `SerializeObject(Object, Type, JsonSerializerSettings)` ← `SerializeObject(Object)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed | -520.507 KiB | <0.1% → 0.0% |       521 KiB → 0 B |         5 → 0 | `lambda_method3(pMT: 0x10de2a660, Object)` (`dynamicClass`) ← `GetValue(Object)` (`Newtonsoft.Json.Serialization.ExpressionValueProvider`) ← `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Serialize(JsonWriter, Object, Type)` ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `SerializeObject(Object, Type, JsonSerializerSettings)` ← `SerializeObject(Object)`                                                                                                                                                                                                                                                                                                                                                                       |
|  -55.5% | -518.507 KiB |        <0.1% |   935 KiB → 416 KiB |         9 → 4 | `GetEnumerator()` (`System.Array`) ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Serialize(JsonWriter, Object, Type)` ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`) ← `SerializeObject(Object, Type, JsonSerializerSettings)` ← `SerializeObject(Object)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  -66.7% | -418.273 KiB |        <0.1% |   627 KiB → 208 KiB |         6 → 2 | `Ctor(wchar[], int32, int32)` (`System.String`) ← `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                       |
|   -2.3% | -416.406 KiB |         0.8% | 17.8 MiB → 17.4 MiB |     175 → 171 | `Concat(String, String)` (`System.String`) ← `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`) ← `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -33.3% | -416.406 KiB | 0.1% → <0.1% |  1.22 MiB → 833 KiB |        12 → 8 | `CreateInstance(Type, int32)` (`System.Array`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
