# Allocated heap profile

Allocated 2.05 GiB over 20,691 samples (104 KiB per sample).

| Category         |     % |     Size | Samples |
| ---------------- | ----: | -------: | ------: |
| Third-party      | 56.6% | 1.16 GiB |  11,718 |
| Standard library | 34.3% |  721 MiB |   7,088 |
| JIT              |  6.1% |  128 MiB |   1,260 |
| Ours             |  3.0% | 63.5 MiB |     625 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 2.05 GiB (100.0%, self 3.0%) Main() at Profile.Program
    ├── 1.13 GiB (55.1%, self 6.2%) DeserializeObject(String, Type, JsonSerializerSettings) at Newtonsoft.Json.JsonConvert
    │   ├── 995 MiB (47.3%, self 0.7%) DeserializeInternal(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
    │   │   └── 980 MiB (46.6%) Deserialize(JsonReader, Type, bool) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │       ├── … 588 MiB (27.9%, self 29.8% globally) RentBuffer(IArrayPool`1<wchar>, int32) at Newtonsoft.Json.Utilities.BufferUtils
    │   │       └── 393 MiB (18.7%) CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)
    │   │           ├── … 226 MiB (10.8%, self 2.4%) CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │           │   ├── 140 MiB (6.7%) PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)
    │   │           │   │   ├── … 75.7 MiB (3.6%, self 7.2% globally) Ctor(wchar[], int32, int32) at System.String
    │   │           │   │   └── … 64.3 MiB (3.1%, self 4.1% globally) set_Capacity(int32) at System.Collections.Generic.List`1[System.__Canon]
    │   │           │   └── 35.6 MiB (1.7%) CreateNewList(JsonReader, JsonArrayContract, bool&)
    │   │           │       └── 35.6 MiB (1.7%) CreateTemporaryCollection() at Newtonsoft.Json.Serialization.JsonArrayContract
    │   │           │           ├── 26.3 MiB (1.3%) CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]() at dynamicClass
    │   │           │           └── 9.25 MiB (0.4%) CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]() at dynamicClass
    │   │           └── … 166 MiB (7.9%) CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │               ├── 121 MiB (5.7%) PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)
    │   │               │   └── 121 MiB (5.7%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader …
    │   │               └── 45.6 MiB (2.2%) CreateProfile.Node() at dynamicClass
    │   └── 32.5 MiB (1.5%) 2 more callees, led by (1.5%) Deserialize(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
    ├── 656 MiB (31.2%, self 10.9%) SerializeObjectInternal(Object, Type, JsonSerializer) at Newtonsoft.Json.JsonConvert
    │   ├── 407 MiB (19.4%, self 1.5%) SerializeInternal(JsonWriter, Object, Type) at Newtonsoft.Json.JsonSerializer
    │   │   └── 375 MiB (17.8%) Serialize(JsonWriter, Object, Type) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   │       └── 375 MiB (17.8%) SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)
    │   │           ├── … 168 MiB (8.0%) ExpandByABlock(int32) at System.Text.StringBuilder
    │   │           ├── … 79.7 MiB (3.8%, self 1.7%) SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   │           │   ├── 34.3 MiB (1.6%) AddWithResize(!0) at System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]
    │   │           │   │   └── 34.3 MiB (1.6%, self 3.4% globally) set_Capacity(int32)
    │   │           │   └── 10.4 MiB (0.5%) GetEnumerator() at System.Array
    │   │           ├── … 71.4 MiB (3.4%, self 1.4%) WriteValue(JsonWriter, PrimitiveTypeCode, Object) at Newtonsoft.Json.JsonWriter
    │   │           │   └── 42.2 MiB (2.0%) WriteValue(float64) at Newtonsoft.Json.JsonTextWriter
    │   │           │       ├── … 24.4 MiB (1.2%) Ctor(ReadOnlySpan`1<wchar>) at System.String
    │   │           │       └── 17.8 MiB (0.8%) Concat(String, String) at System.String
    │   │           └── … 56 MiB (2.7%) SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   │               ├── 39 MiB (1.9%) GetValue(Object) at Newtonsoft.Json.Serialization.ExpressionValueProvider
    │   │               │   ├── 21 MiB (1.0%) lambda_method3(pMT: 0x10de2a660, Object) at dynamicClass
    │   │               │   └── 18 MiB (0.9%) lambda_method2(pMT: 0x10de2a660, Object) at dynamicClass
    │   │               └── 17 MiB (0.8%) AddWithResize(!0) at System.Collections.Generic.List`1[System.__Canon] …
    │   └── 10.2 MiB (0.5%) Serialize(JsonWriter, Object, Type) at Newtonsoft.Json.JsonSerializer
    ├── 158 MiB (7.5%) ToString() at System.Text.StringBuilder
    └── 67 MiB (3.2%) 2 more callees, led by (1.8%) DeserializeObject(String) at Newtonsoft.Json.JsonConvert
```

## Hottest functions

### Self size

Functions with the most bytes allocated within the function body, excluding callees.

|     % |     Size | Samples | Function                                                                                                                                                  | Location                                                            |
| ----: | -------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 29.8% |  626 MiB |   6,156 | ``RentBuffer(IArrayPool`1<wchar>, int32)``                                                                                                                | `Newtonsoft.Json.Utilities.BufferUtils`                             |
| 11.1% |  233 MiB |   2,289 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                                                                   | `Newtonsoft.Json.JsonConvert`                                       |
|  8.4% |  178 MiB |   1,747 | `ExpandByABlock(int32)`                                                                                                                                   | `System.Text.StringBuilder`                                         |
|  8.0% |  167 MiB |   1,647 | `ToString()`                                                                                                                                              | `System.Text.StringBuilder`                                         |
|  7.2% |  151 MiB |   1,481 | `Ctor(wchar[], int32, int32)`                                                                                                                             | `System.String`                                                     |
|  6.4% |  134 MiB |   1,316 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                                                                 | `Newtonsoft.Json.JsonConvert`                                       |
|  4.1% | 86.1 MiB |     847 | `set_Capacity(int32)`                                                                                                                                     | ``System.Collections.Generic.List`1[System.__Canon]``               |
|  3.4% | 70.6 MiB |     694 | `set_Capacity(int32)`                                                                                                                                     | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  3.0% | 63.5 MiB |     625 | `Main()`                                                                                                                                                  | `Profile.Program`                                                   |
|  2.5% | 52.3 MiB |     514 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                                                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`        |
|  2.3% | 48.6 MiB |     478 | `CreateProfile.Node()`                                                                                                                                    | `dynamicClass`                                                      |
|  1.7% |   36 MiB |     354 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`        |
|  1.6% | 33.1 MiB |     325 | `SerializeInternal(JsonWriter, Object, Type)`                                                                                                             | `Newtonsoft.Json.JsonSerializer`                                    |
|  1.4% | 30.3 MiB |     298 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                                                                       | `Newtonsoft.Json.JsonWriter`                                        |
|  1.3% | 28.1 MiB |     276 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass`                                                      |
|  1.2% | 25.6 MiB |     252 | ``Ctor(ReadOnlySpan`1<wchar>)``                                                                                                                           | `System.String`                                                     |
|  1.1% | 22.7 MiB |     223 | `lambda_method3(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass`                                                      |
|  0.9% |   19 MiB |     187 | `lambda_method2(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass`                                                      |
|  0.9% | 18.6 MiB |     183 | `Concat(String, String)`                                                                                                                                  | `System.String`                                                     |
|  0.8% |   16 MiB |     157 | `DeserializeInternal(JsonReader, Type)`                                                                                                                   | `Newtonsoft.Json.JsonSerializer`                                    |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Third-party

|     % |     Size | Samples | Function                                                                                                       | Location                                                     |
| ----: | -------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 29.8% |  626 MiB |   6,156 | ``RentBuffer(IArrayPool`1<wchar>, int32)``                                                                     | `Newtonsoft.Json.Utilities.BufferUtils`                      |
| 11.1% |  233 MiB |   2,289 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
|  6.4% |  134 MiB |   1,316 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                      | `Newtonsoft.Json.JsonConvert`                                |
|  2.5% | 52.3 MiB |     514 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  1.7% |   36 MiB |     354 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  1.6% | 33.1 MiB |     325 | `SerializeInternal(JsonWriter, Object, Type)`                                                                  | `Newtonsoft.Json.JsonSerializer`                             |
|  1.4% | 30.3 MiB |     298 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                            | `Newtonsoft.Json.JsonWriter`                                 |
|  0.8% |   16 MiB |     157 | `DeserializeInternal(JsonReader, Type)`                                                                        | `Newtonsoft.Json.JsonSerializer`                             |
|  0.5% | 10.6 MiB |     104 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonReader`                                 |
|  0.4% | 7.62 MiB |      75 | `Get(int32)`                                                                                                   | `Newtonsoft.Json.Utilities.BoxedPrimitives`                  |
|  0.3% |  6.1 MiB |      60 | `Get(float64)`                                                                                                 | `Newtonsoft.Json.Utilities.BoxedPrimitives`                  |
|  0.3% | 5.29 MiB |      52 | `Create()`                                                                                                     | `Newtonsoft.Json.JsonSerializer`                             |
| <0.1% |  937 KiB |       9 | `CreateDefault(JsonSerializerSettings)`                                                                        | `Newtonsoft.Json.JsonSerializer`                             |
| <0.1% |  729 KiB |       7 | `.ctor(JsonSerializer)`                                                                                        | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| <0.1% |  208 KiB |       2 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonWriter`                                 |

##### Standard library

|     % |     Size | Samples | Function                                                                              | Location                                                                  |
| ----: | -------: | ------: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
|  8.4% |  178 MiB |   1,747 | `ExpandByABlock(int32)`                                                               | `System.Text.StringBuilder`                                               |
|  8.0% |  167 MiB |   1,647 | `ToString()`                                                                          | `System.Text.StringBuilder`                                               |
|  7.2% |  151 MiB |   1,481 | `Ctor(wchar[], int32, int32)`                                                         | `System.String`                                                           |
|  4.1% | 86.1 MiB |     847 | `set_Capacity(int32)`                                                                 | ``System.Collections.Generic.List`1[System.__Canon]``                     |
|  3.4% | 70.6 MiB |     694 | `set_Capacity(int32)`                                                                 | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``       |
|  1.2% | 25.6 MiB |     252 | ``Ctor(ReadOnlySpan`1<wchar>)``                                                       | `System.String`                                                           |
|  0.9% | 18.6 MiB |     183 | `Concat(String, String)`                                                              | `System.String`                                                           |
|  0.6% | 11.9 MiB |     117 | `GetEnumerator()`                                                                     | `System.Array`                                                            |
|  0.4% | 9.36 MiB |      92 | `.ctor(int32, int32)`                                                                 | `System.Text.StringBuilder`                                               |
|  0.1% | 1.93 MiB |      19 | `CreateInstance(Type, int32)`                                                         | `System.Array`                                                            |
| <0.1% |  118 KiB |       1 | `TrimEventDescriptors(EventMetadata[]&)`                                              | `System.Diagnostics.Tracing.EventSource`                                  |
| <0.1% |  115 KiB |       1 | `AddEventDescriptor(EventMetadata[]&, String, EventAttribute, ParameterInfo[], bool)` | `System.Diagnostics.Tracing.EventSource`                                  |
| <0.1% |  110 KiB |       1 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)`       | `System.Diagnostics.Tracing.EventSource`                                  |
| <0.1% |  107 KiB |       1 | `PopulateMethods(Filter)`                                                             | ``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]`` |
| <0.1% |  105 KiB |       1 | `GetParameters(IRuntimeMethodInfo, MemberInfo, Signature, ParameterInfo&, bool)`      | `System.Reflection.RuntimeParameterInfo`                                  |
| <0.1% |  105 KiB |       1 | `GetCustomAttributeRecords(RuntimeModule, int32)`                                     | `System.Reflection.RuntimeCustomAttributeData`                            |
| <0.1% |  104 KiB |       1 | `Add(!0)`                                                                             | ``System.RuntimeType+ListBuilder`1[System.__Canon]``                      |
| <0.1% |  104 KiB |       1 | `InitializeCache()`                                                                   | `System.RuntimeType`                                                      |
| <0.1% |  103 KiB |       1 | `Resize(!!0[]&, int32)`                                                               | `System.Array`                                                            |

##### JIT

|    % |     Size | Samples | Function                                                                                                                                                  | Location       |
| ---: | -------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 2.3% | 48.6 MiB |     478 | `CreateProfile.Node()`                                                                                                                                    | `dynamicClass` |
| 1.3% | 28.1 MiB |     276 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass` |
| 1.1% | 22.7 MiB |     223 | `lambda_method3(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass` |
| 0.9% |   19 MiB |     187 | `lambda_method2(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass` |
| 0.5% | 9.76 MiB |      96 | ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()``                             | `dynamicClass` |

##### Ours

|    % |     Size | Samples | Function | Location          |
| ---: | -------: | ------: | -------- | ----------------- |
| 3.0% | 63.5 MiB |     625 | `Main()` | `Profile.Program` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`)

|     % |     Size | Samples | Caller                | Location                         |
| ----: | -------: | ------: | --------------------- | -------------------------------- |
| 97.3% |  609 MiB |   5,990 | `Read()`              | `Newtonsoft.Json.JsonTextReader` |
|  2.6% | 16.2 MiB |     159 | `EnsureBuffer()`      | `Newtonsoft.Json.JsonTextReader` |
|  0.1% |  729 KiB |       7 | `EnsureWriteBuffer()` | `Newtonsoft.Json.JsonTextWriter` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

|     % |     Size | Samples | Caller                                                  | Location                      |
| ----: | -------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 99.0% |  230 MiB |   2,265 | `Main()`                                                | `Profile.Program`             |
|  1.0% | 2.44 MiB |      24 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `ExpandByABlock(int32)` (`System.Text.StringBuilder`)

|      % |    Size | Samples | Caller                               | Location                    |
| -----: | ------: | ------: | ------------------------------------ | --------------------------- |
| 100.0% | 178 MiB |   1,747 | `AppendWithExpansion(wchar&, int32)` | `System.Text.StringBuilder` |

##### `ToString()` (`System.Text.StringBuilder`)

|     % |     Size | Samples | Caller                                                  | Location                                     |
| ----: | -------: | ------: | ------------------------------------------------------- | -------------------------------------------- |
| 94.2% |  158 MiB |   1,551 | `Main()`                                                | `Profile.Program`                            |
|  5.8% | 9.66 MiB |      95 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`                |
|  0.1% |  104 KiB |       1 | `TranslateToManifestConvention(String, String)`         | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `Ctor(wchar[], int32, int32)` (`System.String`)

|     % |     Size | Samples | Caller                                    | Location                                    |
| ----: | -------: | ------: | ----------------------------------------- | ------------------------------------------- |
| 76.9% |  116 MiB |   1,139 | `ParseReadString(wchar, ReadType)`        | `Newtonsoft.Json.JsonTextReader`            |
| 20.0% | 30.1 MiB |     296 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader`            |
|  3.1% | 4.68 MiB |      46 | `ToString()`                              | `Newtonsoft.Json.Utilities.StringReference` |

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|     % |     Size | Samples | Caller                                              | Location                      |
| ----: | -------: | ------: | --------------------------------------------------- | ----------------------------- |
| 98.1% |  131 MiB |   1,291 | `Main()`                                            | `Profile.Program`             |
|  1.9% | 2.54 MiB |      25 | `DeserializeObject(String, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `set_Capacity(int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |     Size | Samples | Caller              | Location                                              |
| -----: | -------: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% | 86.1 MiB |     847 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % |     Size | Samples | Caller              | Location                                                            |
| ----: | -------: | ------: | ------------------- | ------------------------------------------------------------------- |
| 95.5% | 67.4 MiB |     663 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  4.5% | 3.15 MiB |      31 | `Grow(int32)`       | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |     Size | Samples | Caller                                                                                                           | Location                                                     |
| -----: | -------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 52.3 MiB |     514 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateProfile.Node()` (`dynamicClass`)

|     % |     Size | Samples | Caller                                                                                                    | Location                                                     |
| ----: | -------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 95.2% | 46.3 MiB |     455 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  4.8% | 2.34 MiB |      23 | `CreateNewObject(JsonReader, JsonObjectContract, JsonProperty, JsonProperty, String, bool&)`              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |   Size | Samples | Caller                                                                                                | Location                                                     |
| -----: | -----: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 36 MiB |     354 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |     Size | Samples | Caller                                                  | Location                         |
| ----: | -------: | ------: | ------------------------------------------------------- | -------------------------------- |
| 97.2% | 32.1 MiB |     316 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`    |
|  2.8% |  937 KiB |       9 | `Serialize(JsonWriter, Object, Type)`                   | `Newtonsoft.Json.JsonSerializer` |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`)

|      % |     Size | Samples | Caller                                                                                                | Location                                                     |
| -----: | -------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 30.3 MiB |     298 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` (`dynamicClass`)

|      % |     Size | Samples | Caller                        | Location                                          |
| -----: | -------: | ------: | ----------------------------- | ------------------------------------------------- |
| 100.0% | 28.1 MiB |     276 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### ``Ctor(ReadOnlySpan`1<wchar>)`` (`System.String`)

|      % |     Size | Samples | Caller       | Location                               |
| -----: | -------: | ------: | ------------ | -------------------------------------- |
| 100.0% | 25.6 MiB |     252 | `ToString()` | ``System.ReadOnlySpan`1[System.Char]`` |

##### `lambda_method3(pMT: 0x10de2a660, Object)` (`dynamicClass`)

|      % |     Size | Samples | Caller             | Location                                                |
| -----: | -------: | ------: | ------------------ | ------------------------------------------------------- |
| 100.0% | 22.7 MiB |     223 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `lambda_method2(pMT: 0x10de2a660, Object)` (`dynamicClass`)

|      % |   Size | Samples | Caller             | Location                                                |
| -----: | -----: | ------: | ------------------ | ------------------------------------------------------- |
| 100.0% | 19 MiB |     187 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `Concat(String, String)` (`System.String`)

|     % |     Size | Samples | Caller                                | Location                         |
| ----: | -------: | ------: | ------------------------------------- | -------------------------------- |
| 95.6% | 17.8 MiB |     175 | `WriteValue(float64)`                 | `Newtonsoft.Json.JsonTextWriter` |
|  4.4% |  833 KiB |       8 | `EnsureDecimalPlace(float64, String)` | `Newtonsoft.Json.JsonConvert`    |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |     Size | Samples | Caller                                                    | Location                         |
| ----: | -------: | ------: | --------------------------------------------------------- | -------------------------------- |
| 93.6% | 14.9 MiB |     147 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert`    |
|  6.4% | 1.02 MiB |      10 | `Deserialize(JsonReader, Type)`                           | `Newtonsoft.Json.JsonSerializer` |

##### `GetEnumerator()` (`System.Array`)

|      % |     Size | Samples | Caller                                                                                                         | Location                                                     |
| -----: | -------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 11.9 MiB |     117 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`)

|     % |     Size | Samples | Caller                              | Location                         |
| ----: | -------: | ------: | ----------------------------------- | -------------------------------- |
| 96.2% | 10.2 MiB |     100 | `ParseValue()`                      | `Newtonsoft.Json.JsonTextReader` |
|  3.8% |  416 KiB |       4 | `SetToken(JsonToken, Object, bool)` | `Newtonsoft.Json.JsonReader`     |

##### ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()`` (`dynamicClass`)

|      % |     Size | Samples | Caller                        | Location                                          |
| -----: | -------: | ------: | ----------------------------- | ------------------------------------------------- |
| 100.0% | 9.76 MiB |      96 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### `.ctor(int32, int32)` (`System.Text.StringBuilder`)

|      % |     Size | Samples | Caller                                                  | Location                      |
| -----: | -------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 100.0% | 9.36 MiB |      92 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert` |

##### `Get(int32)` (`Newtonsoft.Json.Utilities.BoxedPrimitives`)

|      % |     Size | Samples | Caller                                    | Location                         |
| -----: | -------: | ------: | ----------------------------------------- | -------------------------------- |
| 100.0% | 7.62 MiB |      75 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `Get(float64)` (`Newtonsoft.Json.Utilities.BoxedPrimitives`)

|      % |    Size | Samples | Caller                                    | Location                         |
| -----: | ------: | ------: | ----------------------------------------- | -------------------------------- |
| 100.0% | 6.1 MiB |      60 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `Create()` (`Newtonsoft.Json.JsonSerializer`)

|      % |     Size | Samples | Caller                           | Location                         |
| -----: | -------: | ------: | -------------------------------- | -------------------------------- |
| 100.0% | 5.29 MiB |      52 | `Create(JsonSerializerSettings)` | `Newtonsoft.Json.JsonSerializer` |

##### `CreateInstance(Type, int32)` (`System.Array`)

|      % |     Size | Samples | Caller                                                                     | Location                                                     |
| -----: | -------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 1.93 MiB |      19 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateDefault(JsonSerializerSettings)` (`Newtonsoft.Json.JsonSerializer`)

|      % |    Size | Samples | Caller                                                    | Location                      |
| -----: | ------: | ------: | --------------------------------------------------------- | ----------------------------- |
| 100.0% | 937 KiB |       9 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `.ctor(JsonSerializer)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Size | Samples | Caller                                        | Location                         |
| -----: | ------: | ------: | --------------------------------------------- | -------------------------------- |
| 100.0% | 729 KiB |       7 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `Push(JsonContainerType)` (`Newtonsoft.Json.JsonWriter`)

|      % |    Size | Samples | Caller                                             | Location                     |
| -----: | ------: | ------: | -------------------------------------------------- | ---------------------------- |
| 100.0% | 208 KiB |       2 | `InternalWriteStart(JsonToken, JsonContainerType)` | `Newtonsoft.Json.JsonWriter` |

##### `TrimEventDescriptors(EventMetadata[]&)` (`System.Diagnostics.Tracing.EventSource`)

|      % |    Size | Samples | Caller                                                                          | Location                                 |
| -----: | ------: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| 100.0% | 118 KiB |       1 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `AddEventDescriptor(EventMetadata[]&, String, EventAttribute, ParameterInfo[], bool)` (`System.Diagnostics.Tracing.EventSource`)

|      % |    Size | Samples | Caller                                                                          | Location                                 |
| -----: | ------: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| 100.0% | 115 KiB |       1 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`)

|      % |    Size | Samples | Caller                           | Location                                 |
| -----: | ------: | ------: | -------------------------------- | ---------------------------------------- |
| 100.0% | 110 KiB |       1 | `EnsureDescriptorsInitialized()` | `System.Diagnostics.Tracing.EventSource` |

##### `PopulateMethods(Filter)` (``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]``)

|      % |    Size | Samples | Caller                                                                           | Location                                                                  |
| -----: | ------: | ------: | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 100.0% | 107 KiB |       1 | `GetListByName(wchar*, int32, unsigned int8*, int32, MemberListType, CacheType)` | ``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]`` |

##### `GetParameters(IRuntimeMethodInfo, MemberInfo, Signature, ParameterInfo&, bool)` (`System.Reflection.RuntimeParameterInfo`)

|      % |    Size | Samples | Caller                       | Location                              |
| -----: | ------: | ------: | ---------------------------- | ------------------------------------- |
| 100.0% | 105 KiB |       1 | `FetchNonReturnParameters()` | `System.Reflection.RuntimeMethodInfo` |

##### `GetCustomAttributeRecords(RuntimeModule, int32)` (`System.Reflection.RuntimeCustomAttributeData`)

|      % |    Size | Samples | Caller                                                                                                          | Location                            |
| -----: | ------: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 105 KiB |       1 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### `Add(!0)` (``System.RuntimeType+ListBuilder`1[System.__Canon]``)

|      % |    Size | Samples | Caller                                                                               | Location             |
| -----: | ------: | ------: | ------------------------------------------------------------------------------------ | -------------------- |
| 100.0% | 104 KiB |       1 | `GetMethodCandidates(String, int32, BindingFlags, CallingConventions, Type[], bool)` | `System.RuntimeType` |

##### `InitializeCache()` (`System.RuntimeType`)

|      % |    Size | Samples | Caller                       | Location             |
| -----: | ------: | ------: | ---------------------------- | -------------------- |
| 100.0% | 104 KiB |       1 | `GetGenericTypeDefinition()` | `System.RuntimeType` |

##### `Resize(!!0[]&, int32)` (`System.Array`)

|      % |    Size | Samples | Caller    | Location                                             |
| -----: | ------: | ------: | --------- | ---------------------------------------------------- |
| 100.0% | 103 KiB |       1 | `Add(!0)` | ``System.RuntimeType+ListBuilder`1[System.__Canon]`` |

### Total size

Functions with the most bytes allocated within the function and its callees. Every value includes callees.

|      % |     Size | Samples | Function                                                                                                         | Location                                                     |
| -----: | -------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 2.05 GiB |  20,685 | `Main()`                                                                                                         | `Profile.Program`                                            |
|  56.9% | 1.17 GiB |  11,769 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
|  50.3% | 1.03 GiB |  10,416 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
|  49.6% | 1.02 GiB |  10,259 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  39.7% |  834 MiB |   8,205 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  32.5% |  683 MiB |   6,716 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
|  29.8% |  626 MiB |   6,159 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
|  29.8% |  626 MiB |   6,156 | ``RentBuffer(IArrayPool`1<wchar>, int32)``                                                                       | `Newtonsoft.Json.Utilities.BufferUtils`                      |
|  20.5% |  431 MiB |   4,240 | `SerializeInternal(JsonWriter, Object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
|  19.9% |  418 MiB |   4,110 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  19.9% |  418 MiB |   4,110 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  19.1% |  401 MiB |   3,942 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  18.9% |  397 MiB |   3,908 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  18.9% |  397 MiB |   3,908 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  18.9% |  397 MiB |   3,908 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  15.3% |  323 MiB |   3,173 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  14.9% |  314 MiB |   3,091 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  12.6% |  266 MiB |   2,616 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   8.4% |  178 MiB |   1,747 | `ExpandByABlock(int32)`                                                                                          | `System.Text.StringBuilder`                                  |
|   8.4% |  178 MiB |   1,747 | `AppendWithExpansion(wchar&, int32)`                                                                             | `System.Text.StringBuilder`                                  |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Third-party

|     % |     Size | Samples | Function                                                                                                         | Location                                                     |
| ----: | -------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 56.9% | 1.17 GiB |  11,769 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
| 50.3% | 1.03 GiB |  10,416 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
| 49.6% | 1.02 GiB |  10,259 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 39.7% |  834 MiB |   8,205 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| 32.5% |  683 MiB |   6,716 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
| 29.8% |  626 MiB |   6,159 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
| 29.8% |  626 MiB |   6,156 | ``RentBuffer(IArrayPool`1<wchar>, int32)``                                                                       | `Newtonsoft.Json.Utilities.BufferUtils`                      |
| 20.5% |  431 MiB |   4,240 | `SerializeInternal(JsonWriter, Object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
| 19.9% |  418 MiB |   4,110 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 19.9% |  418 MiB |   4,110 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 19.1% |  401 MiB |   3,942 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 18.9% |  397 MiB |   3,908 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 18.9% |  397 MiB |   3,908 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 18.9% |  397 MiB |   3,908 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 15.3% |  323 MiB |   3,173 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 14.9% |  314 MiB |   3,091 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 12.6% |  266 MiB |   2,616 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  8.4% |  178 MiB |   1,747 | `WriteNull()`                                                                                                    | `Newtonsoft.Json.JsonTextWriter`                             |
|  5.7% |  119 MiB |   1,172 | `ParseReadString(wchar, ReadType)`                                                                               | `Newtonsoft.Json.JsonTextReader`                             |
|  5.7% |  119 MiB |   1,172 | `ReadStringValue(ReadType)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |

##### Standard library

|    % |     Size | Samples | Function                                          | Location                                                            |
| ---: | -------: | ------: | ------------------------------------------------- | ------------------------------------------------------------------- |
| 8.4% |  178 MiB |   1,747 | `ExpandByABlock(int32)`                           | `System.Text.StringBuilder`                                         |
| 8.4% |  178 MiB |   1,747 | `AppendWithExpansion(wchar&, int32)`              | `System.Text.StringBuilder`                                         |
| 8.0% |  167 MiB |   1,647 | `ToString()`                                      | `System.Text.StringBuilder`                                         |
| 7.2% |  151 MiB |   1,481 | `Ctor(wchar[], int32, int32)`                     | `System.String`                                                     |
| 4.1% | 86.1 MiB |     847 | `set_Capacity(int32)`                             | ``System.Collections.Generic.List`1[System.__Canon]``               |
| 4.1% | 86.1 MiB |     847 | `AddWithResize(!0)`                               | ``System.Collections.Generic.List`1[System.__Canon]``               |
| 3.4% | 70.6 MiB |     694 | `set_Capacity(int32)`                             | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
| 3.4% | 70.6 MiB |     694 | `AddWithResize(!0)`                               | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
| 3.2% | 68.2 MiB |     671 | `System.Collections.IList.Add(Object)`            | ``System.Collections.Generic.List`1[System.__Canon]``               |
| 1.2% | 25.6 MiB |     252 | ``Ctor(ReadOnlySpan`1<wchar>)``                   | `System.String`                                                     |
| 1.2% | 25.6 MiB |     252 | `ToString()`                                      | ``System.ReadOnlySpan`1[System.Char]``                              |
| 1.2% | 25.6 MiB |     252 | `FormatDouble(float64, String, NumberFormatInfo)` | `System.Number`                                                     |
| 0.9% | 18.6 MiB |     183 | `Concat(String, String)`                          | `System.String`                                                     |
| 0.6% | 11.9 MiB |     117 | `GetEnumerator()`                                 | `System.Array`                                                      |
| 0.4% | 9.36 MiB |      92 | `.ctor(int32, int32)`                             | `System.Text.StringBuilder`                                         |
| 0.4% | 8.74 MiB |      86 | `Write(String)`                                   | `System.IO.StringWriter`                                            |
| 0.2% | 3.56 MiB |      35 | `Append(String)`                                  | `System.Text.StringBuilder`                                         |
| 0.1% | 3.15 MiB |      31 | `Grow(int32)`                                     | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
| 0.1% | 1.93 MiB |      19 | `CreateInstance(Type, int32)`                     | `System.Array`                                                      |
| 0.1% | 1.63 MiB |      16 | `Add(!0)`                                         | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### JIT

|    % |     Size | Samples | Function                                                                                                                                                  | Location       |
| ---: | -------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 2.3% | 48.6 MiB |     478 | `CreateProfile.Node()`                                                                                                                                    | `dynamicClass` |
| 1.3% | 28.1 MiB |     276 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass` |
| 1.1% | 22.7 MiB |     223 | `lambda_method3(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass` |
| 0.9% |   19 MiB |     187 | `lambda_method2(pMT: 0x10de2a660, Object)`                                                                                                                | `dynamicClass` |
| 0.5% | 9.76 MiB |      96 | ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()``                             | `dynamicClass` |

##### Ours

|      % |     Size | Samples | Function | Location          |
| -----: | -------: | ------: | -------- | ----------------- |
| 100.0% | 2.05 GiB |  20,685 | `Main()` | `Profile.Program` |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|     % |     Size | Samples | Caller                                              | Location                      |
| ----: | -------: | ------: | --------------------------------------------------- | ----------------------------- |
| 96.9% | 1.13 GiB |  11,400 | `Main()`                                            | `Profile.Program`             |
|  3.1% | 37.5 MiB |     369 | `DeserializeObject(String, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |     Size | Samples | Caller                                                    | Location                         |
| ----: | -------: | ------: | --------------------------------------------------------- | -------------------------------- |
| 94.0% |  995 MiB |   9,789 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert`    |
|  6.0% | 63.7 MiB |     627 | `Deserialize(JsonReader, Type)`                           | `Newtonsoft.Json.JsonSerializer` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |     Size | Samples | Caller                                  | Location                         |
| -----: | -------: | ------: | --------------------------------------- | -------------------------------- |
| 100.0% | 1.02 GiB |  10,259 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % |     Size | Samples | Caller                                                                         | Location                                                     |
| ----: | -------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 74.9% |  625 MiB |   6,149 | `Deserialize(JsonReader, Type, bool)`                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 15.4% |  128 MiB |   1,262 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  9.7% | 80.7 MiB |     794 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

|     % |    Size | Samples | Caller                                                  | Location                      |
| ----: | ------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 96.0% | 656 MiB |   6,450 | `Main()`                                                | `Profile.Program`             |
|  4.0% |  27 MiB |     266 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|     % |     Size | Samples | Caller                            | Location                     |
| ----: | -------: | ------: | --------------------------------- | ---------------------------- |
| 97.3% |  609 MiB |   5,990 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |
|  2.7% | 17.2 MiB |     169 | `ReadAndMoveToContent()`          | `Newtonsoft.Json.JsonReader` |

##### ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`)

|     % |     Size | Samples | Caller                | Location                         |
| ----: | -------: | ------: | --------------------- | -------------------------------- |
| 97.3% |  609 MiB |   5,990 | `Read()`              | `Newtonsoft.Json.JsonTextReader` |
|  2.6% | 16.2 MiB |     159 | `EnsureBuffer()`      | `Newtonsoft.Json.JsonTextReader` |
|  0.1% |  729 KiB |       7 | `EnsureWriteBuffer()` | `Newtonsoft.Json.JsonTextWriter` |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |     Size | Samples | Caller                                                  | Location                         |
| ----: | -------: | ------: | ------------------------------------------------------- | -------------------------------- |
| 94.5% |  407 MiB |   4,005 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`    |
|  5.5% | 23.9 MiB |     235 | `Serialize(JsonWriter, Object, Type)`                   | `Newtonsoft.Json.JsonSerializer` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Size | Samples | Caller                                                                                                           | Location                                                     |
| -----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 418 MiB |   4,110 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |     Size | Samples | Caller                                                                                                   | Location                                                     |
| -----: | -------: | ------: | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |  418 MiB |   4,110 | `Deserialize(JsonReader, Type, bool)`                                                                    | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  72.5% |  303 MiB |   2,980 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  43.5% |  182 MiB |   1,788 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   2.7% | 11.3 MiB |     111 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Size | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 401 MiB |   3,942 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Size | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 397 MiB |   3,908 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Size | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 397 MiB |   3,908 | `Serialize(JsonWriter, Object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  92.0% | 366 MiB |   3,595 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  64.7% | 257 MiB |   2,528 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Size | Samples | Caller                                        | Location                         |
| -----: | ------: | ------: | --------------------------------------------- | -------------------------------- |
| 100.0% | 397 MiB |   3,908 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Size | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 323 MiB |   3,173 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Size | Samples | Caller                                                                                                           | Location                                                     |
| -----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 314 MiB |   3,091 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Size | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 266 MiB |   2,616 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ExpandByABlock(int32)` (`System.Text.StringBuilder`)

|      % |    Size | Samples | Caller                               | Location                    |
| -----: | ------: | ------: | ------------------------------------ | --------------------------- |
| 100.0% | 178 MiB |   1,747 | `AppendWithExpansion(wchar&, int32)` | `System.Text.StringBuilder` |

##### `AppendWithExpansion(wchar&, int32)` (`System.Text.StringBuilder`)

|     % |     Size | Samples | Caller           | Location                         |
| ----: | -------: | ------: | ---------------- | -------------------------------- |
| 95.1% |  169 MiB |   1,661 | `WriteNull()`    | `Newtonsoft.Json.JsonTextWriter` |
|  2.9% | 5.19 MiB |      51 | `Write(String)`  | `System.IO.StringWriter`         |
|  2.0% | 3.56 MiB |      35 | `Append(String)` | `System.Text.StringBuilder`      |

##### `WriteNull()` (`Newtonsoft.Json.JsonTextWriter`)

|      % |    Size | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 178 MiB |   1,747 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ToString()` (`System.Text.StringBuilder`)

|     % |     Size | Samples | Caller                                                  | Location                                     |
| ----: | -------: | ------: | ------------------------------------------------------- | -------------------------------------------- |
| 94.2% |  158 MiB |   1,551 | `Main()`                                                | `Profile.Program`                            |
|  5.8% | 9.66 MiB |      95 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`                |
|  0.1% |  104 KiB |       1 | `TranslateToManifestConvention(String, String)`         | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `Ctor(wchar[], int32, int32)` (`System.String`)

|     % |     Size | Samples | Caller                                    | Location                                    |
| ----: | -------: | ------: | ----------------------------------------- | ------------------------------------------- |
| 76.9% |  116 MiB |   1,139 | `ParseReadString(wchar, ReadType)`        | `Newtonsoft.Json.JsonTextReader`            |
| 20.0% | 30.1 MiB |     296 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader`            |
|  3.1% | 4.68 MiB |      46 | `ToString()`                              | `Newtonsoft.Json.Utilities.StringReference` |

##### `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % |     Size | Samples | Caller                         | Location                         |
| ----: | -------: | ------: | ------------------------------ | -------------------------------- |
| 97.2% |  116 MiB |   1,139 | `ReadStringValue(ReadType)`    | `Newtonsoft.Json.JsonTextReader` |
|  2.8% | 3.36 MiB |      33 | `ParseString(wchar, ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % |     Size | Samples | Caller                            | Location                         |
| ----: | -------: | ------: | --------------------------------- | -------------------------------- |
| 97.5% |  116 MiB |   1,143 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |
|  2.5% | 2.95 MiB |      29 | `ReadAsString()`                  | `Newtonsoft.Json.JsonTextReader` |

##### `set_Capacity(int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |     Size | Samples | Caller              | Location                                              |
| -----: | -------: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% | 86.1 MiB |     847 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % |     Size | Samples | Caller                                                                                                       | Location                                                     |
| ----: | -------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 79.2% | 68.2 MiB |     671 | `System.Collections.IList.Add(Object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 20.8% | 17.9 MiB |     176 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % |     Size | Samples | Caller              | Location                                                            |
| ----: | -------: | ------: | ------------------- | ------------------------------------------------------------------- |
| 95.5% | 67.4 MiB |     663 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  4.5% | 3.15 MiB |      31 | `Grow(int32)`       | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % |     Size | Samples | Caller                                                                                                         | Location                                                            |
| ----: | -------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 49.9% | 35.2 MiB |     346 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`        |
| 47.5% | 33.6 MiB |     330 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonReader`                                        |
|  2.3% | 1.63 MiB |      16 | `Add(!0)`                                                                                                      | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  0.3% |  208 KiB |       2 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonWriter`                                        |

##### `System.Collections.IList.Add(Object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |     Size | Samples | Caller                                                                     | Location                                                     |
| -----: | -------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 68.2 MiB |     671 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateProfile.Node()` (`dynamicClass`)

|     % |     Size | Samples | Caller                                                                                                    | Location                                                     |
| ----: | -------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 95.2% | 46.3 MiB |     455 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  4.8% | 2.34 MiB |      23 | `CreateNewObject(JsonReader, JsonObjectContract, JsonProperty, JsonProperty, String, bool&)`              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` (`dynamicClass`)

|      % |     Size | Samples | Caller                        | Location                                          |
| -----: | -------: | ------: | ----------------------------- | ------------------------------------------------- |
| 100.0% | 28.1 MiB |     276 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### ``Ctor(ReadOnlySpan`1<wchar>)`` (`System.String`)

|      % |     Size | Samples | Caller       | Location                               |
| -----: | -------: | ------: | ------------ | -------------------------------------- |
| 100.0% | 25.6 MiB |     252 | `ToString()` | ``System.ReadOnlySpan`1[System.Char]`` |

##### `ToString()` (``System.ReadOnlySpan`1[System.Char]``)

|      % |     Size | Samples | Caller                                            | Location        |
| -----: | -------: | ------: | ------------------------------------------------- | --------------- |
| 100.0% | 25.6 MiB |     252 | `FormatDouble(float64, String, NumberFormatInfo)` | `System.Number` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|     % |     Size | Samples | Caller                                                | Location                         |
| ----: | -------: | ------: | ----------------------------------------------------- | -------------------------------- |
| 96.4% | 24.7 MiB |     243 | `WriteValue(float64)`                                 | `Newtonsoft.Json.JsonTextWriter` |
|  3.6% |  938 KiB |       9 | `ToString(float64, FloatFormatHandling, wchar, bool)` | `Newtonsoft.Json.JsonConvert`    |

##### `lambda_method3(pMT: 0x10de2a660, Object)` (`dynamicClass`)

|      % |     Size | Samples | Caller             | Location                                                |
| -----: | -------: | ------: | ------------------ | ------------------------------------------------------- |
| 100.0% | 22.7 MiB |     223 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `lambda_method2(pMT: 0x10de2a660, Object)` (`dynamicClass`)

|      % |   Size | Samples | Caller             | Location                                                |
| -----: | -----: | ------: | ------------------ | ------------------------------------------------------- |
| 100.0% | 19 MiB |     187 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.ExpressionValueProvider` |

##### `Concat(String, String)` (`System.String`)

|     % |     Size | Samples | Caller                                | Location                         |
| ----: | -------: | ------: | ------------------------------------- | -------------------------------- |
| 95.6% | 17.8 MiB |     175 | `WriteValue(float64)`                 | `Newtonsoft.Json.JsonTextWriter` |
|  4.4% |  833 KiB |       8 | `EnsureDecimalPlace(float64, String)` | `Newtonsoft.Json.JsonConvert`    |

##### `GetEnumerator()` (`System.Array`)

|      % |     Size | Samples | Caller                                                                                                         | Location                                                     |
| -----: | -------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 11.9 MiB |     117 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()`` (`dynamicClass`)

|      % |     Size | Samples | Caller                        | Location                                          |
| -----: | -------: | ------: | ----------------------------- | ------------------------------------------------- |
| 100.0% | 9.76 MiB |      96 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### `.ctor(int32, int32)` (`System.Text.StringBuilder`)

|      % |     Size | Samples | Caller                                                  | Location                      |
| -----: | -------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 100.0% | 9.36 MiB |      92 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert` |

##### `Write(String)` (`System.IO.StringWriter`)

|     % |     Size | Samples | Caller                                  | Location                         |
| ----: | -------: | ------: | --------------------------------------- | -------------------------------- |
| 64.0% | 5.59 MiB |      55 | `WriteValueInternal(String, JsonToken)` | `Newtonsoft.Json.JsonTextWriter` |
| 36.0% | 3.15 MiB |      31 | `WriteNull()`                           | `Newtonsoft.Json.JsonTextWriter` |

##### `Append(String)` (`System.Text.StringBuilder`)

|      % |     Size | Samples | Caller          | Location                 |
| -----: | -------: | ------: | --------------- | ------------------------ |
| 100.0% | 3.56 MiB |      35 | `Write(String)` | `System.IO.StringWriter` |

##### `Grow(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|      % |     Size | Samples | Caller              | Location                                                            |
| -----: | -------: | ------: | ------------------- | ------------------------------------------------------------------- |
| 100.0% | 3.15 MiB |      31 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `CreateInstance(Type, int32)` (`System.Array`)

|      % |     Size | Samples | Caller                                                                     | Location                                                     |
| -----: | -------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 1.93 MiB |      19 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Add(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % |     Size | Samples | Caller                    | Location                     |
| ----: | -------: | ------: | ------------------------- | ---------------------------- |
| 62.5% | 1.02 MiB |      10 | `Push(JsonContainerType)` | `Newtonsoft.Json.JsonWriter` |
| 37.5% |  625 KiB |       6 | `Push(JsonContainerType)` | `Newtonsoft.Json.JsonReader` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Main()` (`Profile.Program`)

|     % |     Size | Samples | Callee                                                    | Location                      |
| ----: | -------: | ------: | --------------------------------------------------------- | ----------------------------- |
| 55.1% | 1.13 GiB |  11,400 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |
| 31.2% |  656 MiB |   6,450 | `SerializeObjectInternal(Object, Type, JsonSerializer)`   | `Newtonsoft.Json.JsonConvert` |
|  7.5% |  158 MiB |   1,551 | `ToString()`                                              | `System.Text.StringBuilder`   |
|  1.8% | 37.5 MiB |     369 | `DeserializeObject(String)`                               | `Newtonsoft.Json.JsonConvert` |
|  1.4% | 29.5 MiB |     290 | `SerializeObject(Object)`                                 | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|     % |     Size | Samples | Callee                                  | Location                         |
| ----: | -------: | ------: | --------------------------------------- | -------------------------------- |
| 83.2% |  995 MiB |   9,789 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |
|  5.3% | 63.7 MiB |     627 | `Deserialize(JsonReader, Type)`         | `Newtonsoft.Json.JsonSerializer` |
|  0.3% | 3.76 MiB |      37 | `CreateDefault(JsonSerializerSettings)` | `Newtonsoft.Json.JsonSerializer` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |     Size | Samples | Callee                                | Location                                                     |
| ----: | -------: | ------: | ------------------------------------- | ------------------------------------------------------------ |
| 98.5% | 1.02 GiB |  10,259 | `Deserialize(JsonReader, Type, bool)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |    Size | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 59.9% | 625 MiB |   6,149 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| 40.1% | 418 MiB |   4,110 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % |     Size | Samples | Callee                      | Location                         |
| ----: | -------: | ------: | --------------------------- | -------------------------------- |
| 73.0% |  609 MiB |   5,990 | `Read()`                    | `Newtonsoft.Json.JsonTextReader` |
| 13.9% |  116 MiB |   1,143 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
|  5.2% | 43.7 MiB |     430 | `ParseValue()`              | `Newtonsoft.Json.JsonTextReader` |
|  5.2% | 43.5 MiB |     428 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
|  2.1% | 17.2 MiB |     169 | `ReadAndMoveToContent()`    | `Newtonsoft.Json.JsonReader`     |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

|     % |     Size | Samples | Callee                                        | Location                         |
| ----: | -------: | ------: | --------------------------------------------- | -------------------------------- |
| 59.6% |  407 MiB |   4,005 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |
|  3.5% | 23.9 MiB |     235 | `Serialize(JsonWriter, Object, Type)`         | `Newtonsoft.Json.JsonSerializer` |
|  1.4% | 9.66 MiB |      95 | `ToString()`                                  | `System.Text.StringBuilder`      |
|  1.4% | 9.36 MiB |      92 | `.ctor(int32, int32)`                         | `System.Text.StringBuilder`      |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|     % |     Size | Samples | Callee                                     | Location                                |
| ----: | -------: | ------: | ------------------------------------------ | --------------------------------------- |
| 97.3% |  609 MiB |   5,990 | ``RentBuffer(IArrayPool`1<wchar>, int32)`` | `Newtonsoft.Json.Utilities.BufferUtils` |
|  2.6% | 16.2 MiB |     159 | `EnsureBuffer()`                           | `Newtonsoft.Json.JsonTextReader`        |
|  0.2% | 1.02 MiB |      10 | `ParseValue()`                             | `Newtonsoft.Json.JsonTextReader`        |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |    Size | Samples | Callee                                | Location                                                     |
| ----: | ------: | ------: | ------------------------------------- | ------------------------------------------------------------ |
| 92.2% | 397 MiB |   3,908 | `Serialize(JsonWriter, Object, Type)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.2% | 729 KiB |       7 | `.ctor(JsonSerializer)`               | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |     Size | Samples | Callee                                                                                       | Location                                                     |
| ----: | -------: | ------: | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 95.9% |  401 MiB |   3,942 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 11.1% | 46.3 MiB |     455 | `CreateProfile.Node()`                                                                       | `dynamicClass`                                               |
|  0.6% | 2.34 MiB |      23 | `CreateNewObject(JsonReader, JsonObjectContract, JsonProperty, JsonProperty, String, bool&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Size | Samples | Callee                                                                                                    | Location                                                     |
| -----: | ------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 418 MiB |   4,110 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  75.2% | 314 MiB |   3,091 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |     Size | Samples | Callee                                                                                                           | Location                                                     |
| ----: | -------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 75.6% |  303 MiB |   2,980 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 32.0% |  128 MiB |   1,262 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  2.8% | 11.3 MiB |     111 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)`         | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |     Size | Samples | Callee                                                                                                                   | Location                                                     |
| ----: | -------: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 92.0% |  366 MiB |   3,595 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                    | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 10.0% | 39.5 MiB |     389 | `GetValue(Object)`                                                                                                       | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|  4.5% | 17.9 MiB |     176 | `AddWithResize(!0)`                                                                                                      | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  0.6% | 2.54 MiB |      25 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |     Size | Samples | Callee                                                                                                             | Location                                                     |
| -----: | -------: | ------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |  397 MiB |   3,908 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`       | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  81.2% |  323 MiB |   3,173 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  44.7% |  178 MiB |   1,747 | `WriteNull()`                                                                                                      | `Newtonsoft.Json.JsonTextWriter`                             |
|  18.5% | 73.6 MiB |     724 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                                | `Newtonsoft.Json.JsonWriter`                                 |
|   0.4% | 1.63 MiB |      16 | `SerializePrimitive(JsonWriter, Object, JsonPrimitiveContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Size | Samples | Callee                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 397 MiB |   3,908 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |     Size | Samples | Callee                                                                                                | Location                                                            |
| ----: | -------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 79.7% |  257 MiB |   2,528 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`        |
| 10.9% | 35.2 MiB |     346 | `AddWithResize(!0)`                                                                                   | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  3.7% | 11.9 MiB |     117 | `GetEnumerator()`                                                                                     | `System.Array`                                                      |
|  0.4% | 1.42 MiB |      14 | `WriteStartArray()`                                                                                   | `Newtonsoft.Json.JsonTextWriter`                                    |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |     Size | Samples | Callee                                                                     | Location                                                     |
| ----: | -------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 84.6% |  266 MiB |   2,616 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 12.0% | 37.8 MiB |     372 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.6% | 1.93 MiB |      19 | `CreateInstance(Type, int32)`                                              | `System.Array`                                               |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |     Size | Samples | Callee                                                                                                           | Location                                                     |
| ----: | -------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 68.3% |  182 MiB |   1,788 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 30.4% | 80.7 MiB |     794 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| 25.7% | 68.2 MiB |     671 | `System.Collections.IList.Add(Object)`                                                                           | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### `AppendWithExpansion(wchar&, int32)` (`System.Text.StringBuilder`)

|      % |    Size | Samples | Callee                  | Location                    |
| -----: | ------: | ------: | ----------------------- | --------------------------- |
| 100.0% | 178 MiB |   1,747 | `ExpandByABlock(int32)` | `System.Text.StringBuilder` |

##### `WriteNull()` (`Newtonsoft.Json.JsonTextWriter`)

|     % |     Size | Samples | Callee                                  | Location                         |
| ----: | -------: | ------: | --------------------------------------- | -------------------------------- |
| 95.1% |  169 MiB |   1,661 | `AppendWithExpansion(wchar&, int32)`    | `System.Text.StringBuilder`      |
|  3.1% | 5.59 MiB |      55 | `WriteValueInternal(String, JsonToken)` | `Newtonsoft.Json.JsonTextWriter` |
|  1.8% | 3.15 MiB |      31 | `Write(String)`                         | `System.IO.StringWriter`         |

##### `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % |     Size | Samples | Callee                        | Location                                    |
| ----: | -------: | ------: | ----------------------------- | ------------------------------------------- |
| 97.2% |  116 MiB |   1,139 | `Ctor(wchar[], int32, int32)` | `System.String`                             |
|  2.8% | 3.36 MiB |      33 | `ToString()`                  | `Newtonsoft.Json.Utilities.StringReference` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % |     Size | Samples | Callee                             | Location                         |
| ----: | -------: | ------: | ---------------------------------- | -------------------------------- |
| 97.2% |  116 MiB |   1,139 | `ParseReadString(wchar, ReadType)` | `Newtonsoft.Json.JsonTextReader` |
|  2.8% | 3.36 MiB |      33 | `ParseString(wchar, ReadType)`     | `Newtonsoft.Json.JsonTextReader` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |     Size | Samples | Callee                | Location                                              |
| -----: | -------: | ------: | --------------------- | ----------------------------------------------------- |
| 100.0% | 86.1 MiB |     847 | `set_Capacity(int32)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % |     Size | Samples | Callee                | Location                                                            |
| ----: | -------: | ------: | --------------------- | ------------------------------------------------------------------- |
| 95.5% | 67.4 MiB |     663 | `set_Capacity(int32)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  4.5% | 3.15 MiB |      31 | `Grow(int32)`         | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `System.Collections.IList.Add(Object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |     Size | Samples | Callee              | Location                                              |
| -----: | -------: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% | 68.2 MiB |     671 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `ToString()` (``System.ReadOnlySpan`1[System.Char]``)

|      % |     Size | Samples | Callee                          | Location        |
| -----: | -------: | ------: | ------------------------------- | --------------- |
| 100.0% | 25.6 MiB |     252 | ``Ctor(ReadOnlySpan`1<wchar>)`` | `System.String` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|      % |     Size | Samples | Callee       | Location                               |
| -----: | -------: | ------: | ------------ | -------------------------------------- |
| 100.0% | 25.6 MiB |     252 | `ToString()` | ``System.ReadOnlySpan`1[System.Char]`` |

##### `Write(String)` (`System.IO.StringWriter`)

|     % |     Size | Samples | Callee                               | Location                    |
| ----: | -------: | ------: | ------------------------------------ | --------------------------- |
| 59.3% | 5.19 MiB |      51 | `AppendWithExpansion(wchar&, int32)` | `System.Text.StringBuilder` |
| 40.7% | 3.56 MiB |      35 | `Append(String)`                     | `System.Text.StringBuilder` |

##### `Append(String)` (`System.Text.StringBuilder`)

|      % |     Size | Samples | Callee                               | Location                    |
| -----: | -------: | ------: | ------------------------------------ | --------------------------- |
| 100.0% | 3.56 MiB |      35 | `AppendWithExpansion(wchar&, int32)` | `System.Text.StringBuilder` |

##### `Grow(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|      % |     Size | Samples | Callee                | Location                                                            |
| -----: | -------: | ------: | --------------------- | ------------------------------------------------------------------- |
| 100.0% | 3.15 MiB |      31 | `set_Capacity(int32)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `Add(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|      % |     Size | Samples | Callee              | Location                                                            |
| -----: | -------: | ------: | ------------------- | ------------------------------------------------------------------- |
| 100.0% | 1.63 MiB |      16 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

## Hottest call stacks

Call stacks with the most bytes allocated in their leaf frame.

Common call stack: `Main()` (`Profile.Program`)

|     % |     Size | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----: | -------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 27.9% |  588 MiB |   5,779 | ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`) ← `Read()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 10.9% |  230 MiB |   2,265 | `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  8.0% |  168 MiB |   1,652 | `ExpandByABlock(int32)` (`System.Text.StringBuilder`) ← `AppendWithExpansion(wchar&, int32)` ← `WriteNull()` (`Newtonsoft.Json.JsonTextWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  7.5% |  158 MiB |   1,551 | `ToString()` (`System.Text.StringBuilder`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  6.2% |  131 MiB |   1,291 | `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  2.3% | 47.5 MiB |     467 | `Ctor(wchar[], int32, int32)` (`System.String`) ← `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadStringValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.6% | 34.3 MiB |     337 | `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``) ← `AddWithResize(!0)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.5% | 32.5 MiB |     320 | `set_Capacity(int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `AddWithResize(!0)` ← `System.Collections.IList.Add(Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                             |
|  1.5% | 32.4 MiB |     319 | `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``) ← `AddWithResize(!0)` ← `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`) ← `ParseValue()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  1.5% | 32.1 MiB |     316 | `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  1.5% | 31.7 MiB |     312 | `set_Capacity(int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `AddWithResize(!0)` ← `System.Collections.IList.Add(Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.4% | 29.6 MiB |     291 | `CreateProfile.Node()` (`dynamicClass`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  1.4% | 29.2 MiB |     287 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.3% | 28.2 MiB |     277 | `Ctor(wchar[], int32, int32)` (`System.String`) ← `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadStringValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) |
|  1.3% | 26.8 MiB |     264 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  1.1% | 24.1 MiB |     237 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                         |
|  1.0% | 21.9 MiB |     215 | `Ctor(wchar[], int32, int32)` (`System.String`) ← `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadStringValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                              |
|  0.9% | 18.1 MiB |     178 | ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`) ← `Read()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.8% | 17.8 MiB |     175 | `Concat(String, String)` (`System.String`) ← `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`) ← `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.8% | 17.7 MiB |     174 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
