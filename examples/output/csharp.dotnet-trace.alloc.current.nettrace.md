# Allocated heap profile

Allocated 2.08 GiB over 20,910 samples (104 KiB per sample).

| Category         |     % |     Size | Samples |
| ---------------- | ----: | -------: | ------: |
| Third-party      | 56.7% | 1.18 GiB |  11,859 |
| Standard library | 34.2% |  728 MiB |   7,156 |
| JIT              |  6.1% |  129 MiB |   1,272 |
| Ours             |  3.0% | 63.3 MiB |     623 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 2.08 GiB (100.0%, self 3.0%) Main() at Profile.Program
    ├── 1.14 GiB (55.1%, self 6.2%) DeserializeObject(String, Type, JsonSerializerSettings) at Newtonsoft.Json.JsonConvert
    │   ├── 1,006 MiB (47.3%, self 0.7%) DeserializeInternal(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
    │   │   └── 990 MiB (46.6%) Deserialize(JsonReader, Type, bool) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │       ├── … 593 MiB (27.9%, self 29.8% globally) RentBuffer(IArrayPool`1<wchar>, int32) at Newtonsoft.Json.Utilities.BufferUtils
    │   │       └── 397 MiB (18.7%) CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)
    │   │           ├── … 229 MiB (10.8%, self 2.4%) CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │           │   ├── 142 MiB (6.7%) PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)
    │   │           │   │   ├── … 76.8 MiB (3.6%, self 7.1% globally) Ctor(wchar[], int32, int32) at System.String
    │   │           │   │   └── … 64.9 MiB (3.1%, self 4.1% globally) set_Capacity(int32) at System.Collections.Generic.List`1[System.__Canon]
    │   │           │   └── 35.5 MiB (1.7%) CreateNewList(JsonReader, JsonArrayContract, bool&)
    │   │           │       └── 35.5 MiB (1.7%) CreateTemporaryCollection() at Newtonsoft.Json.Serialization.JsonArrayContract
    │   │           │           ├── 26.7 MiB (1.3%) CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]() at dynamicClass
    │   │           │           └── 8.74 MiB (0.4%) CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]() at dynamicClass
    │   │           └── … 168 MiB (7.9%) CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │               ├── 122 MiB (5.7%) PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String) …
    │   │               └── 46.4 MiB (2.2%) CreateProfile.Node() at dynamicClass
    │   └── 34.2 MiB (1.6%) 2 more callees, led by (1.5%) Deserialize(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
    ├── 665 MiB (31.3%, self 10.9%) SerializeObjectInternal(Object, Type, JsonSerializer) at Newtonsoft.Json.JsonConvert
    │   ├── 407 MiB (19.1%, self 1.5%) SerializeInternal(JsonWriter, Object, Type) at Newtonsoft.Json.JsonSerializer
    │   │   └── 375 MiB (17.6%) Serialize(JsonWriter, Object, Type) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   │       └── 375 MiB (17.6%) SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)
    │   │           ├── … 167 MiB (7.9%, self 8.4% globally) ExpandByABlock(int32) at System.Text.StringBuilder
    │   │           ├── … 80.2 MiB (3.8%, self 1.7%) SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   │           │   ├── 34.3 MiB (1.6%) AddWithResize(!0) at System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]
    │   │           │   │   └── 34.3 MiB (1.6%, self 3.4% globally) set_Capacity(int32)
    │   │           │   └── 9.96 MiB (0.5%) GetEnumerator() at System.Array
    │   │           ├── … 70.4 MiB (3.3%, self 1.4%) WriteValue(JsonWriter, PrimitiveTypeCode, Object) at Newtonsoft.Json.JsonWriter
    │   │           │   └── 40.9 MiB (1.9%) WriteValue(float64) at Newtonsoft.Json.JsonTextWriter
    │   │           │       ├── … 23.5 MiB (1.1%) Ctor(ReadOnlySpan`1<wchar>) at System.String
    │   │           │       └── 17.4 MiB (0.8%) Concat(String, String) at System.String
    │   │           └── … 56.6 MiB (2.7%) SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   │               ├── 40.1 MiB (1.9%) GetValue(Object) at Newtonsoft.Json.Serialization.DynamicValueProvider
    │   │               │   ├── 21.7 MiB (1.0%) GetRatio(Object) at dynamicClass
    │   │               │   └── 18.4 MiB (0.9%) GetCount(Object) at dynamicClass
    │   │               └── 16.6 MiB (0.8%) AddWithResize(!0) at System.Collections.Generic.List`1[System.__Canon] …
    │   ├── 5.39 MiB (0.3%) .ctor(int32, int32) at System.Text.StringBuilder
    │   └── 19.8 MiB (0.9%) 2 more callees, led by (0.7%) Serialize(JsonWriter, Object, Type) at Newtonsoft.Json.JsonSerializer
    ├── 158 MiB (7.5%, self 8.0% globally) ToString() at System.Text.StringBuilder
    └── 66.9 MiB (3.1%) 2 more callees, led by (1.8%) DeserializeObject(String) at Newtonsoft.Json.JsonConvert
```

## Hottest functions

### Self size

Functions with the most bytes allocated within the function body, excluding callees.

|     % |     Size | Samples | Function                                                                                                                                                  | Location                                                            |
| ----: | -------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 29.8% |  633 MiB |   6,226 | ``RentBuffer(IArrayPool`1<wchar>, int32)``                                                                                                                | `Newtonsoft.Json.Utilities.BufferUtils`                             |
| 11.0% |  235 MiB |   2,309 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                                                                   | `Newtonsoft.Json.JsonConvert`                                       |
|  8.4% |  179 MiB |   1,759 | `ExpandByABlock(int32)`                                                                                                                                   | `System.Text.StringBuilder`                                         |
|  8.0% |  170 MiB |   1,668 | `ToString()`                                                                                                                                              | `System.Text.StringBuilder`                                         |
|  7.1% |  151 MiB |   1,490 | `Ctor(wchar[], int32, int32)`                                                                                                                             | `System.String`                                                     |
|  6.3% |  135 MiB |   1,323 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                                                                 | `Newtonsoft.Json.JsonConvert`                                       |
|  4.1% |   87 MiB |     855 | `set_Capacity(int32)`                                                                                                                                     | ``System.Collections.Generic.List`1[System.__Canon]``               |
|  3.4% | 71.6 MiB |     704 | `set_Capacity(int32)`                                                                                                                                     | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  3.0% | 63.3 MiB |     623 | `Main()`                                                                                                                                                  | `Profile.Program`                                                   |
|  2.5% | 52.6 MiB |     517 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                                                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`        |
|  2.3% | 49.3 MiB |     485 | `CreateProfile.Node()`                                                                                                                                    | `dynamicClass`                                                      |
|  1.7% | 37.1 MiB |     365 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`        |
|  1.6% |   34 MiB |     334 | `SerializeInternal(JsonWriter, Object, Type)`                                                                                                             | `Newtonsoft.Json.JsonSerializer`                                    |
|  1.4% | 30.5 MiB |     300 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                                                                       | `Newtonsoft.Json.JsonWriter`                                        |
|  1.3% | 27.9 MiB |     274 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass`                                                      |
|  1.2% |   25 MiB |     246 | ``Ctor(ReadOnlySpan`1<wchar>)``                                                                                                                           | `System.String`                                                     |
|  1.1% | 22.8 MiB |     224 | `GetRatio(Object)`                                                                                                                                        | `dynamicClass`                                                      |
|  0.9% |   20 MiB |     197 | `GetCount(Object)`                                                                                                                                        | `dynamicClass`                                                      |
|  0.9% | 18.9 MiB |     186 | `Concat(String, String)`                                                                                                                                  | `System.String`                                                     |
|  0.8% | 16.8 MiB |     165 | `DeserializeInternal(JsonReader, Type)`                                                                                                                   | `Newtonsoft.Json.JsonSerializer`                                    |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Third-party

|     % |     Size | Samples | Function                                                                                                       | Location                                                     |
| ----: | -------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 29.8% |  633 MiB |   6,226 | ``RentBuffer(IArrayPool`1<wchar>, int32)``                                                                     | `Newtonsoft.Json.Utilities.BufferUtils`                      |
| 11.0% |  235 MiB |   2,309 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
|  6.3% |  135 MiB |   1,323 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                      | `Newtonsoft.Json.JsonConvert`                                |
|  2.5% | 52.6 MiB |     517 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  1.7% | 37.1 MiB |     365 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  1.6% |   34 MiB |     334 | `SerializeInternal(JsonWriter, Object, Type)`                                                                  | `Newtonsoft.Json.JsonSerializer`                             |
|  1.4% | 30.5 MiB |     300 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                            | `Newtonsoft.Json.JsonWriter`                                 |
|  0.8% | 16.8 MiB |     165 | `DeserializeInternal(JsonReader, Type)`                                                                        | `Newtonsoft.Json.JsonSerializer`                             |
|  0.5% | 11.1 MiB |     109 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonReader`                                 |
|  0.4% | 7.93 MiB |      78 | `Get(int32)`                                                                                                   | `Newtonsoft.Json.Utilities.BoxedPrimitives`                  |
|  0.3% | 6.61 MiB |      65 | `Get(float64)`                                                                                                 | `Newtonsoft.Json.Utilities.BoxedPrimitives`                  |
|  0.3% |  6.3 MiB |      62 | `Create()`                                                                                                     | `Newtonsoft.Json.JsonSerializer`                             |
| <0.1% |  312 KiB |       3 | `.ctor(JsonSerializer)`                                                                                        | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| <0.1% |  312 KiB |       3 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonWriter`                                 |

##### Standard library

|     % |     Size | Samples | Function                                                                              | Location                                                                  |
| ----: | -------: | ------: | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
|  8.4% |  179 MiB |   1,759 | `ExpandByABlock(int32)`                                                               | `System.Text.StringBuilder`                                               |
|  8.0% |  170 MiB |   1,668 | `ToString()`                                                                          | `System.Text.StringBuilder`                                               |
|  7.1% |  151 MiB |   1,490 | `Ctor(wchar[], int32, int32)`                                                         | `System.String`                                                           |
|  4.1% |   87 MiB |     855 | `set_Capacity(int32)`                                                                 | ``System.Collections.Generic.List`1[System.__Canon]``                     |
|  3.4% | 71.6 MiB |     704 | `set_Capacity(int32)`                                                                 | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``       |
|  1.2% |   25 MiB |     246 | ``Ctor(ReadOnlySpan`1<wchar>)``                                                       | `System.String`                                                           |
|  0.9% | 18.9 MiB |     186 | `Concat(String, String)`                                                              | `System.String`                                                           |
|  0.5% | 11.4 MiB |     112 | `GetEnumerator()`                                                                     | `System.Array`                                                            |
|  0.5% | 10.4 MiB |     102 | `.ctor(int32, int32)`                                                                 | `System.Text.StringBuilder`                                               |
|  0.1% | 2.34 MiB |      23 | `CreateInstance(Type, int32)`                                                         | `System.Array`                                                            |
| <0.1% |  246 KiB |       2 | `AddEventDescriptor(EventMetadata[]&, String, EventAttribute, ParameterInfo[], bool)` | `System.Diagnostics.Tracing.EventSource`                                  |
| <0.1% |  207 KiB |       2 | `<get_Signature>g__LazyCreateSignature\|25_0()`                                       | `System.Reflection.RuntimeMethodInfo`                                     |
| <0.1% |  204 KiB |       2 | `Resize(!!0[]&, int32)`                                                               | `System.Array`                                                            |
| <0.1% |  110 KiB |       1 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)`       | `System.Diagnostics.Tracing.EventSource`                                  |
| <0.1% |  106 KiB |       1 | `Resize(int32, bool)`                                                                 | ``System.Collections.Generic.HashSet`1[System.Char]``                     |
| <0.1% |  106 KiB |       1 | ``PopulateLiteralFields(Filter, RuntimeType, ListBuilder`1<RuntimeFieldInfo>&)``      | ``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]`` |
| <0.1% |  105 KiB |       1 | `Finalize()`                                                                          | `System.Reflection.Emit.DynamicResolver`                                  |
| <0.1% |  105 KiB |       1 | `Resize(int32, bool)`                                                                 | ``System.Collections.Generic.Dictionary`2[System.Int32,System.__Canon]``  |

##### JIT

|    % |     Size | Samples | Function                                                                                                                                                  | Location       |
| ---: | -------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 2.3% | 49.3 MiB |     485 | `CreateProfile.Node()`                                                                                                                                    | `dynamicClass` |
| 1.3% | 27.9 MiB |     274 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass` |
| 1.1% | 22.8 MiB |     224 | `GetRatio(Object)`                                                                                                                                        | `dynamicClass` |
| 0.9% |   20 MiB |     197 | `GetCount(Object)`                                                                                                                                        | `dynamicClass` |
| 0.4% | 9.35 MiB |      92 | ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()``                             | `dynamicClass` |

##### Ours

|    % |     Size | Samples | Function | Location          |
| ---: | -------: | ------: | -------- | ----------------- |
| 3.0% | 63.3 MiB |     623 | `Main()` | `Profile.Program` |

#### Callers

Callers with the largest contribution to each function's self size. Inlining can make caller attribution imprecise.

##### ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`)

|     % |     Size | Samples | Caller                | Location                         |
| ----: | -------: | ------: | --------------------- | -------------------------------- |
| 96.6% |  611 MiB |   6,012 | `Read()`              | `Newtonsoft.Json.JsonTextReader` |
|  3.3% | 20.6 MiB |     203 | `EnsureBuffer()`      | `Newtonsoft.Json.JsonTextReader` |
|  0.2% | 1.12 MiB |      11 | `EnsureWriteBuffer()` | `Newtonsoft.Json.JsonTextWriter` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

|     % |     Size | Samples | Caller                                                  | Location                      |
| ----: | -------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 99.0% |  232 MiB |   2,286 | `Main()`                                                | `Profile.Program`             |
|  1.0% | 2.34 MiB |      23 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `ExpandByABlock(int32)` (`System.Text.StringBuilder`)

|      % |    Size | Samples | Caller                               | Location                    |
| -----: | ------: | ------: | ------------------------------------ | --------------------------- |
| 100.0% | 179 MiB |   1,759 | `AppendWithExpansion(wchar&, int32)` | `System.Text.StringBuilder` |

##### `ToString()` (`System.Text.StringBuilder`)

|     % |     Size | Samples | Caller                                                  | Location                      |
| ----: | -------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 93.4% |  158 MiB |   1,558 | `Main()`                                                | `Profile.Program`             |
|  6.6% | 11.2 MiB |     110 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert` |

##### `Ctor(wchar[], int32, int32)` (`System.String`)

|     % |     Size | Samples | Caller                                    | Location                                    |
| ----: | -------: | ------: | ----------------------------------------- | ------------------------------------------- |
| 77.0% |  117 MiB |   1,147 | `ParseReadString(wchar, ReadType)`        | `Newtonsoft.Json.JsonTextReader`            |
| 19.4% | 29.4 MiB |     289 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader`            |
|  3.6% | 5.49 MiB |      54 | `ToString()`                              | `Newtonsoft.Json.Utilities.StringReference` |

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|     % |     Size | Samples | Caller                                              | Location                      |
| ----: | -------: | ------: | --------------------------------------------------- | ----------------------------- |
| 98.3% |  132 MiB |   1,300 | `Main()`                                            | `Profile.Program`             |
|  1.7% | 2.34 MiB |      23 | `DeserializeObject(String, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `set_Capacity(int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |   Size | Samples | Caller              | Location                                              |
| -----: | -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% | 87 MiB |     855 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % |     Size | Samples | Caller              | Location                                                            |
| ----: | -------: | ------: | ------------------- | ------------------------------------------------------------------- |
| 93.5% | 66.9 MiB |     658 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  6.5% | 4.67 MiB |      46 | `Grow(int32)`       | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |     Size | Samples | Caller                                                                                                           | Location                                                     |
| -----: | -------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 52.6 MiB |     517 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateProfile.Node()` (`dynamicClass`)

|     % |     Size | Samples | Caller                                                                                                    | Location                                                     |
| ----: | -------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 95.3% |   47 MiB |     462 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  4.7% | 2.34 MiB |      23 | `CreateNewObject(JsonReader, JsonObjectContract, JsonProperty, JsonProperty, String, bool&)`              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |     Size | Samples | Caller                                                                                                | Location                                                     |
| -----: | -------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 37.1 MiB |     365 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |     Size | Samples | Caller                                                  | Location                         |
| ----: | -------: | ------: | ------------------------------------------------------- | -------------------------------- |
| 95.5% | 32.4 MiB |     319 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`    |
|  4.5% | 1.52 MiB |      15 | `Serialize(JsonWriter, Object, Type)`                   | `Newtonsoft.Json.JsonSerializer` |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`)

|      % |     Size | Samples | Caller                                                                                                | Location                                                     |
| -----: | -------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 30.5 MiB |     300 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` (`dynamicClass`)

|      % |     Size | Samples | Caller                        | Location                                          |
| -----: | -------: | ------: | ----------------------------- | ------------------------------------------------- |
| 100.0% | 27.9 MiB |     274 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### ``Ctor(ReadOnlySpan`1<wchar>)`` (`System.String`)

|      % |   Size | Samples | Caller       | Location                               |
| -----: | -----: | ------: | ------------ | -------------------------------------- |
| 100.0% | 25 MiB |     246 | `ToString()` | ``System.ReadOnlySpan`1[System.Char]`` |

##### `GetRatio(Object)` (`dynamicClass`)

|      % |     Size | Samples | Caller             | Location                                             |
| -----: | -------: | ------: | ------------------ | ---------------------------------------------------- |
| 100.0% | 22.8 MiB |     224 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `GetCount(Object)` (`dynamicClass`)

|      % |   Size | Samples | Caller             | Location                                             |
| -----: | -----: | ------: | ------------------ | ---------------------------------------------------- |
| 100.0% | 20 MiB |     197 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `Concat(String, String)` (`System.String`)

|     % |     Size | Samples | Caller                                | Location                                     |
| ----: | -------: | ------: | ------------------------------------- | -------------------------------------------- |
| 94.1% | 17.8 MiB |     175 | `WriteValue(float64)`                 | `Newtonsoft.Json.JsonTextWriter`             |
|  5.4% | 1.02 MiB |      10 | `EnsureDecimalPlace(float64, String)` | `Newtonsoft.Json.JsonConvert`                |
|  0.5% |  104 KiB |       1 | `EndEvent()`                          | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |     Size | Samples | Caller                                                    | Location                         |
| ----: | -------: | ------: | --------------------------------------------------------- | -------------------------------- |
| 92.1% | 15.5 MiB |     152 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert`    |
|  7.9% | 1.32 MiB |      13 | `Deserialize(JsonReader, Type)`                           | `Newtonsoft.Json.JsonSerializer` |

##### `GetEnumerator()` (`System.Array`)

|      % |     Size | Samples | Caller                                                                                                         | Location                                                     |
| -----: | -------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 11.4 MiB |     112 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`)

|     % |     Size | Samples | Caller                              | Location                         |
| ----: | -------: | ------: | ----------------------------------- | -------------------------------- |
| 94.5% | 10.5 MiB |     103 | `ParseValue()`                      | `Newtonsoft.Json.JsonTextReader` |
|  3.7% |  415 KiB |       4 | `SetToken(JsonToken, Object, bool)` | `Newtonsoft.Json.JsonReader`     |
|  1.8% |  206 KiB |       2 | `SetToken(JsonToken)`               | `Newtonsoft.Json.JsonReader`     |

##### `.ctor(int32, int32)` (`System.Text.StringBuilder`)

|      % |     Size | Samples | Caller                                                  | Location                      |
| -----: | -------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 100.0% | 10.4 MiB |     102 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert` |

##### ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()`` (`dynamicClass`)

|      % |     Size | Samples | Caller                        | Location                                          |
| -----: | -------: | ------: | ----------------------------- | ------------------------------------------------- |
| 100.0% | 9.35 MiB |      92 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### `Get(int32)` (`Newtonsoft.Json.Utilities.BoxedPrimitives`)

|      % |     Size | Samples | Caller                                    | Location                         |
| -----: | -------: | ------: | ----------------------------------------- | -------------------------------- |
| 100.0% | 7.93 MiB |      78 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `Get(float64)` (`Newtonsoft.Json.Utilities.BoxedPrimitives`)

|      % |     Size | Samples | Caller                                    | Location                         |
| -----: | -------: | ------: | ----------------------------------------- | -------------------------------- |
| 100.0% | 6.61 MiB |      65 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |

##### `Create()` (`Newtonsoft.Json.JsonSerializer`)

|      % |    Size | Samples | Caller                           | Location                         |
| -----: | ------: | ------: | -------------------------------- | -------------------------------- |
| 100.0% | 6.3 MiB |      62 | `Create(JsonSerializerSettings)` | `Newtonsoft.Json.JsonSerializer` |

##### `CreateInstance(Type, int32)` (`System.Array`)

|      % |     Size | Samples | Caller                                                                     | Location                                                     |
| -----: | -------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 2.34 MiB |      23 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `.ctor(JsonSerializer)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Size | Samples | Caller                                        | Location                         |
| -----: | ------: | ------: | --------------------------------------------- | -------------------------------- |
| 100.0% | 312 KiB |       3 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `Push(JsonContainerType)` (`Newtonsoft.Json.JsonWriter`)

|      % |    Size | Samples | Caller                                             | Location                     |
| -----: | ------: | ------: | -------------------------------------------------- | ---------------------------- |
| 100.0% | 312 KiB |       3 | `InternalWriteStart(JsonToken, JsonContainerType)` | `Newtonsoft.Json.JsonWriter` |

##### `AddEventDescriptor(EventMetadata[]&, String, EventAttribute, ParameterInfo[], bool)` (`System.Diagnostics.Tracing.EventSource`)

|      % |    Size | Samples | Caller                                                                          | Location                                 |
| -----: | ------: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| 100.0% | 246 KiB |       2 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `<get_Signature>g__LazyCreateSignature|25_0()` (`System.Reflection.RuntimeMethodInfo`)

|      % |    Size | Samples | Caller                       | Location                              |
| -----: | ------: | ------: | ---------------------------- | ------------------------------------- |
| 100.0% | 207 KiB |       2 | `FetchNonReturnParameters()` | `System.Reflection.RuntimeMethodInfo` |

##### `Resize(!!0[]&, int32)` (`System.Array`)

|      % |    Size | Samples | Caller    | Location                                             |
| -----: | ------: | ------: | --------- | ---------------------------------------------------- |
| 100.0% | 204 KiB |       2 | `Add(!0)` | ``System.RuntimeType+ListBuilder`1[System.__Canon]`` |

##### `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`)

|      % |    Size | Samples | Caller                           | Location                                 |
| -----: | ------: | ------: | -------------------------------- | ---------------------------------------- |
| 100.0% | 110 KiB |       1 | `EnsureDescriptorsInitialized()` | `System.Diagnostics.Tracing.EventSource` |

##### `Resize(int32, bool)` (``System.Collections.Generic.HashSet`1[System.Char]``)

|      % |    Size | Samples | Caller     | Location                                              |
| -----: | ------: | ------: | ---------- | ----------------------------------------------------- |
| 100.0% | 106 KiB |       1 | `Resize()` | ``System.Collections.Generic.HashSet`1[System.Char]`` |

##### ``PopulateLiteralFields(Filter, RuntimeType, ListBuilder`1<RuntimeFieldInfo>&)`` (``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]``)

|      % |    Size | Samples | Caller                   | Location                                                                  |
| -----: | ------: | ------: | ------------------------ | ------------------------------------------------------------------------- |
| 100.0% | 106 KiB |       1 | `PopulateFields(Filter)` | ``System.RuntimeType+RuntimeTypeCache+MemberInfoCache`1[System.__Canon]`` |

##### `Resize(int32, bool)` (``System.Collections.Generic.Dictionary`2[System.Int32,System.__Canon]``)

|      % |    Size | Samples | Caller                                 | Location                                                                 |
| -----: | ------: | ------: | -------------------------------------- | ------------------------------------------------------------------------ |
| 100.0% | 105 KiB |       1 | `TryInsert(!0, !1, InsertionBehavior)` | ``System.Collections.Generic.Dictionary`2[System.Int32,System.__Canon]`` |

### Total size

Functions with the most bytes allocated within the function and its callees. Every value includes callees.

|      % |     Size | Samples | Function                                                                                                         | Location                                                     |
| -----: | -------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 2.08 GiB |  20,903 | `Main()`                                                                                                         | `Profile.Program`                                            |
|  56.9% | 1.18 GiB |  11,898 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
|  50.4% | 1.05 GiB |  10,536 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
|  49.6% | 1.03 GiB |  10,371 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  39.7% |  844 MiB |   8,300 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  32.5% |  692 MiB |   6,801 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
|  29.8% |  634 MiB |   6,231 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
|  29.8% |  633 MiB |   6,226 | ``RentBuffer(IArrayPool`1<wchar>, int32)``                                                                       | `Newtonsoft.Json.Utilities.BufferUtils`                      |
|  20.5% |  435 MiB |   4,279 | `SerializeInternal(JsonWriter, Object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
|  19.9% |  423 MiB |   4,156 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  19.9% |  423 MiB |   4,156 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  19.1% |  406 MiB |   3,992 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  18.9% |  401 MiB |   3,942 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  18.9% |  401 MiB |   3,942 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  18.9% |  401 MiB |   3,942 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  15.3% |  326 MiB |   3,206 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  14.9% |  318 MiB |   3,126 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  12.7% |  270 MiB |   2,659 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   8.4% |  179 MiB |   1,759 | `AppendWithExpansion(wchar&, int32)`                                                                             | `System.Text.StringBuilder`                                  |
|   8.4% |  179 MiB |   1,759 | `ExpandByABlock(int32)`                                                                                          | `System.Text.StringBuilder`                                  |

#### Categories

Categories accounting for at least 1.0% of self size.

##### Third-party

|     % |     Size | Samples | Function                                                                                                         | Location                                                     |
| ----: | -------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 56.9% | 1.18 GiB |  11,898 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
| 50.4% | 1.05 GiB |  10,536 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
| 49.6% | 1.03 GiB |  10,371 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 39.7% |  844 MiB |   8,300 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| 32.5% |  692 MiB |   6,801 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
| 29.8% |  634 MiB |   6,231 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
| 29.8% |  633 MiB |   6,226 | ``RentBuffer(IArrayPool`1<wchar>, int32)``                                                                       | `Newtonsoft.Json.Utilities.BufferUtils`                      |
| 20.5% |  435 MiB |   4,279 | `SerializeInternal(JsonWriter, Object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
| 19.9% |  423 MiB |   4,156 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 19.9% |  423 MiB |   4,156 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 19.1% |  406 MiB |   3,992 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 18.9% |  401 MiB |   3,942 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 18.9% |  401 MiB |   3,942 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 18.9% |  401 MiB |   3,942 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 15.3% |  326 MiB |   3,206 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 14.9% |  318 MiB |   3,126 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 12.7% |  270 MiB |   2,659 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  8.4% |  179 MiB |   1,759 | `WriteNull()`                                                                                                    | `Newtonsoft.Json.JsonTextWriter`                             |
|  5.7% |  121 MiB |   1,191 | `ParseReadString(wchar, ReadType)`                                                                               | `Newtonsoft.Json.JsonTextReader`                             |
|  5.7% |  121 MiB |   1,191 | `ReadStringValue(ReadType)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |

##### Standard library

|    % |     Size | Samples | Function                                          | Location                                                            |
| ---: | -------: | ------: | ------------------------------------------------- | ------------------------------------------------------------------- |
| 8.4% |  179 MiB |   1,759 | `AppendWithExpansion(wchar&, int32)`              | `System.Text.StringBuilder`                                         |
| 8.4% |  179 MiB |   1,759 | `ExpandByABlock(int32)`                           | `System.Text.StringBuilder`                                         |
| 8.0% |  170 MiB |   1,668 | `ToString()`                                      | `System.Text.StringBuilder`                                         |
| 7.1% |  151 MiB |   1,490 | `Ctor(wchar[], int32, int32)`                     | `System.String`                                                     |
| 4.1% |   87 MiB |     855 | `AddWithResize(!0)`                               | ``System.Collections.Generic.List`1[System.__Canon]``               |
| 4.1% |   87 MiB |     855 | `set_Capacity(int32)`                             | ``System.Collections.Generic.List`1[System.__Canon]``               |
| 3.4% | 71.6 MiB |     704 | `AddWithResize(!0)`                               | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
| 3.4% | 71.6 MiB |     704 | `set_Capacity(int32)`                             | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
| 3.3% | 69.2 MiB |     680 | `System.Collections.IList.Add(Object)`            | ``System.Collections.Generic.List`1[System.__Canon]``               |
| 1.2% |   25 MiB |     246 | ``Ctor(ReadOnlySpan`1<wchar>)``                   | `System.String`                                                     |
| 1.2% |   25 MiB |     246 | `FormatDouble(float64, String, NumberFormatInfo)` | `System.Number`                                                     |
| 1.2% |   25 MiB |     246 | `ToString()`                                      | ``System.ReadOnlySpan`1[System.Char]``                              |
| 0.9% | 18.9 MiB |     186 | `Concat(String, String)`                          | `System.String`                                                     |
| 0.5% | 11.4 MiB |     112 | `GetEnumerator()`                                 | `System.Array`                                                      |
| 0.5% | 10.5 MiB |     103 | `Write(String)`                                   | `System.IO.StringWriter`                                            |
| 0.5% | 10.4 MiB |     102 | `.ctor(int32, int32)`                             | `System.Text.StringBuilder`                                         |
| 0.2% | 5.08 MiB |      50 | `Append(String)`                                  | `System.Text.StringBuilder`                                         |
| 0.2% | 4.67 MiB |      46 | `Grow(int32)`                                     | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
| 0.1% | 2.84 MiB |      28 | `Add(!0)`                                         | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
| 0.1% | 2.34 MiB |      23 | `CreateInstance(Type, int32)`                     | `System.Array`                                                      |

##### JIT

|    % |     Size | Samples | Function                                                                                                                                                  | Location       |
| ---: | -------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 2.3% | 49.3 MiB |     485 | `CreateProfile.Node()`                                                                                                                                    | `dynamicClass` |
| 1.3% | 27.9 MiB |     274 | ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` | `dynamicClass` |
| 1.1% | 22.8 MiB |     224 | `GetRatio(Object)`                                                                                                                                        | `dynamicClass` |
| 0.9% |   20 MiB |     197 | `GetCount(Object)`                                                                                                                                        | `dynamicClass` |
| 0.4% | 9.35 MiB |      92 | ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()``                             | `dynamicClass` |

##### Ours

|      % |     Size | Samples | Function | Location          |
| -----: | -------: | ------: | -------- | ----------------- |
| 100.0% | 2.08 GiB |  20,903 | `Main()` | `Profile.Program` |

#### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|     % |     Size | Samples | Caller                                              | Location                      |
| ----: | -------: | ------: | --------------------------------------------------- | ----------------------------- |
| 96.9% | 1.14 GiB |  11,527 | `Main()`                                            | `Profile.Program`             |
|  3.1% | 37.7 MiB |     371 | `DeserializeObject(String, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |      Size | Samples | Caller                                                    | Location                         |
| ----: | --------: | ------: | --------------------------------------------------------- | -------------------------------- |
| 93.9% | 1,006 MiB |   9,891 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert`    |
|  6.1% |  65.6 MiB |     645 | `Deserialize(JsonReader, Type)`                           | `Newtonsoft.Json.JsonSerializer` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |     Size | Samples | Caller                                  | Location                         |
| -----: | -------: | ------: | --------------------------------------- | -------------------------------- |
| 100.0% | 1.03 GiB |  10,371 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % |     Size | Samples | Caller                                                                         | Location                                                     |
| ----: | -------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 74.9% |  632 MiB |   6,215 | `Deserialize(JsonReader, Type, bool)`                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 15.4% |  130 MiB |   1,278 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  9.7% | 82.1 MiB |     807 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

|     % |     Size | Samples | Caller                                                  | Location                      |
| ----: | -------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 96.1% |  665 MiB |   6,537 | `Main()`                                                | `Profile.Program`             |
|  3.9% | 26.8 MiB |     264 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|     % |     Size | Samples | Caller                            | Location                     |
| ----: | -------: | ------: | --------------------------------- | ---------------------------- |
| 96.5% |  611 MiB |   6,013 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |
|  3.5% | 22.2 MiB |     218 | `ReadAndMoveToContent()`          | `Newtonsoft.Json.JsonReader` |

##### ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`)

|     % |     Size | Samples | Caller                | Location                         |
| ----: | -------: | ------: | --------------------- | -------------------------------- |
| 96.6% |  611 MiB |   6,012 | `Read()`              | `Newtonsoft.Json.JsonTextReader` |
|  3.3% | 20.6 MiB |     203 | `EnsureBuffer()`      | `Newtonsoft.Json.JsonTextReader` |
|  0.2% | 1.12 MiB |      11 | `EnsureWriteBuffer()` | `Newtonsoft.Json.JsonTextWriter` |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |     Size | Samples | Caller                                                  | Location                         |
| ----: | -------: | ------: | ------------------------------------------------------- | -------------------------------- |
| 93.6% |  407 MiB |   4,003 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`    |
|  6.4% | 28.1 MiB |     276 | `Serialize(JsonWriter, Object, Type)`                   | `Newtonsoft.Json.JsonSerializer` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Size | Samples | Caller                                                                                                           | Location                                                     |
| -----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 423 MiB |   4,156 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |     Size | Samples | Caller                                                                                                   | Location                                                     |
| -----: | -------: | ------: | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |  423 MiB |   4,156 | `Deserialize(JsonReader, Type, bool)`                                                                    | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  71.9% |  304 MiB |   2,990 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  43.6% |  184 MiB |   1,813 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   3.3% | 13.8 MiB |     136 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Size | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 406 MiB |   3,992 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Size | Samples | Caller                                        | Location                         |
| -----: | ------: | ------: | --------------------------------------------- | -------------------------------- |
| 100.0% | 401 MiB |   3,942 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Size | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 401 MiB |   3,942 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Size | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 401 MiB |   3,942 | `Serialize(JsonWriter, Object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  92.1% | 369 MiB |   3,630 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  64.9% | 260 MiB |   2,558 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Size | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 326 MiB |   3,206 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Size | Samples | Caller                                                                                                           | Location                                                     |
| -----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 318 MiB |   3,126 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Size | Samples | Caller                                                                     | Location                                                     |
| -----: | ------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 270 MiB |   2,659 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `AppendWithExpansion(wchar&, int32)` (`System.Text.StringBuilder`)

|     % |     Size | Samples | Caller           | Location                         |
| ----: | -------: | ------: | ---------------- | -------------------------------- |
| 94.1% |  168 MiB |   1,656 | `WriteNull()`    | `Newtonsoft.Json.JsonTextWriter` |
|  3.0% | 5.39 MiB |      53 | `Write(String)`  | `System.IO.StringWriter`         |
|  2.8% | 5.08 MiB |      50 | `Append(String)` | `System.Text.StringBuilder`      |

##### `ExpandByABlock(int32)` (`System.Text.StringBuilder`)

|      % |    Size | Samples | Caller                               | Location                    |
| -----: | ------: | ------: | ------------------------------------ | --------------------------- |
| 100.0% | 179 MiB |   1,759 | `AppendWithExpansion(wchar&, int32)` | `System.Text.StringBuilder` |

##### `WriteNull()` (`Newtonsoft.Json.JsonTextWriter`)

|      % |    Size | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 179 MiB |   1,759 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ToString()` (`System.Text.StringBuilder`)

|     % |     Size | Samples | Caller                                                  | Location                      |
| ----: | -------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 93.4% |  158 MiB |   1,558 | `Main()`                                                | `Profile.Program`             |
|  6.6% | 11.2 MiB |     110 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert` |

##### `Ctor(wchar[], int32, int32)` (`System.String`)

|     % |     Size | Samples | Caller                                    | Location                                    |
| ----: | -------: | ------: | ----------------------------------------- | ------------------------------------------- |
| 77.0% |  117 MiB |   1,147 | `ParseReadString(wchar, ReadType)`        | `Newtonsoft.Json.JsonTextReader`            |
| 19.4% | 29.4 MiB |     289 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader`            |
|  3.6% | 5.49 MiB |      54 | `ToString()`                              | `Newtonsoft.Json.Utilities.StringReference` |

##### `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % |     Size | Samples | Caller                         | Location                         |
| ----: | -------: | ------: | ------------------------------ | -------------------------------- |
| 96.3% |  117 MiB |   1,147 | `ReadStringValue(ReadType)`    | `Newtonsoft.Json.JsonTextReader` |
|  3.7% | 4.47 MiB |      44 | `ParseString(wchar, ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % |     Size | Samples | Caller                            | Location                         |
| ----: | -------: | ------: | --------------------------------- | -------------------------------- |
| 96.4% |  117 MiB |   1,148 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |
|  3.6% | 4.37 MiB |      43 | `ReadAsString()`                  | `Newtonsoft.Json.JsonTextReader` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % |     Size | Samples | Caller                                                                                                       | Location                                                     |
| ----: | -------: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 79.5% | 69.2 MiB |     680 | `System.Collections.IList.Add(Object)`                                                                       | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 20.5% | 17.8 MiB |     175 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `set_Capacity(int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |   Size | Samples | Caller              | Location                                              |
| -----: | -----: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% | 87 MiB |     855 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % |     Size | Samples | Caller                                                                                                         | Location                                                            |
| ----: | -------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 48.9% |   35 MiB |     344 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`        |
| 46.9% | 33.6 MiB |     330 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonReader`                                        |
|  4.0% | 2.84 MiB |      28 | `Add(!0)`                                                                                                      | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  0.3% |  208 KiB |       2 | `Push(JsonContainerType)`                                                                                      | `Newtonsoft.Json.JsonWriter`                                        |

##### `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % |     Size | Samples | Caller              | Location                                                            |
| ----: | -------: | ------: | ------------------- | ------------------------------------------------------------------- |
| 93.5% | 66.9 MiB |     658 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  6.5% | 4.67 MiB |      46 | `Grow(int32)`       | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `System.Collections.IList.Add(Object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |     Size | Samples | Caller                                                                     | Location                                                     |
| -----: | -------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 69.2 MiB |     680 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateProfile.Node()` (`dynamicClass`)

|     % |     Size | Samples | Caller                                                                                                    | Location                                                     |
| ----: | -------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 95.3% |   47 MiB |     462 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  4.7% | 2.34 MiB |      23 | `CreateNewObject(JsonReader, JsonObjectContract, JsonProperty, JsonProperty, String, bool&)`              | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### ``CreateSystem.Collections.Generic.List`1[[System.String, System.Private.CoreLib, Version=8.0.0.0, Culture=neutral, PublicKeyToken=7cec85d7bea7798e]]()`` (`dynamicClass`)

|      % |     Size | Samples | Caller                        | Location                                          |
| -----: | -------: | ------: | ----------------------------- | ------------------------------------------------- |
| 100.0% | 27.9 MiB |     274 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### ``Ctor(ReadOnlySpan`1<wchar>)`` (`System.String`)

|      % |   Size | Samples | Caller       | Location                               |
| -----: | -----: | ------: | ------------ | -------------------------------------- |
| 100.0% | 25 MiB |     246 | `ToString()` | ``System.ReadOnlySpan`1[System.Char]`` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|     % |     Size | Samples | Caller                                                | Location                         |
| ----: | -------: | ------: | ----------------------------------------------------- | -------------------------------- |
| 94.7% | 23.7 MiB |     233 | `WriteValue(float64)`                                 | `Newtonsoft.Json.JsonTextWriter` |
|  5.3% | 1.32 MiB |      13 | `ToString(float64, FloatFormatHandling, wchar, bool)` | `Newtonsoft.Json.JsonConvert`    |

##### `ToString()` (``System.ReadOnlySpan`1[System.Char]``)

|      % |   Size | Samples | Caller                                            | Location        |
| -----: | -----: | ------: | ------------------------------------------------- | --------------- |
| 100.0% | 25 MiB |     246 | `FormatDouble(float64, String, NumberFormatInfo)` | `System.Number` |

##### `GetRatio(Object)` (`dynamicClass`)

|      % |     Size | Samples | Caller             | Location                                             |
| -----: | -------: | ------: | ------------------ | ---------------------------------------------------- |
| 100.0% | 22.8 MiB |     224 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `GetCount(Object)` (`dynamicClass`)

|      % |   Size | Samples | Caller             | Location                                             |
| -----: | -----: | ------: | ------------------ | ---------------------------------------------------- |
| 100.0% | 20 MiB |     197 | `GetValue(Object)` | `Newtonsoft.Json.Serialization.DynamicValueProvider` |

##### `Concat(String, String)` (`System.String`)

|     % |     Size | Samples | Caller                                | Location                                     |
| ----: | -------: | ------: | ------------------------------------- | -------------------------------------------- |
| 94.1% | 17.8 MiB |     175 | `WriteValue(float64)`                 | `Newtonsoft.Json.JsonTextWriter`             |
|  5.4% | 1.02 MiB |      10 | `EnsureDecimalPlace(float64, String)` | `Newtonsoft.Json.JsonConvert`                |
|  0.5% |  104 KiB |       1 | `EndEvent()`                          | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `GetEnumerator()` (`System.Array`)

|      % |     Size | Samples | Caller                                                                                                         | Location                                                     |
| -----: | -------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 11.4 MiB |     112 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Write(String)` (`System.IO.StringWriter`)

|     % |     Size | Samples | Caller                                  | Location                         |
| ----: | -------: | ------: | --------------------------------------- | -------------------------------- |
| 63.1% | 6.61 MiB |      65 | `WriteValueInternal(String, JsonToken)` | `Newtonsoft.Json.JsonTextWriter` |
| 36.9% | 3.87 MiB |      38 | `WriteNull()`                           | `Newtonsoft.Json.JsonTextWriter` |

##### `.ctor(int32, int32)` (`System.Text.StringBuilder`)

|      % |     Size | Samples | Caller                                                  | Location                      |
| -----: | -------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 100.0% | 10.4 MiB |     102 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert` |

##### ``CreateSystem.Collections.Generic.List`1[[Profile.Node, Profile, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null]]()`` (`dynamicClass`)

|      % |     Size | Samples | Caller                        | Location                                          |
| -----: | -------: | ------: | ----------------------------- | ------------------------------------------------- |
| 100.0% | 9.35 MiB |      92 | `CreateTemporaryCollection()` | `Newtonsoft.Json.Serialization.JsonArrayContract` |

##### `Append(String)` (`System.Text.StringBuilder`)

|      % |     Size | Samples | Caller          | Location                 |
| -----: | -------: | ------: | --------------- | ------------------------ |
| 100.0% | 5.08 MiB |      50 | `Write(String)` | `System.IO.StringWriter` |

##### `Grow(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|      % |     Size | Samples | Caller              | Location                                                            |
| -----: | -------: | ------: | ------------------- | ------------------------------------------------------------------- |
| 100.0% | 4.67 MiB |      46 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `Add(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % |     Size | Samples | Caller                    | Location                     |
| ----: | -------: | ------: | ------------------------- | ---------------------------- |
| 53.6% | 1.52 MiB |      15 | `Push(JsonContainerType)` | `Newtonsoft.Json.JsonWriter` |
| 46.4% | 1.32 MiB |      13 | `Push(JsonContainerType)` | `Newtonsoft.Json.JsonReader` |

##### `CreateInstance(Type, int32)` (`System.Array`)

|      % |     Size | Samples | Caller                                                                     | Location                                                     |
| -----: | -------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 2.34 MiB |      23 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

#### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Main()` (`Profile.Program`)

|     % |     Size | Samples | Callee                                                    | Location                      |
| ----: | -------: | ------: | --------------------------------------------------------- | ----------------------------- |
| 55.1% | 1.14 GiB |  11,527 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |
| 31.3% |  665 MiB |   6,537 | `SerializeObjectInternal(Object, Type, JsonSerializer)`   | `Newtonsoft.Json.JsonConvert` |
|  7.5% |  158 MiB |   1,558 | `ToString()`                                              | `System.Text.StringBuilder`   |
|  1.8% | 37.7 MiB |     371 | `DeserializeObject(String)`                               | `Newtonsoft.Json.JsonConvert` |
|  1.4% | 29.2 MiB |     287 | `SerializeObject(Object)`                                 | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|     % |      Size | Samples | Callee                                  | Location                         |
| ----: | --------: | ------: | --------------------------------------- | -------------------------------- |
| 83.1% | 1,006 MiB |   9,891 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |
|  5.4% |  65.6 MiB |     645 | `Deserialize(JsonReader, Type)`         | `Newtonsoft.Json.JsonSerializer` |
|  0.3% |  3.96 MiB |      39 | `CreateDefault(JsonSerializerSettings)` | `Newtonsoft.Json.JsonSerializer` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |     Size | Samples | Callee                                | Location                                                     |
| ----: | -------: | ------: | ------------------------------------- | ------------------------------------------------------------ |
| 98.4% | 1.03 GiB |  10,371 | `Deserialize(JsonReader, Type, bool)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |    Size | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 59.9% | 632 MiB |   6,215 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| 40.1% | 423 MiB |   4,156 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % |     Size | Samples | Callee                      | Location                         |
| ----: | -------: | ------: | --------------------------- | -------------------------------- |
| 72.4% |  611 MiB |   6,013 | `Read()`                    | `Newtonsoft.Json.JsonTextReader` |
| 13.8% |  117 MiB |   1,148 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
|  5.3% | 44.3 MiB |     436 | `ParseValue()`              | `Newtonsoft.Json.JsonTextReader` |
|  5.2% | 43.8 MiB |     431 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
|  2.6% | 22.2 MiB |     218 | `ReadAndMoveToContent()`    | `Newtonsoft.Json.JsonReader`     |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

|     % |     Size | Samples | Callee                                        | Location                         |
| ----: | -------: | ------: | --------------------------------------------- | -------------------------------- |
| 58.9% |  407 MiB |   4,003 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |
|  4.1% | 28.1 MiB |     276 | `Serialize(JsonWriter, Object, Type)`         | `Newtonsoft.Json.JsonSerializer` |
|  1.6% | 11.2 MiB |     110 | `ToString()`                                  | `System.Text.StringBuilder`      |
|  1.5% | 10.4 MiB |     102 | `.ctor(int32, int32)`                         | `System.Text.StringBuilder`      |
| <0.1% |  106 KiB |       1 | `.ctor(TextWriter)`                           | `Newtonsoft.Json.JsonTextWriter` |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|     % |     Size | Samples | Callee                                     | Location                                |
| ----: | -------: | ------: | ------------------------------------------ | --------------------------------------- |
| 96.5% |  611 MiB |   6,012 | ``RentBuffer(IArrayPool`1<wchar>, int32)`` | `Newtonsoft.Json.Utilities.BufferUtils` |
|  3.3% | 20.6 MiB |     203 | `EnsureBuffer()`                           | `Newtonsoft.Json.JsonTextReader`        |
|  0.3% | 1.62 MiB |      16 | `ParseValue()`                             | `Newtonsoft.Json.JsonTextReader`        |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |    Size | Samples | Callee                                | Location                                                     |
| ----: | ------: | ------: | ------------------------------------- | ------------------------------------------------------------ |
| 92.1% | 401 MiB |   3,942 | `Serialize(JsonWriter, Object, Type)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.1% | 312 KiB |       3 | `.ctor(JsonSerializer)`               | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |     Size | Samples | Callee                                                                                       | Location                                                     |
| ----: | -------: | ------: | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 96.1% |  406 MiB |   3,992 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 11.1% |   47 MiB |     462 | `CreateProfile.Node()`                                                                       | `dynamicClass`                                               |
|  0.6% | 2.34 MiB |      23 | `CreateNewObject(JsonReader, JsonObjectContract, JsonProperty, JsonProperty, String, bool&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Size | Samples | Callee                                                                                                    | Location                                                     |
| -----: | ------: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 423 MiB |   4,156 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  75.2% | 318 MiB |   3,126 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |     Size | Samples | Callee                                                                                                           | Location                                                     |
| ----: | -------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 74.9% |  304 MiB |   2,990 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 32.0% |  130 MiB |   1,278 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  3.4% | 13.8 MiB |     136 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)`         | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Size | Samples | Callee                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 401 MiB |   3,942 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |     Size | Samples | Callee                                                                                                                   | Location                                                     |
| ----: | -------: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 92.1% |  369 MiB |   3,630 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                    | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 10.1% | 40.6 MiB |     399 | `GetValue(Object)`                                                                                                       | `Newtonsoft.Json.Serialization.DynamicValueProvider`         |
|  4.4% | 17.8 MiB |     175 | `AddWithResize(!0)`                                                                                                      | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  0.7% | 2.64 MiB |      26 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |     Size | Samples | Callee                                                                                                             | Location                                                     |
| -----: | -------: | ------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% |  401 MiB |   3,942 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`       | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  81.3% |  326 MiB |   3,206 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  44.6% |  179 MiB |   1,759 | `WriteNull()`                                                                                                      | `Newtonsoft.Json.JsonTextWriter`                             |
|  18.1% | 72.7 MiB |     715 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                                | `Newtonsoft.Json.JsonWriter`                                 |
|   0.7% | 2.75 MiB |      27 | `SerializePrimitive(JsonWriter, Object, JsonPrimitiveContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |     Size | Samples | Callee                                                                                                | Location                                                            |
| ----: | -------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 79.8% |  260 MiB |   2,558 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`        |
| 10.7% |   35 MiB |     344 | `AddWithResize(!0)`                                                                                   | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  3.5% | 11.4 MiB |     112 | `GetEnumerator()`                                                                                     | `System.Array`                                                      |
|  0.6% | 2.03 MiB |      20 | `WriteStartArray()`                                                                                   | `Newtonsoft.Json.JsonTextWriter`                                    |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |     Size | Samples | Callee                                                                     | Location                                                     |
| ----: | -------: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 85.1% |  270 MiB |   2,659 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 11.7% | 37.2 MiB |     366 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.7% | 2.34 MiB |      23 | `CreateInstance(Type, int32)`                                              | `System.Array`                                               |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |     Size | Samples | Callee                                                                                                           | Location                                                     |
| ----: | -------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 68.2% |  184 MiB |   1,813 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 30.4% | 82.1 MiB |     807 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| 25.6% | 69.2 MiB |     680 | `System.Collections.IList.Add(Object)`                                                                           | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### `AppendWithExpansion(wchar&, int32)` (`System.Text.StringBuilder`)

|      % |    Size | Samples | Callee                  | Location                    |
| -----: | ------: | ------: | ----------------------- | --------------------------- |
| 100.0% | 179 MiB |   1,759 | `ExpandByABlock(int32)` | `System.Text.StringBuilder` |

##### `WriteNull()` (`Newtonsoft.Json.JsonTextWriter`)

|     % |     Size | Samples | Callee                                  | Location                         |
| ----: | -------: | ------: | --------------------------------------- | -------------------------------- |
| 94.1% |  168 MiB |   1,656 | `AppendWithExpansion(wchar&, int32)`    | `System.Text.StringBuilder`      |
|  3.7% | 6.61 MiB |      65 | `WriteValueInternal(String, JsonToken)` | `Newtonsoft.Json.JsonTextWriter` |
|  2.2% | 3.87 MiB |      38 | `Write(String)`                         | `System.IO.StringWriter`         |

##### `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % |     Size | Samples | Callee                        | Location                                    |
| ----: | -------: | ------: | ----------------------------- | ------------------------------------------- |
| 96.3% |  117 MiB |   1,147 | `Ctor(wchar[], int32, int32)` | `System.String`                             |
|  3.7% | 4.47 MiB |      44 | `ToString()`                  | `Newtonsoft.Json.Utilities.StringReference` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % |     Size | Samples | Callee                             | Location                         |
| ----: | -------: | ------: | ---------------------------------- | -------------------------------- |
| 96.3% |  117 MiB |   1,147 | `ParseReadString(wchar, ReadType)` | `Newtonsoft.Json.JsonTextReader` |
|  3.7% | 4.47 MiB |      44 | `ParseString(wchar, ReadType)`     | `Newtonsoft.Json.JsonTextReader` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |   Size | Samples | Callee                | Location                                              |
| -----: | -----: | ------: | --------------------- | ----------------------------------------------------- |
| 100.0% | 87 MiB |     855 | `set_Capacity(int32)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|     % |     Size | Samples | Callee                | Location                                                            |
| ----: | -------: | ------: | --------------------- | ------------------------------------------------------------------- |
| 93.5% | 66.9 MiB |     658 | `set_Capacity(int32)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |
|  6.5% | 4.67 MiB |      46 | `Grow(int32)`         | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `System.Collections.IList.Add(Object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |     Size | Samples | Callee              | Location                                              |
| -----: | -------: | ------: | ------------------- | ----------------------------------------------------- |
| 100.0% | 69.2 MiB |     680 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|      % |   Size | Samples | Callee       | Location                               |
| -----: | -----: | ------: | ------------ | -------------------------------------- |
| 100.0% | 25 MiB |     246 | `ToString()` | ``System.ReadOnlySpan`1[System.Char]`` |

##### `ToString()` (``System.ReadOnlySpan`1[System.Char]``)

|      % |   Size | Samples | Callee                          | Location        |
| -----: | -----: | ------: | ------------------------------- | --------------- |
| 100.0% | 25 MiB |     246 | ``Ctor(ReadOnlySpan`1<wchar>)`` | `System.String` |

##### `Write(String)` (`System.IO.StringWriter`)

|     % |     Size | Samples | Callee                               | Location                    |
| ----: | -------: | ------: | ------------------------------------ | --------------------------- |
| 51.5% | 5.39 MiB |      53 | `AppendWithExpansion(wchar&, int32)` | `System.Text.StringBuilder` |
| 48.5% | 5.08 MiB |      50 | `Append(String)`                     | `System.Text.StringBuilder` |

##### `Append(String)` (`System.Text.StringBuilder`)

|      % |     Size | Samples | Callee                               | Location                    |
| -----: | -------: | ------: | ------------------------------------ | --------------------------- |
| 100.0% | 5.08 MiB |      50 | `AppendWithExpansion(wchar&, int32)` | `System.Text.StringBuilder` |

##### `Grow(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|      % |     Size | Samples | Callee                | Location                                                            |
| -----: | -------: | ------: | --------------------- | ------------------------------------------------------------------- |
| 100.0% | 4.67 MiB |      46 | `set_Capacity(int32)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

##### `Add(!0)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``)

|      % |     Size | Samples | Callee              | Location                                                            |
| -----: | -------: | ------: | ------------------- | ------------------------------------------------------------------- |
| 100.0% | 2.84 MiB |      28 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]`` |

## Hottest call stacks

Call stacks with the most bytes allocated in their leaf frame.

Common call stack: `Main()` (`Profile.Program`)

|     % |     Size | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----: | -------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 27.9% |  593 MiB |   5,837 | ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`) ← `Read()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 10.9% |  232 MiB |   2,286 | `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  7.9% |  167 MiB |   1,646 | `ExpandByABlock(int32)` (`System.Text.StringBuilder`) ← `AppendWithExpansion(wchar&, int32)` ← `WriteNull()` (`Newtonsoft.Json.JsonTextWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  7.5% |  158 MiB |   1,558 | `ToString()` (`System.Text.StringBuilder`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  6.2% |  132 MiB |   1,300 | `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  2.3% | 48.3 MiB |     475 | `Ctor(wchar[], int32, int32)` (`System.String`) ← `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadStringValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.6% | 34.3 MiB |     337 | `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``) ← `AddWithResize(!0)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.5% | 32.9 MiB |     323 | `set_Capacity(int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `AddWithResize(!0)` ← `System.Collections.IList.Add(Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                             |
|  1.5% | 32.4 MiB |     319 | `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  1.5% | 32.4 MiB |     319 | `set_Capacity(int32)` (``System.Collections.Generic.List`1[Newtonsoft.Json.JsonPosition]``) ← `AddWithResize(!0)` ← `Push(JsonContainerType)` (`Newtonsoft.Json.JsonReader`) ← `ParseValue()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  1.5% |   32 MiB |     315 | `set_Capacity(int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `AddWithResize(!0)` ← `System.Collections.IList.Add(Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  1.4% | 30.5 MiB |     300 | `CreateProfile.Node()` (`dynamicClass`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  1.4% | 29.5 MiB |     290 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.3% | 28.5 MiB |     280 | `Ctor(wchar[], int32, int32)` (`System.String`) ← `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadStringValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) |
|  1.3% | 27.4 MiB |     270 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  1.1% | 24.2 MiB |     238 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                         |
|  1.0% | 21.8 MiB |     214 | `Ctor(wchar[], int32, int32)` (`System.String`) ← `ParseReadString(wchar, ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadStringValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                              |
|  0.9% | 19.8 MiB |     195 | ``RentBuffer(IArrayPool`1<wchar>, int32)`` (`Newtonsoft.Json.Utilities.BufferUtils`) ← `EnsureBuffer()` (`Newtonsoft.Json.JsonTextReader`) ← `Read()` ← `ReadAndMoveToContent()` (`Newtonsoft.Json.JsonReader`) ← `ReadForType(JsonContract, bool)` ← `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  0.9% | 18.2 MiB |     179 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.8% | 17.8 MiB |     175 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
