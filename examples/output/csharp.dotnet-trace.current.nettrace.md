# Wall time profile

Spent 5.88s over 3,102 samples (1.9ms per sample).

| Category         |     % |    Time | Samples |
| ---------------- | ----: | ------: | ------: |
| Third-party      | 69.1% |   4.07s |   2,168 |
| Standard library | 25.7% |   1.51s |     812 |
| Native           |  5.1% | 300.8ms |     122 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 5.81s (98.8%) Main() at Profile.Program
│   ├── 4.66s (79.2%) DeserializeObject(String, Type, JsonSerializerSettings) at Newtonsoft.Json.JsonConvert
│   │   ├── 4.59s (78.1%) DeserializeInternal(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
│   │   │   └── 4.58s (77.9%) Deserialize(JsonReader, Type, bool) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │       └── 4.54s (77.2%) CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)
│   │   │           ├── … 3.16s (53.8%) CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │           │   ├── 3.11s (52.9%, self 1.4%) PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)
│   │   │           │   │   ├── 2.88s (48.9%, self 45.1%, self 46.6% globally) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   │           │   │   │   ├── 136.9ms (2.3%, self 0.7%) ReadNumberValue(ReadType) at Newtonsoft.Json.JsonTextReader
│   │   │           │   │   │   │   └── 97.7ms (1.7%, self 1.1%) ParseReadNumber(ReadType, wchar, int32)
│   │   │           │   │   │   │       └── 16.9ms (0.3%) TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&) at System.Number
│   │   │           │   │   │   ├── 38.6ms (0.7%) ParseValue() at Newtonsoft.Json.JsonTextReader
│   │   │           │   │   │   └── 47.0ms (0.8%) 2 more callees, led by (0.7%) ReadStringValue(ReadType) at Newtonsoft.Json.JsonTextReader
│   │   │           │   │   ├── 82.1ms (1.4%) ParseObject() at Newtonsoft.Json.JsonTextReader
│   │   │           │   │   │   └── 80.3ms (1.4%, self 0.8%) ParseProperty()
│   │   │           │   │   │       └── 28.9ms (0.5%, self 1.5% globally) ReadStringIntoBuffer(wchar)
│   │   │           │   │   ├── 34.9ms (0.6%) Read() at Newtonsoft.Json.JsonTextReader
│   │   │           │   │   └── 34.3ms (0.6%) FindValue(!0) at System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]
│   │   │           │   └── 51.0ms (0.9%) 3 more callees, led by (0.6%) ParseObject() at Newtonsoft.Json.JsonTextReader
│   │   │           └── … 1.36s (23.1%) CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │               ├── 1.18s (20.1%, self 20.0%, self 21.2% globally) System.Collections.ICollection.CopyTo(Array, int32) at System.Collections.Generic.List`1[System.__Canon]
│   │   │               └── 171.6ms (2.9%, self 0.6%) PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)
│   │   │                   └── 134.2ms (2.3%) 3 more callees, led by (1.8%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   └── 64.3ms (1.1%) 2 more callees, led by (0.9%) Deserialize(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
│   ├── 610.7ms (10.4%) SerializeObjectInternal(Object, Type, JsonSerializer) at Newtonsoft.Json.JsonConvert
│   │   ├── … 573.8ms (9.8%, self 0.7%) SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │   │   ├── … 222.2ms (3.8%, self 3.2%) SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │   │   │   └── … 10.9ms (0.2%) IndexOf(!0[], !0, int32, int32) at System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]
│   │   │   ├── … 146.2ms (2.5%, self 2.0%) SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
│   │   │   └── 165.3ms (2.8%) 3 more callees, led by (2.3%) WriteValue(JsonWriter, PrimitiveTypeCode, Object) at Newtonsoft.Json.JsonWriter
│   │   └── 20.8ms (0.4%, self 5.1% globally) UNMANAGED_CODE_TIME
│   ├── … 319.0ms (5.4%) CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   ├── … 250.8ms (4.3%) CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
│   │   │   └── 241.0ms (4.1%) PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)
│   │   │       └── 217.3ms (3.7%, self 0.8%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
│   │   │           ├── 131.3ms (2.2%, self 2.2%) ReadAsInt32() at Newtonsoft.Json.JsonTextReader
│   │   │           └── 30.1ms (0.5%) ReadAsDouble() at Newtonsoft.Json.JsonTextReader
│   │   └── … 66.3ms (1.1%) CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader …
│   └── 207.7ms (3.5%) 4 more callees, led by (3.2%) SerializeObject(Object) at Newtonsoft.Json.JsonConvert
└── 73.2ms (1.2%) StartAssemblyLoad(Guid&, Guid&) at System.Runtime.Loader.AssemblyLoadContext …
```

## Hottest functions

### Self time

Functions with the most wall time spent within the function body, excluding callees.

|     % |    Time | Samples | Function                                                                                                                       | Location                                                     |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 46.6% |   2.74s |   1,514 | `ReadForType(JsonContract, bool)`                                                                                              | `Newtonsoft.Json.JsonReader`                                 |
| 21.2% |   1.25s |     674 | `System.Collections.ICollection.CopyTo(Array, int32)`                                                                          | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  5.1% | 300.8ms |     122 | `UNMANAGED_CODE_TIME`                                                                                                          | `<unknown>`                                                  |
|  3.3% | 195.1ms |     108 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  2.3% | 132.8ms |      64 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  2.2% | 128.9ms |      49 | `ReadAsInt32()`                                                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  1.5% |  86.1ms |      42 | `ReadStringIntoBuffer(wchar)`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
|  1.4% |  85.1ms |      44 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  1.1% |  63.3ms |      32 | `ParseProperty()`                                                                                                              | `Newtonsoft.Json.JsonTextReader`                             |
|  1.1% |  63.2ms |      30 | `ParseReadNumber(ReadType, wchar, int32)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |
|  0.8% |  45.0ms |      22 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.7% |  43.4ms |      25 | `ReadStringValue(ReadType)`                                                                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  0.7% |  43.1ms |      22 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.7% |  39.1ms |      21 | `ReadNumberValue(ReadType)`                                                                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  0.7% |  38.7ms |      14 | `ParseValue()`                                                                                                                 | `Newtonsoft.Json.JsonTextReader`                             |
|  0.6% |  37.7ms |      22 | `SetToken(JsonToken, Object, bool)`                                                                                            | `Newtonsoft.Json.JsonReader`                                 |
|  0.6% |  34.4ms |      19 | ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |
|  0.5% |  30.9ms |      16 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)`                                                                        | `System.Buffer`                                              |
|  0.5% |  29.5ms |      12 | `Read()`                                                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
|  0.5% |  28.5ms |      15 | `ParsePostValue(bool)`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Samples | Function                                                                                                                       | Location                                                     |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 46.6% |   2.74s |   1,514 | `ReadForType(JsonContract, bool)`                                                                                              | `Newtonsoft.Json.JsonReader`                                 |
|  3.3% | 195.1ms |     108 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  2.3% | 132.8ms |      64 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  2.2% | 128.9ms |      49 | `ReadAsInt32()`                                                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  1.5% |  86.1ms |      42 | `ReadStringIntoBuffer(wchar)`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
|  1.4% |  85.1ms |      44 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  1.1% |  63.3ms |      32 | `ParseProperty()`                                                                                                              | `Newtonsoft.Json.JsonTextReader`                             |
|  1.1% |  63.2ms |      30 | `ParseReadNumber(ReadType, wchar, int32)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |
|  0.8% |  45.0ms |      22 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.7% |  43.4ms |      25 | `ReadStringValue(ReadType)`                                                                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  0.7% |  43.1ms |      22 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.7% |  39.1ms |      21 | `ReadNumberValue(ReadType)`                                                                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  0.7% |  38.7ms |      14 | `ParseValue()`                                                                                                                 | `Newtonsoft.Json.JsonTextReader`                             |
|  0.6% |  37.7ms |      22 | `SetToken(JsonToken, Object, bool)`                                                                                            | `Newtonsoft.Json.JsonReader`                                 |
|  0.6% |  34.4ms |      19 | ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |
|  0.5% |  29.5ms |      12 | `Read()`                                                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |
|  0.5% |  28.5ms |      15 | `ParsePostValue(bool)`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
|  0.4% |  23.1ms |      10 | `ReadAsDouble()`                                                                                                               | `Newtonsoft.Json.JsonTextReader`                             |
|  0.3% |  19.2ms |      10 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                                            | `Newtonsoft.Json.JsonWriter`                                 |
|  0.2% |  13.6ms |       7 | `Deserialize(JsonReader, Type, bool)`                                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### Standard library

|     % |   Time | Samples | Function                                                                                         | Location                                                                                |
| ----: | -----: | ------: | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| 21.2% |  1.25s |     674 | `System.Collections.ICollection.CopyTo(Array, int32)`                                            | ``System.Collections.Generic.List`1[System.__Canon]``                                   |
|  0.5% | 30.9ms |      16 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)`                                          | `System.Buffer`                                                                         |
|  0.5% | 27.3ms |      16 | `FindValue(!0)`                                                                                  | ``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]``              |
|  0.4% | 20.7ms |       8 | `FormatDouble(float64, String, NumberFormatInfo)`                                                | `System.Number`                                                                         |
|  0.3% | 18.7ms |       9 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)``     | `System.Number`                                                                         |
|  0.3% | 17.7ms |       9 | `System.Collections.IList.Add(Object)`                                                           | ``System.Collections.Generic.List`1[System.__Canon]``                                   |
|  0.3% | 16.9ms |       9 | `IndexOf(!0[], !0, int32, int32)`                                                                | ``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]``                 |
|  0.3% | 16.8ms |       9 | ``TryDigitGenShortest(DiyFp&, DiyFp&, DiyFp&, Span`1<unsigned int8>, int32&, int32&)``           | `System.Number+Grisu3`                                                                  |
|  0.3% | 14.8ms |       8 | `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)`                     | `System.Number`                                                                         |
|  0.2% | 13.3ms |       8 | `Append(wchar&, int32)`                                                                          | `System.Text.StringBuilder`                                                             |
|  0.2% | 11.9ms |       7 | ``FormatGeneral(ValueListBuilder`1<!!0>&, NumberBuffer&, int32, NumberFormatInfo, wchar, bool)`` | `System.Number`                                                                         |
|  0.2% | 11.1ms |       4 | `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)`                                            | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
|  0.2% |  9.6ms |       5 | `IsInstanceOfInterface(void*, Object)`                                                           | `System.Runtime.CompilerServices.CastHelpers`                                           |
|  0.1% |  8.4ms |       5 | `StelemRef(Array, int, Object)`                                                                  | `System.Runtime.CompilerServices.CastHelpers`                                           |
|  0.1% |  6.9ms |       3 | `GetNonRandomizedHashCode()`                                                                     | `System.String`                                                                         |
|  0.1% |  6.5ms |       3 | `ChkCastInterface(void*, Object)`                                                                | `System.Runtime.CompilerServices.CastHelpers`                                           |
|  0.1% |  6.2ms |       4 | `IsInstance_Helper(void*, Object)`                                                               | `System.Runtime.CompilerServices.CastHelpers`                                           |
|  0.1% |  4.9ms |       2 | `AddWithResize(!0)`                                                                              | ``System.Collections.Generic.List`1[System.__Canon]``                                   |
|  0.1% |  4.7ms |       3 | `RoundNumber(NumberBuffer&, int32, bool)`                                                        | `System.Number`                                                                         |
|  0.1% |  3.5ms |       2 | `NonPackedIndexOfValueType(!!0&, !!0, int32)`                                                    | `System.SpanHelpers`                                                                    |

##### Native

|    % |    Time | Samples | Function              | Location    |
| ---: | ------: | ------: | --------------------- | ----------- |
| 5.1% | 300.8ms |     122 | `UNMANAGED_CODE_TIME` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % |  Time | Samples | Caller                                                                         | Location                                                     |
| ----: | ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 99.7% | 2.73s |   1,509 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.3% | 9.2ms |       5 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |  Time | Samples | Caller                                                                     | Location                                                     |
| -----: | ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 1.25s |     674 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `UNMANAGED_CODE_TIME` (`<unknown>`)

|    % |   Time | Samples | Caller                                                                    | Location                                     |
| ---: | -----: | ------: | ------------------------------------------------------------------------- | -------------------------------------------- |
| 7.4% | 22.4ms |      11 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                   | `Newtonsoft.Json.JsonConvert`                |
| 6.5% | 19.6ms |       6 | `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)` | `System.Reflection.MethodBaseInvoker`        |
| 5.1% | 15.2ms |       2 | `TranslateToManifestConvention(String, String)`                           | `System.Diagnostics.Tracing.ManifestBuilder` |
| 5.0% | 14.9ms |       8 | `CreateProfile.Node()`                                                    | `dynamicClass`                               |
| 4.2% | 12.5ms |       7 | `DeserializeObject(String, Type, JsonSerializerSettings)`                 | `Newtonsoft.Json.JsonConvert`                |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Time | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 195.1ms |     108 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Time | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 132.8ms |      64 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`)

|      % |    Time | Samples | Caller                            | Location                     |
| -----: | ------: | ------: | --------------------------------- | ---------------------------- |
| 100.0% | 128.9ms |      49 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `ReadStringIntoBuffer(wchar)` (`Newtonsoft.Json.JsonTextReader`)

|     % |   Time | Samples | Caller                      | Location                         |
| ----: | -----: | ------: | --------------------------- | -------------------------------- |
| 52.2% | 45.0ms |      22 | `ParseProperty()`           | `Newtonsoft.Json.JsonTextReader` |
| 47.8% | 41.2ms |      20 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |   Time | Samples | Caller                                                                                                    | Location                                                     |
| -----: | -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 85.1ms |      44 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`)

|      % |   Time | Samples | Caller          | Location                         |
| -----: | -----: | ------: | --------------- | -------------------------------- |
| 100.0% | 63.3ms |      32 | `ParseObject()` | `Newtonsoft.Json.JsonTextReader` |

##### `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`)

|      % |   Time | Samples | Caller                      | Location                         |
| -----: | -----: | ------: | --------------------------- | -------------------------------- |
| 100.0% | 63.2ms |      30 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |   Time | Samples | Caller                                                                                                         | Location                                                     |
| ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 74.0% | 33.3ms |      16 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 26.0% | 11.7ms |       6 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|      % |   Time | Samples | Caller                            | Location                     |
| -----: | -----: | ------: | --------------------------------- | ---------------------------- |
| 100.0% | 43.4ms |      25 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |   Time | Samples | Caller                                                                     | Location                                                     |
| -----: | -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 43.1ms |      22 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|      % |   Time | Samples | Caller                            | Location                     |
| -----: | -----: | ------: | --------------------------------- | ---------------------------- |
| 100.0% | 39.1ms |      21 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `ParseValue()` (`Newtonsoft.Json.JsonTextReader`)

|      % |   Time | Samples | Caller                            | Location                     |
| -----: | -----: | ------: | --------------------------------- | ---------------------------- |
| 100.0% | 38.7ms |      14 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `SetToken(JsonToken, Object, bool)` (`Newtonsoft.Json.JsonReader`)

|     % |   Time | Samples | Caller                                    | Location                         |
| ----: | -----: | ------: | ----------------------------------------- | -------------------------------- |
| 31.0% | 11.7ms |       7 | `ParseReadString(wchar, ReadType)`        | `Newtonsoft.Json.JsonTextReader` |
| 29.8% | 11.2ms |       6 | `ParseValue()`                            | `Newtonsoft.Json.JsonTextReader` |
| 21.2% |  8.0ms |       5 | `ParseProperty()`                         | `Newtonsoft.Json.JsonTextReader` |
|  9.3% |  3.5ms |       2 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |
|  8.8% |  3.3ms |       2 | `ParsePostValue(bool)`                    | `Newtonsoft.Json.JsonTextReader` |

##### ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` (`Newtonsoft.Json.Utilities.JavaScriptUtils`)

|      % |   Time | Samples | Caller                                              | Location                     |
| -----: | -----: | ------: | --------------------------------------------------- | ---------------------------- |
| 100.0% | 34.4ms |      19 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` | `Newtonsoft.Json.JsonWriter` |

##### `Memmove(unsigned int8&, unsigned int8&, unsigned int)` (`System.Buffer`)

|     % |   Time | Samples | Caller                                                                                                       | Location                                                     |
| ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 45.0% | 13.9ms |       6 | `Ctor(wchar[], int32, int32)`                                                                                | `System.String`                                              |
| 17.1% |  5.3ms |       3 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 14.8% |  4.6ms |       3 | `Read(wchar[], int32, int32)`                                                                                | `System.IO.StringReader`                                     |
| 11.7% |  3.6ms |       2 | `Write(String)`                                                                                              | `System.IO.StringWriter`                                     |
|  6.9% |  2.1ms |       1 | `Concat(String, String)`                                                                                     | `System.String`                                              |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|     % |   Time | Samples | Caller                                                                                                    | Location                                                     |
| ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 67.0% | 19.8ms |       7 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 27.2% |  8.0ms |       4 | `ReadForType(JsonContract, bool)`                                                                         | `Newtonsoft.Json.JsonReader`                                 |
|  5.8% |  1.7ms |       1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ParsePostValue(bool)` (`Newtonsoft.Json.JsonTextReader`)

|     % |   Time | Samples | Caller                      | Location                         |
| ----: | -----: | ------: | --------------------------- | -------------------------------- |
| 69.4% | 19.8ms |      10 | `Read()`                    | `Newtonsoft.Json.JsonTextReader` |
| 30.6% |  8.7ms |       5 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `FindValue(!0)` (``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]``)

|      % |   Time | Samples | Caller                                                                         | Location                                                     |
| -----: | -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% | 27.3ms |      16 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadAsDouble()` (`Newtonsoft.Json.JsonTextReader`)

|      % |   Time | Samples | Caller                            | Location                     |
| -----: | -----: | ------: | --------------------------------- | ---------------------------- |
| 100.0% | 23.1ms |      10 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|     % |   Time | Samples | Caller                                                | Location                         |
| ----: | -----: | ------: | ----------------------------------------------------- | -------------------------------- |
| 78.3% | 16.2ms |       7 | `WriteValue(float64)`                                 | `Newtonsoft.Json.JsonTextWriter` |
| 21.7% |  4.5ms |       1 | `ToString(float64, FloatFormatHandling, wchar, bool)` | `Newtonsoft.Json.JsonConvert`    |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`)

|     % |   Time | Samples | Caller                                                                                                             | Location                                                     |
| ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 65.1% | 12.5ms |       8 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`              | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 34.9% |  6.7ms |       2 | `SerializePrimitive(JsonWriter, Object, JsonPrimitiveContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` (`System.Number`)

|      % |   Time | Samples | Caller                                            | Location        |
| -----: | -----: | ------: | ------------------------------------------------- | --------------- |
| 100.0% | 18.7ms |       9 | `FormatDouble(float64, String, NumberFormatInfo)` | `System.Number` |

##### `System.Collections.IList.Add(Object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |   Time | Samples | Caller                                                                     | Location                                                     |
| -----: | -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 17.7ms |       9 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `IndexOf(!0[], !0, int32, int32)` (``System.Collections.Generic.ObjectEqualityComparer`1[System.__Canon]``)

|      % |   Time | Samples | Caller                              | Location       |
| -----: | -----: | ------: | ----------------------------------- | -------------- |
| 100.0% | 16.9ms |       9 | `IndexOf(!!0[], !!0, int32, int32)` | `System.Array` |

##### ``TryDigitGenShortest(DiyFp&, DiyFp&, DiyFp&, Span`1<unsigned int8>, int32&, int32&)`` (`System.Number+Grisu3`)

|      % |   Time | Samples | Caller                                        | Location               |
| -----: | -----: | ------: | --------------------------------------------- | ---------------------- |
| 100.0% | 16.8ms |       9 | `TryRunDouble(float64, int32, NumberBuffer&)` | `System.Number+Grisu3` |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)` (`System.Number`)

|      % |   Time | Samples | Caller                                                                       | Location        |
| -----: | -----: | ------: | ---------------------------------------------------------------------------- | --------------- |
| 100.0% | 14.8ms |       8 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |   Time | Samples | Caller                                  | Location                         |
| -----: | -----: | ------: | --------------------------------------- | -------------------------------- |
| 100.0% | 13.6ms |       7 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `Append(wchar&, int32)` (`System.Text.StringBuilder`)

|      % |   Time | Samples | Caller        | Location                         |
| -----: | -----: | ------: | ------------- | -------------------------------- |
| 100.0% | 13.3ms |       8 | `WriteNull()` | `Newtonsoft.Json.JsonTextWriter` |

##### ``FormatGeneral(ValueListBuilder`1<!!0>&, NumberBuffer&, int32, NumberFormatInfo, wchar, bool)`` (`System.Number`)

|      % |   Time | Samples | Caller                                                                                      | Location        |
| -----: | -----: | ------: | ------------------------------------------------------------------------------------------- | --------------- |
| 100.0% | 11.9ms |       7 | ``NumberToString(ValueListBuilder`1<!!0>&, NumberBuffer&, wchar, int32, NumberFormatInfo)`` | `System.Number` |

##### `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)` (``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]``)

|     % |  Time | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 71.8% | 8.0ms |       3 | `Deserialize(JsonReader, Type, bool)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 28.2% | 3.1ms |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `IsInstanceOfInterface(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % |  Time | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 54.4% | 5.2ms |       2 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 45.6% | 4.4ms |       3 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `StelemRef(Array, int, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % |  Time | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 40.4% | 3.4ms |       2 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 39.8% | 3.4ms |       2 | `AddWithResize(!0)`                                                                                            | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 19.7% | 1.7ms |       1 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `GetNonRandomizedHashCode()` (`System.String`)

|      % |  Time | Samples | Caller          | Location                                                                   |
| -----: | ----: | ------: | --------------- | -------------------------------------------------------------------------- |
| 100.0% | 6.9ms |       3 | `FindValue(!0)` | ``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]`` |

##### `ChkCastInterface(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % |  Time | Samples | Caller                                                                                                | Location                                                     |
| ----: | ----: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 71.9% | 4.7ms |       2 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 28.1% | 1.8ms |       1 | `CreateTemporaryCollection()`                                                                         | `Newtonsoft.Json.Serialization.JsonArrayContract`            |

##### `IsInstance_Helper(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|      % |  Time | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 6.2ms |       4 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |  Time | Samples | Caller                                 | Location                                              |
| -----: | ----: | ------: | -------------------------------------- | ----------------------------------------------------- |
| 100.0% | 4.9ms |       2 | `System.Collections.IList.Add(Object)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `RoundNumber(NumberBuffer&, int32, bool)` (`System.Number`)

|      % |  Time | Samples | Caller                                                                                      | Location        |
| -----: | ----: | ------: | ------------------------------------------------------------------------------------------- | --------------- |
| 100.0% | 4.7ms |       3 | ``NumberToString(ValueListBuilder`1<!!0>&, NumberBuffer&, wchar, int32, NumberFormatInfo)`` | `System.Number` |

##### `NonPackedIndexOfValueType(!!0&, !!0, int32)` (`System.SpanHelpers`)

|      % |  Time | Samples | Caller                                | Location                      |
| -----: | ----: | ------: | ------------------------------------- | ----------------------------- |
| 100.0% | 3.5ms |       2 | `EnsureDecimalPlace(float64, String)` | `Newtonsoft.Json.JsonConvert` |

### Total time

Functions with the most wall time spent within the function and its callees. Every value includes callees.

|     % |    Time | Samples | Function                                                                                                         | Location                                                     |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 98.8% |   5.81s |   3,083 | `Main()`                                                                                                         | `Profile.Program`                                            |
| 84.8% |   4.99s |   2,672 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
| 84.6% |   4.97s |   2,664 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
| 84.3% |   4.96s |   2,657 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 83.5% |   4.91s |   2,633 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 83.5% |   4.91s |   2,633 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 82.8% |   4.87s |   2,613 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 55.4% |   3.26s |   1,755 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| 42.2% |   2.48s |   1,328 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 29.6% |   1.74s |     927 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 21.3% |   1.25s |     676 | `System.Collections.ICollection.CopyTo(Array, int32)`                                                            | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 13.4% | 789.0ms |     398 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
| 12.5% | 735.8ms |     375 | `SerializeInternal(JsonWriter, Object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
| 12.5% | 734.1ms |     374 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 11.6% | 682.3ms |     352 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 11.6% | 680.5ms |     351 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  7.9% | 467.3ms |     241 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  6.5% | 381.8ms |     149 | `Deserialize(JsonReader, Type)`                                                                                  | `Newtonsoft.Json.JsonSerializer`                             |
|  5.6% | 332.1ms |     130 | `DeserializeObject(String)`                                                                                      | `Newtonsoft.Json.JsonConvert`                                |
|  5.6% | 330.0ms |     129 | `DeserializeObject(String, JsonSerializerSettings)`                                                              | `Newtonsoft.Json.JsonConvert`                                |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Samples | Function                                                                                                         | Location                                                     |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 84.8% |   4.99s |   2,672 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
| 84.6% |   4.97s |   2,664 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
| 84.3% |   4.96s |   2,657 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 83.5% |   4.91s |   2,633 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 83.5% |   4.91s |   2,633 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 82.8% |   4.87s |   2,613 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 55.4% |   3.26s |   1,755 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| 42.2% |   2.48s |   1,328 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 29.6% |   1.74s |     927 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 13.4% | 789.0ms |     398 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
| 12.5% | 735.8ms |     375 | `SerializeInternal(JsonWriter, Object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
| 12.5% | 734.1ms |     374 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 11.6% | 682.3ms |     352 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 11.6% | 680.5ms |     351 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  7.9% | 467.3ms |     241 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  6.5% | 381.8ms |     149 | `Deserialize(JsonReader, Type)`                                                                                  | `Newtonsoft.Json.JsonSerializer`                             |
|  5.6% | 332.1ms |     130 | `DeserializeObject(String)`                                                                                      | `Newtonsoft.Json.JsonConvert`                                |
|  5.6% | 330.0ms |     129 | `DeserializeObject(String, JsonSerializerSettings)`                                                              | `Newtonsoft.Json.JsonConvert`                                |
|  3.2% | 187.1ms |      71 | `SerializeObject(Object, Type, JsonSerializerSettings)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
|  3.2% | 187.1ms |      71 | `SerializeObject(Object)`                                                                                        | `Newtonsoft.Json.JsonConvert`                                |

##### Standard library

|     % |   Time | Samples | Function                                                                                                        | Location                                                                                |
| ----: | -----: | ------: | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 21.3% |  1.25s |     676 | `System.Collections.ICollection.CopyTo(Array, int32)`                                                           | ``System.Collections.Generic.List`1[System.__Canon]``                                   |
|  1.3% | 77.8ms |      39 | `FormatDouble(float64, String, NumberFormatInfo)`                                                               | `System.Number`                                                                         |
|  1.2% | 73.2ms |      19 | `Initialize(Guid, String, String[])`                                                                            | `System.Diagnostics.Tracing.EventSource`                                                |
|  1.2% | 73.2ms |      19 | `.ctor()`                                                                                                       | `System.Diagnostics.Tracing.NativeRuntimeEventSource`                                   |
|  1.2% | 73.2ms |      19 | `.cctor()`                                                                                                      | `System.Diagnostics.Tracing.NativeRuntimeEventSource`                                   |
|  1.2% | 73.2ms |      19 | `StartAssemblyLoad(Guid&, Guid&)`                                                                               | `System.Runtime.Loader.AssemblyLoadContext`                                             |
|  1.2% | 70.6ms |      18 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)`                                 | `System.Diagnostics.Tracing.EventSource`                                                |
|  1.2% | 70.6ms |      18 | `EnsureDescriptorsInitialized()`                                                                                | `System.Diagnostics.Tracing.EventSource`                                                |
|  1.2% | 70.6ms |      18 | `DoCommand(EventCommandEventArgs)`                                                                              | `System.Diagnostics.Tracing.EventSource`                                                |
|  0.9% | 52.2ms |      23 | ``GetOrAdd(!0, Func`2<!0, !1>)``                                                                                | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
|  0.9% | 52.2ms |      28 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)``                    | `System.Number`                                                                         |
|  0.6% | 34.3ms |      19 | `FindValue(!0)`                                                                                                 | ``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]``              |
|  0.5% | 30.9ms |      16 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)`                                                         | `System.Buffer`                                                                         |
|  0.4% | 24.3ms |      12 | `System.Collections.IList.Add(Object)`                                                                          | ``System.Collections.Generic.List`1[System.__Canon]``                                   |
|  0.4% | 23.3ms |       6 | `CreateManifestString()`                                                                                        | `System.Diagnostics.Tracing.ManifestBuilder`                                            |
|  0.4% | 23.3ms |       6 | `CreateManifest()`                                                                                              | `System.Diagnostics.Tracing.ManifestBuilder`                                            |
|  0.4% | 22.2ms |      11 | `Ctor(wchar[], int32, int32)`                                                                                   | `System.String`                                                                         |
|  0.4% | 21.8ms |       7 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute`                                                     |
|  0.4% | 21.8ms |       7 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)`                                                 | `System.Reflection.CustomAttribute`                                                     |
|  0.4% | 21.8ms |       7 | `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)`                                                     | `System.Reflection.CustomAttribute`                                                     |

##### Native

|    % |    Time | Samples | Function              | Location    |
| ---: | ------: | ------: | --------------------- | ----------- |
| 5.1% | 300.8ms |     122 | `UNMANAGED_CODE_TIME` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|     % |    Time | Samples | Caller                                              | Location                      |
| ----: | ------: | ------: | --------------------------------------------------- | ----------------------------- |
| 93.4% |   4.66s |   2,543 | `Main()`                                            | `Profile.Program`             |
|  6.6% | 330.0ms |     129 | `DeserializeObject(String, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |    Time | Samples | Caller                                                    | Location                         |
| ----: | ------: | ------: | --------------------------------------------------------- | -------------------------------- |
| 92.3% |   4.59s |   2,515 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert`    |
|  7.7% | 381.8ms |     149 | `Deserialize(JsonReader, Type)`                           | `Newtonsoft.Json.JsonSerializer` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |  Time | Samples | Caller                                  | Location                         |
| -----: | ----: | ------: | --------------------------------------- | -------------------------------- |
| 100.0% | 4.96s |   2,657 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |  Time | Samples | Caller                                                                                                           | Location                                                     |
| -----: | ----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 4.91s |   2,633 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Time | Samples | Caller                                                                                                   | Location                                                     |
| -----: | ------: | ------: | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |   4.91s |   2,633 | `Deserialize(JsonReader, Type, bool)`                                                                    | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  47.4% |   2.33s |   1,268 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  33.2% |   1.63s |     874 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   3.1% | 153.5ms |      61 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |  Time | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 4.87s |   2,613 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % |    Time | Samples | Caller                                                                         | Location                                                     |
| ----: | ------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 95.9% |   3.12s |   1,687 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  3.4% | 110.8ms |      56 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.7% |  21.5ms |      12 | `Deserialize(JsonReader, Type, bool)`                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |  Time | Samples | Caller                                                                                                           | Location                                                     |
| -----: | ----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 2.48s |   1,328 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |  Time | Samples | Caller                                                                     | Location                                                     |
| -----: | ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 1.74s |     927 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |  Time | Samples | Caller                                                                     | Location                                                     |
| -----: | ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 1.25s |     676 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

|     % |    Time | Samples | Caller                                                  | Location                      |
| ----: | ------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 77.4% | 610.7ms |     330 | `Main()`                                                | `Profile.Program`             |
| 22.6% | 178.3ms |      68 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |    Time | Samples | Caller                                                  | Location                         |
| ----: | ------: | ------: | ------------------------------------------------------- | -------------------------------- |
| 79.3% | 583.3ms |     317 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`    |
| 20.7% | 152.5ms |      58 | `Serialize(JsonWriter, Object, Type)`                   | `Newtonsoft.Json.JsonSerializer` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Time | Samples | Caller                                        | Location                         |
| -----: | ------: | ------: | --------------------------------------------- | -------------------------------- |
| 100.0% | 734.1ms |     374 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Time | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 682.3ms |     352 | `Serialize(JsonWriter, Object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  85.1% | 580.4ms |     296 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  49.6% | 338.2ms |     184 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Time | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 680.5ms |     351 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Time | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 467.3ms |     241 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Deserialize(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|      % |    Time | Samples | Caller                                                    | Location                      |
| -----: | ------: | ------: | --------------------------------------------------------- | ----------------------------- |
| 100.0% | 381.8ms |     149 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeObject(String)` (`Newtonsoft.Json.JsonConvert`)

|      % |    Time | Samples | Caller   | Location          |
| -----: | ------: | ------: | -------- | ----------------- |
| 100.0% | 332.1ms |     130 | `Main()` | `Profile.Program` |

##### `DeserializeObject(String, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|      % |    Time | Samples | Caller                      | Location                      |
| -----: | ------: | ------: | --------------------------- | ----------------------------- |
| 100.0% | 330.0ms |     129 | `DeserializeObject(String)` | `Newtonsoft.Json.JsonConvert` |

##### `UNMANAGED_CODE_TIME` (`<unknown>`)

|    % |   Time | Samples | Caller                                                                    | Location                                     |
| ---: | -----: | ------: | ------------------------------------------------------------------------- | -------------------------------------------- |
| 7.4% | 22.4ms |      11 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                   | `Newtonsoft.Json.JsonConvert`                |
| 6.5% | 19.6ms |       6 | `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)` | `System.Reflection.MethodBaseInvoker`        |
| 5.1% | 15.2ms |       2 | `TranslateToManifestConvention(String, String)`                           | `System.Diagnostics.Tracing.ManifestBuilder` |
| 5.0% | 14.9ms |       8 | `CreateProfile.Node()`                                                    | `dynamicClass`                               |
| 4.2% | 12.5ms |       7 | `DeserializeObject(String, Type, JsonSerializerSettings)`                 | `Newtonsoft.Json.JsonConvert`                |

##### `SerializeObject(Object, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|      % |    Time | Samples | Caller                    | Location                      |
| -----: | ------: | ------: | ------------------------- | ----------------------------- |
| 100.0% | 187.1ms |      71 | `SerializeObject(Object)` | `Newtonsoft.Json.JsonConvert` |

##### `SerializeObject(Object)` (`Newtonsoft.Json.JsonConvert`)

|      % |    Time | Samples | Caller   | Location          |
| -----: | ------: | ------: | -------- | ----------------- |
| 100.0% | 187.1ms |      71 | `Main()` | `Profile.Program` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|     % |   Time | Samples | Caller                                                | Location                         |
| ----: | -----: | ------: | ----------------------------------------------------- | -------------------------------- |
| 89.6% | 69.7ms |      37 | `WriteValue(float64)`                                 | `Newtonsoft.Json.JsonTextWriter` |
| 10.4% |  8.1ms |       2 | `ToString(float64, FloatFormatHandling, wchar, bool)` | `Newtonsoft.Json.JsonConvert`    |

##### `Initialize(Guid, String, String[])` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Caller    | Location                                              |
| -----: | -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% | 73.2ms |      19 | `.ctor()` | `System.Diagnostics.Tracing.NativeRuntimeEventSource` |

##### `.ctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`)

|      % |   Time | Samples | Caller     | Location                                              |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------- |
| 100.0% | 73.2ms |      19 | `.cctor()` | `System.Diagnostics.Tracing.NativeRuntimeEventSource` |

##### `.cctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`)

|      % |   Time | Samples | Caller                            | Location                                    |
| -----: | -----: | ------: | --------------------------------- | ------------------------------------------- |
| 100.0% | 73.2ms |      19 | `StartAssemblyLoad(Guid&, Guid&)` | `System.Runtime.Loader.AssemblyLoadContext` |

##### `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Caller                           | Location                                 |
| -----: | -----: | ------: | -------------------------------- | ---------------------------------------- |
| 100.0% | 70.6ms |      18 | `EnsureDescriptorsInitialized()` | `System.Diagnostics.Tracing.EventSource` |

##### `EnsureDescriptorsInitialized()` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Caller                             | Location                                 |
| -----: | -----: | ------: | ---------------------------------- | ---------------------------------------- |
| 100.0% | 70.6ms |      18 | `DoCommand(EventCommandEventArgs)` | `System.Diagnostics.Tracing.EventSource` |

##### `DoCommand(EventCommandEventArgs)` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Caller                               | Location                                 |
| -----: | -----: | ------: | ------------------------------------ | ---------------------------------------- |
| 100.0% | 70.6ms |      18 | `Initialize(Guid, String, String[])` | `System.Diagnostics.Tracing.EventSource` |

##### ``GetOrAdd(!0, Func`2<!0, !1>)`` (``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]``)

|      % |   Time | Samples | Caller    | Location                                                                       |
| -----: | -----: | ------: | --------- | ------------------------------------------------------------------------------ |
| 100.0% | 52.2ms |      23 | `Get(!0)` | ``Newtonsoft.Json.Utilities.ThreadSafeStore`2[System.__Canon,System.__Canon]`` |

##### ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` (`System.Number`)

|      % |   Time | Samples | Caller                                            | Location        |
| -----: | -----: | ------: | ------------------------------------------------- | --------------- |
| 100.0% | 52.2ms |      28 | `FormatDouble(float64, String, NumberFormatInfo)` | `System.Number` |

##### `FindValue(!0)` (``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]``)

|      % |   Time | Samples | Caller                                                                         | Location                                                     |
| -----: | -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% | 34.3ms |      19 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Memmove(unsigned int8&, unsigned int8&, unsigned int)` (`System.Buffer`)

|     % |   Time | Samples | Caller                                                                                                       | Location                                                     |
| ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 45.0% | 13.9ms |       6 | `Ctor(wchar[], int32, int32)`                                                                                | `System.String`                                              |
| 17.1% |  5.3ms |       3 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 14.8% |  4.6ms |       3 | `Read(wchar[], int32, int32)`                                                                                | `System.IO.StringReader`                                     |
| 11.7% |  3.6ms |       2 | `Write(String)`                                                                                              | `System.IO.StringWriter`                                     |
|  6.9% |  2.1ms |       1 | `Concat(String, String)`                                                                                     | `System.String`                                              |

##### `System.Collections.IList.Add(Object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |   Time | Samples | Caller                                                                     | Location                                                     |
| -----: | -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 24.3ms |      12 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateManifestString()` (`System.Diagnostics.Tracing.ManifestBuilder`)

|      % |   Time | Samples | Caller             | Location                                     |
| -----: | -----: | ------: | ------------------ | -------------------------------------------- |
| 100.0% | 23.3ms |       6 | `CreateManifest()` | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `CreateManifest()` (`System.Diagnostics.Tracing.ManifestBuilder`)

|      % |   Time | Samples | Caller                                                                          | Location                                 |
| -----: | -----: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| 100.0% | 23.3ms |       6 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `Ctor(wchar[], int32, int32)` (`System.String`)

|     % |   Time | Samples | Caller                                    | Location                                    |
| ----: | -----: | ------: | ----------------------------------------- | ------------------------------------------- |
| 58.3% | 12.9ms |       6 | `ParseReadString(wchar, ReadType)`        | `Newtonsoft.Json.JsonTextReader`            |
| 29.8% |  6.6ms |       4 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader`            |
| 11.8% |  2.6ms |       1 | `ToString()`                              | `Newtonsoft.Json.Utilities.StringReference` |

##### ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`)

|      % |   Time | Samples | Caller                                                          | Location                            |
| -----: | -----: | ------: | --------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 21.8ms |       7 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

|      % |   Time | Samples | Caller                                                      | Location                            |
| -----: | -----: | ------: | ----------------------------------------------------------- | ----------------------------------- |
| 100.0% | 21.8ms |       7 | `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|      % |   Time | Samples | Caller                                        | Location           |
| -----: | -----: | ------: | --------------------------------------------- | ------------------ |
| 100.0% | 21.8ms |       7 | `GetCustomAttributes(MemberInfo, Type, bool)` | `System.Attribute` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Main()` (`Profile.Program`)

|     % |    Time | Samples | Callee                                                    | Location                      |
| ----: | ------: | ------: | --------------------------------------------------------- | ----------------------------- |
| 80.2% |   4.66s |   2,543 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |
| 10.5% | 610.7ms |     330 | `SerializeObjectInternal(Object, Type, JsonSerializer)`   | `Newtonsoft.Json.JsonConvert` |
|  5.7% | 332.1ms |     130 | `DeserializeObject(String)`                               | `Newtonsoft.Json.JsonConvert` |
|  3.2% | 187.1ms |      71 | `SerializeObject(Object)`                                 | `Newtonsoft.Json.JsonConvert` |
|  0.2% |  12.4ms |       6 | `ToString()`                                              | `System.Text.StringBuilder`   |

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|     % |    Time | Samples | Callee                                  | Location                         |
| ----: | ------: | ------: | --------------------------------------- | -------------------------------- |
| 92.1% |   4.59s |   2,515 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |
|  7.7% | 381.8ms |     149 | `Deserialize(JsonReader, Type)`         | `Newtonsoft.Json.JsonSerializer` |
|  0.3% |  12.5ms |       7 | `UNMANAGED_CODE_TIME`                   | `<unknown>`                      |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |  Time | Samples | Callee                                                                                                                                                                     | Location                                                     |
| ----: | ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 99.7% | 4.96s |   2,657 | `Deserialize(JsonReader, Type, bool)`                                                                                                                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.1% | 4.1ms |       2 | `UNMANAGED_CODE_TIME`                                                                                                                                                      | `<unknown>`                                                  |
|  0.1% | 3.8ms |       2 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, String&)`` | `Newtonsoft.Json.JsonSerializer`                             |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |   Time | Samples | Callee                                                                                                           | Location                                                                                |
| ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 99.1% |  4.91s |   2,633 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader`                            |
|  0.4% | 21.5ms |      12 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                                            |
|  0.2% |  8.0ms |       3 | `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)`                                                            | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
|  0.1% |  3.4ms |       2 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                                                        |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |   Time | Samples | Callee                                                                         | Location                                                     |
| ----: | -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 99.1% |  4.87s |   2,613 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.8% | 37.7ms |      20 | `ParseObject()`                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  0.3% | 14.9ms |       8 | `CreateProfile.Node()`                                                         | `dynamicClass`                                               |
|  0.2% |  7.4ms |       1 | `UNMANAGED_CODE_TIME`                                                          | `<unknown>`                                                  |
| <0.1% |  2.4ms |       1 | `ReadAndAssert()`                                                              | `Newtonsoft.Json.JsonReader`                                 |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |   Time | Samples | Callee                                                                                                    | Location                                                     |
| -----: | -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |  4.91s |   2,633 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  50.5% |  2.48s |   1,328 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   0.3% | 12.6ms |       8 | `EnsureType(JsonReader, Object, CultureInfo, JsonContract, Type)`                                         | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |    Time | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 64.2% |   3.12s |   1,687 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| 47.8% |   2.33s |   1,268 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  3.2% | 156.7ms |      62 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)`         | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  1.7% |  82.1ms |      42 | `ParseObject()`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
|  1.0% |  50.2ms |      21 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|    % |    Time | Samples | Callee                      | Location                         |
| ---: | ------: | ------: | --------------------------- | -------------------------------- |
| 4.3% | 139.0ms |      71 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
| 4.0% | 131.3ms |      50 | `ReadAsInt32()`             | `Newtonsoft.Json.JsonTextReader` |
| 3.8% | 124.6ms |      67 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
| 2.0% |  63.8ms |      29 | `ParseValue()`              | `Newtonsoft.Json.JsonTextReader` |
| 0.9% |  30.1ms |      12 | `ReadAsDouble()`            | `Newtonsoft.Json.JsonTextReader` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |  Time | Samples | Callee                                                                     | Location                                                     |
| ----: | ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 70.1% | 1.74s |     927 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 50.4% | 1.25s |     676 | `System.Collections.ICollection.CopyTo(Array, int32)`                      | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  0.3% | 7.6ms |       4 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |    Time | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 93.8% |   1.63s |     874 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  6.4% | 110.8ms |      56 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  1.4% |  24.3ms |      12 | `System.Collections.IList.Add(Object)`                                                                           | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  0.3% |   5.2ms |       2 | `IsInstanceOfInterface(void*, Object)`                                                                           | `System.Runtime.CompilerServices.CastHelpers`                |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|    % |  Time | Samples | Callee                                    | Location       |
| ---: | ----: | ------: | ----------------------------------------- | -------------- |
| 0.2% | 2.4ms |       1 | `UNMANAGED_CODE_TIME`                     | `<unknown>`    |
| 0.1% | 1.7ms |       1 | `Copy(Array, int32, Array, int32, int32)` | `System.Array` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

|     % |    Time | Samples | Callee                                        | Location                         |
| ----: | ------: | ------: | --------------------------------------------- | -------------------------------- |
| 73.9% | 583.3ms |     317 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |
| 19.6% | 154.9ms |      59 | `Serialize(JsonWriter, Object, Type)`         | `Newtonsoft.Json.JsonSerializer` |
|  2.8% |  22.4ms |      11 | `UNMANAGED_CODE_TIME`                         | `<unknown>`                      |
|  2.8% |  21.7ms |       8 | `.ctor(TextWriter)`                           | `Newtonsoft.Json.JsonTextWriter` |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |    Time | Samples | Callee                                | Location                                                     |
| ----: | ------: | ------: | ------------------------------------- | ------------------------------------------------------------ |
| 99.8% | 734.1ms |     374 | `Serialize(JsonWriter, Object, Type)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.2% |   1.7ms |       1 | `UNMANAGED_CODE_TIME`                 | `<unknown>`                                                  |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |    Time | Samples | Callee                                                                                                | Location                                                     |
| ----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 93.0% | 682.3ms |     352 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  6.0% |  43.9ms |      18 | `GetContractSafe(Object)`                                                                             | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |    Time | Samples | Callee                                                                                                             | Location                                                     |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 99.7% | 680.5ms |     351 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`       | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 68.5% | 467.3ms |     241 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 20.1% | 137.5ms |      76 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                                | `Newtonsoft.Json.JsonWriter`                                 |
|  5.0% |  34.2ms |      12 | `SerializePrimitive(JsonWriter, Object, JsonPrimitiveContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  3.7% |  25.3ms |      14 | `WriteNull()`                                                                                                      | `Newtonsoft.Json.JsonTextWriter`                             |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |    Time | Samples | Callee                                                                                                                   | Location                                                     |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 85.3% | 580.4ms |     296 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                    | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  2.8% |  19.1ms |      11 | `CheckForCircularReference(JsonWriter, Object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)`         | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  2.0% |  13.5ms |       8 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.9% |   6.0ms |       3 | `AddWithResize(!0)`                                                                                                      | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  0.8% |   5.3ms |       3 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)`                                                                  | `System.Buffer`                                              |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |    Time | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 72.4% | 338.2ms |     184 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  2.0% |   9.3ms |       3 | `WriteStartArray()`                                                                                              | `Newtonsoft.Json.JsonTextWriter`                             |
|  2.0% |   9.2ms |       4 | `CheckForCircularReference(JsonWriter, Object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  1.5% |   7.2ms |       1 | `WriteStartArray(JsonWriter, Object, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`      | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  1.3% |   6.2ms |       4 | `IsInstance_Helper(void*, Object)`                                                                               | `System.Runtime.CompilerServices.CastHelpers`                |

##### `Deserialize(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|      % |    Time | Samples | Callee                                  | Location                         |
| -----: | ------: | ------: | --------------------------------------- | -------------------------------- |
| 100.0% | 381.8ms |     149 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `DeserializeObject(String)` (`Newtonsoft.Json.JsonConvert`)

|     % |    Time | Samples | Callee                                              | Location                      |
| ----: | ------: | ------: | --------------------------------------------------- | ----------------------------- |
| 99.4% | 330.0ms |     129 | `DeserializeObject(String, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |
|  0.6% |   2.1ms |       1 | `UNMANAGED_CODE_TIME`                               | `<unknown>`                   |

##### `DeserializeObject(String, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|      % |    Time | Samples | Callee                                                    | Location                      |
| -----: | ------: | ------: | --------------------------------------------------------- | ----------------------------- |
| 100.0% | 330.0ms |     129 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `SerializeObject(Object, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|     % |    Time | Samples | Callee                                                  | Location                         |
| ----: | ------: | ------: | ------------------------------------------------------- | -------------------------------- |
| 95.3% | 178.3ms |      68 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`    |
|  4.7% |   8.8ms |       3 | `CreateDefault(JsonSerializerSettings)`                 | `Newtonsoft.Json.JsonSerializer` |

##### `SerializeObject(Object)` (`Newtonsoft.Json.JsonConvert`)

|      % |    Time | Samples | Callee                                                  | Location                      |
| -----: | ------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 100.0% | 187.1ms |      71 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|     % |   Time | Samples | Callee                                                                                       | Location                               |
| ----: | -----: | ------: | -------------------------------------------------------------------------------------------- | -------------------------------------- |
| 67.1% | 52.2ms |      28 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` | `System.Number`                        |
|  6.4% |  5.0ms |       3 | `ToString()`                                                                                 | ``System.ReadOnlySpan`1[System.Char]`` |

##### `Initialize(Guid, String, String[])` (`System.Diagnostics.Tracing.EventSource`)

|     % |   Time | Samples | Callee                             | Location                                            |
| ----: | -----: | ------: | ---------------------------------- | --------------------------------------------------- |
| 96.4% | 70.6ms |      18 | `DoCommand(EventCommandEventArgs)` | `System.Diagnostics.Tracing.EventSource`            |
|  3.6% |  2.6ms |       1 | `Register(EventSource)`            | `System.Diagnostics.Tracing.EventPipeEventProvider` |

##### `.ctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`)

|      % |   Time | Samples | Callee                               | Location                                 |
| -----: | -----: | ------: | ------------------------------------ | ---------------------------------------- |
| 100.0% | 73.2ms |      19 | `Initialize(Guid, String, String[])` | `System.Diagnostics.Tracing.EventSource` |

##### `.cctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`)

|      % |   Time | Samples | Callee    | Location                                              |
| -----: | -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% | 73.2ms |      19 | `.ctor()` | `System.Diagnostics.Tracing.NativeRuntimeEventSource` |

##### `StartAssemblyLoad(Guid&, Guid&)` (`System.Runtime.Loader.AssemblyLoadContext`)

|      % |   Time | Samples | Callee     | Location                                              |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------- |
| 100.0% | 73.2ms |      19 | `.cctor()` | `System.Diagnostics.Tracing.NativeRuntimeEventSource` |

##### `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`)

|     % |   Time | Samples | Callee                                                             | Location                                     |
| ----: | -----: | ------: | ------------------------------------------------------------------ | -------------------------------------------- |
| 33.0% | 23.3ms |       6 | `CreateManifest()`                                                 | `System.Diagnostics.Tracing.ManifestBuilder` |
| 30.8% | 21.8ms |       7 | `GetCustomAttributeHelper(MemberInfo, Type, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource`     |
| 27.7% | 19.5ms |       3 | `EndEvent()`                                                       | `System.Diagnostics.Tracing.ManifestBuilder` |
|  5.0% |  3.5ms |       1 | `GetMethods(BindingFlags)`                                         | `System.RuntimeType`                         |
|  3.6% |  2.5ms |       1 | `AddProviderEnumKind(ManifestBuilder, FieldInfo, String)`          | `System.Diagnostics.Tracing.EventSource`     |

##### `EnsureDescriptorsInitialized()` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Callee                                                                          | Location                                 |
| -----: | -----: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| 100.0% | 70.6ms |      18 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `DoCommand(EventCommandEventArgs)` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Callee                           | Location                                 |
| -----: | -----: | ------: | -------------------------------- | ---------------------------------------- |
| 100.0% | 70.6ms |      18 | `EnsureDescriptorsInitialized()` | `System.Diagnostics.Tracing.EventSource` |

##### ``GetOrAdd(!0, Func`2<!0, !1>)`` (``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]``)

|     % |   Time | Samples | Callee                 | Location                                                |
| ----: | -----: | ------: | ---------------------- | ------------------------------------------------------- |
| 88.1% | 46.0ms |      20 | `CreateContract(Type)` | `Newtonsoft.Json.Serialization.DefaultContractResolver` |
| 11.9% |  6.2ms |       3 | `UNMANAGED_CODE_TIME`  | `<unknown>`                                             |
| 10.9% |  5.7ms |       2 | `GetAttribute(Object)` | `Newtonsoft.Json.Serialization.JsonTypeReflector`       |

##### ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` (`System.Number`)

|     % |   Time | Samples | Callee                                                                                      | Location               |
| ----: | -----: | ------: | ------------------------------------------------------------------------------------------- | ---------------------- |
| 32.3% | 16.8ms |       9 | `TryRunDouble(float64, int32, NumberBuffer&)`                                               | `System.Number+Grisu3` |
| 31.9% | 16.7ms |      10 | ``NumberToString(ValueListBuilder`1<!!0>&, NumberBuffer&, wchar, int32, NumberFormatInfo)`` | `System.Number`        |

##### `FindValue(!0)` (``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]``)

|     % |  Time | Samples | Callee                       | Location        |
| ----: | ----: | ------: | ---------------------------- | --------------- |
| 20.2% | 6.9ms |       3 | `GetNonRandomizedHashCode()` | `System.String` |

##### `System.Collections.IList.Add(Object)` (``System.Collections.Generic.List`1[System.__Canon]``)

|     % |  Time | Samples | Callee              | Location                                              |
| ----: | ----: | ------: | ------------------- | ----------------------------------------------------- |
| 27.1% | 6.6ms |       3 | `AddWithResize(!0)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### `CreateManifestString()` (`System.Diagnostics.Tracing.ManifestBuilder`)

|     % |  Time | Samples | Callee                                                                                                                         | Location                                            |
| ----: | ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| 35.1% | 8.2ms |       1 | ``Sort(!!0[], int32, int32, IComparer`1<!!0>)``                                                                                | `System.Array`                                      |
| 28.9% | 6.7ms |       1 | ``.ctor(IEnumerable`1<!0>)``                                                                                                   | ``System.Collections.Generic.List`1[System.Int32]`` |
| 26.1% | 6.1ms |       3 | ``Sort(int32, int32, IComparer`1<!0>)``                                                                                        | ``System.Collections.Generic.List`1[System.Int32]`` |
|  9.9% | 2.3ms |       1 | ``<TryFormatUInt64>g__TryFormatUInt64Slow\|48_0(unsigned int64, ReadOnlySpan`1<wchar>, IFormatProvider, Span`1<!!0>, int32&)`` | `System.Number`                                     |

##### `CreateManifest()` (`System.Diagnostics.Tracing.ManifestBuilder`)

|      % |   Time | Samples | Callee                   | Location                                     |
| -----: | -----: | ------: | ------------------------ | -------------------------------------------- |
| 100.0% | 23.3ms |       6 | `CreateManifestString()` | `System.Diagnostics.Tracing.ManifestBuilder` |

##### `Ctor(wchar[], int32, int32)` (`System.String`)

|     % |   Time | Samples | Callee                                                  | Location        |
| ----: | -----: | ------: | ------------------------------------------------------- | --------------- |
| 62.7% | 13.9ms |       6 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)` | `System.Buffer` |
| 37.3% |  8.3ms |       5 | `UNMANAGED_CODE_TIME`                                   | `<unknown>`     |

##### ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` (`System.Reflection.CustomAttribute`)

|     % |   Time | Samples | Callee                                                                    | Location                              |
| ----: | -----: | ------: | ------------------------------------------------------------------------- | ------------------------------------- |
| 90.0% | 19.6ms |       6 | `InvokePropertySetter(Object, BindingFlags, Binder, Object, CultureInfo)` | `System.Reflection.MethodBaseInvoker` |
| 10.0% |  2.2ms |       1 | `0x1085083c4`                                                             | `<unknown>`                           |

##### `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` (`System.Reflection.CustomAttribute`)

|      % |   Time | Samples | Callee                                                                                                          | Location                            |
| -----: | -----: | ------: | --------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 21.8ms |       7 | ``AddCustomAttributes(ListBuilder`1<Object>&, RuntimeModule, int32, RuntimeType, bool, ListBuilder`1<Object>)`` | `System.Reflection.CustomAttribute` |

##### `GetCustomAttributes(RuntimeMethodInfo, RuntimeType, bool)` (`System.Reflection.CustomAttribute`)

|      % |   Time | Samples | Callee                                                          | Location                            |
| -----: | -----: | ------: | --------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 21.8ms |       7 | `GetCustomAttributes(RuntimeModule, int32, int32, RuntimeType)` | `System.Reflection.CustomAttribute` |

## Hottest call stacks

Call stacks with the most wall time spent in their leaf frame.

Common call stack: `Main()` (`Profile.Program`)

|     % |    Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 33.3% |   1.96s |   1,090 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 12.0% | 705.6ms |     386 | `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 11.8% | 693.9ms |     385 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  8.0% | 472.9ms |     262 | `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                             |
|  2.1% | 121.5ms |      68 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  1.6% |  95.8ms |      36 | `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  1.4% |  80.9ms |      40 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  1.2% |  68.1ms |      38 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.8% |  45.4ms |      24 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.7% |  39.0ms |      22 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.6% |  35.0ms |      16 | `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.6% |  34.6ms |      18 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  0.6% |  33.1ms |      13 | `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)`                                                                                                                                                                                                                                                                                                    |
|  0.5% |  28.8ms |      12 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.5% |  28.3ms |      14 | `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadNumberValue(ReadType)` ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  0.5% |  27.6ms |      11 | `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.5% |  27.5ms |      13 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.4% |  23.6ms |       9 | `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)` |
|  0.4% |  23.3ms |      12 | `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.4% |  23.2ms |      12 | `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`) ← `ParseObject()` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
