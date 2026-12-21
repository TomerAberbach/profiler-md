# Wall time profile

Spent 5.36s over 3,125 samples (1.7ms per sample).

| Category         |     % |    Time | Samples |
| ---------------- | ----: | ------: | ------: |
| Third-party      | 69.0% |   3.69s |   2,150 |
| Standard library | 27.8% |   1.49s |     872 |
| Native           |  3.2% | 170.6ms |     103 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── 5.34s (99.7%) Main() at Profile.Program
    ├── 4.47s (83.4%) DeserializeObject(String, Type, JsonSerializerSettings) at Newtonsoft.Json.JsonConvert
    │   ├── 4.38s (81.9%) DeserializeInternal(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
    │   │   └── 4.38s (81.8%) Deserialize(JsonReader, Type, bool) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │       ├── 4.34s (81.1%) CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)
    │   │       │   ├── … 3.01s (56.1%) CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │       │   │   ├── 2.95s (55.2%, self 1.2%) PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)
    │   │       │   │   │   ├── 2.78s (52.0%, self 49.3%, self 50.4% globally) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
    │   │       │   │   │   │   ├── 95.2ms (1.8%, self 0.7%) ReadNumberValue(ReadType) at Newtonsoft.Json.JsonTextReader
    │   │       │   │   │   │   │   └── 55.3ms (1.0%) ParseReadNumber(ReadType, wchar, int32)
    │   │       │   │   │   │   │       └── 21.3ms (0.4%) TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&) at System.Number
    │   │       │   │   │   │   └── 33.2ms (0.6%) ReadStringValue(ReadType) at Newtonsoft.Json.JsonTextReader
    │   │       │   │   │   ├── 58.2ms (1.1%) ParseObject() at Newtonsoft.Json.JsonTextReader
    │   │       │   │   │   │   └── 55.6ms (1.0%) ParseProperty()
    │   │       │   │   │   │       ├── 23.9ms (0.4%, self 1.2% globally) ReadStringIntoBuffer(wchar)
    │   │       │   │   │   │       └── 5.9ms (0.1%) SetToken(JsonToken, Object, bool) at Newtonsoft.Json.JsonReader
    │   │       │   │   │   └── 21.5ms (0.4%) FindValue(!0) at System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]
    │   │       │   │   └── 50.6ms (0.9%) 3 more callees, led by (0.8%) ParseObject() at Newtonsoft.Json.JsonTextReader
    │   │       │   └── … 1.33s (24.9%) CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   │       │       ├── 1.24s (23.1%, self 24.6% globally) System.Collections.ICollection.CopyTo(Array, int32) at System.Collections.Generic.List`1[System.__Canon]
    │   │       │       └── 97.2ms (1.8%, self 0.5%) PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)
    │   │       │           └── 54.7ms (1.0%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
    │   │       │               └── 39.8ms (0.7%) ReadStringValue(ReadType) at Newtonsoft.Json.JsonTextReader
    │   │       └── 24.8ms (0.5%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
    │   │           └── 17.1ms (0.3%) ParseValue() at Newtonsoft.Json.JsonTextReader
    │   └── 81.7ms (1.5%) 2 more callees, led by (1.3%) Deserialize(JsonReader, Type) at Newtonsoft.Json.JsonSerializer
    ├── 471.7ms (8.8%) SerializeObjectInternal(Object, Type, JsonSerializer) at Newtonsoft.Json.JsonConvert
    │   ├── … 425.5ms (7.9%) SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   │   ├── … 191.4ms (3.6%, self 3.3%) SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   │   ├── … 108.5ms (2.0%) WriteValue(JsonWriter, PrimitiveTypeCode, Object) at Newtonsoft.Json.JsonWriter
    │   │   │   ├── 39.0ms (0.7%) WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&) at Newtonsoft.Json.Utilities.JavaScriptUtils
    │   │   │   └── 51.0ms (1.0%) 2 more callees, led by (0.9%) WriteValue(float64) at Newtonsoft.Json.JsonTextWriter
    │   │   └── … 85.9ms (1.6%, self 1.0%) SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty) at Newtonsoft.Json.Serialization.JsonSerializerInternalWriter
    │   │       └── 17.5ms (0.3%) IsInstance_Helper(void*, Object) at System.Runtime.CompilerServices.CastHelpers
    │   └── 17.5ms (0.3%, self 3.2% globally) UNMANAGED_CODE_TIME
    ├── … 266.9ms (5.0%) CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    │   ├── … 174.6ms (3.3%) ReadForType(JsonContract, bool) at Newtonsoft.Json.JsonReader
    │   │   └── 138.4ms (2.6%, self 2.4%) ReadAsInt32() at Newtonsoft.Json.JsonTextReader
    │   └── 70.1ms (1.3%) 2 more callees, led by (1.3%) CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String) at Newtonsoft.Json.Serialization.JsonSerializerInternalReader
    └── 124.7ms (2.3%) 3 more callees, led by (2.0%) SerializeObject(Object) at Newtonsoft.Json.JsonConvert
```

## Hottest functions

### Self time

Functions with the most wall time spent within the function body, excluding callees.

|     % |    Time | Samples | Function                                                                                                                       | Location                                                     |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.4% |   2.70s |   1,577 | `ReadForType(JsonContract, bool)`                                                                                              | `Newtonsoft.Json.JsonReader`                                 |
| 24.6% |   1.32s |     772 | `System.Collections.ICollection.CopyTo(Array, int32)`                                                                          | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  3.4% | 181.4ms |     104 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  3.2% | 170.6ms |     103 | `UNMANAGED_CODE_TIME`                                                                                                          | `<unknown>`                                                  |
|  2.4% | 126.8ms |      78 | `ReadAsInt32()`                                                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  1.3% |  68.9ms |      38 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  1.2% |  64.5ms |      38 | `ReadStringIntoBuffer(wchar)`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
|  1.1% |  57.2ms |      35 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.8% |  44.1ms |      26 | `ParseProperty()`                                                                                                              | `Newtonsoft.Json.JsonTextReader`                             |
|  0.7% |  39.9ms |      22 | `ReadNumberValue(ReadType)`                                                                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  0.7% |  39.0ms |      22 | ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |
|  0.6% |  34.8ms |      20 | `ReadStringValue(ReadType)`                                                                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  0.6% |  30.5ms |      16 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.5% |  29.4ms |      18 | `SetToken(JsonToken, Object, bool)`                                                                                            | `Newtonsoft.Json.JsonReader`                                 |
|  0.4% |  22.5ms |      13 | `ParseReadNumber(ReadType, wchar, int32)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |
|  0.4% |  21.3ms |      11 | `ParseValue()`                                                                                                                 | `Newtonsoft.Json.JsonTextReader`                             |
|  0.4% |  20.3ms |      12 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.4% |  19.9ms |      11 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                                            | `Newtonsoft.Json.JsonWriter`                                 |
|  0.4% |  18.9ms |      11 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)`                                                                        | `System.Buffer`                                              |
|  0.3% |  18.3ms |      11 | `WriteValue(float64)`                                                                                                          | `Newtonsoft.Json.JsonTextWriter`                             |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Samples | Function                                                                                                                       | Location                                                     |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 50.4% |   2.70s |   1,577 | `ReadForType(JsonContract, bool)`                                                                                              | `Newtonsoft.Json.JsonReader`                                 |
|  3.4% | 181.4ms |     104 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  2.4% | 126.8ms |      78 | `ReadAsInt32()`                                                                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  1.3% |  68.9ms |      38 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  1.2% |  64.5ms |      38 | `ReadStringIntoBuffer(wchar)`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
|  1.1% |  57.2ms |      35 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`                 | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.8% |  44.1ms |      26 | `ParseProperty()`                                                                                                              | `Newtonsoft.Json.JsonTextReader`                             |
|  0.7% |  39.9ms |      22 | `ReadNumberValue(ReadType)`                                                                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  0.7% |  39.0ms |      22 | ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` | `Newtonsoft.Json.Utilities.JavaScriptUtils`                  |
|  0.6% |  34.8ms |      20 | `ReadStringValue(ReadType)`                                                                                                    | `Newtonsoft.Json.JsonTextReader`                             |
|  0.6% |  30.5ms |      16 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.5% |  29.4ms |      18 | `SetToken(JsonToken, Object, bool)`                                                                                            | `Newtonsoft.Json.JsonReader`                                 |
|  0.4% |  22.5ms |      13 | `ParseReadNumber(ReadType, wchar, int32)`                                                                                      | `Newtonsoft.Json.JsonTextReader`                             |
|  0.4% |  21.3ms |      11 | `ParseValue()`                                                                                                                 | `Newtonsoft.Json.JsonTextReader`                             |
|  0.4% |  20.3ms |      12 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.4% |  19.9ms |      11 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                                            | `Newtonsoft.Json.JsonWriter`                                 |
|  0.3% |  18.3ms |      11 | `WriteValue(float64)`                                                                                                          | `Newtonsoft.Json.JsonTextWriter`                             |
|  0.3% |  18.0ms |      10 | `ParsePostValue(bool)`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |
|  0.3% |  14.4ms |       8 | `Deserialize(JsonReader, Type, bool)`                                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.3% |  14.4ms |       8 | `Read()`                                                                                                                       | `Newtonsoft.Json.JsonTextReader`                             |

##### Standard library

|     % |   Time | Samples | Function                                                                                         | Location                                                                                |
| ----: | -----: | ------: | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| 24.6% |  1.32s |     772 | `System.Collections.ICollection.CopyTo(Array, int32)`                                            | ``System.Collections.Generic.List`1[System.__Canon]``                                   |
|  0.4% | 18.9ms |      11 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)`                                          | `System.Buffer`                                                                         |
|  0.3% | 17.5ms |      11 | `IsInstance_Helper(void*, Object)`                                                               | `System.Runtime.CompilerServices.CastHelpers`                                           |
|  0.3% | 15.3ms |       9 | `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)`                     | `System.Number`                                                                         |
|  0.3% | 15.1ms |       9 | `FindValue(!0)`                                                                                  | ``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]``              |
|  0.2% | 12.2ms |       6 | `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)`                                            | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
|  0.2% | 10.3ms |       6 | `StelemRef(Array, int, Object)`                                                                  | `System.Runtime.CompilerServices.CastHelpers`                                           |
|  0.2% |  9.1ms |       5 | ``TryDigitGenShortest(DiyFp&, DiyFp&, DiyFp&, Span`1<unsigned int8>, int32&, int32&)``           | `System.Number+Grisu3`                                                                  |
|  0.1% |  7.9ms |       5 | `Append(wchar&, int32)`                                                                          | `System.Text.StringBuilder`                                                             |
|  0.1% |  7.3ms |       4 | `IsInstanceOfInterface(void*, Object)`                                                           | `System.Runtime.CompilerServices.CastHelpers`                                           |
|  0.1% |  7.0ms |       3 | `ToString()`                                                                                     | `System.Text.StringBuilder`                                                             |
|  0.1% |  6.4ms |       3 | `GetNonRandomizedHashCode()`                                                                     | `System.String`                                                                         |
|  0.1% |  6.3ms |       4 | `NonPackedIndexOfValueType(!!0&, !!0, int32)`                                                    | `System.SpanHelpers`                                                                    |
|  0.1% |  5.0ms |       3 | `AppendWithExpansion(wchar&, int32)`                                                             | `System.Text.StringBuilder`                                                             |
|  0.1% |  4.5ms |       3 | `ChkCastInterface(void*, Object)`                                                                | `System.Runtime.CompilerServices.CastHelpers`                                           |
|  0.1% |  3.7ms |       2 | `TryRunDouble(float64, int32, NumberBuffer&)`                                                    | `System.Number+Grisu3`                                                                  |
|  0.1% |  3.4ms |       2 | `FormatDouble(float64, String, NumberFormatInfo)`                                                | `System.Number`                                                                         |
|  0.1% |  3.4ms |       2 | `IsInstanceOfClass(void*, Object)`                                                               | `System.Runtime.CompilerServices.CastHelpers`                                           |
|  0.1% |  3.2ms |       2 | `AddWithResize(!0)`                                                                              | ``System.Collections.Generic.List`1[System.__Canon]``                                   |
|  0.1% |  3.0ms |       2 | ``FormatGeneral(ValueListBuilder`1<!!0>&, NumberBuffer&, int32, NumberFormatInfo, wchar, bool)`` | `System.Number`                                                                         |

##### Native

|    % |    Time | Samples | Function              | Location    |
| ---: | ------: | ------: | --------------------- | ----------- |
| 3.2% | 170.6ms |     103 | `UNMANAGED_CODE_TIME` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % |  Time | Samples | Caller                                                                         | Location                                                     |
| ----: | ----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 99.9% | 2.70s |   1,575 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.1% | 3.5ms |       2 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |  Time | Samples | Caller                                                                     | Location                                                     |
| -----: | ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 1.32s |     772 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Time | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 181.4ms |     104 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `UNMANAGED_CODE_TIME` (`<unknown>`)

|     % |   Time | Samples | Caller                                                    | Location                         |
| ----: | -----: | ------: | --------------------------------------------------------- | -------------------------------- |
| 10.9% | 18.6ms |      11 | `SerializeObjectInternal(Object, Type, JsonSerializer)`   | `Newtonsoft.Json.JsonConvert`    |
|  7.0% | 11.9ms |       7 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert`    |
|  5.7% |  9.8ms |       6 | `CreateProfile.Node()`                                    | `dynamicClass`                   |
|  3.9% |  6.6ms |       4 | `SerializeInternal(JsonWriter, Object, Type)`             | `Newtonsoft.Json.JsonSerializer` |
|  3.8% |  6.6ms |       4 | ``GetMatchingConverter(IList`1<JsonConverter>, Type)``    | `Newtonsoft.Json.JsonSerializer` |

##### `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`)

|      % |    Time | Samples | Caller                            | Location                     |
| -----: | ------: | ------: | --------------------------------- | ---------------------------- |
| 100.0% | 126.8ms |      78 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |   Time | Samples | Caller                                                                                                    | Location                                                     |
| -----: | -----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 68.9ms |      38 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadStringIntoBuffer(wchar)` (`Newtonsoft.Json.JsonTextReader`)

|     % |   Time | Samples | Caller                         | Location                         |
| ----: | -----: | ------: | ------------------------------ | -------------------------------- |
| 56.7% | 36.6ms |      22 | `ParseProperty()`              | `Newtonsoft.Json.JsonTextReader` |
| 41.0% | 26.4ms |      15 | `ReadStringValue(ReadType)`    | `Newtonsoft.Json.JsonTextReader` |
|  2.3% |  1.5ms |       1 | `ParseString(wchar, ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |   Time | Samples | Caller                                                                                                | Location                                                     |
| -----: | -----: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 57.2ms |      35 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`)

|      % |   Time | Samples | Caller          | Location                         |
| -----: | -----: | ------: | --------------- | -------------------------------- |
| 100.0% | 44.1ms |      26 | `ParseObject()` | `Newtonsoft.Json.JsonTextReader` |

##### `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|      % |   Time | Samples | Caller                            | Location                     |
| -----: | -----: | ------: | --------------------------------- | ---------------------------- |
| 100.0% | 39.9ms |      22 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### ``WriteEscapedJavaScriptString(TextWriter, String, wchar, bool, bool[], StringEscapeHandling, IArrayPool`1<wchar>, wchar[]&)`` (`Newtonsoft.Json.Utilities.JavaScriptUtils`)

|      % |   Time | Samples | Caller                                              | Location                     |
| -----: | -----: | ------: | --------------------------------------------------- | ---------------------------- |
| 100.0% | 39.0ms |      22 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` | `Newtonsoft.Json.JsonWriter` |

##### `ReadStringValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`)

|     % |   Time | Samples | Caller                            | Location                         |
| ----: | -----: | ------: | --------------------------------- | -------------------------------- |
| 86.0% | 29.9ms |      17 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader`     |
| 14.0% |  4.9ms |       3 | `ReadAsString()`                  | `Newtonsoft.Json.JsonTextReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |   Time | Samples | Caller                                                                     | Location                                                     |
| -----: | -----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 30.5ms |      16 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SetToken(JsonToken, Object, bool)` (`Newtonsoft.Json.JsonReader`)

|     % |  Time | Samples | Caller                                    | Location                         |
| ----: | ----: | ------: | ----------------------------------------- | -------------------------------- |
| 31.0% | 9.1ms |       6 | `ParseProperty()`                         | `Newtonsoft.Json.JsonTextReader` |
| 22.9% | 6.7ms |       4 | `ParseValue()`                            | `Newtonsoft.Json.JsonTextReader` |
| 17.2% | 5.0ms |       3 | `ParsePostValue(bool)`                    | `Newtonsoft.Json.JsonTextReader` |
| 17.0% | 5.0ms |       3 | `ParseReadNumber(ReadType, wchar, int32)` | `Newtonsoft.Json.JsonTextReader` |
| 11.9% | 3.5ms |       2 | `ParseReadString(wchar, ReadType)`        | `Newtonsoft.Json.JsonTextReader` |

##### `ParseReadNumber(ReadType, wchar, int32)` (`Newtonsoft.Json.JsonTextReader`)

|     % |   Time | Samples | Caller                      | Location                         |
| ----: | -----: | ------: | --------------------------- | -------------------------------- |
| 69.3% | 15.6ms |       9 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
| 30.7% |  6.9ms |       4 | `ParseNumber(ReadType)`     | `Newtonsoft.Json.JsonTextReader` |

##### `ParseValue()` (`Newtonsoft.Json.JsonTextReader`)

|      % |   Time | Samples | Caller                            | Location                     |
| -----: | -----: | ------: | --------------------------------- | ---------------------------- |
| 100.0% | 21.3ms |      11 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |   Time | Samples | Caller                                                                                                         | Location                                                     |
| ----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 82.9% | 16.8ms |      10 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 17.1% |  3.5ms |       2 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` (`Newtonsoft.Json.JsonWriter`)

|     % |   Time | Samples | Caller                                                                                                             | Location                                                     |
| ----: | -----: | ------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 93.0% | 18.5ms |      10 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`              | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  7.0% |  1.4ms |       1 | `SerializePrimitive(JsonWriter, Object, JsonPrimitiveContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Memmove(unsigned int8&, unsigned int8&, unsigned int)` (`System.Buffer`)

|     % |  Time | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 43.9% | 8.3ms |       5 | `Read(wchar[], int32, int32)`                                                                                | `System.IO.StringReader`                                     |
| 25.0% | 4.7ms |       3 | `Ctor(wchar[], int32, int32)`                                                                                | `System.String`                                              |
| 22.2% | 4.2ms |       2 | `ToString()`                                                                                                 | `System.Text.StringBuilder`                                  |
|  8.9% | 1.7ms |       1 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `WriteValue(float64)` (`Newtonsoft.Json.JsonTextWriter`)

|      % |   Time | Samples | Caller                                              | Location                     |
| -----: | -----: | ------: | --------------------------------------------------- | ---------------------------- |
| 100.0% | 18.3ms |      11 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)` | `Newtonsoft.Json.JsonWriter` |

##### `ParsePostValue(bool)` (`Newtonsoft.Json.JsonTextReader`)

|     % |   Time | Samples | Caller                      | Location                         |
| ----: | -----: | ------: | --------------------------- | -------------------------------- |
| 81.3% | 14.7ms |       8 | `Read()`                    | `Newtonsoft.Json.JsonTextReader` |
| 18.7% |  3.4ms |       2 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### `IsInstance_Helper(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|      % |   Time | Samples | Caller                                                                                                         | Location                                                     |
| -----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 17.5ms |      11 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)` (`System.Number`)

|      % |   Time | Samples | Caller                                                                       | Location        |
| -----: | -----: | ------: | ---------------------------------------------------------------------------- | --------------- |
| 100.0% | 15.3ms |       9 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` | `System.Number` |

##### `FindValue(!0)` (``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]``)

|      % |   Time | Samples | Caller                                                                         | Location                                                     |
| -----: | -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% | 15.1ms |       9 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |   Time | Samples | Caller                                  | Location                         |
| -----: | -----: | ------: | --------------------------------------- | -------------------------------- |
| 100.0% | 14.4ms |       8 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `Read()` (`Newtonsoft.Json.JsonTextReader`)

|     % |  Time | Samples | Caller                                                                                                    | Location                                                     |
| ----: | ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 53.4% | 7.7ms |       4 | `ReadForType(JsonContract, bool)`                                                                         | `Newtonsoft.Json.JsonReader`                                 |
| 26.6% | 3.8ms |       2 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 10.5% | 1.5ms |       1 | `ReadAndMoveToContent()`                                                                                  | `Newtonsoft.Json.JsonReader`                                 |
|  9.5% | 1.4ms |       1 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)` (``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]``)

|     % |  Time | Samples | Caller                                                                                                         | Location                                                                                |
| ----: | ----: | ------: | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 56.9% | 7.0ms |       3 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`                            |
| 28.7% | 3.5ms |       2 | `Serialize(JsonWriter, Object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`                            |
| 14.4% | 1.8ms |       1 | ``GetOrAdd(!0, Func`2<!0, !1>)``                                                                               | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |

##### `StelemRef(Array, int, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % |  Time | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 32.6% | 3.4ms |       2 | `AddWithResize(!0)`                                                                                            | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 28.3% | 2.9ms |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 27.0% | 2.8ms |       2 | `System.Collections.IList.Add(Object)`                                                                         | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 12.0% | 1.2ms |       1 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### ``TryDigitGenShortest(DiyFp&, DiyFp&, DiyFp&, Span`1<unsigned int8>, int32&, int32&)`` (`System.Number+Grisu3`)

|      % |  Time | Samples | Caller                                        | Location               |
| -----: | ----: | ------: | --------------------------------------------- | ---------------------- |
| 100.0% | 9.1ms |       5 | `TryRunDouble(float64, int32, NumberBuffer&)` | `System.Number+Grisu3` |

##### `Append(wchar&, int32)` (`System.Text.StringBuilder`)

|      % |  Time | Samples | Caller        | Location                         |
| -----: | ----: | ------: | ------------- | -------------------------------- |
| 100.0% | 7.9ms |       5 | `WriteNull()` | `Newtonsoft.Json.JsonTextWriter` |

##### `IsInstanceOfInterface(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % |  Time | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 77.3% | 5.7ms |       3 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 22.7% | 1.7ms |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `ToString()` (`System.Text.StringBuilder`)

|      % |  Time | Samples | Caller   | Location          |
| -----: | ----: | ------: | -------- | ----------------- |
| 100.0% | 7.0ms |       3 | `Main()` | `Profile.Program` |

##### `GetNonRandomizedHashCode()` (`System.String`)

|      % |  Time | Samples | Caller          | Location                                                                   |
| -----: | ----: | ------: | --------------- | -------------------------------------------------------------------------- |
| 100.0% | 6.4ms |       3 | `FindValue(!0)` | ``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]`` |

##### `NonPackedIndexOfValueType(!!0&, !!0, int32)` (`System.SpanHelpers`)

|      % |  Time | Samples | Caller                                | Location                      |
| -----: | ----: | ------: | ------------------------------------- | ----------------------------- |
| 100.0% | 6.3ms |       4 | `EnsureDecimalPlace(float64, String)` | `Newtonsoft.Json.JsonConvert` |

##### `AppendWithExpansion(wchar&, int32)` (`System.Text.StringBuilder`)

|      % |  Time | Samples | Caller        | Location                         |
| -----: | ----: | ------: | ------------- | -------------------------------- |
| 100.0% | 5.0ms |       3 | `WriteNull()` | `Newtonsoft.Json.JsonTextWriter` |

##### `ChkCastInterface(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % |  Time | Samples | Caller                                                                                                | Location                                                     |
| ----: | ----: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 68.0% | 3.0ms |       2 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 32.0% | 1.4ms |       1 | `CreateTemporaryCollection()`                                                                         | `Newtonsoft.Json.Serialization.JsonArrayContract`            |

##### `TryRunDouble(float64, int32, NumberBuffer&)` (`System.Number+Grisu3`)

|      % |  Time | Samples | Caller                                                                                       | Location        |
| -----: | ----: | ------: | -------------------------------------------------------------------------------------------- | --------------- |
| 100.0% | 3.7ms |       2 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` | `System.Number` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|      % |  Time | Samples | Caller                | Location                         |
| -----: | ----: | ------: | --------------------- | -------------------------------- |
| 100.0% | 3.4ms |       2 | `WriteValue(float64)` | `Newtonsoft.Json.JsonTextWriter` |

##### `IsInstanceOfClass(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % |  Time | Samples | Caller                                                                                                                                                                     | Location                                                     |
| ----: | ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 50.5% | 1.7ms |       1 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)`                                                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 49.5% | 1.7ms |       1 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, String&)`` | `Newtonsoft.Json.JsonSerializer`                             |

##### `AddWithResize(!0)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |  Time | Samples | Caller                                 | Location                                              |
| -----: | ----: | ------: | -------------------------------------- | ----------------------------------------------------- |
| 100.0% | 3.2ms |       2 | `System.Collections.IList.Add(Object)` | ``System.Collections.Generic.List`1[System.__Canon]`` |

##### ``FormatGeneral(ValueListBuilder`1<!!0>&, NumberBuffer&, int32, NumberFormatInfo, wchar, bool)`` (`System.Number`)

|      % |  Time | Samples | Caller                                                                                      | Location        |
| -----: | ----: | ------: | ------------------------------------------------------------------------------------------- | --------------- |
| 100.0% | 3.0ms |       2 | ``NumberToString(ValueListBuilder`1<!!0>&, NumberBuffer&, wchar, int32, NumberFormatInfo)`` | `System.Number` |

### Total time

Functions with the most wall time spent within the function and its callees. Every value includes callees.

|     % |    Time | Samples | Function                                                                                                         | Location                                                     |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 99.7% |   5.34s |   3,117 | `Main()`                                                                                                         | `Profile.Program`                                            |
| 88.5% |   4.74s |   2,767 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
| 88.3% |   4.73s |   2,759 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
| 88.2% |   4.72s |   2,755 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 87.4% |   4.68s |   2,729 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 87.4% |   4.68s |   2,729 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 86.5% |   4.63s |   2,705 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 57.8% |   3.10s |   1,808 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| 44.7% |   2.39s |   1,395 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 30.6% |   1.64s |     952 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 24.6% |   1.32s |     772 | `System.Collections.ICollection.CopyTo(Array, int32)`                                                            | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 10.7% | 575.6ms |     338 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
| 10.0% | 536.0ms |     314 | `SerializeInternal(JsonWriter, Object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
|  9.9% | 527.7ms |     309 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  9.1% | 485.9ms |     284 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  9.1% | 485.9ms |     284 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  6.4% | 344.5ms |     206 | `Deserialize(JsonReader, Type)`                                                                                  | `Newtonsoft.Json.JsonSerializer`                             |
|  5.9% | 317.6ms |     186 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  5.1% | 274.7ms |     168 | `DeserializeObject(String, JsonSerializerSettings)`                                                              | `Newtonsoft.Json.JsonConvert`                                |
|  5.1% | 274.7ms |     168 | `DeserializeObject(String)`                                                                                      | `Newtonsoft.Json.JsonConvert`                                |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Third-party

|     % |    Time | Samples | Function                                                                                                         | Location                                                     |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 88.5% |   4.74s |   2,767 | `DeserializeObject(String, Type, JsonSerializerSettings)`                                                        | `Newtonsoft.Json.JsonConvert`                                |
| 88.3% |   4.73s |   2,759 | `DeserializeInternal(JsonReader, Type)`                                                                          | `Newtonsoft.Json.JsonSerializer`                             |
| 88.2% |   4.72s |   2,755 | `Deserialize(JsonReader, Type, bool)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 87.4% |   4.68s |   2,729 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)`        | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 87.4% |   4.68s |   2,729 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 86.5% |   4.63s |   2,705 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                                   | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 57.8% |   3.10s |   1,808 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| 44.7% |   2.39s |   1,395 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 30.6% |   1.64s |     952 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                                       | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 10.7% | 575.6ms |     338 | `SerializeObjectInternal(Object, Type, JsonSerializer)`                                                          | `Newtonsoft.Json.JsonConvert`                                |
| 10.0% | 536.0ms |     314 | `SerializeInternal(JsonWriter, Object, Type)`                                                                    | `Newtonsoft.Json.JsonSerializer`                             |
|  9.9% | 527.7ms |     309 | `Serialize(JsonWriter, Object, Type)`                                                                            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  9.1% | 485.9ms |     284 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  9.1% | 485.9ms |     284 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  6.4% | 344.5ms |     206 | `Deserialize(JsonReader, Type)`                                                                                  | `Newtonsoft.Json.JsonSerializer`                             |
|  5.9% | 317.6ms |     186 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  5.1% | 274.7ms |     168 | `DeserializeObject(String, JsonSerializerSettings)`                                                              | `Newtonsoft.Json.JsonConvert`                                |
|  5.1% | 274.7ms |     168 | `DeserializeObject(String)`                                                                                      | `Newtonsoft.Json.JsonConvert`                                |
|  3.3% | 179.3ms |     107 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)`         | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  2.6% | 138.4ms |      85 | `ReadAsInt32()`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |

##### Standard library

|     % |   Time | Samples | Function                                                                                     | Location                                                                                |
| ----: | -----: | ------: | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 24.6% |  1.32s |     772 | `System.Collections.ICollection.CopyTo(Array, int32)`                                        | ``System.Collections.Generic.List`1[System.__Canon]``                                   |
|  0.6% | 31.9ms |      20 | ``GetOrAdd(!0, Func`2<!0, !1>)``                                                             | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
|  0.5% | 27.4ms |      16 | `FormatDouble(float64, String, NumberFormatInfo)`                                            | `System.Number`                                                                         |
|  0.5% | 24.5ms |      14 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)``                 | `System.Number`                                                                         |
|  0.4% | 21.5ms |      12 | `FindValue(!0)`                                                                              | ``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]``              |
|  0.4% | 18.9ms |      11 | `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)`                 | `System.Number`                                                                         |
|  0.4% | 18.9ms |      11 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` | `System.Number`                                                                         |
|  0.4% | 18.9ms |      11 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)`                                      | `System.Buffer`                                                                         |
|  0.3% | 17.5ms |      11 | `IsInstance_Helper(void*, Object)`                                                           | `System.Runtime.CompilerServices.CastHelpers`                                           |
|  0.3% | 16.9ms |       8 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)`              | `System.Diagnostics.Tracing.EventSource`                                                |
|  0.3% | 16.9ms |       8 | `EnsureDescriptorsInitialized()`                                                             | `System.Diagnostics.Tracing.EventSource`                                                |
|  0.3% | 16.9ms |       8 | `DoCommand(EventCommandEventArgs)`                                                           | `System.Diagnostics.Tracing.EventSource`                                                |
|  0.3% | 16.9ms |       8 | `Initialize(Guid, String, String[])`                                                         | `System.Diagnostics.Tracing.EventSource`                                                |
|  0.3% | 16.9ms |       8 | `.ctor()`                                                                                    | `System.Diagnostics.Tracing.NativeRuntimeEventSource`                                   |
|  0.3% | 16.9ms |       8 | `.cctor()`                                                                                   | `System.Diagnostics.Tracing.NativeRuntimeEventSource`                                   |
|  0.3% | 16.9ms |       8 | `StartAssemblyLoad(Guid&, Guid&)`                                                            | `System.Runtime.Loader.AssemblyLoadContext`                                             |
|  0.3% | 14.6ms |       7 | `ToString()`                                                                                 | `System.Text.StringBuilder`                                                             |
|  0.2% | 12.8ms |       7 | `TryRunDouble(float64, int32, NumberBuffer&)`                                                | `System.Number+Grisu3`                                                                  |
|  0.2% | 12.2ms |       6 | `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)`                                        | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
|  0.2% | 10.3ms |       6 | `StelemRef(Array, int, Object)`                                                              | `System.Runtime.CompilerServices.CastHelpers`                                           |

##### Native

|    % |    Time | Samples | Function              | Location    |
| ---: | ------: | ------: | --------------------- | ----------- |
| 3.2% | 170.6ms |     103 | `UNMANAGED_CODE_TIME` | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|     % |    Time | Samples | Caller                                              | Location                      |
| ----: | ------: | ------: | --------------------------------------------------- | ----------------------------- |
| 94.2% |   4.47s |   2,599 | `Main()`                                            | `Profile.Program`             |
|  5.8% | 274.7ms |     168 | `DeserializeObject(String, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |    Time | Samples | Caller                                                    | Location                         |
| ----: | ------: | ------: | --------------------------------------------------------- | -------------------------------- |
| 92.7% |   4.38s |   2,553 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert`    |
|  7.3% | 344.5ms |     206 | `Deserialize(JsonReader, Type)`                           | `Newtonsoft.Json.JsonSerializer` |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |  Time | Samples | Caller                                  | Location                         |
| -----: | ----: | ------: | --------------------------------------- | -------------------------------- |
| 100.0% | 4.72s |   2,755 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |  Time | Samples | Caller                                                                                                           | Location                                                     |
| -----: | ----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 4.68s |   2,729 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Time | Samples | Caller                                                                                                   | Location                                                     |
| -----: | ------: | ------: | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |   4.68s |   2,729 | `Deserialize(JsonReader, Type, bool)`                                                                    | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  47.5% |   2.22s |   1,292 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)`                           | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  33.7% |   1.58s |     916 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|   3.8% | 175.8ms |     105 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |  Time | Samples | Caller                                                                                                    | Location                                                     |
| -----: | ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 4.63s |   2,705 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|     % |   Time | Samples | Caller                                                                         | Location                                                     |
| ----: | -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 97.0% |  3.00s |   1,751 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  2.1% | 64.3ms |      39 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  1.0% | 29.6ms |      18 | `Deserialize(JsonReader, Type, bool)`                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |  Time | Samples | Caller                                                                                                           | Location                                                     |
| -----: | ----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 2.39s |   1,395 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |  Time | Samples | Caller                                                                     | Location                                                     |
| -----: | ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 1.64s |     952 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``)

|      % |  Time | Samples | Caller                                                                     | Location                                                     |
| -----: | ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 1.32s |     772 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

|     % |    Time | Samples | Caller                                                  | Location                      |
| ----: | ------: | ------: | ------------------------------------------------------- | ----------------------------- |
| 81.9% | 471.7ms |     274 | `Main()`                                                | `Profile.Program`             |
| 18.1% | 104.0ms |      64 | `SerializeObject(Object, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |    Time | Samples | Caller                                                  | Location                         |
| ----: | ------: | ------: | ------------------------------------------------------- | -------------------------------- |
| 82.9% | 444.3ms |     259 | `SerializeObjectInternal(Object, Type, JsonSerializer)` | `Newtonsoft.Json.JsonConvert`    |
| 17.1% |  91.8ms |      55 | `Serialize(JsonWriter, Object, Type)`                   | `Newtonsoft.Json.JsonSerializer` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Time | Samples | Caller                                        | Location                         |
| -----: | ------: | ------: | --------------------------------------------- | -------------------------------- |
| 100.0% | 527.7ms |     309 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Time | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 485.9ms |     284 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Time | Samples | Caller                                                                                                         | Location                                                     |
| -----: | ------: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 485.9ms |     284 | `Serialize(JsonWriter, Object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  80.4% | 390.5ms |     228 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  50.8% | 246.8ms |     144 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Deserialize(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|      % |    Time | Samples | Caller                                                    | Location                      |
| -----: | ------: | ------: | --------------------------------------------------------- | ----------------------------- |
| 100.0% | 344.5ms |     206 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Time | Samples | Caller                                                                                                | Location                                                     |
| -----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 317.6ms |     186 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `DeserializeObject(String, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|      % |    Time | Samples | Caller                      | Location                      |
| -----: | ------: | ------: | --------------------------- | ----------------------------- |
| 100.0% | 274.7ms |     168 | `DeserializeObject(String)` | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeObject(String)` (`Newtonsoft.Json.JsonConvert`)

|      % |    Time | Samples | Caller   | Location          |
| -----: | ------: | ------: | -------- | ----------------- |
| 100.0% | 274.7ms |     168 | `Main()` | `Profile.Program` |

##### `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |    Time | Samples | Caller                                                                         | Location                                                     |
| -----: | ------: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% | 179.3ms |     107 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `UNMANAGED_CODE_TIME` (`<unknown>`)

|     % |   Time | Samples | Caller                                                    | Location                         |
| ----: | -----: | ------: | --------------------------------------------------------- | -------------------------------- |
| 10.9% | 18.6ms |      11 | `SerializeObjectInternal(Object, Type, JsonSerializer)`   | `Newtonsoft.Json.JsonConvert`    |
|  7.0% | 11.9ms |       7 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert`    |
|  5.7% |  9.8ms |       6 | `CreateProfile.Node()`                                    | `dynamicClass`                   |
|  3.9% |  6.6ms |       4 | `SerializeInternal(JsonWriter, Object, Type)`             | `Newtonsoft.Json.JsonSerializer` |
|  3.8% |  6.6ms |       4 | ``GetMatchingConverter(IList`1<JsonConverter>, Type)``    | `Newtonsoft.Json.JsonSerializer` |

##### `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`)

|      % |    Time | Samples | Caller                            | Location                     |
| -----: | ------: | ------: | --------------------------------- | ---------------------------- |
| 100.0% | 138.4ms |      85 | `ReadForType(JsonContract, bool)` | `Newtonsoft.Json.JsonReader` |

##### ``GetOrAdd(!0, Func`2<!0, !1>)`` (``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]``)

|      % |   Time | Samples | Caller    | Location                                                                       |
| -----: | -----: | ------: | --------- | ------------------------------------------------------------------------------ |
| 100.0% | 31.9ms |      20 | `Get(!0)` | ``Newtonsoft.Json.Utilities.ThreadSafeStore`2[System.__Canon,System.__Canon]`` |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|     % |   Time | Samples | Caller                                                | Location                         |
| ----: | -----: | ------: | ----------------------------------------------------- | -------------------------------- |
| 94.1% | 25.8ms |      15 | `WriteValue(float64)`                                 | `Newtonsoft.Json.JsonTextWriter` |
|  5.9% |  1.6ms |       1 | `ToString(float64, FloatFormatHandling, wchar, bool)` | `Newtonsoft.Json.JsonConvert`    |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

|     % |   Time | Samples | Caller                                                      | Location                         |
| ----: | -----: | ------: | ----------------------------------------------------------- | -------------------------------- |
| 87.0% | 21.3ms |      12 | `ParseReadNumber(ReadType, wchar, int32)`                   | `Newtonsoft.Json.JsonTextReader` |
| 13.0% |  3.2ms |       2 | `TryParse(String, NumberStyles, IFormatProvider, float64&)` | `System.Double`                  |

##### `FindValue(!0)` (``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]``)

|      % |   Time | Samples | Caller                                                                         | Location                                                     |
| -----: | -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% | 21.5ms |      12 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)` (`System.Number`)

|     % |   Time | Samples | Caller                                                                                    | Location        |
| ----: | -----: | ------: | ----------------------------------------------------------------------------------------- | --------------- |
| 90.9% | 17.2ms |      10 | ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)``              | `System.Number` |
|  9.1% |  1.7ms |       1 | ``TryStringToNumber(ReadOnlySpan`1<!!0>, NumberStyles, NumberBuffer&, NumberFormatInfo)`` | `System.Number` |

##### ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` (`System.Number`)

|      % |   Time | Samples | Caller                                            | Location        |
| -----: | -----: | ------: | ------------------------------------------------- | --------------- |
| 100.0% | 18.9ms |      11 | `FormatDouble(float64, String, NumberFormatInfo)` | `System.Number` |

##### `Memmove(unsigned int8&, unsigned int8&, unsigned int)` (`System.Buffer`)

|     % |  Time | Samples | Caller                                                                                                       | Location                                                     |
| ----: | ----: | ------: | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 43.9% | 8.3ms |       5 | `Read(wchar[], int32, int32)`                                                                                | `System.IO.StringReader`                                     |
| 25.0% | 4.7ms |       3 | `Ctor(wchar[], int32, int32)`                                                                                | `System.String`                                              |
| 22.2% | 4.2ms |       2 | `ToString()`                                                                                                 | `System.Text.StringBuilder`                                  |
|  8.9% | 1.7ms |       1 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `IsInstance_Helper(void*, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|      % |   Time | Samples | Caller                                                                                                         | Location                                                     |
| -----: | -----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 17.5ms |      11 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Caller                           | Location                                 |
| -----: | -----: | ------: | -------------------------------- | ---------------------------------------- |
| 100.0% | 16.9ms |       8 | `EnsureDescriptorsInitialized()` | `System.Diagnostics.Tracing.EventSource` |

##### `EnsureDescriptorsInitialized()` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Caller                             | Location                                 |
| -----: | -----: | ------: | ---------------------------------- | ---------------------------------------- |
| 100.0% | 16.9ms |       8 | `DoCommand(EventCommandEventArgs)` | `System.Diagnostics.Tracing.EventSource` |

##### `DoCommand(EventCommandEventArgs)` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Caller                               | Location                                 |
| -----: | -----: | ------: | ------------------------------------ | ---------------------------------------- |
| 100.0% | 16.9ms |       8 | `Initialize(Guid, String, String[])` | `System.Diagnostics.Tracing.EventSource` |

##### `Initialize(Guid, String, String[])` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Caller    | Location                                              |
| -----: | -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% | 16.9ms |       8 | `.ctor()` | `System.Diagnostics.Tracing.NativeRuntimeEventSource` |

##### `.ctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`)

|      % |   Time | Samples | Caller     | Location                                              |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------- |
| 100.0% | 16.9ms |       8 | `.cctor()` | `System.Diagnostics.Tracing.NativeRuntimeEventSource` |

##### `.cctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`)

|      % |   Time | Samples | Caller                            | Location                                    |
| -----: | -----: | ------: | --------------------------------- | ------------------------------------------- |
| 100.0% | 16.9ms |       8 | `StartAssemblyLoad(Guid&, Guid&)` | `System.Runtime.Loader.AssemblyLoadContext` |

##### `ToString()` (`System.Text.StringBuilder`)

|      % |   Time | Samples | Caller   | Location          |
| -----: | -----: | ------: | -------- | ----------------- |
| 100.0% | 14.6ms |       7 | `Main()` | `Profile.Program` |

##### `TryRunDouble(float64, int32, NumberBuffer&)` (`System.Number+Grisu3`)

|      % |   Time | Samples | Caller                                                                                       | Location        |
| -----: | -----: | ------: | -------------------------------------------------------------------------------------------- | --------------- |
| 100.0% | 12.8ms |       7 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` | `System.Number` |

##### `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)` (``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]``)

|     % |  Time | Samples | Caller                                                                                                         | Location                                                                                |
| ----: | ----: | ------: | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 56.9% | 7.0ms |       3 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`                            |
| 28.7% | 3.5ms |       2 | `Serialize(JsonWriter, Object, Type)`                                                                          | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`                            |
| 14.4% | 1.8ms |       1 | ``GetOrAdd(!0, Func`2<!0, !1>)``                                                                               | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |

##### `StelemRef(Array, int, Object)` (`System.Runtime.CompilerServices.CastHelpers`)

|     % |  Time | Samples | Caller                                                                                                         | Location                                                     |
| ----: | ----: | ------: | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 32.6% | 3.4ms |       2 | `AddWithResize(!0)`                                                                                            | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 28.3% | 2.9ms |       1 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
| 27.0% | 2.8ms |       2 | `System.Collections.IList.Add(Object)`                                                                         | ``System.Collections.Generic.List`1[System.__Canon]``        |
| 12.0% | 1.2ms |       1 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`   | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `Main()` (`Profile.Program`)

|     % |    Time | Samples | Callee                                                    | Location                      |
| ----: | ------: | ------: | --------------------------------------------------------- | ----------------------------- |
| 83.7% |   4.47s |   2,599 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |
|  8.8% | 471.7ms |     274 | `SerializeObjectInternal(Object, Type, JsonSerializer)`   | `Newtonsoft.Json.JsonConvert` |
|  5.1% | 274.7ms |     168 | `DeserializeObject(String)`                               | `Newtonsoft.Json.JsonConvert` |
|  2.0% | 108.5ms |      67 | `SerializeObject(Object)`                                 | `Newtonsoft.Json.JsonConvert` |
|  0.3% |  14.6ms |       7 | `ToString()`                                              | `System.Text.StringBuilder`   |

##### `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|     % |    Time | Samples | Callee                                  | Location                         |
| ----: | ------: | ------: | --------------------------------------- | -------------------------------- |
| 92.4% |   4.38s |   2,553 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |
|  7.3% | 344.5ms |     206 | `Deserialize(JsonReader, Type)`         | `Newtonsoft.Json.JsonSerializer` |
|  0.3% |  11.9ms |       7 | `UNMANAGED_CODE_TIME`                   | `<unknown>`                      |

##### `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |  Time | Samples | Callee                                                                                                                                                                     | Location                                                     |
| ----: | ----: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 99.9% | 4.72s |   2,755 | `Deserialize(JsonReader, Type, bool)`                                                                                                                                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| <0.1% | 1.7ms |       1 | ``SetupReader(JsonReader, CultureInfo&, Nullable`1<DateTimeZoneHandling>&, Nullable`1<DateParseHandling>&, Nullable`1<FloatParseHandling>&, Nullable`1<int32>&, String&)`` | `Newtonsoft.Json.JsonSerializer`                             |
| <0.1% | 1.2ms |       1 | `UNMANAGED_CODE_TIME`                                                                                                                                                      | `<unknown>`                                                  |

##### `Deserialize(JsonReader, Type, bool)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |   Time | Samples | Callee                                                                                                           | Location                                                     |
| ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 99.1% |  4.68s |   2,729 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.6% | 29.6ms |      18 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |

##### `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |   Time | Samples | Callee                                                                         | Location                                                     |
| ----: | -----: | ------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 99.1% |  4.63s |   2,705 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  0.9% | 41.0ms |      22 | `ParseObject()`                                                                | `Newtonsoft.Json.JsonTextReader`                             |
|  0.2% |  9.8ms |       6 | `CreateProfile.Node()`                                                         | `dynamicClass`                                               |
|  0.1% |  5.3ms |       3 | `ReadAndAssert()`                                                              | `Newtonsoft.Json.JsonReader`                                 |
| <0.1% |  1.6ms |       1 | `UNMANAGED_CODE_TIME`                                                          | `<unknown>`                                                  |

##### `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|      % |  Time | Samples | Callee                                                                                                    | Location                                                     |
| -----: | ----: | ------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% | 4.68s |   2,729 | `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  51.2% | 2.39s |   1,395 | `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)`                                | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  <0.1% | 1.9ms |       1 | `EnsureType(JsonReader, Object, CultureInfo, JsonContract, Type)`                                         | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |    Time | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 64.8% |   3.00s |   1,751 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
| 47.9% |   2.22s |   1,292 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  3.9% | 179.3ms |     107 | `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)`         | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  1.3% |  58.2ms |      35 | `ParseObject()`                                                                                                  | `Newtonsoft.Json.JsonTextReader`                             |
|  0.6% |  27.2ms |      15 | `Read()`                                                                                                         | `Newtonsoft.Json.JsonTextReader`                             |

##### `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`)

|    % |    Time | Samples | Callee                      | Location                         |
| ---: | ------: | ------: | --------------------------- | -------------------------------- |
| 4.5% | 138.4ms |      85 | `ReadAsInt32()`             | `Newtonsoft.Json.JsonTextReader` |
| 3.1% |  96.9ms |      54 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
| 2.5% |  76.0ms |      44 | `ReadStringValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |
| 1.2% |  37.6ms |      21 | `ParseValue()`              | `Newtonsoft.Json.JsonTextReader` |
| 0.5% |  16.6ms |      10 | `ReadAsDouble()`            | `Newtonsoft.Json.JsonTextReader` |

##### `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |  Time | Samples | Callee                                                                     | Location                                                     |
| ----: | ----: | ------: | -------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 68.5% | 1.64s |     952 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
| 55.0% | 1.32s |     772 | `System.Collections.ICollection.CopyTo(Array, int32)`                      | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  0.1% | 1.7ms |       1 | `UNMANAGED_CODE_TIME`                                                      | `<unknown>`                                                  |
|  0.1% | 1.4ms |       1 | `CreateNewList(JsonReader, JsonArrayContract, bool&)`                      | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |   Time | Samples | Callee                                                                                                           | Location                                                     |
| ----: | -----: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 96.2% |  1.58s |     916 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  3.9% | 64.3ms |      39 | `ReadForType(JsonContract, bool)`                                                                                | `Newtonsoft.Json.JsonReader`                                 |
|  0.5% |  7.7ms |       5 | `System.Collections.IList.Add(Object)`                                                                           | ``System.Collections.Generic.List`1[System.__Canon]``        |
|  0.3% |  5.7ms |       3 | `IsInstanceOfInterface(void*, Object)`                                                                           | `System.Runtime.CompilerServices.CastHelpers`                |

##### `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)

|     % |    Time | Samples | Callee                                        | Location                         |
| ----: | ------: | ------: | --------------------------------------------- | -------------------------------- |
| 77.2% | 444.3ms |     259 | `SerializeInternal(JsonWriter, Object, Type)` | `Newtonsoft.Json.JsonSerializer` |
| 16.2% |  93.5ms |      56 | `Serialize(JsonWriter, Object, Type)`         | `Newtonsoft.Json.JsonSerializer` |
|  3.2% |  18.6ms |      11 | `UNMANAGED_CODE_TIME`                         | `<unknown>`                      |
|  1.7% |   9.6ms |       6 | `.ctor(TextWriter)`                           | `Newtonsoft.Json.JsonTextWriter` |
|  0.3% |   1.5ms |       1 | `System.IDisposable.Dispose()`                | `Newtonsoft.Json.JsonWriter`     |

##### `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`)

|     % |    Time | Samples | Callee                                | Location                                                     |
| ----: | ------: | ------: | ------------------------------------- | ------------------------------------------------------------ |
| 98.4% | 527.7ms |     309 | `Serialize(JsonWriter, Object, Type)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  1.2% |   6.6ms |       4 | `UNMANAGED_CODE_TIME`                 | `<unknown>`                                                  |
|  0.3% |   1.7ms |       1 | `.ctor(JsonSerializer)`               | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Serialize(JsonWriter, Object, Type)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |    Time | Samples | Callee                                                                                                | Location                                                                                |
| ----: | ------: | ------: | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 92.1% | 485.9ms |     284 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`                            |
|  4.7% |  25.0ms |      16 | `GetContractSafe(Object)`                                                                             | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`                            |
|  0.7% |   3.5ms |       2 | `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)`                                                 | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
|  0.3% |   1.4ms |       1 | `UNMANAGED_CODE_TIME`                                                                                 | `<unknown>`                                                                             |

##### `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |    Time | Samples | Callee                                                                                                                   | Location                                                     |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 80.4% | 390.5ms |     228 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`                    | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  4.0% |  19.6ms |      11 | `CalculatePropertyValues(JsonWriter, Object, JsonContainerContract, JsonProperty, JsonProperty, JsonContract&, Object&)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  1.5% |   7.1ms |       4 | `CheckForCircularReference(JsonWriter, Object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)`         | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  0.8% |   3.7ms |       3 | `GetValue(Object)`                                                                                                       | `Newtonsoft.Json.Serialization.ExpressionValueProvider`      |
|  0.7% |   3.4ms |       2 | `AddWithResize(!0)`                                                                                                      | ``System.Collections.Generic.List`1[System.__Canon]``        |

##### `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|      % |    Time | Samples | Callee                                                                                                             | Location                                                     |
| -----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| 100.0% | 485.9ms |     284 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)`       | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  65.4% | 317.6ms |     186 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)`     | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |
|  22.3% | 108.5ms |      63 | `WriteValue(JsonWriter, PrimitiveTypeCode, Object)`                                                                | `Newtonsoft.Json.JsonWriter`                                 |
|   3.6% |  17.6ms |      11 | `WriteNull()`                                                                                                      | `Newtonsoft.Json.JsonTextWriter`                             |
|   3.2% |  15.5ms |       9 | `SerializePrimitive(JsonWriter, Object, JsonPrimitiveContract, JsonProperty, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter` |

##### `Deserialize(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`)

|      % |    Time | Samples | Callee                                  | Location                         |
| -----: | ------: | ------: | --------------------------------------- | -------------------------------- |
| 100.0% | 344.5ms |     206 | `DeserializeInternal(JsonReader, Type)` | `Newtonsoft.Json.JsonSerializer` |

##### `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`)

|     % |    Time | Samples | Callee                                                                                                           | Location                                                                                |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 77.7% | 246.8ms |     144 | `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)`            | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`                            |
|  5.5% |  17.5ms |      11 | `IsInstance_Helper(void*, Object)`                                                                               | `System.Runtime.CompilerServices.CastHelpers`                                           |
|  2.2% |   7.0ms |       3 | `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)`                                                            | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
|  1.5% |   4.8ms |       3 | `CheckForCircularReference(JsonWriter, Object, JsonProperty, JsonContract, JsonContainerContract, JsonProperty)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`                            |
|  0.9% |   2.9ms |       1 | `StelemRef(Array, int, Object)`                                                                                  | `System.Runtime.CompilerServices.CastHelpers`                                           |

##### `DeserializeObject(String, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)

|      % |    Time | Samples | Callee                                                    | Location                      |
| -----: | ------: | ------: | --------------------------------------------------------- | ----------------------------- |
| 100.0% | 274.7ms |     168 | `DeserializeObject(String, Type, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `DeserializeObject(String)` (`Newtonsoft.Json.JsonConvert`)

|      % |    Time | Samples | Callee                                              | Location                      |
| -----: | ------: | ------: | --------------------------------------------------- | ----------------------------- |
| 100.0% | 274.7ms |     168 | `DeserializeObject(String, JsonSerializerSettings)` | `Newtonsoft.Json.JsonConvert` |

##### `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`)

|     % |    Time | Samples | Callee                                                                                                           | Location                                                     |
| ----: | ------: | ------: | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 98.0% | 175.8ms |     105 | `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |
|  1.0% |   1.8ms |       1 | `UNMANAGED_CODE_TIME`                                                                                            | `<unknown>`                                                  |
|  1.0% |   1.7ms |       1 | `IsInstanceOfClass(void*, Object)`                                                                               | `System.Runtime.CompilerServices.CastHelpers`                |
|  0.8% |   1.5ms |       1 | `ShouldSetPropertyValue(JsonProperty, JsonObjectContract, Object)`                                               | `Newtonsoft.Json.Serialization.JsonSerializerInternalReader` |

##### `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`)

|    % |   Time | Samples | Callee                      | Location                         |
| ---: | -----: | ------: | --------------------------- | -------------------------------- |
| 8.4% | 11.6ms |       7 | `ReadNumberValue(ReadType)` | `Newtonsoft.Json.JsonTextReader` |

##### ``GetOrAdd(!0, Func`2<!0, !1>)`` (``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]``)

|     % |   Time | Samples | Callee                                                | Location                                                                                |
| ----: | -----: | ------: | ----------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 90.0% | 28.7ms |      18 | `CreateContract(Type)`                                | `Newtonsoft.Json.Serialization.DefaultContractResolver`                                 |
| 11.0% |  3.5ms |       2 | `GetAttribute(Object)`                                | `Newtonsoft.Json.Serialization.JsonTypeReflector`                                       |
|  5.5% |  1.8ms |       1 | `TryGetValueInternal(Tables<!0, !1>, !0, int32, !1&)` | ``System.Collections.Concurrent.ConcurrentDictionary`2[System.__Canon,System.__Canon]`` |
|  5.4% |  1.7ms |       1 | `GetAssociateMetadataTypeFromAttribute(Type)`         | `Newtonsoft.Json.Serialization.JsonTypeReflector`                                       |
|  4.5% |  1.4ms |       1 | `UNMANAGED_CODE_TIME`                                 | `<unknown>`                                                                             |

##### `FormatDouble(float64, String, NumberFormatInfo)` (`System.Number`)

|     % |   Time | Samples | Callee                                                                                       | Location                               |
| ----: | -----: | ------: | -------------------------------------------------------------------------------------------- | -------------------------------------- |
| 69.0% | 18.9ms |      11 | ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` | `System.Number`                        |
| 12.6% |  3.4ms |       2 | `ToString()`                                                                                 | ``System.ReadOnlySpan`1[System.Char]`` |
|  5.9% |  1.6ms |       1 | `UNMANAGED_CODE_TIME`                                                                        | `<unknown>`                            |

##### ``TryParseFloat(ReadOnlySpan`1<!!0>, NumberStyles, NumberFormatInfo, !!1&)`` (`System.Number`)

|     % |   Time | Samples | Callee                                                                                    | Location        |
| ----: | -----: | ------: | ----------------------------------------------------------------------------------------- | --------------- |
| 70.1% | 17.2ms |      10 | `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)`              | `System.Number` |
|  7.5% |  1.8ms |       1 | `NumberToFloatingPointBits(NumberBuffer&)`                                                | `System.Number` |
|  7.1% |  1.7ms |       1 | ``TryStringToNumber(ReadOnlySpan`1<!!0>, NumberStyles, NumberBuffer&, NumberFormatInfo)`` | `System.Number` |
|  5.9% |  1.5ms |       1 | `NumberToFloat(NumberBuffer&)`                                                            | `System.Number` |

##### `FindValue(!0)` (``System.Collections.Generic.Dictionary`2[System.__Canon,System.__Canon]``)

|     % |  Time | Samples | Callee                       | Location        |
| ----: | ----: | ------: | ---------------------------- | --------------- |
| 29.7% | 6.4ms |       3 | `GetNonRandomizedHashCode()` | `System.String` |

##### `TryParseNumber(!!0*&, !!0*, NumberStyles, NumberBuffer&, NumberFormatInfo)` (`System.Number`)

|    % |  Time | Samples | Callee                                          | Location        |
| ---: | ----: | ------: | ----------------------------------------------- | --------------- |
| 9.9% | 1.9ms |       1 | ``MatchChars(!!0*, !!0*, ReadOnlySpan`1<!!0>)`` | `System.Number` |
| 9.1% | 1.7ms |       1 | `UNMANAGED_CODE_TIME`                           | `<unknown>`     |

##### ``FormatDouble(ValueListBuilder`1<!!0>&, float64, ReadOnlySpan`1<wchar>, NumberFormatInfo)`` (`System.Number`)

|     % |   Time | Samples | Callee                                                                                      | Location               |
| ----: | -----: | ------: | ------------------------------------------------------------------------------------------- | ---------------------- |
| 67.6% | 12.8ms |       7 | `TryRunDouble(float64, int32, NumberBuffer&)`                                               | `System.Number+Grisu3` |
| 23.8% |  4.5ms |       3 | ``NumberToString(ValueListBuilder`1<!!0>&, NumberBuffer&, wchar, int32, NumberFormatInfo)`` | `System.Number`        |

##### `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` (`System.Diagnostics.Tracing.EventSource`)

|     % |  Time | Samples | Callee                                                             | Location                                     |
| ----: | ----: | ------: | ------------------------------------------------------------------ | -------------------------------------------- |
| 54.8% | 9.3ms |       3 | `CreateManifest()`                                                 | `System.Diagnostics.Tracing.ManifestBuilder` |
| 19.3% | 3.3ms |       2 | `GetCustomAttributeHelper(MemberInfo, Type, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource`     |
|  9.9% | 1.7ms |       1 | `EndEvent()`                                                       | `System.Diagnostics.Tracing.ManifestBuilder` |
|  8.6% | 1.5ms |       1 | `UNMANAGED_CODE_TIME`                                              | `<unknown>`                                  |
|  7.4% | 1.3ms |       1 | `GetMethods(BindingFlags)`                                         | `System.RuntimeType`                         |

##### `EnsureDescriptorsInitialized()` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Callee                                                                          | Location                                 |
| -----: | -----: | ------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| 100.0% | 16.9ms |       8 | `CreateManifestAndDescriptors(Type, String, EventSource, EventManifestOptions)` | `System.Diagnostics.Tracing.EventSource` |

##### `DoCommand(EventCommandEventArgs)` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Callee                           | Location                                 |
| -----: | -----: | ------: | -------------------------------- | ---------------------------------------- |
| 100.0% | 16.9ms |       8 | `EnsureDescriptorsInitialized()` | `System.Diagnostics.Tracing.EventSource` |

##### `Initialize(Guid, String, String[])` (`System.Diagnostics.Tracing.EventSource`)

|      % |   Time | Samples | Callee                             | Location                                 |
| -----: | -----: | ------: | ---------------------------------- | ---------------------------------------- |
| 100.0% | 16.9ms |       8 | `DoCommand(EventCommandEventArgs)` | `System.Diagnostics.Tracing.EventSource` |

##### `.ctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`)

|      % |   Time | Samples | Callee                               | Location                                 |
| -----: | -----: | ------: | ------------------------------------ | ---------------------------------------- |
| 100.0% | 16.9ms |       8 | `Initialize(Guid, String, String[])` | `System.Diagnostics.Tracing.EventSource` |

##### `.cctor()` (`System.Diagnostics.Tracing.NativeRuntimeEventSource`)

|      % |   Time | Samples | Callee    | Location                                              |
| -----: | -----: | ------: | --------- | ----------------------------------------------------- |
| 100.0% | 16.9ms |       8 | `.ctor()` | `System.Diagnostics.Tracing.NativeRuntimeEventSource` |

##### `StartAssemblyLoad(Guid&, Guid&)` (`System.Runtime.Loader.AssemblyLoadContext`)

|      % |   Time | Samples | Callee     | Location                                              |
| -----: | -----: | ------: | ---------- | ----------------------------------------------------- |
| 100.0% | 16.9ms |       8 | `.cctor()` | `System.Diagnostics.Tracing.NativeRuntimeEventSource` |

##### `ToString()` (`System.Text.StringBuilder`)

|     % |  Time | Samples | Callee                                                  | Location        |
| ----: | ----: | ------: | ------------------------------------------------------- | --------------- |
| 28.7% | 4.2ms |       2 | `Memmove(unsigned int8&, unsigned int8&, unsigned int)` | `System.Buffer` |
| 23.2% | 3.4ms |       2 | `UNMANAGED_CODE_TIME`                                   | `<unknown>`     |

##### `TryRunDouble(float64, int32, NumberBuffer&)` (`System.Number+Grisu3`)

|     % |  Time | Samples | Callee                                                                                 | Location               |
| ----: | ----: | ------: | -------------------------------------------------------------------------------------- | ---------------------- |
| 71.3% | 9.1ms |       5 | ``TryDigitGenShortest(DiyFp&, DiyFp&, DiyFp&, Span`1<unsigned int8>, int32&, int32&)`` | `System.Number+Grisu3` |

## Hottest call stacks

Call stacks with the most wall time spent in their leaf frame.

Common call stack: `Main()` (`Profile.Program`)

|     % |    Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----: | ------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 36.3% |   1.94s |   1,137 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 13.3% | 714.4ms |     419 | `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 13.0% | 698.7ms |     407 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  9.7% | 521.0ms |     305 | `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                             |
|  2.1% | 110.7ms |      62 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  1.5% |  81.9ms |      50 | `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  1.2% |  63.7ms |      38 | `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.8% |  44.9ms |      28 | `ReadAsInt32()` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)`                                                                                                                                                                                                                                                                                                    |
|  0.8% |  40.9ms |      25 | `SerializeList(JsonWriter, IEnumerable, JsonArrayContract, JsonProperty, JsonContainerContract, JsonProperty)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalWriter`) ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeObject(JsonWriter, Object, JsonObjectContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `SerializeValue(JsonWriter, Object, JsonContract, JsonProperty, JsonContainerContract, JsonProperty)` ← `Serialize(JsonWriter, Object, Type)` ← `SerializeInternal(JsonWriter, Object, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.7% |  39.3ms |      21 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.5% |  29.2ms |      18 | `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)` |
|  0.5% |  27.9ms |      17 | `System.Collections.ICollection.CopyTo(Array, int32)` (``System.Collections.Generic.List`1[System.__Canon]``) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`) ← `DeserializeObject(String, JsonSerializerSettings)` ← `DeserializeObject(String)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.5% |  26.4ms |      15 | `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  0.5% |  24.1ms |      14 | `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.4% |  20.5ms |      11 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  0.3% |  17.5ms |      10 | `UNMANAGED_CODE_TIME` ← `SerializeObjectInternal(Object, Type, JsonSerializer)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  0.3% |  17.3ms |       9 | `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `SetPropertyValue(JsonProperty, JsonConverter, JsonContainerContract, JsonProperty, JsonReader, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `Deserialize(JsonReader, Type)` ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.3% |  16.2ms |       9 | `ParseProperty()` (`Newtonsoft.Json.JsonTextReader`) ← `ParseObject()` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.3% |  15.8ms |       8 | `ReadNumberValue(ReadType)` (`Newtonsoft.Json.JsonTextReader`) ← `ReadForType(JsonContract, bool)` (`Newtonsoft.Json.JsonReader`) ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.3% |  15.0ms |       7 | `PopulateList(IList, JsonReader, JsonArrayContract, JsonProperty, String)` (`Newtonsoft.Json.Serialization.JsonSerializerInternalReader`) ← `CreateList(JsonReader, Type, JsonContract, JsonProperty, Object, String)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `PopulateObject(Object, JsonReader, JsonObjectContract, JsonProperty, String)` ← `CreateObject(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `CreateValueInternal(JsonReader, Type, JsonContract, JsonProperty, JsonContainerContract, JsonProperty, Object)` ← `Deserialize(JsonReader, Type, bool)` ← `DeserializeInternal(JsonReader, Type)` (`Newtonsoft.Json.JsonSerializer`) ← `DeserializeObject(String, Type, JsonSerializerSettings)` (`Newtonsoft.Json.JsonConvert`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
